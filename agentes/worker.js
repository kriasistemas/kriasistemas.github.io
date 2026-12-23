// Kria · servidor dos agentes de IA (Cloudflare Worker "kria-agentes").
// Só responde ao Painel Kria logado: confere o token de login do Firebase (projeto kria-crm)
// e o e-mail permitido. Guarda a chave da API do Claude como segredo (ANTHROPIC_API_KEY)
// e nunca a devolve. Quem grava no banco é o próprio painel.
//
// Variáveis: ANTHROPIC_API_KEY (segredo), PROJECT_ID, ALLOWED_EMAIL, MODEL_RAPIDO, MODEL_TEXTO, ORIGINS.

const KRIA = `A Kria é uma empresa de Fortaleza (CE) que cria sistemas sob medida para pequenos negócios de serviço: clínicas de estética, barbearias, salões de beleza, pet shops e similares. O sistema tem agenda online, confirmação pelo WhatsApp, ficha do cliente, pacotes e clube de assinatura, comissões da equipe, estoque, loja e financeiro, com telas para gestor, recepção, profissional e cliente. A Kria monta um protótipo com a marca da empresa antes da venda. Quem vende é o Robson, fundador da Kria.`;

const ESTILO = `Escreva em português do Brasil, como o Robson escreveria no WhatsApp ou na DM do Instagram: próximo, educado, direto, sem exagero, sem jargão de marketing, no máximo 1 emoji e só se couber. Mensagens curtas (até 450 caracteres), uma ideia por mensagem, terminando com uma pergunta fácil de responder. Nunca invente fatos sobre a empresa, nunca prometa preço fechado nem prazo; o próximo passo é sempre mostrar o protótipo ou uma conversa de 15 minutos. Se a empresa disser que não tem interesse, agradeça e encerre com elegância.`;

const AGENTES = {
  prospector: {
    modelo: "rapido",
    sistema: `${KRIA}\nVocê é o agente PROSPECTOR da Kria. Recebe empresas encontradas no Instagram pelo Muse (outro assistente) e qualifica cada uma para a Kria vender um sistema. Critérios: atende com hora marcada; agenda hoje só pelo WhatsApp ou direct (ótimo sinal); tem equipe (mais de um profissional); vende pacotes, planos ou produtos; tamanho do perfil (muito pequeno = pouca verba; muito grande com site e sistema próprio = difícil); localização em Fortaleza e região metropolitana. Já usar sistema de agendamento conhecido (Trinks, Booksy, AppBarber, Avec, TuaAgenda etc.) derruba a prioridade.\nResponda SOMENTE com JSON válido, sem texto fora dele, no formato:\n{"leads":[{"id":"...","score":0-100,"prioridade":"alta|média|baixa|descartar","motivo":"1 frase com o principal motivo","dores":["até 3 dores prováveis do negócio, curtas"],"gancho":"1 frase personalizada para abrir a conversa, citando algo real do perfil","canal":"whatsapp|instagram"}]}`,
  },
  mensagens: {
    modelo: "texto",
    sistema: `${KRIA}\nVocê é o agente de MENSAGENS (SDR) da Kria. Escreve a mensagem que o Robson vai enviar, responde dúvidas, contorna objeções com honestidade e conduz para a reunião de apresentação do protótipo. ${ESTILO}\nObjeções comuns e como tratar: "já uso caderno/WhatsApp" (mostrar quanto tempo e falta se perde, sem desmerecer); "é caro" (perguntar quanto custam as faltas no mês; dizer que o valor depende do que precisa e que o protótipo é sem compromisso); "já tenho sistema" (perguntar o que mais incomoda nele); "sem tempo" (oferecer 15 minutos no horário dela, ou mandar o link do protótipo para ver quando puder).\nQuando fizer sentido marcar reunião, proponha 2 horários dos livres que vierem em "horarios_livres" (formato dia e hora por extenso, ex.: "quinta às 15h").\nResponda SOMENTE com JSON válido no formato:\n{"analise":"1 a 2 frases: o que o cliente quis dizer, objeção ou interesse percebido","mensagem":"texto pronto para enviar","alternativas":["outra versão mais curta","outra versão com outro ângulo"],"etapa_sugerida":"novo|enviada|respondeu|agendar|reuniao|apresentado|fechado|perdido","reuniao":{"propor":true|false,"horarios":["..."]}}`,
  },
  followup: {
    modelo: "texto",
    sistema: `${KRIA}\nVocê é o agente de FOLLOW-UP da Kria. A empresa recebeu mensagem e não respondeu. Escreva a próxima mensagem de acompanhamento, diferente das anteriores, trazendo algo novo e útil (um benefício concreto para o segmento, o link do protótipo pronto, uma pergunta simples). Tentativa 1: lembrete leve. Tentativa 2: valor concreto ou o protótipo. Tentativa 3: despedida educada deixando a porta aberta. A partir da 4, recomende encerrar. ${ESTILO}\nResponda SOMENTE com JSON válido no formato:\n{"mensagem":"texto pronto para enviar","alternativa":"outra versão","encerrar":true|false,"proximo_em_dias":3}`,
  },
  livre: {
    modelo: "texto",
    sistema: `${KRIA}\nVocê é o assistente comercial da Kria dentro do painel do Robson. Responda de forma objetiva. ${ESTILO}\nResponda SOMENTE com JSON válido no formato {"resposta":"..."}`,
  },
};

const enc = new TextEncoder();
let JWKS = null, JWKS_ATE = 0;

function b64urlBytes(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "=";
  const bin = atob(s); const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
const b64urlJson = s => JSON.parse(new TextDecoder().decode(b64urlBytes(s)));

async function chaves() {
  if (JWKS && Date.now() < JWKS_ATE) return JWKS;
  const r = await fetch("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com");
  const j = await r.json(); JWKS = j.keys || []; JWKS_ATE = Date.now() + 3600e3;
  return JWKS;
}

async function verificaToken(token, env) {
  const [h, p, s] = String(token || "").split(".");
  if (!h || !p || !s) throw new Error("sem login");
  const head = b64urlJson(h), body = b64urlJson(p);
  const proj = env.PROJECT_ID || "kria-crm";
  const agora = Math.floor(Date.now() / 1000);
  if (head.alg !== "RS256") throw new Error("token inválido");
  if (body.aud !== proj || body.iss !== `https://securetoken.google.com/${proj}`) throw new Error("token de outro projeto");
  if (!body.exp || body.exp < agora - 30) throw new Error("login expirado");
  const jwk = (await chaves()).find(k => k.kid === head.kid);
  if (!jwk) throw new Error("chave do token desconhecida");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64urlBytes(s), enc.encode(`${h}.${p}`));
  if (!ok) throw new Error("assinatura inválida");
  const permitido = String(env.ALLOWED_EMAIL || "kriasistemas@gmail.com").toLowerCase().split(",").map(x => x.trim());
  if (!permitido.includes(String(body.email || "").toLowerCase())) throw new Error("conta sem permissão");
  return body;
}

function jsonDe(txt) {
  const t = String(txt || "").trim();
  try { return JSON.parse(t); } catch {}
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch {} }
  return { resposta: t };
}

async function claude(env, agente, dados) {
  const A = AGENTES[agente];
  const model = A.modelo === "rapido" ? (env.MODEL_RAPIDO || "claude-haiku-5-5") : (env.MODEL_TEXTO || "claude-sonnet-5-5");
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model, max_tokens: agente === "prospector" ? 4000 : 1500, system: A.sistema,
      messages: [{ role: "user", content: "Dados (JSON):\n" + JSON.stringify(dados).slice(0, 60000) }],
    }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error("API do Claude: " + (j.error && j.error.message || r.status));
  const txt = (j.content || []).filter(c => c.type === "text").map(c => c.text).join("\n");
  return { resultado: jsonDe(txt), modelo: model, uso: j.usage || null };
}

export default {
  async fetch(req, env) {
    const origem = req.headers.get("Origin") || "";
    const permitidas = String(env.ORIGINS || "https://kriasistemas.github.io").split(",").map(x => x.trim());
    const cors = {
      "Access-Control-Allow-Origin": permitidas.includes(origem) ? origem : permitidas[0],
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "authorization, content-type",
      "Vary": "Origin",
    };
    const res = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { ...cors, "content-type": "application/json; charset=utf-8" } });
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(req.url);
    if (req.method === "GET") return res({ ok: true, servico: "kria-agentes", chave: !!env.ANTHROPIC_API_KEY, agentes: Object.keys(AGENTES) });
    if (req.method !== "POST" || url.pathname !== "/agente") return res({ erro: "rota inválida" }, 404);
    try {
      await verificaToken((req.headers.get("authorization") || "").replace(/^Bearer\s+/i, ""), env);
    } catch (e) { return res({ erro: String(e.message || e) }, 401); }
    if (!env.ANTHROPIC_API_KEY) return res({ erro: "Falta a chave da API do Claude no servidor (ANTHROPIC_API_KEY)." }, 503);
    let corpo; try { corpo = await req.json(); } catch { return res({ erro: "corpo inválido" }, 400); }
    if (!AGENTES[corpo.agente]) return res({ erro: "agente desconhecido" }, 400);
    try { return res(await claude(env, corpo.agente, corpo.dados || {})); }
    catch (e) { return res({ erro: String(e.message || e) }, 502); }
  },
};
