/* Sistema de gestão para clínicas de estética — protótipo Kria.
   Cada clínica tem seu index.html com window.CLINICA (marca, cores, equipe, procedimentos).
   Tudo roda no navegador com dados de demonstração gerados a partir do nome da clínica. */
(function(){
"use strict";
const DEF = {
  qtdPacientes:64, abreAs:8, fechaAs:19, recursos:{}, loja:null, salas:null,
  termoPaciente:{singular:"Paciente", plural:"Pacientes", genero:"a"},
  avatarCores:["#B98B73","#8C6F5A","#A3795E","#7E8B76","#9C7B8E","#6F7F92","#B49067"],
  anamnese:[
    ["Queixa principal",["Linhas de expressão na testa","Flacidez no rosto","Manchas","Gordura localizada no abdômen","Celulite","Quer lábios mais definidos","Olheiras","Contorno da mandíbula"]],
    ["Já fez procedimentos estéticos?",["Sim, toxina há 1 ano","Sim, preenchimento labial","Não, primeira vez","Sim, limpezas de pele","Sim, criolipólise"]],
    ["Usa medicamentos?",["Anticoncepcional","Não","Vitamina D","Não","Levotiroxina"]],
    ["Gestante ou amamentando?",["Não","Não","Não"]],
    ["Exposição ao sol",["Moderada, usa protetor todo dia","Alta, pratica esporte ao ar livre","Baixa, trabalha em escritório"]],
    ["Rotina de cuidados",["Limpeza, vitamina C e protetor","Só protetor solar","Rotina completa com ácidos à noite"]],
    ["Fuma?",["Não","Não","Socialmente"]],
    ["Expectativa",["Resultado natural, sem exagero","Quer ver resultado rápido para um evento","Melhorar a autoestima"]],
  ],
  evolucaoPadrao:["Procedimento realizado sem intercorrências. Orientações de pós entregues por escrito e pelo WhatsApp.","Paciente relatou boa evolução desde a última sessão. Mantido o protocolo.","Leve hiperemia esperada ao final. Retorno combinado.","Ótima resposta ao tratamento; fotos de controle registradas."],
  mensagens:[
    {t:"Confirmação do horário",q:"Um dia antes de cada atendimento",txt:"Oi, {nome}! Passando para confirmar seu horário amanhã na {clinica}. Responda SIM para confirmar. Qualquer imprevisto, é só avisar por aqui."},
    {t:"Cuidados pós-procedimento",q:"Logo após o atendimento",txt:"{nome}, obrigada pela confiança hoje! Seguem os cuidados: evite sol e academia nas próximas 24h, não massageie a região e beba bastante água. Qualquer dúvida estou por aqui."},
    {t:"Como você está?",q:"7 dias depois",txt:"Oi, {nome}! Já faz uma semana do seu procedimento. Como está se sentindo com o resultado? Se puder, me manda uma foto para eu acompanhar."},
    {t:"Hora do retorno",q:"Quando o efeito começa a passar",txt:"{nome}, já está chegando a hora de renovar seu procedimento. Quer que eu reserve um horário para você?"},
    {t:"Aniversário",q:"No dia do aniversário",txt:"Feliz aniversário, {nome}! Preparamos um presente especial para você este mês aqui na {clinica}."},
    {t:"Avaliação no Google",q:"3 dias depois do 1º atendimento",txt:"{nome}, sua opinião ajuda muito outras mulheres a nos encontrarem. Pode deixar uma avaliação rapidinha no Google?"},
  ],
};
const C = Object.assign({}, DEF, window.CLINICA, {recursos:Object.assign({termos:true}, DEF.recursos, window.CLINICA.recursos)});
const SEG = C.seg || "estetica";
const SEGTX = {
  estetica:{procPl:"Procedimentos",procSg:"Procedimento",ficha:"prontuário",anamnese:"Anamnese",pront:"Prontuário",fotos:"Antes e depois",depois:"Depois · 30 dias",total:"Total investido",retornos:"Retornos para chamar",fechado:"Domingo: clínica fechada.",bemvindo:"Bem-vinda de volta",socio:"sócia",pacote:"Pacote",comPacote:"Com pacote",funil:["Novo contato","Avaliação agendada","Orçamento enviado","Fechou"],novos:"novas",bookOk:"Você vai receber a confirmação e a ficha de anamnese pelo WhatsApp.",prontNota:"Evolução assinada digitalmente por quem atendeu.",estSub:"Cada produto com lote e validade, ligado ao prontuário de quem recebeu",lojaSub:"Produtos vendidos às clientes, com estoque e comissão",relSub:"Quem chamar hoje, de onde vêm as novas clientes e as mensagens prontas",fotoNota:"As fotos ficam guardadas só no sistema, não no celular de ninguém."},
  barbearia:{procPl:"Serviços",procSg:"Serviço",ficha:"ficha",anamnese:"Preferências",pront:"Histórico",fotos:"Fotos dos cortes",depois:"Depois",total:"Total gasto",retornos:"Clientes para chamar",fechado:"Domingo: fechado.",bemvindo:"Bem-vindo de volta",socio:"sócio",pacote:"Clube",comPacote:"Assinantes do clube",funil:["Novo contato","1º corte agendado","Voltou",
"Virou assinante"],novos:"novos",bookOk:"A confirmação chega no seu WhatsApp. Chega uns 5 minutinhos antes.",prontNota:"Cada visita com o que foi feito, quem atendeu e o que o cliente pediu.",estSub:"Produtos de uso e de revenda, com lote e validade",lojaSub:"Pomadas, óleos e bebidas vendidos no balcão",relSub:"Quem sumiu, de onde vêm os clientes novos e as mensagens prontas",fotoNota:"Fotos do corte para repetir igualzinho na próxima vez."},
  salao:{procPl:"Serviços",procSg:"Serviço",ficha:"ficha",anamnese:"Ficha técnica",pront:"Histórico",fotos:"Antes e depois",depois:"Depois",total:"Total gasto",retornos:"Clientes para chamar",fechado:"Domingo: fechado.",bemvindo:"Bem-vinda de volta",socio:"sócia",pacote:"Pacote",comPacote:"Com pacote",funil:["Novo contato","Agendou","Primeira visita","Voltou"],novos:"novas",bookOk:"A confirmação chega no seu WhatsApp.",prontNota:"Cada visita com fórmula, produto e quem atendeu.",estSub:"Produtos de uso e de revenda, com lote e validade",lojaSub:"Produtos vendidos às clientes",relSub:"Quem chamar hoje, de onde vêm as clientes novas e as mensagens prontas",fotoNota:"Fotos guardadas na ficha de cada cliente."},
  pet:{procPl:"Serviços",procSg:"Serviço",ficha:"ficha",anamnese:"Ficha do pet",pront:"Histórico",fotos:"Fotos",depois:"Depois",total:"Total gasto",retornos:"Banhos vencendo",fechado:"Domingo: fechado.",bemvindo:"Bem-vindo de volta",socio:"sócio",pacote:"Plano",comPacote:"Com plano",funil:["Novo contato","Agendou","1ª visita","Virou cliente fixo"],novos:"novos",bookOk:"A confirmação chega no seu WhatsApp, com a foto do pet quando ficar pronto.",prontNota:"Cada visita com o que foi feito, observações e quem atendeu.",estSub:"Shampoos, vacinas e medicamentos com lote e validade",lojaSub:"Rações, petiscos e acessórios",relSub:"Quem chamar hoje, de onde vêm os tutores novos e as mensagens prontas",fotoNota:"A foto do pet pronto vai direto para o tutor no WhatsApp."},
};
const TX = Object.assign({}, SEGTX[SEG]||SEGTX.estetica, C.txt||{});
const PETSEG = SEG==="pet";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const brl = n => (Number(n)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const brl0 = n => (Number(n)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
const pad = n => String(n).padStart(2,"0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const addD = (d,n) => { const x=new Date(d); x.setDate(x.getDate()+n); return x; };
const NOW = new Date();
const TODAY = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate());
const DOW = ["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const MES = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const fmtD = d => `${pad(d.getDate())}/${pad(d.getMonth()+1)}`;
const fmtDL = d => `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`;
const hm = m => `${pad(Math.floor(m/60))}:${pad(m%60)}`;
const nowMin = NOW.getHours()*60 + NOW.getMinutes();
const pct = (a,b) => { const v=Math.round((a/b-1)*100); return (v>=0?'+':'−')+Math.abs(v)+'%'; };
const cap = s => String(s).charAt(0).toUpperCase()+String(s).slice(1);
const first = s => String(s).split(" ")[0];

/* ---------- aleatório determinístico ---------- */
function hash(s){ let h=1779033703^s.length; for(let i=0;i<s.length;i++){ h=Math.imul(h^s.charCodeAt(i),3432918353); h=h<<13|h>>>19; } return ()=>{ h=Math.imul(h^h>>>16,2246822507); h=Math.imul(h^h>>>13,3266489909); return (h^=h>>>16)>>>0; }; }
function rng(seed){ let a=hash(seed)(); return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const R = rng(C.slug);
const pick = (a,r=R) => a[Math.floor(r()*a.length)];
const between = (a,b,r=R) => a + Math.floor(r()*(b-a+1));

/* ---------- ícones ---------- */
const I = {chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>', star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', cash:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>', grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  hoje:'<path d="M3 10h18M7 3v4M17 3v4"/><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 14h3v3H8z"/>',
  agenda:'<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4M7 13h4M7 17h7"/>',
  pacientes:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c1.9.7 3.1 2.5 3.5 5.4"/>',
  proc:'<path d="M12 3c2.5 3 4 5.5 4 8a4 4 0 0 1-8 0c0-2.5 1.5-5 4-8z"/><path d="M6 21h12"/>',
  fin:'<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>',
  estoque:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  rel:'<path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14.5h4"/>',
  online:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 18.5h3"/>',
  loja:'<path d="M4 8h16l-1.3 11.1a2 2 0 0 1-2 1.9H7.3a2 2 0 0 1-2-1.9z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  cursos:'<path d="M2 9 12 4l10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-7A2.5 2.5 0 0 0 4 5.5v8A2.5 2.5 0 0 0 6.5 16H8"/>',
  promo:'<path d="M3 12V4.5A1.5 1.5 0 0 1 4.5 3H12l9 9-9 9z"/><circle cx="7.8" cy="7.8" r="1.4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  wa:'<path d="M20.5 11.6a8.6 8.6 0 0 1-12.6 7.6L3.5 20.5l1.3-4.2A8.6 8.6 0 1 1 20.5 11.6z"/><path d="M9 8.5c.3 2.6 2.8 5.3 5.6 6l1.2-1.3-1.8-1-1 .7c-1.1-.5-2-1.4-2.5-2.5l.7-1-1-1.8z"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  sign:'<path d="M3 17c3-1 4-6 6-6s1 5 3 5 3-3 4-3 2 2 5 2"/><path d="M3 21h18"/>',
  cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z"/>',
  tesoura:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/>',
  pata:'<ellipse cx="12" cy="16" rx="4.5" ry="3.8"/><circle cx="5.5" cy="10.5" r="2"/><circle cx="9.5" cy="6.5" r="2"/><circle cx="14.5" cy="6.5" r="2"/><circle cx="18.5" cy="10.5" r="2"/>',
  carro:'<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z"/><circle cx="7.5" cy="19" r="1.6"/><circle cx="16.5" cy="19" r="1.6"/>',
  vacina:'<path d="m18 2 4 4M16 4l4 4M14 6l4 4-9 9H5v-4z"/><path d="m8 12 2 2M11 9l2 2M2 22l3-3"/>',
  out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
};
const ic = (k,s=1.6) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round">${I[k]||""}</svg>`;

/* ---------- tema ---------- */
(function applyTheme(){
  const t=C.tema, r=document.documentElement.style;
  Object.entries(t.vars).forEach(([k,v])=>r.setProperty("--"+k,v));
  if(t.fonts){ const l=document.createElement("link"); l.rel="stylesheet"; l.href=t.fonts; document.head.appendChild(l); }
  document.body.classList.add("lat-"+(C.lateral||"escura"), "bg-"+(C.fundo||"liso"), "seg-"+(C.seg||"estetica"));
  document.title = `${C.nome} · Gestão`;
})();

/* ---------- dados de demonstração ---------- */
const NF = ["Ana Beatriz","Mariana","Juliana","Camila","Larissa","Fernanda","Patrícia","Renata","Aline","Bruna","Carolina","Débora","Elaine","Gabriela","Helena","Isabela","Jéssica","Karina","Letícia","Luana","Natália","Paula","Rafaela","Sabrina","Tatiane","Yasmin","Lívia","Priscila","Roberta","Cláudia","Sílvia","Márcia","Andréa","Cristiane","Daniela","Bianca","Thaís","Lorena","Manuela","Raíssa","Talita","Simone","Adriana","Rebeca","Monique","Lara","Heloísa","Marília","Clarice","Beatriz"];
const NM = ["Rafael","Bruno","Thiago","Lucas","Diego","Felipe","Gustavo","Henrique","Pedro","João Victor","Matheus","Gabriel","Davi","Arthur","Caio","Igor","Vinícius","Leonardo","André","Marcos","Paulo","Ricardo","Daniel","Samuel","Renan","Wesley","Kaio","Luan","Erick","Yuri","Otávio","Heitor","Murilo","Ítalo","Breno","Emanuel","Francisco","Antônio","Joaquim","Levi"];
const PETN = [["Thor","o"],["Mel","a"],["Luna","a"],["Bob","o"],["Nina","a"],["Fred","o"],["Pipoca","a"],["Mike","o"],["Belinha","a"],["Toby","o"],["Lola","a"],["Max","o"],["Amora","a"],["Billy","o"],["Maya","a"],["Zeus","o"],["Cookie","o"],["Mia","a"],["Bidu","o"],["Jade","a"],["Theo","o"],["Bela","a"],["Paçoca","a"],["Simba","o"],["Lilica","a"],["Chico","o"],["Kiara","a"],["Duque","o"],["Frida","a"],["Bento","o"],["Laika","a"],["Ozzy","o"],["Princesa","a"],["Rex","o"],["Malu","a"],["Scooby","o"],["Docinho","o"],["Sushi","o"],["Pandora","a"],["Tobias","o"],["Agatha","a"],["Marley","o"],["Chloe","a"],["Apolo","o"],["Penélope","a"],["Fubá","o"],["Hana","a"],["Pingo","o"],["Mabel","a"],["Rocky","o"],["Lua","a"],["Pudim","o"],["Estrela","a"],["Bolt","o"],["Kira","a"],["Brownie","o"],["Gaia","a"],["Tufão","o"],["Florzinha","a"],["Joca","o"],["Dory","a"],["Nego","o"],["Pérola","a"],["Fiona","a"],["Bart","o"],["Sophie","a"],["Leão","o"],["Mocinha","a"],["Faísca","a"],["Banzé","o"]];
const RACAS = {cao:["Shih-tzu","Shih-tzu","Lhasa Apso","Yorkshire","Poodle","Spitz Alemão","Maltês","Golden Retriever","Labrador","Pinscher","Bulldog Francês","SRD","SRD","Schnauzer","Border Collie","Pug","Dachshund","Pastor Alemão","Chow Chow"], gato:["SRD","Persa","Siamês","Maine Coon","SRD"]};
const PORTE = r => ({"Golden Retriever":"G","Labrador":"G","Pastor Alemão":"G","Border Collie":"M","Chow Chow":"G","Bulldog Francês":"M","Schnauzer":"M","SRD":pick(["P","M","G"],r)});
const SN = ["Albuquerque","Bezerra","Cavalcante","Pinheiro","Holanda","Feitosa","Maia","Rocha","Lima","Sampaio","Teixeira","Moreira","Montenegro","Gurgel","Benevides","Arruda","Távora","Fontenele","Queiroz","Ximenes","Diógenes","Bessa","Pontes","Aguiar","Carneiro","Brígido","Mota","Studart","Frota","Leitão"];
const ORIG = ["Instagram","Instagram","Instagram","Indicação","Indicação","Google","WhatsApp"];
/* equipe cadastrada pelo usuário (protótipo: salva neste navegador) */
const EQK="kria-eq-"+C.slug;
const EQ=(()=>{ try{ return JSON.parse(localStorage.getItem(EQK))||{}; }catch(e){ return {}; } })();
EQ.add=EQ.add||[]; EQ.pct=EQ.pct||{}; EQ.pago=EQ.pago||{}; EQ.vale=EQ.vale||{};
const eqSave=()=>{ try{ localStorage.setItem(EQK,JSON.stringify(EQ)); }catch(e){} };
if(C.recursos.equipe){
  EQ.add.forEach(n=>{ if(C.equipe.some(e=>e.nome===n.nome)) return; C.equipe.push(Object.assign({},n,{novo:true})); C.procedimentos.forEach(p=>{ if(!p.prof) return; if((n.servs||[]).includes(p.nome)){ if(!p.prof.includes(n.nome)) p.prof.push(n.nome); } }); });
  Object.entries(EQ.pct).forEach(([n,v])=>{ const e=C.equipe.find(x=>x.nome===n); if(e){ e.comissao=v.s; e.comProd=v.p; } });
}
/* ---------- preços e produtos editados pelo gestor (no protótipo ficam neste navegador) ---------- */
const PREK="kria-precos-"+C.slug;
const PRE=(()=>{ try{ return JSON.parse(localStorage.getItem(PREK))||{}; }catch(e){ return {}; } })();
const BASE0={proc:(window.CLINICA.procedimentos||[]).slice(), loja:(window.CLINICA.loja||[]).slice(), planos:(window.CLINICA.planos||[]).slice(), estoque:(window.CLINICA.estoque||[]).slice()};
(function aplicaPrecos(){
  const ed=PRE.proc||{};
  let L=C.procedimentos.map(p=>{ const o=ed[p.nome]; return o ? (o.off?null:Object.assign({},p,o,{_orig:p.nome})) : Object.assign({},p,{_orig:p.nome}); }).filter(Boolean);
  (PRE.novos||[]).forEach(n=>L.push(Object.assign({cat:C.categorias[0].k, dur:30, retorno:0, freq:2},n,{_novo:true})));
  if(!L.length) L=C.procedimentos.slice(0,1);
  C.procedimentos=L;
  if(C.loja){ const el=PRE.loja||{}; C.loja=C.loja.map(x=>{ const o=el[x.nome]; return o?(o.off?null:Object.assign({},x,o,{_orig:x.nome})):Object.assign({},x,{_orig:x.nome}); }).filter(Boolean); (PRE.lojaNovos||[]).forEach(n=>C.loja.push(Object.assign({desc:"",est:0},n,{_novo:true}))); }
  if(C.planos && PRE.planos) C.planos=C.planos.map((pl,i)=>Object.assign({},pl,PRE.planos[i]||{}));
  if(PRE.estoque) C.estoque=C.estoque.map(e=>Object.assign({},e,PRE.estoque[e.item]||{}));
})();
const PROC = C.procedimentos;
const CAT = Object.fromEntries(C.categorias.map(c=>[c.k,c]));
const pc = p => (CAT[p.cat]||{}).cor || "var(--primary)";
const PROF = C.equipe.filter(e=>e.atende!==false);
const procByNome = n => PROC.find(p=>p.nome===n);

const FATOR={P:1,M:1.3,G:1.65};
const precoDe=(p,pac)=> PETSEG && p.porte!==false && pac && pac.porte ? Math.round(p.preco*FATOR[pac.porte]/5)*5 : p.preco;
const PAC = [];
(function genPacientes(){
  const r=rng(C.slug+"pac"); const used=new Set();
  const n = C.qtdPacientes || 64;
  for(let i=0;i<n;i++){
    let nome, pet=null; do{ const masc = C.publicoMasc && r()<C.publicoMasc; nome = `${pick(masc?NM:NF,r)} ${pick(SN,r)}`; if(PETSEG){ pet=pick(PETN,r); } }while(used.has(PETSEG?pet[0]:nome)); used.add(PETSEG?pet[0]:nome);
    const nasc = PETSEG ? new Date(TODAY.getFullYear()-between(1,13,r), between(0,11,r), between(1,28,r)) : new Date(1970+between(0,36,r), between(0,11,r), between(1,28,r));
    if(i<4){ nasc.setMonth(TODAY.getMonth()); nasc.setDate(Math.min(28,TODAY.getDate()+between(0,12,r))); }
    const hist=[]; let d=addD(TODAY,-between(20,700,r)); const desde=new Date(d);
    const nh=between(2,9,r);
    for(let k=0;k<nh;k++){ const p=pick(PROC,r); hist.push({data:new Date(d), proc:p.nome, prof:(p.prof&&p.prof.length?pick(p.prof,r):pick(PROF,r).nome), valor:p.preco}); d=addD(d,between(18,90,r)); if(d>addD(TODAY,-2)) break; }
    const ult = hist[hist.length-1];
    const pu = procByNome(ult.proc);
    const volta = pu.retorno ? addD(ult.data, pu.retorno) : null;
    const pacote = C.planos ? (r()<(C.adesaoPlano||.3) ? (()=>{ const pl=pick(C.planos,r); return {proc:pl.nome, total:pl.usos, usadas:between(0,pl.usos-1,r), valor:pl.preco, plano:true}; })() : null) : r()<.42 ? (()=>{ const pp=PROC.filter(p=>p.sessoes>1); if(!pp.length) return null; const p=pick(pp,r); const tot=p.sessoes; return {proc:p.nome, total:tot, usadas:between(1,tot-1,r), valor:p.preco*tot*.85}; })() : null;
    PAC.push({id:"p"+i, nome, tel:`(85) 9${between(8100,9999,r)}-${pad(between(10,99,r))}${pad(between(10,99,r))}`, nasc, origem:pick(ORIG,r), desde, hist, ult, volta, pacote,
      fotos: between(2,8,r), termos: hist.filter(h=>procByNome(h.proc).termo).length,
      cor: pick(C.avatarCores,r), alergia: r()<.12 ? pick(["Dipirona","Lidocaína","Látex","Iodo"],r) : "",
      ticket: Math.round(hist.reduce((a,h)=>a+h.valor,0)) });
    if(PETSEG){ const x=PAC[PAC.length-1]; const gato = C.gatos!==false && r()<.14; const raca=pick(gato?RACAS.gato:RACAS.cao,r);
      Object.assign(x,{tutor:nome, nome:pet[0], sx:pet[1], especie:gato?"Gato":"Cão", raca, porte: gato?"P":(PORTE(r)[raca]||pick(["P","P","P","M"],r)), alergia: r()<.1 ? pick(["Shampoo com perfume","Frango (ração)","Clorexidina"],r) : "" });
      x.peso = ({P:between(3,9,r),M:between(10,22,r),G:between(23,38,r)})[x.porte]; x.hist.forEach(h=>h.valor=precoDe(procByNome(h.proc),x)); }
  }
  if(PETSEG) PAC.forEach(x=>{ x.ticket=Math.round(x.hist.reduce((a,h)=>a+h.valor,0)); });
})();
const pacById = id => PAC.find(p=>p.id===id);
/* ---------- Acompanhamento de pacientes (C.recursos.acompanhamento) ----------
   Junta numa fila só: pós-procedimento (1, 7 e 15 dias), retornos pela duração de cada procedimento,
   quem sumiu e aniversários. Cada item tem prazo, prioridade e mensagem pronta para o WhatsApp. */
const ACOMP = !!(C.recursos && C.recursos.acompanhamento);
if(ACOMP){ (function semearRecentes(){
  // garante pacientes com procedimento recente para o painel de pós ficar realista na demonstração
  const r=rng(C.slug+"acomp"); const dias=[1,1,2,7,7,8,15,15,0,3]; const pagos=PROC.filter(p=>p.preco>0);
  PAC.slice(0,dias.length).forEach((x,k)=>{ const pr=pick(pagos,r); const d=addD(TODAY,-dias[k]); if(d>=TODAY) return;
    x.hist.push({data:d, proc:pr.nome, prof:(pr.prof&&pr.prof.length?pr.prof[0]:PROF[0].nome), valor:pr.preco}); x.ult=x.hist[x.hist.length-1];
    x.volta = pr.retorno ? addD(d,pr.retorno) : null; x.ticket=Math.round(x.hist.reduce((a,h)=>a+h.valor,0)); });
  // retornos: procedimentos com duração (ex.: toxina ~6 meses) feitos há quase todo o ciclo
  const comRet=PROC.filter(p=>p.retorno>=90).sort((a,b)=>a.retorno-b.retorno);
  [-26,-18,-9,-4,0,6,15].forEach((off,k)=>{ const x=PAC[dias.length+k]; if(!x) return; const pr=comRet[k%Math.min(2,comRet.length)]||comRet[0]; if(!pr) return;
    const d=addD(TODAY, off-pr.retorno); x.hist=x.hist.filter(h=>h.data<d); x.hist.push({data:d, proc:pr.nome, prof:PROF[0].nome, valor:pr.preco}); x.ult=x.hist[x.hist.length-1]; x.volta=addD(d,pr.retorno); x.ticket=Math.round(x.hist.reduce((a,h)=>a+h.valor,0)); });
})(); }
const ACK="kria-acomp-"+C.slug;
const acFeitos = (()=>{ try{ const o=JSON.parse(localStorage.getItem(ACK)||"{}"); return o.dia===TODAY.toDateString()?o.k:{}; }catch(e){ return {}; } })();
const acSalvar = () => { try{ localStorage.setItem(ACK, JSON.stringify({dia:TODAY.toDateString(), k:acFeitos})); }catch(e){} };
const dd = d => Math.round((d-TODAY)/864e5);
const fmtDY = d => fmtD(d)+(d.getFullYear()!==TODAY.getFullYear()?"/"+String(d.getFullYear()).slice(2):"");
function acItens(){
  if(!ACOMP) return [];
  const out=[];
  PAC.forEach(p=>{
    const u=p.ult, pu=procByNome(u.proc)||{}; const desde=-dd(u.data);
    // pós-procedimento: 1, 7 e 15 dias
    [[1,"pos1","Pós de 24h"],[7,"pos7","Pós de 7 dias"],[15,"pos15","Pós de 15 dias"]].forEach(([n,k,l])=>{
      if(pu.preco>0 && desde>=n && desde<=n+2) out.push({p, k, tipo:"pos", titulo:l, motivo:`${u.proc} em ${fmtDY(u.data)}`, prazo:n-desde, urg: desde>n });
    });
    // retorno pela duração do procedimento
    const volta = pu.retorno ? addD(u.data, pu.retorno) : null;
    if(volta){ const d=dd(volta); if(d<=30 && d>=-75){ const ciclo=Math.min(1,Math.max(0,desde/pu.retorno));
      const dur = pu.retorno>=45 ? (Math.round(pu.retorno/30)===12?"1 ano":Math.round(pu.retorno/30)+" meses") : pu.retorno+" dias";
      out.push({p, k:"ret", tipo:"ret", titulo: d<0?"Retorno vencido":"Retorno chegando", motivo:`${u.proc} em ${fmtDY(u.data)} · efeito dura ~${dur}`, prazo:d, urg:d<=7, ciclo}); } }
    // sumidas: sem vir há mais de 6 meses e sem retorno pela frente
    if(desde>180 && !(volta && volta>TODAY)) out.push({p, k:"sum", tipo:"sum", titulo:"Sumida", motivo:`Última visita há ${Math.round(desde/30)} meses · ${u.proc}`, prazo:-(desde-180), urg:false});
    // aniversário nos próximos 7 dias
    const an=new Date(TODAY.getFullYear(), p.nasc.getMonth(), p.nasc.getDate()); const da=dd(an);
    if(da>=0 && da<=7) out.push({p, k:"aniv", tipo:"aniv", titulo: da===0?"Aniversário hoje":"Aniversário", motivo:`${pad(p.nasc.getDate())} de ${MES[p.nasc.getMonth()]}`, prazo:da, urg:da===0});
  });
  // em aberto: parcelas vencidas ou vencendo em até 3 dias
  FIN.receber.forEach((r,i)=>{ const d=dd(r.venc); if(d>3) return;
    out.push({p:r.pac, k:"deb"+i, tipo:"deb", titulo: d<0?"Em atraso":"Vence em breve", motivo:`${r.desc} · ${brl(r.valor)} · ${d<0?`venceu em ${fmtD(r.venc)}`:d===0?"vence hoje":`vence ${fmtD(r.venc)}`}`, prazo:d, urg:d<0, valor:r.valor}); });
  if(MSGA){ PAC.forEach(p=>{ const n=-dd(p.ult.data); if(p.hist.length===1&&n>=3&&n<=5) out.push({p,k:"goo",tipo:"pos",titulo:"Avaliação no Google",motivo:`Primeiro atendimento em ${fmtD(p.ult.data)}`,prazo:3-n,urg:false}); }); for(let i=out.length-1;i>=0;i--){ const x=out[i], k=x.tipo==="deb"?(x.prazo<0?"deb":"debv"):x.k; if(!msgOn(k)) out.splice(i,1); } }
  out.forEach(x=>{ x.id=x.p.id+"|"+x.k; x.feito=!!acFeitos[x.id]; x.pago=acFeitos[x.id]==="pago"; x.score=(x.urg?1000:0)+(x.tipo==="deb"?350:x.tipo==="pos"?300:x.tipo==="ret"?200:x.tipo==="aniv"?150:50)-Math.abs(x.prazo); });
  return out.sort((a,b)=>(a.feito-b.feito)||(b.score-a.score));
}
const AC_TAG = x => x.pago ? `<span class="tag ok">Pago</span>` : x.feito ? `<span class="tag ok">${x.tipo==="deb"?"Cobrado hoje":"Falado hoje"}</span>` : x.tipo==="deb" ? (x.prazo<0?`<span class="tag bd">${-x.prazo} dia${x.prazo===-1?"":"s"} em atraso</span>`:`<span class="tag wn">${x.prazo===0?"Vence hoje":`Vence em ${x.prazo} dias`}</span>`) : x.tipo==="ret" ? (x.prazo<0?`<span class="tag bd">Venceu há ${-x.prazo} dias</span>`:x.prazo<=7?`<span class="tag wn">${x.prazo===0?"Vence hoje":`Vence em ${x.prazo} dias`}</span>`:`<span class="tag pr">Em ${x.prazo} dias</span>`)
  : x.tipo==="pos" ? (x.urg?`<span class="tag bd">Atrasado ${-x.prazo}d</span>`:`<span class="tag wn">Hoje</span>`)
  : x.tipo==="aniv" ? `<span class="tag ${x.prazo===0?"wn":"pr"}">${x.prazo===0?"Hoje":`Em ${x.prazo} dias`}</span>` : `<span class="tag">Reativar</span>`;
const AC_ICO = {pos:"proc", ret:"agenda", sum:"pacientes", aniv:"gift", deb:"fin"};
function acLinha(x, compacto){
  const p=x.p;
  return `<div class="ac-li ${x.feito?"ac-ok":""} ${x.urg&&!x.feito?"ac-urg":""}">
    <span class="click" data-pac="${p.id}" style="cursor:pointer">${avatar(p,"sm")}</span>
    <div class="gr"><div class="t"><span class="click" data-pac="${p.id}" style="cursor:pointer">${esc(p.nome)}</span> <span class="ac-k ac-${x.tipo}">${ic(AC_ICO[x.tipo])}${esc(x.titulo)}</span></div>
      <div class="s">${esc(x.motivo)}</div>
      ${x.tipo==="ret"&&!compacto?`<div class="ac-ciclo" title="Quanto do efeito já passou"><span style="width:${Math.round(x.ciclo*100)}%"></span></div>`:""}</div>
    <div class="ac-act">${AC_TAG(x)}${C.recursos.copiarMsg&&!CELULAR?`<button class="btn xs" data-xcopy="ac-${x.k}|${p.id}" title="Copiar a mensagem pronta">${ic("copy")}Copiar</button>`:""}<button class="btn xs wa" data-wa="ac-${x.k}|${p.id}" title="Abrir o WhatsApp com a mensagem pronta">${ic("wa")}<span class="hm">WhatsApp</span></button>${compacto?"":x.tipo==="deb"?`<button class="btn xs" data-acpago="${x.id}">${x.pago?"Desfazer":"✓ Recebido"}</button>`:`<button class="btn xs" data-acok="${x.id}" title="${x.feito?"Desfazer":"Marcar como falado"}">${x.feito?"Desfazer":"✓ Falei"}</button>`}</div>
  </div>`;
}
function acResumo(){
  const L=acItens(); const ab=L.filter(x=>!x.feito);
  return {L, urg:ab.filter(x=>x.urg).length, pos:ab.filter(x=>x.tipo==="pos").length, ret:ab.filter(x=>x.tipo==="ret").length, sum:ab.filter(x=>x.tipo==="sum").length, aniv:ab.filter(x=>x.tipo==="aniv").length, feitos:L.filter(x=>x.feito).length, hoje:ab.filter(x=>x.urg||x.tipo==="pos"||x.tipo==="deb"||(x.tipo==="ret"&&x.prazo<=7)||(x.tipo==="aniv"&&x.prazo===0)).length,
    deb:ab.filter(x=>x.tipo==="deb").length, debV:ab.filter(x=>x.tipo==="deb").reduce((a,x)=>a+x.valor,0), debAt:ab.filter(x=>x.tipo==="deb"&&x.prazo<0).reduce((a,x)=>a+x.valor,0)};
}
function vAcomp(){
  const R=acResumo(); const f=S.acTab||"hoje";
  const filt={deb:x=>x.tipo==="deb", hoje:x=>!x.feito&&(x.urg||x.tipo==="pos"||x.tipo==="deb"||(x.tipo==="ret"&&x.prazo<=7)||(x.tipo==="aniv"&&x.prazo===0)), urg:x=>x.urg&&!x.feito, pos:x=>x.tipo==="pos", ret:x=>x.tipo==="ret", sum:x=>x.tipo==="sum", aniv:x=>x.tipo==="aniv", feitos:x=>x.feito};
  const list=R.L.filter(filt[f]);
  const chips=[["hoje","Para falar hoje",R.hoje],["urg","Urgentes",R.urg],["deb","Em aberto",R.deb],["pos","Pós-procedimento",R.pos],["ret","Retornos",R.ret],["sum","Sumidas",R.sum],["aniv","Aniversários",R.aniv],["feitos","Falados hoje",R.feitos]];
  return top("Acompanhamento", `Quem precisa de uma mensagem hoje: pós-procedimento, retornos e reativação · ${cap(DOW[TODAY.getDay()])}, ${TODAY.getDate()} de ${MES[TODAY.getMonth()]}`, `<button class="btn" data-v="rel">${ic("rel")}Mensagens automáticas</button>`) + onAviso() + patCards() + `
  <div class="g4">
    <div class="card kpi hl"><div class="l">Para falar hoje</div><div class="v num">${R.hoje}</div><div class="d"><b>${R.feitos}</b> já falados hoje</div></div>
    <div class="card kpi"><div class="l">Urgentes</div><div class="v num" style="color:${R.urg?"var(--bd)":"inherit"}">${R.urg}</div><div class="d">pós atrasado, retorno ou pagamento vencido</div></div>
    <div class="card kpi click" data-act-tab="deb" style="cursor:pointer"><div class="l">Em aberto</div><div class="v num" style="color:${R.debAt?"var(--bd)":"inherit"}">${brl0(R.debV)}</div><div class="d"><b>${R.deb}</b> pacientes · ${brl0(R.debAt)} em atraso</div></div>
    <div class="card kpi"><div class="l">Retornos em 30 dias</div><div class="v num">${R.ret}</div><div class="d">pela duração de cada procedimento</div></div>
  </div>
  <div class="chips" style="margin:6px 0 14px">${chips.map(([k,l,n])=>`<button class="chip ${f===k?"on":""}" data-act-tab="${k}">${l}<span class="ac-n">${n}</span></button>`).join("")}</div>
  <div class="card"><div class="cb ac-list">${list.map(x=>acLinha(x)).join("") || `<div class="empty">Nada por aqui. ${f==="hoje"?"Todas as pacientes de hoje já foram atendidas.":""}</div>`}</div></div>
  <div class="card" style="margin-top:18px"><div class="ch"><h3>Como o sistema decide quem chamar</h3></div><div class="cb ac-regras">
    <div><b>Pós-procedimento</b><span>Mensagem de cuidado 24 horas, 7 e 15 dias depois de cada procedimento.</span></div>
    <div><b>Retorno</b><span>Cada procedimento tem a sua duração (toxina ~6 meses, preenchimento ~1 ano). O lembrete começa 30 dias antes e fica urgente na última semana.</span></div>
    <div><b>Sumidas</b><span>Quem não vem há mais de 6 meses e não tem retorno marcado.</span></div>
    <div><b>Aniversário</b><span>Parabéns com um mimo da clínica na semana do aniversário.</span></div>
    <div><b>Em aberto</b><span>Parcelas vencidas e as que vencem nos próximos 3 dias, com mensagem de cobrança gentil e a chave Pix.</span></div>
  </div></div>`;
}
function acCard(){
  const R=acResumo(); const tops=R.L.filter(x=>!x.feito&&(x.urg||x.tipo==="pos")).slice(0,6);
  return `<div class="card ac-home" style="margin-bottom:18px"><div class="ch"><h3>Acompanhamento das pacientes</h3><button class="lk" data-v="acomp">Abrir painel completo</button></div>
    <div class="ac-mini"><div><b class="num">${R.hoje}</b><span>para falar hoje</span></div><div><b class="num" style="color:${R.urg?"var(--bd)":"inherit"}">${R.urg}</b><span>urgentes</span></div><div><b class="num" style="color:${R.debAt?"var(--bd)":"inherit"}">${brl0(R.debV)}</b><span>em aberto · ${R.deb} pacientes</span></div><div><b class="num">${R.ret}</b><span>retornos em 30 dias</span></div></div>
    <div class="cb ac-list">${tops.map(x=>acLinha(x,true)).join("")||`<div class="empty">Ninguém urgente hoje.</div>`}</div></div>`;
}
const ini = n => n.split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const avatar = (p,cls="") => `<span class="av ${cls} ${p.tutor?"pet":""}" style="background:${p.cor}">${esc(ini(p.nome))}</span>`;
const quem = p => first(p.tutor||p.nome);
const doPet = p => p.tutor ? ` d${p.sx} ${p.nome}` : "";
const subPac = p => p.tutor ? `${p.raca} · tutor${p.tutor&&NF.includes(first(p.tutor))?"a":""}: ${p.tutor}` : p.tel;
const nomeCurto = p => p.tutor ? p.nome : `${first(p.nome)} ${p.nome.split(" ").slice(-1)[0]}`;

/* agenda por dia, gerada sob demanda e guardada */
const AGENDA = {};
/* o que a equipe marcou na agenda (protótipo: salvo neste navegador) */
const DIAK="kria-dia-"+C.slug;
const DIA=(()=>{ try{ return JSON.parse(localStorage.getItem(DIAK))||{}; }catch(e){ return {}; } })();
["st","env","ret","pos"].forEach(k=>DIA[k]=DIA[k]||{}); DIA.fin=DIA.fin||[]; DIA.add=DIA.add||[];
const diaSalvar=()=>{ try{ localStorage.setItem(DIAK,JSON.stringify(DIA)); }catch(e){} };
function diaAgenda(d){
  const k=iso(d); if(AGENDA[k]) return AGENDA[k];
  const r=rng(C.slug+k); const list=[];
  const dow=d.getDay(); if(dow===0 && !C.domingo && k!==iso(TODAY)){ AGENDA[k]=list; return list; }
  const fim = dow===0 && C.domingo ? C.domingo*60 : (dow===6||dow===0) && k!==iso(TODAY) ? (C.sabadoAte||13)*60 : (C.fechaAs||19)*60;
  PROF.forEach((pr,pi)=>{
    if(pr.novo) return;
    let t=(C.abreAs||8)*60 + (pi%2?30:0);
    const proced = PROC.filter(p=>!p.prof || p.prof.includes(pr.nome));
    while(t < fim-30){
      if(r()>(C.ocupacao||.7)){ t+=30; continue; }
      if(t>=12*60 && t<13*60 && r()<.8){ t=13*60; continue; }
      const pool=proced.length?proced:PROC; const fq=x=>x.freq ?? (x.preco===0?1.5:x.preco>=4000?.5:x.preco>=2500?1:x.preco>=1000?2.2:4); const tw=pool.reduce((a,x)=>a+fq(x),0); let w=r()*tw, p=pool[0]; for(const x of pool){ w-=fq(x); if(w<=0){ p=x; break; } } const dur=Math.max(p.dur, C.minAg||0);
      if(t+dur>fim) break;
      const pac=pick(PAC.filter(x=>!x.novo),r);
      const ap={id:k+"-"+pi+"-"+t, dia:k, ini:t, fim:t+dur, prof:pr.nome, proc:p.nome, pac:pac.id, sala: C.salas ? pick(C.salas,r) : "", valor:precoDe(p,pac), taxi: C.recursos.taxi && r()<.28, origem:pick(["WhatsApp","Instagram","Agendamento online","Recepção"],r)};
      const isToday = k===iso(TODAY), past = d<TODAY || (isToday && ap.fim<=nowMin), cur = isToday && ap.ini<=nowMin && ap.fim>nowMin;
      ap.status = past ? (r()<.09?"faltou":"atendido") : cur ? "atendimento" : (r()<.72?"confirmado":"aguardando");
      list.push(ap); t+=dur + (r()<.4?15:0);
    }
  });
  if(C.recursos.posAtend){ DIA.add.filter(x=>x.dia===k).forEach(x=>list.push(Object.assign({},x))); list.forEach(x=>{ if(DIA.st[x.id]) x.status=DIA.st[x.id]; }); }
  list.sort((a,b)=>a.ini-b.ini); AGENDA[k]=list; return list;
}
const GN = C.termoPaciente.genero;
const ST = {atendido:{l:(PETSEG?"Pronto":"Atendid"+GN),c:"ok"}, faltou:{l:"Faltou",c:"bd"}, atendimento:{l:"Em atendimento",c:"pr"}, confirmado:{l:"Confirmad"+GN,c:"ok"}, aguardando:{l:"Aguardando confirmação",c:"wn"}};
const stTag = s => `<span class="tag ${ST[s].c}">${ST[s].l}</span>`;
const stDot = s => ({atendido:"var(--ok)",faltou:"var(--bd)",atendimento:"var(--primary)",confirmado:"var(--ok)",aguardando:"var(--wn)"})[s];

/* financeiro */
const FIN = (function(){
  const r=rng(C.slug+"fin"); const meses=[];
  const somaMes=(y,m,ate)=>{ let v=0,n=0; for(let d=1; d<=ate; d++){ const dd=new Date(y,m,d); diaAgenda(dd).forEach(a=>{ if(a.status!=="faltou" && a.valor>0 && (dd<TODAY || a.status==="atendido" || a.status==="atendimento")){ v+=a.valor; n++; } }); } return {v,n}; };
  const atual=somaMes(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate());
  const pm=new Date(TODAY.getFullYear(),TODAY.getMonth()-1,1); const ant=somaMes(pm.getFullYear(),pm.getMonth(),Math.min(TODAY.getDate(),new Date(pm.getFullYear(),pm.getMonth()+1,0).getDate()));
  const diasMes=new Date(TODAY.getFullYear(),TODAY.getMonth()+1,0).getDate();
  const cheio = atual.v/Math.max(1,TODAY.getDate())*diasMes;
  for(let i=5;i>=1;i--){ const d=new Date(TODAY.getFullYear(),TODAY.getMonth()-i,1); meses.push({d, v:Math.round(cheio*(0.78+r()*0.3)*(1-(i*0.02))/10)*10}); }
  meses.push({d:new Date(TODAY.getFullYear(),TODAY.getMonth(),1), v:atual.v});
  const cur=atual.v, prev=Math.max(1,ant.v);
  const formas=[["Pix",.44,"var(--primary)"],["Crédito parcelado",.33,"var(--accent)"],["Débito",.14,"var(--ink2)"],["Dinheiro",.09,"var(--line)"]].map(([l,p,c])=>({l,v:Math.round(cur*p),c}));
  const cnt={}; for(let d=1; d<=TODAY.getDate(); d++) diaAgenda(new Date(TODAY.getFullYear(),TODAY.getMonth(),d)).forEach(a=>{ if(a.status!=='faltou'&&a.valor>0){ cnt[a.proc]=(cnt[a.proc]||0)+1; } });
  const vm={}; for(let d=1; d<=TODAY.getDate(); d++) diaAgenda(new Date(TODAY.getFullYear(),TODAY.getMonth(),d)).forEach(a=>{ if(a.status!=='faltou'&&a.valor>0) vm[a.proc]=(vm[a.proc]||0)+a.valor; });
  const rank = PROC.filter(p=>p.preco>0).map(p=>({p, n:cnt[p.nome]||0})).map(x=>({...x, v:vm[x.p.nome]||0})).filter(x=>x.n).sort((a,b)=>b.v-a.v).slice(0,6);
  const receber=[]; if(C.planos){ PAC.filter(p=>p.pacote).slice(0,7).forEach(p=>receber.push({pac:p, desc:`${p.pacote.proc} · renovação mensal`, venc:addD(TODAY,between(-3,20,r)), valor:p.pacote.valor})); } else for(let i=0;i<7;i++){ const p=pick(PAC,r); const pr=pick(PROC,r); receber.push({pac:p, desc:`${pr.nome} · parcela ${between(2,5,r)}/${between(5,10,r)}`, venc:addD(TODAY,between(-6,20,r)), valor:Math.round(pr.preco/between(3,6,r))}); }
  if(ACOMP){ const rr=rng(C.slug+"deb"); const pagos=PROC.filter(p=>p.preco>500);
    [[-34,"Parcela 2/4 no boleto"],[-18,"Saldo do pacote"],[-9,"Parcela 3/6 no Pix"],[-4,"Parcela 1/3 no boleto"],[-1,"Sinal do procedimento"],[2,"Parcela 4/5 no boleto"]].forEach(([off,tipo],k)=>{
      const pc=PAC[30+k*3]; const pr=pick(pagos,rr); if(!pc||!pr) return; receber.push({pac:pc, desc:`${pr.nome} · ${tipo[0].toLowerCase()+tipo.slice(1)}`, venc:addD(TODAY,off), valor:Math.round(pr.preco/between(3,5,rr)/10)*10}); }); }
  receber.sort((a,b)=>a.venc-b.venc);
  const atend = atual.n;
  const mrr = PAC.filter(p=>p.pacote&&p.pacote.plano).reduce((a,p)=>a+p.pacote.valor,0), assin = PAC.filter(p=>p.pacote&&p.pacote.plano).length;
  return {meses, cur, prev, formas, rank, receber, atend, ticket: cur/Math.max(1,atend), mrr, assin};
})();

/* estoque */
const EST = C.estoque.map(e=>({...e, validade:addD(TODAY,e.vence)}));
/* Correções de estoque feitas na tela (protótipo: ficam salvas neste navegador). */
const ESK="kria-estq-"+C.slug;
const ESTED = (()=>{ try{ return JSON.parse(localStorage.getItem(ESK)||"{}"); }catch(e){ return {}; } })();
ESTED.itens=ESTED.itens||{}; ESTED.log=ESTED.log||[];
EST.forEach((e,i)=>{ e._i=i; const o=ESTED.itens[i]; if(!o) return; ["qtd","min","lote","custo"].forEach(k=>{ if(o[k]!=null) e[k]=o[k]; }); if(o.validade){ e.validade=new Date(o.validade+"T12:00:00"); e.vence=Math.round((e.validade-TODAY)/864e5); } });
const estSalvar=()=>{ try{ localStorage.setItem(ESK, JSON.stringify(ESTED)); }catch(e){} };
const isoD = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function estModal(i){
  const e=EST[i]; const gest=S.role==="gestor";
  modal(`<div class="mod-h"><div><h3>Editar produto</h3><div class="muted" style="margin-top:4px">${esc(e.item)}${e.cat?` · ${esc(e.cat)}`:""}</div></div><button class="x" data-close>×</button></div>
  <div class="mod-b"><div class="est-ed">
    <div class="f full"><label>Quantidade em estoque</label><div class="est-step"><button class="btn" data-estq="-1" type="button">−</button><input id="eQ" inputmode="numeric" value="${e.qtd}"><span class="muted">${esc(e.unid)}</span><button class="btn" data-estq="1" type="button">+</button></div><span class="muted" style="font-size:12px">Era ${e.qtd} ${esc(e.unid)} antes desta correção.</span></div>
    <div class="f"><label>Estoque mínimo</label><input id="eM" inputmode="numeric" value="${e.min}"></div>
    <div class="f"><label>Lote</label><input id="eL" value="${esc(e.lote||"")}"></div>
    <div class="f"><label>Validade</label><input id="eV" type="date" value="${isoD(e.validade)}"></div>
    ${gest?`<div class="f"><label>Custo por ${esc(e.unid)} (R$)</label><input id="eC" inputmode="decimal" value="${String(e.custo).replace(".",",")}"></div>`:""}
    <div class="f full"><label>Motivo da correção</label><select id="eR"><option>Contagem lançada errada</option><option>Uso não lançado no prontuário</option><option>Perda, quebra ou vencimento</option><option>Entrada não registrada</option><option>Outro</option></select></div>
  </div><div class="muted" style="font-size:12px;margin-top:10px">Toda correção fica registrada com quem fez, quando e o motivo.</div></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-estsave="${i}">Salvar correção</button></div>`);
}
function estSalvarModal(i){
  const e=EST[i]; const n=v=>Number(String(v||"").replace(/\./g,"").replace(",","."));
  const q=Math.max(0,Math.round(n($("#eQ").value))), m=Math.max(0,Math.round(n($("#eM").value))), l=$("#eL").value.trim(), v=$("#eV").value, c=$("#eC")?n($("#eC").value):e.custo;
  if(!Number.isFinite(q)||!Number.isFinite(m)) return toast("Confira os números");
  const mud=[]; if(q!==e.qtd) mud.push(`quantidade ${e.qtd} → ${q}`); if(m!==e.min) mud.push(`mínimo ${e.min} → ${m}`); if(l!==(e.lote||"")) mud.push(`lote ${e.lote||"—"} → ${l||"—"}`); if(v && v!==isoD(e.validade)) mud.push(`validade ${fmtD(e.validade)} → ${fmtD(new Date(v+"T12:00:00"))}`); if(Number.isFinite(c)&&c!==e.custo) mud.push(`custo ${brl(e.custo)} → ${brl(c)}`);
  if(!mud.length){ closeModal(); return toast("Nada mudou"); }
  e.qtd=q; e.min=m; e.lote=l; if(v){ e.validade=new Date(v+"T12:00:00"); e.vence=Math.round((e.validade-TODAY)/864e5); } if(Number.isFinite(c)) e.custo=c;
  ESTED.itens[i]={qtd:q,min:m,lote:l,validade:isoD(e.validade),custo:e.custo};
  ESTED.log.unshift({quando:new Date().toISOString(), quem:S.role==="gestor"?C.equipe[0].nome:"Recepção", item:e.item, mud:mud.join(" · "), motivo:$("#eR").value}); ESTED.log=ESTED.log.slice(0,30);
  estSalvar(); closeModal(); toast("Estoque corrigido"); render();
}
const estSit = e => e.qtd<=e.min ? "bd" : (e.vence<=45 ? "wn" : "ok");

/* leads */
const FUN_K=["novo","aval","prop","fechou"], FUNK="kria-funil-"+C.slug;
const LEADS = (function(){ const r=rng(C.slug+"leads"); const cols={novo:[],aval:[],prop:[],fechou:[]};
  const pp=PROC.filter(p=>p.destaque!==false);
  Object.keys(cols).forEach((k,ci)=>{ const n=[5,4,3,4][ci]; for(let i=0;i<n;i++){ const masc = C.publicoMasc && r()<C.publicoMasc; cols[k].push({nome:`${pick(masc?NM:NF,r)} ${pick(SN,r)}`+(PETSEG?` · ${pick(PETN,r)[0]}`:""), interesse:pick(pp,r).nome, origem:pick(["Instagram · direct","Instagram · anúncio","Indicação","Google"],r), quando:between(0,9,r), valor:pick(pp,r).preco}); } });
  return cols; })();
try{ const sv=JSON.parse(localStorage.getItem(FUNK)||"null"); if(sv && FUN_K.every(k=>Array.isArray(sv[k]))) FUN_K.forEach(k=>{ LEADS[k]=sv[k]; }); }catch(e){}
function moverLead(k,j,dir){ const ci=FUN_K.indexOf(k), ni=ci+dir; if(ni<0||ni>=FUN_K.length||!LEADS[k][j]) return; const [x]=LEADS[k].splice(j,1); x.quando=0; LEADS[FUN_K[ni]].unshift(x);
  try{ localStorage.setItem(FUNK, JSON.stringify(Object.fromEntries(FUN_K.map(c=>[c,LEADS[c]])))); }catch(e){}
  toast(`${x.nome.split(" ")[0]} → ${TX.funil[ni]}`); render(); }

/* ---------- estado ---------- */
const S = { logged:false, view:"hoje", dia:new Date(TODAY), agView:"dia", q:"", filtro:"todas", pac:null, pacTab:"resumo", book:{svc:null, dia:0, hora:null, ok:false}, finTab:"visao" };
/* ---------- perfis: gestor, recepção, profissional e cliente (pet: gestor, recepção e tutor) ---------- */
const ROLES = C.papeis || (PETSEG ? ["gestor","recepcao","cliente"] : ["gestor","recepcao","prof","cliente"]);
const PROFL = SEG==="barbearia" ? "Barbeiro" : "Profissional";
const ROLE_L = Object.assign({gestor:"Gestor", recepcao:"Recepção", prof:PROFL, cliente:PETSEG?"Tutor":(SEG==="estetica"?"Paciente":"Cliente")}, C.papelNomes||{});
const ROLE_S = {gestor:"Visão completa: agenda, financeiro, equipe, comissões, preços e produtos.", recepcao:"Agenda do dia, confirmações, chegadas, cadastro e vendas no balcão.", prof:"Sua agenda do dia, seus "+C.termoPaciente.plural.toLowerCase()+" e quanto você já produziu no mês.", cliente:PETSEG?"Os horários do seu pet, o banho ao vivo, a carteirinha de vacinas e o plano.":"Seus horários, seu "+TX.pacote.toLowerCase()+", seu histórico e novos agendamentos."};
S.role=null; S.profNome=null; S.loginRole="gestor"; S.preTab="serv"; S.preDraft=null;
const SSK="kria-est-"+C.slug;
try{ const v=sessionStorage.getItem(SSK); if(v==="1"){ S.logged=true; S.role="gestor"; } else if(v){ const o=JSON.parse(v); if(o&&ROLES.includes(o.role)){ S.logged=true; S.role=o.role; S.profNome=o.prof||null; } } const vw=sessionStorage.getItem("kria-v-"+C.slug); if(vw){ S.view=vw; sessionStorage.removeItem("kria-v-"+C.slug); } }catch(e){}
const HROLE={"#gestor":"gestor","#recepcao":"recepcao","#profissional":"prof","#barbeiro":"prof","#cliente":"cliente","#paciente":"cliente","#tutor":"cliente"};
const hashRole=()=>{ const r=HROLE[location.hash]; if(r && ROLES.includes(r)){ S.loginRole=r; if(S.logged && S.role!==r){ S.logged=false; } } };
hashRole();
const meProf = () => PROF.find(e=>e.nome===S.profNome) || PROF[0];
const ROLE_HOME = {gestor:"hoje", recepcao:ACOMP?"acomp":"hoje", prof:"minha", cliente:"portal"};
function navFor(){
  if(S.role==="recepcao") return NAV.filter(n=>["acomp","hoje","agenda","pacientes","caixa","loja","estoque","rel","promo"].includes(n[0])).sort((a,b)=>(a[0]==="acomp"?-1:0)-(b[0]==="acomp"?-1:0));
  if(S.role==="prof") return [["minha","Minha agenda","agenda"],["pacientes","Meus "+C.termoPaciente.plural.toLowerCase(),PETSEG?"pata":"pacientes"],["producao","Minha produção","fin"]];
  return NAV.concat([["precos","Preços e produtos","doc"]], C.recursos.gestao?[["mais","Mais","grid"]]:[]);
}

/* ---------- desenho: rosto e corpo ---------- */
const FACE = `<svg class="base" viewBox="0 0 300 380" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="color:var(--ink2)">
 <path d="M150 22C92 22 62 78 62 150c0 74 30 140 88 172 58-32 88-98 88-172 0-72-30-128-88-128z"/>
 <path d="M62 150c-12 0-16 12-13 26 3 16 9 26 18 27M238 150c12 0 16 12 13 26-3 16-9 26-18 27" opacity=".7"/>
 <path d="M90 137c14-11 31-12 45-5M165 132c14-7 31-6 45 5" stroke-width="2"/>
 <path d="M96 162c10 7 25 7 35 0M169 162c10 7 25 7 35 0"/>
 <path d="M152 150c-2 18-6 36-10 50 5 6 14 7 20 2" opacity=".85"/>
 <path d="M121 251c10-8 20-11 29-6 9-5 19-2 29 6-10 3-20 4-29 3-9 1-19 0-29-3z"/>
 <path d="M121 251c9 13 19 19 29 19s20-6 29-19" opacity=".8"/>
 <path d="M114 322c-2 18-2 36 0 52M186 322c2 18 2 36 0 52" opacity=".5"/>
 <path d="M104 92c20-14 72-14 92 0" opacity=".25" stroke-dasharray="3 4"/>
</svg>`;
const BODY = `<svg class="base" viewBox="0 0 300 400" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="color:var(--ink2)">
 <path d="M126 20c-4 14-4 26 0 34M174 20c4 14 4 26 0 34" opacity=".5"/>
 <path d="M126 54c-26 6-46 14-54 26-6 30-4 62 4 92 4 18 8 30 10 46M174 54c26 6 46 14 54 26 6 30 4 62-4 92-4 18-8 30-10 46"/>
 <path d="M86 218c-6 26-8 54-2 84 6 32 22 62 40 82M214 218c6 26 8 54 2 84-6 32-22 62-40 82"/>
 <path d="M106 112c10 12 26 18 44 18s34-6 44-18" opacity=".5"/>
 <circle cx="150" cy="200" r="2.4"/>
 <path d="M124 384c8-10 18-14 26-14s18 4 26 14" opacity=".35"/>
 <path d="M150 140v120" opacity=".18" stroke-dasharray="3 5"/>
</svg>`;
const FACE_PTS = [
  {x:50,y:24,t:"tox",n:"Frontal",u:4},{x:38,y:26,t:"tox",n:"Frontal",u:4},{x:62,y:26,t:"tox",n:"Frontal",u:4},
  {x:50,y:37,t:"tox",n:"Prócero",u:6},{x:43,y:34.5,t:"tox",n:"Corrugador",u:8},{x:57,y:34.5,t:"tox",n:"Corrugador",u:8},
  {x:23,y:41,t:"tox",n:"Pés de galinha",u:6},{x:77,y:41,t:"tox",n:"Pés de galinha",u:6},
  {x:33,y:51,t:"ah",n:"Malar",u:"0,5 ml"},{x:67,y:51,t:"ah",n:"Malar",u:"0,5 ml"},
  {x:39,y:60,t:"ah",n:"Sulco",u:"0,3 ml"},{x:61,y:60,t:"ah",n:"Sulco",u:"0,3 ml"},
  {x:50,y:66,t:"ah",n:"Lábios",u:"1 ml"},{x:50,y:78.5,t:"ah",n:"Mento",u:"0,5 ml"},
  {x:30,y:72,t:"ah",n:"Mandíbula",u:"1 ml"},{x:70,y:72,t:"ah",n:"Mandíbula",u:"1 ml"},
];
const BODY_ZONES = [
  {x:50,y:38,n:"Abdômen superior"},{x:50,y:52,n:"Abdômen inferior"},{x:27,y:50,n:"Flanco D"},{x:73,y:50,n:"Flanco E"},
  {x:30,y:68,n:"Culote D"},{x:70,y:68,n:"Culote E"},{x:40,y:82,n:"Coxa interna"},{x:22,y:26,n:"Braço"},
];

/* ---------- render principal ---------- */
const NAV = [["hoje","Hoje","hoje"],["agenda","Agenda","agenda"],["pacientes",C.termoPaciente.plural,PETSEG?"pata":"pacientes"],["proc",TX.procPl,C.iconeServ||(SEG==="estetica"?"proc":"tesoura")],["fin","Financeiro","fin"],["estoque","Estoque","estoque"],["rel","Relacionamento","rel"]];
if(C.recursos.loja) NAV.splice(6,0,["loja","Loja","loja"]);
if(ACOMP) NAV.splice(1,0,["acomp","Acompanhamento","rel"]);
if(C.recursos.promocoes) NAV.push(["promo","Promoções","promo"]);
if(C.recursos.gestao){ const fi=NAV.findIndex(n=>n[0]==="fin"); NAV.splice(fi+1,0,["caixa","Caixa do dia","cash"],["clube",C.clubeNome||"Assinaturas","star"],["ind","Indicadores","chart"]); }
const MNAV = C.recursos.gestao ? ["hoje","agenda","pacientes","fin","mais"] : ACOMP ? ["hoje","acomp","agenda","pacientes","fin"] : ["hoje","agenda","pacientes","fin","rel"];

const PUB=()=>location.hash.startsWith("#agendar");
function render(){
  if(C.assistente) setTimeout(flRender,0);
  if(PUB()) return renderBooking();
  if(!S.logged) return renderLogin();
  if(S.view==="online") return renderBooking();
  if(S.role==="cliente") return renderCliente();
  const NV=navFor(); if(!NV.some(n=>n[0]===S.view) && !(S.view==="paciente")) S.view=ROLE_HOME[S.role]||"hoje";
  const root=$("#root");
  if(!root.querySelector(".app")) root.innerHTML = `<div class="app"><aside class="side" id="side"></aside><main id="main"></main></div><nav class="mbar" id="mbar"></nav>`;
  const alertas = EST.filter(e=>estSit(e)!=="ok").length;
  const pend = diaAgenda(TODAY).filter(a=>a.status==="aguardando").length;
  const bd = k => k==="estoque"&&alertas ? `<span class="bd">${alertas}</span>` : k==="agenda"&&(pend+onNovos().filter(a=>a.dia!==iso(TODAY)).length) ? `<span class="bd">${pend+onNovos().filter(a=>a.dia!==iso(TODAY)).length}</span>` : "";
  const me = S.role==="prof" ? meProf() : S.role==="recepcao" ? {nome:"Recepção", funcao:C.loginDemo} : {nome:C.equipe[0].nome, funcao:ROLE_L.gestor+" · "+C.equipe[0].funcao};
  $("#side").innerHTML = `<div class="logo">${C.logo(C.lateral!=="clara")}</div>
    <div class="pp-role">Perfil: <b>${esc(ROLE_L[S.role])}</b><button data-act="sair">Trocar</button></div>
    ${NV.filter(n=>n[0]!=="mais").map(([k,l,i])=>`<button class="nav ${S.view===k||(k==="pacientes"&&S.view==="paciente")?"on":""}" data-v="${k}">${ic(i)}${esc(l)}${bd(k)}</button>`).join("")}
    ${S.role==="prof"?"":`<div class="navsec">Para ${esc(C.termoPaciente.plural.toLowerCase())}</div>
    <button class="nav" data-v="online">${ic("online")}Agendamento online</button>`}
    <div class="side-kria">Protótipo por <b>Kria</b></div><div class="side-foot"><span class="av" style="background:color-mix(in srgb,var(--side-ink) 18%,transparent);color:var(--side-ink)">${esc(ini(me.nome))}</span><div class="who">${esc(me.nome)}<small>${esc(me.funcao)}</small></div><button class="btn g s" data-act="sair" title="Sair / trocar perfil" style="margin-left:auto;color:inherit;padding:6px">${ic("out")}</button></div>`;
  const MN = S.role==="gestor" ? MNAV.map(k=>NV.find(x=>x[0]===k)).filter(Boolean) : NV.slice(0,5);
  $("#mbar").innerHTML = MN.map(n=>{ const k=n[0]; return `<button class="nav ${S.view===k||(k==="pacientes"&&S.view==="paciente")?"on":""}" data-v="${k}">${ic(n[2])}${esc(n[1])}</button>`; }).join("");
  const V = {acomp:vAcomp, hoje:vHoje, agenda:vAgenda, pacientes:vPacientes, paciente:vPaciente, proc:vProc, fin:vFin, estoque:vEstoque, rel:vRel, loja:vLoja, caixa:vCaixa, clube:vClube, ind:vInd, mais:vMais, minha:vMinha, producao:vProducao, precos:vPrecos, promo:vPromo};
  const mtop = `<div class="mtop"><div style="max-width:55%">${C.logo(false,true)}</div><div style="display:flex;gap:6px;align-items:center"><span class="tag pr">${esc(ROLE_L[S.role])}</span>${C.recursos.promocoes&&S.role!=="prof"?`<button class="btn s" data-v="promo" title="Promoções" aria-label="Promoções">${ic("promo")}</button>`:""}${S.role==="gestor"?`<button class="btn s" data-v="precos" title="Preços e produtos">${ic("doc")}</button>`:""}<button class="btn s" data-act="sair" title="Trocar perfil">${ic("out")}</button></div></div>`;
  $("#main").innerHTML = mtop + (V[S.view]||vHoje)();
  if(S.view==="agenda") requestAnimationFrame(scrollAgenda);
}
const top = (t,s,a="") => `<div class="top"><div><h1>${t}</h1><div class="sub">${s}</div></div><div class="act">${a}</div></div>`;
const novoBtn = `<button class="btn p" data-act="novo">${ic("plus",2)}Novo agendamento</button>`;

/* ---------- HOJE ---------- */
function vHoje(){
  const h=NOW.getHours(); const saud = h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
  const ag=diaAgenda(TODAY);
  const fat = ag.filter(a=>a.status==="atendido"||a.status==="atendimento").reduce((a,x)=>a+x.valor,0);
  const prev = ag.filter(a=>a.status!=="faltou").reduce((a,x)=>a+x.valor,0);
  const conf = ag.filter(a=>a.status==="confirmado"||a.status==="atendido"||a.status==="atendimento").length;
  const retornos = PAC.filter(p=>p.volta && p.volta<=addD(TODAY,21) && p.volta>=addD(TODAY,-40)).sort((a,b)=>Math.abs(a.volta-TODAY)-Math.abs(b.volta-TODAY)).slice(0,4);
  const aniv = PAC.filter(p=>p.nasc.getMonth()===TODAY.getMonth() && p.nasc.getDate()>=TODAY.getDate()).sort((a,b)=>a.nasc.getDate()-b.nasc.getDate()).slice(0,4);
  const est = EST.filter(e=>estSit(e)!=="ok").slice(0,4);
  const prox = ag.filter(a=>a.status!=="atendido"&&a.status!=="faltou").slice(0,8);
  const me=first(C.equipe[0].nome.replace(/^(Dra?\.)\s*/,"$1 "));
  return top(S.role==="recepcao"?`${saud}, recepção`:`${saud}, ${esc(C.saudacao||me)}`, `${cap(DOW[TODAY.getDay()])}, ${TODAY.getDate()} de ${MES[TODAY.getMonth()]} · ${ag.length} ${PETSEG?"pets na agenda":"atendimentos na agenda"}`, novoBtn) + (ACOMP && S.role==="gestor" ? acCard() : "") + (S.role==="recepcao" ? onAviso()+patCards() : S.role==="gestor" ? onAviso() : "") + `
  <div class="g4">
    <div class="card kpi hl"><div class="l">Faturado hoje</div><div class="v num">${brl0(fat)}</div><div class="d">previsto até o fim do dia <b>${brl0(prev)}</b></div></div>
    <div class="card kpi"><div class="l">Atendimentos</div><div class="v num">${ag.length}</div><div class="d">${C.recursos.taxi?`<b>${ag.filter(a=>a.taxi).length}</b> com táxi dog · `:`<b>${conf}</b> confirmados · `}${ag.filter(a=>a.status==="aguardando").length} aguardando</div></div>
    ${S.role==="recepcao"?`<div class="card kpi"><div class="l">Para confirmar</div><div class="v num" style="color:${ag.filter(a=>a.status==="aguardando").length?"var(--wn)":"inherit"}">${ag.filter(a=>a.status==="aguardando").length}</div><div class="d">clique no horário e confirme pelo WhatsApp</div></div>`:`<div class="card kpi"><div class="l">Faturamento do mês</div><div class="v num">${brl0(FIN.cur)}</div><div class="d"><b>${pct(FIN.cur,FIN.prev)}</b> vs. mês passado</div></div>`}
    ${C.planos?`<div class="card kpi"><div class="l">${esc(TX.comPacote)}</div><div class="v num">${FIN.assin}</div><div class="d"><b>${brl0(FIN.mrr)}</b> garantidos por mês</div></div>`:`<div class="card kpi"><div class="l">Ticket médio</div><div class="v num">${brl0(FIN.ticket)}</div><div class="d">${FIN.atend} atendimentos no mês</div></div>`}
  </div>
  <div class="g2">
    <div class="card"><div class="ch"><h3>Agenda de hoje</h3><button class="lk" data-v="agenda">Ver agenda completa</button></div>
      <div class="cb tl">${prox.length? prox.map(a=>{ const p=pacById(a.pac); const pr=procByNome(a.proc); const now=a.status==="atendimento";
        return `<div class="tl-i ${now?"now":""}" data-ap="${a.id}" style="--c:${pc(pr)}"><div class="h">${hm(a.ini)}<small>${a.fim-a.ini} min</small></div><div class="bar"><div class="t">${esc(p.nome)}</div><div class="s">${p.tutor?`${esc(p.raca)} · `:""}${esc(a.proc)} · ${esc(first(a.prof))}${a.sala?` · ${esc(a.sala)}`:""}</div></div><div style="display:flex;gap:6px;align-items:center">${a.taxi?`<span class="tag" title="Táxi dog">${ic("carro")}</span>`:""}${stTag(a.status)}</div></div>`; }).join("") : `<div class="empty">Nenhum atendimento restante hoje.</div>`}</div></div>
    <div style="display:flex;flex-direction:column;gap:18px">
      <div class="card"><div class="ch"><h3>${esc(TX.retornos)}</h3><button class="lk" data-v="rel">Ver todos</button></div><div class="cb">
        ${retornos.map(p=>{ const d=Math.round((p.volta-TODAY)/864e5); return `<div class="li click" data-pac="${p.id}">${avatar(p,"sm")}<div class="gr"><div class="t">${esc(p.nome)}${p.tutor?` <span class="muted" style="font-weight:400">· ${esc(first(p.tutor))}</span>`:""}</div><div class="s">${esc(p.ult.proc)} em ${fmtD(p.ult.data)}</div></div><span class="tag ${d<0?"wn":"pr"}">${d<0?`há ${-d} dias`:d===0?"hoje":`em ${d} dias`}</span></div>`; }).join("") || `<div class="empty">Ninguém para chamar esta semana.</div>`}
      </div></div>
      <div class="card"><div class="ch"><h3>Atenção no estoque</h3><button class="lk" data-v="estoque">Estoque</button></div><div class="cb">
        ${est.map(e=>`<div class="li"><div class="gr"><div class="t">${esc(e.item)}</div><div class="s">Lote ${esc(e.lote)} · vence ${fmtDL(e.validade)}</div></div><span class="tag ${estSit(e)}">${e.qtd<=e.min?`${e.qtd} ${e.unid}`:`vence em ${e.vence} dias`}</span></div>`).join("") || `<div class="empty">Tudo em ordem.</div>`}
      </div></div>
    </div>
  </div>
  <div class="g2e">
    <div class="card"><div class="ch"><h3>${PETSEG?"Pets aniversariantes":"Aniversariantes do mês"}</h3></div><div class="cb">${aniv.map(p=>`<div class="li click" data-pac="${p.id}">${avatar(p,"sm")}<div class="gr"><div class="t">${esc(p.nome)}</div><div class="s">${pad(p.nasc.getDate())} de ${MES[p.nasc.getMonth()]}</div></div><button class="btn xs" data-wa="aniv|${p.id}">${ic("gift")}Parabenizar</button></div>`).join("") || `<div class="empty">Sem aniversários pela frente este mês.</div>`}</div></div>
    <div class="card"><div class="ch"><h3>Novos contatos</h3><button class="lk" data-v="rel">Funil</button></div><div class="cb">${LEADS.novo.slice(0,4).map(l=>`<div class="li"><span class="av sm" style="background:var(--accent);color:var(--on-accent)">${esc(ini(l.nome))}</span><div class="gr"><div class="t">${esc(l.nome)}</div><div class="s">${esc(l.interesse)} · ${esc(l.origem)}</div></div><span class="muted" style="font-size:12px">${l.quando===0?"hoje":`há ${l.quando}d`}</span></div>`).join("")}</div></div>
  </div>`;
}

/* ---------- AGENDA ---------- */
function vAgenda(){
  const d=S.dia; const ag=diaAgenda(d); const isT=iso(d)===iso(TODAY);
  const slot = 56, H0=(C.abreAs||8), H1=(C.fechaAs||19);
  const hours=[]; for(let h=H0;h<H1;h++) hours.push(h);
  const cols = PROF.map(pr=>{ const aps=ag.filter(a=>a.prof===pr.nome);
    return `<div class="ag-col" style="height:${(H1-H0)*slot}px">${aps.map(a=>{ const p=pacById(a.pac); const pr_=procByNome(a.proc); const top_=(a.ini-H0*60)/60*slot, h_=(a.fim-a.ini)/60*slot-3;
      return `<div class="ap ${a.status==="faltou"?"faltou":""}" data-ap="${a.id}" style="--c:${pc(pr_)};top:${top_}px;height:${h_}px"><span class="st" style="background:${stDot(a.status)}"></span><div class="t">${hm(a.ini)} ${esc(nomeCurto(p))}${a.taxi?" 🚗":""}</div>${h_>34?`<div class="s">${esc(a.proc)}${p.tutor?` · ${esc(p.porte)}`:""}</div>`:""}${h_>58&&a.sala?`<div class="s">${esc(a.sala)}</div>`:""}</div>`; }).join("")}
      ${isT && nowMin>H0*60 && nowMin<H1*60 ? `<div class="nowline" style="top:${(nowMin-H0*60)/60*slot}px"></div>`:""}</div>`; });
  const tot=ag.reduce((a,x)=>a+(x.status==="faltou"?0:x.valor),0);
  return top("Agenda", `${ag.length} ${PETSEG?"pets":"atendimentos"} · ${brl0(tot)} previstos`, novoBtn) + onAviso() + `
  <div class="ag-tools"><button class="btn s" data-dia="-1">${ic("left")}</button><button class="btn s" data-dia="0">Hoje</button><button class="btn s" data-dia="1">${ic("right")}</button>
    <div class="day">${cap(DOW[d.getDay()])}, ${d.getDate()} de ${MES[d.getMonth()]}</div>
    <span style="flex:1"></span><div class="legend" style="margin:0">${C.categorias.map(c=>`<span><i style="background:${c.cor}"></i>${esc(c.l)}</span>`).join("")}</div></div>
  ${d.getDay()===0 && !C.domingo && iso(d)!==iso(TODAY) ? `<div class="card"><div class="empty" style="padding:60px 0">${esc(TX.fechado)}</div></div>` :
  `<div class="ag" id="ag" style="grid-template-columns:56px repeat(${PROF.length},minmax(170px,1fr));max-height:calc(100vh - 210px)">
    <div class="ag-head" style="min-width:0;border-left:0"></div>${PROF.map(pr=>`<div class="ag-head"><span class="av sm" style="background:${pr.cor}">${esc(ini(pr.nome))}</span><div><div class="t">${esc(pr.nome)}</div><div class="s">${esc(pr.funcao)}</div></div></div>`).join("")}
    <div class="ag-hours">${hours.map(h=>`<div>${pad(h)}:00</div>`).join("")}</div>${cols.join("")}
  </div>`}
  <div class="legend"><span><i style="background:var(--ok)"></i>${ST.confirmado.l} / ${ST.atendido.l.toLowerCase()}</span><span><i style="background:var(--wn)"></i>Aguardando confirmação</span><span><i style="background:var(--primary)"></i>${ST.atendimento.l}</span>${C.recursos.taxi?"<span>🚗 Táxi dog</span>":""}<span><i style="background:var(--bd)"></i>Faltou</span></div>`;
}
function scrollAgenda(){ const el=$("#ag"); if(!el) return; if(iso(S.dia)===iso(TODAY)){ const y=(nowMin-(C.abreAs||8)*60)/60*56-120; el.scrollTop=Math.max(0,y); } }

function apModal(id){
  const a=Object.values(AGENDA).flat().find(x=>x.id===id); if(!a) return;
  const p=pacById(a.pac); const pr=procByNome(a.proc);
  const msg=`Olá, ${quem(p)}! Aqui é da ${C.nome}. Passando para confirmar ${p.tutor?`o horário${doPet(p)}`:"seu horário"} de ${a.proc} ${iso(new Date(a.dia+"T12:00"))===iso(TODAY)?"hoje":"no dia "+fmtD(new Date(a.dia+"T12:00"))} às ${hm(a.ini)}. Podemos confirmar?`;
  modal(`<div class="mod-h"><div><div class="tag" style="background:color-mix(in srgb,${pc(pr)} 15%,transparent);color:${pc(pr)}"><i style="background:${pc(pr)}"></i>${esc(CAT[pr.cat].l)}</div><h3 style="margin-top:10px">${esc(a.proc)}</h3><div class="muted" style="margin-top:4px">${fmtD(new Date(a.dia+"T12:00"))} · ${hm(a.ini)}–${hm(a.fim)} · ${esc(a.prof)}${a.sala?` · ${esc(a.sala)}`:""}</div></div><button class="x" data-close>×</button></div>
   <div class="mod-b">
     <div class="li click" data-pac="${p.id}" style="margin:0 -10px">${avatar(p)}<div class="gr"><div class="t">${esc(p.nome)}</div><div class="s">${p.tutor?`${esc(p.raca)} · porte ${p.porte} · tutor: ${esc(p.tutor)}`:`${esc(p.tel)} · ${C.termoPaciente.singular.toLowerCase()} desde ${p.desde.getFullYear()}`}</div></div><span class="muted">${ic("right")}</span></div>
     ${p.alergia?`<div class="tag bd" style="margin-top:10px">Alergia: ${esc(p.alergia)}</div>`:""}
     <div class="qa" style="margin-top:12px"><div><dt>Situação</dt><dd>${stTag(a.status)}</dd></div><div><dt>Valor</dt><dd class="num">${brl(a.valor)}</dd></div><div><dt>Agendado por</dt><dd>${esc(a.origem)}</dd></div><div><dt>${esc(TX.pacote)}</dt><dd>${p.pacote&&p.pacote.plano?`${esc(p.pacote.proc)} · usou ${p.pacote.usadas} de ${p.pacote.total}`:p.pacote&&p.pacote.proc===a.proc?`Sessão ${p.pacote.usadas+1} de ${p.pacote.total}`:"Avulso"}</dd></div>${a.taxi?`<div><dt>Táxi dog</dt><dd>Buscar às ${hm(a.ini-30)} · levar de volta ~${hm(a.fim+20)}</dd></div>`:""}</div>
     ${a.status==="aguardando"?`<div class="msg" style="margin-top:16px"><div style="font-size:12px;font-weight:600" class="muted">Mensagem de confirmação</div><div class="bubble" ${C.recursos.copiarMsg?'contenteditable="true"':""}>${esc(msg)}</div>${C.recursos.copiarMsg?`<div class="msg-b">${btnsMsg("conf",p.id)}</div>`:""}</div>`:""}
   </div>
   <div class="mod-f">${a.status==="aguardando"?`<button class="btn" data-confirm="${a.id}">${C.recursos.copiarMsg?`${ic("check",2)}Ela confirmou`:`${ic("wa")}Confirmar pelo WhatsApp`}</button>`:""}${a.status==="confirmado"||a.status==="aguardando"?`<button class="btn p" data-start="${a.id}">${PETSEG?"Recebi o pet":SEG==="estetica"?"Iniciar atendimento":"Abrir comanda"}</button>`:`<button class="btn ${PAT&&a.status==="atendimento"?"":"p"}" data-pac="${p.id}">Abrir ${esc(TX.ficha)}</button>${PAT&&a.status==="atendimento"?`<button class="btn p" data-yfim="${a.id}">${ic("check",2)}Finalizar atendimento</button>`:""}`}</div>`);
}

function novoModal(){
  const pros=PROC.map(p=>`<option>${esc(p.nome)}</option>`).join("");
  modal(`<div class="mod-h"><h3>Novo agendamento</h3><button class="x" data-close>×</button></div>
  <div class="mod-b"><div class="fld"><label>${esc(C.termoPaciente.singular)}</label>${BUSCA?`<div class="bp"><div class="search">${ic("search")}<input id="nPacQ" role="combobox" aria-expanded="false" aria-controls="nPacL" aria-label="Buscar ${esc(C.termoPaciente.singular.toLowerCase())}" autocomplete="off" placeholder="Buscar por nome ou telefone"></div><input type="hidden" id="nPac"><div class="bp-l" id="nPacL" role="listbox" hidden></div></div>`:`<select id="nPac">${PAC.slice().sort((a,b)=>a.nome.localeCompare(b.nome)).map(p=>`<option value="${p.id}">${esc(p.nome)}${p.tutor?` (${esc(first(p.tutor))})`:""}</option>`).join("")}</select>`}</div>
   <div class="fld"><label>${esc(TX.procSg)}</label><select id="nProc">${pros}</select></div>
   <div class="qa" style="gap:0 14px;grid-template-columns:1fr 1fr 1fr"><div class="fld" style="border:0;padding:0"><label>Profissional</label><select id="nProf">${PROF.map(p=>`<option>${esc(p.nome)}</option>`).join("")}</select></div>
   <div class="fld" style="border:0;padding:0"><label>Data</label><input id="nDia" type="date" value="${iso(S.dia)}"></div><div class="fld" style="border:0;padding:0"><label>Horário</label><input id="nHora" type="time" value="${pad(Math.min(18,Math.max(8,NOW.getHours()+1)))}:00" step="900"></div></div>
   ${C.recursos.taxi?`<label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:6px"><input type="checkbox"> Táxi dog (buscar e levar)</label>`:""}<label style="display:flex;gap:8px;align-items:center;font-size:13px;margin-top:6px"><input type="checkbox" checked> Enviar confirmação automática pelo WhatsApp</label></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-act="salvarAg">Agendar</button></div>`);
  if(BUSCA) setTimeout(()=>{ const q=$("#nPacQ"); if(q&&!$("#nPac").value) q.focus(); },0);
}

/* ---------- PACIENTES ---------- */
function vPacientes(){
  const q=S.q.toLowerCase(); const f=S.filtro;
  const MEUS = S.role==="prof" ? PAC.filter(p=>p.hist.some(h=>h.prof===meProf().nome) || diaAgenda(TODAY).some(a=>a.pac===p.id&&a.prof===meProf().nome)) : PAC;
  let list=MEUS.filter(p=>!q||p.nome.toLowerCase().includes(q)||p.tel.includes(q)||(p.tutor||"").toLowerCase().includes(q));
  if(f==="pacote") list=list.filter(p=>p.pacote);
  if(f==="retorno") list=list.filter(p=>p.volta&&p.volta<=addD(TODAY,15));
  if(C.recursos.etiquetas&&S.etq) list=list.filter(p=>etqDe(p).includes(S.etq));
  if(f==="aniv") list=list.filter(p=>!p.semNasc&&p.nasc.getMonth()===TODAY.getMonth());
  list.sort((a,b)=>b.ult.data-a.ult.data);
  const T=C.termoPaciente;
  if(S.role==="prof") return top("Meus "+T.plural.toLowerCase(), `${MEUS.length} ${T.plural.toLowerCase()} já atendid${T.genero}s por você`, "") + pacTabela(list,T,f);
  return top(T.plural, `${PAC.length} ${T.plural.toLowerCase()} cadastrad${T.genero}s · ${PAC.filter(p=>p.pacote).length} ${C.planos?"com "+TX.pacote.toLowerCase()+" ativo":"com pacote ativo"}`, `<button class="btn p" data-act="novaPac">${ic("plus",2)}Nov${T.genero} ${T.singular.toLowerCase()}</button>`) + pacTabela(list,T,f);
}
function pacTabela(list,T,f){
  return `
  <div class="toolbar"><div class="search">${ic("search")}<input id="q" placeholder="${PETSEG?"Buscar pelo nome do pet ou do tutor":"Buscar por nome ou telefone"}" value="${esc(S.q)}"></div>
   <div class="chips">${[["todas",T.genero==="o"?"Todos":"Todas"],["pacote",TX.comPacote],["retorno",PETSEG?"Banho vencendo":"Retorno próximo"],["aniv","Aniversariantes"]].map(([k,l])=>`<button class="chip ${f===k?"on":""}" data-f="${k}">${l}</button>`).join("")}</div></div>
  ${C.recursos.etiquetas?`<div class="etq-f"><span>Etiquetas</span><div class="chips">${etqTodas().map(n=>[n,etqCont(n)]).filter(x=>x[1]||x[0]===S.etq).map(([n,q])=>`<button class="chip ${S.etq===n?"on":""}" data-xfetq="${esc(n)}">${esc(n)}<span class="ac-n">${q}</span></button>`).join("")}</div>${S.etq&&C.recursos.promocoes&&S.role!=="prof"?`<button class="btn s" data-xnova="livre">${ic("promo")}Criar promoção para ${esc(S.etq)}</button>`:""}</div>`:""}
  <div class="card tw"><table class="tbl"><thead><tr><th>${esc(T.singular)}</th><th class="hm">${SEG==="estetica"?"Último procedimento":"Última visita"}</th><th class="hm">${PETSEG?"Próximo banho":"Próximo retorno"}</th><th class="hm">${esc(TX.pacote)}</th><th class="r">${esc(TX.total)}</th></tr></thead><tbody>
  ${list.slice(0,60).map(p=>{ const d=p.volta?Math.round((p.volta-TODAY)/864e5):null; return `<tr data-pac="${p.id}"><td><div style="display:flex;gap:11px;align-items:center">${avatar(p,"sm")}<div><div style="font-weight:600">${esc(p.nome)}</div><div class="muted" style="font-size:12px">${esc(subPac(p))}</div>${C.recursos.etiquetas?`<div class="etqs">${etqTags(p,3)}</div>`:""}</div></div></td>
    <td class="hm">${esc(p.ult.proc)}<div class="muted" style="font-size:12px">${p.novo&&!p.hist.length?"":fmtDL(p.ult.data)}</div></td>
    <td class="hm">${d==null?'<span class="muted">—</span>':`<span class="tag ${d<0?"wn":d<=15?"pr":""}">${d<0?`atrasado ${-d}d`:fmtD(p.volta)}</span>`}</td>
    <td class="hm">${p.pacote?`<div style="font-size:12.5px">${esc(p.pacote.proc)}</div><div class="prog" style="width:110px"><span style="width:${p.pacote.usadas/p.pacote.total*100}%"></span></div>`:'<span class="muted">—</span>'}</td>
    <td class="r num" style="font-weight:600">${brl0(p.ticket)}</td></tr>`; }).join("")}
  </tbody></table></div>`;
}

function vPaciente(){
  const p=pacById(S.pac); if(!p){ S.view="pacientes"; return vPacientes(); }
  const tabs=[["resumo","Resumo"],["anamnese",TX.anamnese],...(C.recursos.vacinas?[["vacinas","Vacinas"]]:[]),["prontuario",TX.pront],...(C.recursos.receituario?[["receita","Receituário"]]:[]),...(C.recursos.mapaFacial?[["mapa","Mapa facial"]]:[]),...(C.recursos.mapaCorporal?[["medidas","Medidas"]]:[]),["fotos",TX.fotos],...(C.recursos.termos?[["termos","Termos"]]:[]),...(S.role==="prof"?[]:[["fin","Financeiro"]])];
  const emAt = PAT && diaAgenda(TODAY).find(a=>a.pac===p.id&&a.status==="atendimento");
  const idade = TODAY.getFullYear()-p.nasc.getFullYear();
  const T = {resumo:pResumo, anamnese:pAnamnese, vacinas:pVacinas, prontuario:pPront, receita:pReceita, mapa:pMapa, medidas:pMedidas, fotos:pFotos, termos:pTermos, fin:pFin}[S.pacTab] || pResumo;
  const vazia=p.novo&&!p.hist.length&&S.pacTab!=="receita"&&({resumo:"Nenhum atendimento ainda. Agende o primeiro horário.",anamnese:"A anamnese ainda não foi preenchida."}[S.pacTab]||"Nada registrado ainda.");
  return `<button class="btn g s" data-v="${S.role==="prof"&&S.voltar==="minha"?"minha":"pacientes"}" style="margin:-6px 0 12px -10px">${ic("left")}${S.role==="prof"&&S.voltar==="minha"?"Minha agenda":esc(S.role==="prof"?"Meus "+C.termoPaciente.plural.toLowerCase():C.termoPaciente.plural)}</button>
  <div class="card"><div class="pf-head">${avatar(p,"lg")}<div style="flex:1;min-width:220px"><h2>${esc(p.nome)}</h2><div class="meta">${p.tutor?`<span>${esc(p.especie)} · ${esc(p.raca)}</span><span>${idade} ${idade===1?"ano":"anos"} · ${p.peso} kg · porte ${p.porte}</span><span>Tutor${NF.includes(first(p.tutor))?"a":""}: ${esc(p.tutor)} · ${esc(p.tel)}</span>`:`${p.semNasc?"":`<span>${idade} anos</span>`}<span>${esc(p.tel)}</span>`}<span>Desde ${fmtDL(p.desde)}</span><span>Veio pelo ${esc(p.origem)}</span></div>
    ${p.alergia?`<div class="tag bd" style="margin-top:9px">Alergia: ${esc(p.alergia)}</div>`:""}${C.recursos.etiquetas?`<div class="etqs" style="margin-top:10px">${etqTags(p)}<button class="lk" data-xedetq="${p.id}">${etqDe(p).length?"Editar etiquetas":"Adicionar etiquetas"}</button></div>`:""}</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-wa="contato|${p.id}">${ic("wa")}${p.tutor?"WhatsApp do tutor":"WhatsApp"}</button><button class="btn ${emAt?"":"p"}" data-act="novo">${ic("plus",2)}Agendar</button>${emAt?`<button class="btn p" data-yfim="${emAt.id}">${ic("check",2)}Finalizar atendimento</button>`:""}</div></div>
   <div class="tabs">${tabs.map(([k,l])=>`<button class="tab ${S.pacTab===k?"on":""}" data-ptab="${k}">${l}</button>`).join("")}</div>
   <div class="cb" style="padding:22px 24px">${vazia?`<div class="empty">${vazia}${S.pacTab==="anamnese"?`<div style="margin-top:12px"><button class="btn s" data-wa="anam|${p.id}">Enviar para preencher</button></div>`:""}</div>`:T(p)}</div></div>`;
}
function pResumo(p){
  const tot=p.ticket, vis=p.hist.length;
  return `<div class="g3" style="margin-bottom:22px"><div><div class="muted" style="font-size:12px">${esc(TX.total)}</div><div class="disp num" style="font-size:26px;margin-top:4px">${brl0(tot)}</div></div><div><div class="muted" style="font-size:12px">${SEG==="estetica"?"Atendimentos":"Visitas"}</div><div class="disp num" style="font-size:26px;margin-top:4px">${vis}</div></div><div><div class="muted" style="font-size:12px">${PETSEG?"Próximo banho sugerido":"Próximo retorno sugerido"}</div><div class="disp" style="font-size:26px;margin-top:4px">${p.volta?fmtDL(p.volta):"—"}</div></div></div>
   ${p.pacote?`<div class="card" style="padding:16px 18px;margin-bottom:20px;background:var(--tint);border:0"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><div class="muted" style="font-size:12px">${p.pacote.plano?esc(TX.pacote)+" · assinatura ativa":"Pacote ativo"}</div><div style="font-weight:650;margin-top:2px">${esc(p.pacote.proc)} · ${p.pacote.plano?brl0(p.pacote.valor)+"/mês":p.pacote.total+" sessões"}</div></div><div class="num" style="font-weight:650">${p.pacote.plano?`${p.pacote.usadas} de ${p.pacote.total} usados este mês`:`${p.pacote.usadas} de ${p.pacote.total} realizadas`}</div></div><div class="prog"><span style="width:${p.pacote.usadas/p.pacote.total*100}%"></span></div></div>`:""}
   <h4 style="margin:0 0 12px;font-size:13px">${SEG==="estetica"?"Últimos atendimentos":"Últimas visitas"}</h4>
   <div class="evo">${p.hist.slice().reverse().slice(0,5).map(h=>`<div class="evo-i" style="--c:${pc(procByNome(h.proc))}"><div class="d">${fmtDL(h.data)} · ${esc(h.prof)}</div><div class="t">${esc(h.proc)}</div><div class="s num">${brl(h.valor)}</div></div>`).join("")}</div>`;
}
function pAnamnese(p){
  const r=rng(p.id+"an");
  const qa=[...C.anamnese.map(q=>[q[0], typeof q[1]==="function"?q[1](r,p):pick(q[1],r)]), ["Alergias", p.alergia||"Nenhuma informada"]];
  return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:8px">${SEG==="estetica"?`<span class="tag ok">${ic("check",2)} Preenchida pel${C.termoPaciente.genero} ${C.termoPaciente.singular.toLowerCase()} pelo link em ${fmtDL(p.desde)}</span><button class="btn s" ${C.recursos.copiarMsg?`data-wa="anam|${p.id}"`:`data-toast="Link de anamnese enviado pelo WhatsApp"`}>Enviar para atualizar</button>`:`<span class="tag ok">${ic("check",2)} Atualizada em ${fmtDL(p.ult.data)} por ${esc(first(p.ult.prof))}</span><button class="btn s" data-toast="Ficha aberta para edição">Editar</button>`}</div>
   <dl class="qa">${qa.map(([q,a])=>`<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl>`;
}
function pPront(p){
  const r=rng(p.id+"ev");
  return `<div style="display:flex;justify-content:space-between;margin-bottom:16px;gap:8px;flex-wrap:wrap"><span class="muted" style="font-size:13px">${esc(TX.prontNota)}</span><button class="btn s p" data-toast="Novo registro aberto">${ic("plus",2)}${SEG==="estetica"?"Nova evolução":"Novo registro"}</button></div>
   <div class="evo">${p.hist.slice().reverse().map(h=>{ const pr=procByNome(h.proc); return `<div class="evo-i" style="--c:${pc(pr)}"><div class="d">${fmtDL(h.data)} · ${esc(h.prof)}</div><div class="t">${esc(h.proc)}</div><div class="s">${esc(pick(pr.evolucao||C.evolucaoPadrao,r))}</div>${pr.insumo?`<div class="s muted" style="font-size:12px;margin-top:4px">Produto: ${esc(pr.insumo)} · lote ${esc(pick(EST,r).lote)}</div>`:""}<div class="s num" style="font-size:12px;margin-top:3px;color:var(--muted)">${brl(h.valor)}</div></div>`; }).join("")}</div>`;
}
function pMapa(p){
  const tox=FACE_PTS.filter(x=>x.t==="tox"), ah=FACE_PTS.filter(x=>x.t==="ah");
  const totU=tox.reduce((a,x)=>a+x.u,0);
  const toxP = EST.find(e=>/toxina|botox|dysport|xeomin|botulift/i.test(e.item)) || {item:"Toxina botulínica",lote:"—"};
  const ahP = EST.find(e=>/hialur|restylane|juvederm|belotero|rennova/i.test(e.item)) || {item:"Ácido hialurônico",lote:"—"};
  return `<div class="map-wrap"><div><div class="map">${FACE}${FACE_PTS.map((x,i)=>`<span class="pt ${x.t==="ah"?"ah":""}" style="left:${x.x}%;top:${x.y}%" title="${esc(x.n)} · ${x.u}${x.t==="tox"?" U":""}" data-toast="${esc(x.n)}: ${x.u}${x.t==="tox"?" U":""}">${x.t==="tox"?x.u:"•"}</span>`).join("")}</div>
    <div class="map-hint">Toque no rosto para marcar um ponto. Cada ponto guarda produto, lote e quantidade.</div></div>
   <div><div class="muted" style="font-size:12px">Sessão de ${fmtDL(addD(TODAY,-between(10,60)))}</div><h3 class="disp" style="margin:4px 0 16px;font-size:22px">Full face · retoque em 15 dias</h3>
    <div class="card" style="padding:4px 16px;margin-bottom:14px"><div class="prod-row"><span><span class="tag pr">Toxina</span> ${esc(toxP.item)}</span><b class="num">${totU} U</b></div><div class="prod-row"><span class="muted">Lote</span><span>${esc(toxP.lote)}</span></div>
     ${tox.reduce((m,x)=>{ m[x.n]=(m[x.n]||0)+x.u; return m; },{}) && Object.entries(tox.reduce((m,x)=>{ m[x.n]=(m[x.n]||0)+x.u; return m; },{})).map(([n,u])=>`<div class="prod-row"><span>${esc(n)}</span><span class="num">${u} U</span></div>`).join("")}</div>
    <div class="card" style="padding:4px 16px"><div class="prod-row"><span><span class="tag" style="background:color-mix(in srgb,var(--accent) 18%,transparent);color:var(--accent)">Preenchedor</span> ${esc(ahP.item)}</span><b class="num">4,1 ml</b></div><div class="prod-row"><span class="muted">Lote</span><span>${esc(ahP.lote)}</span></div>
     ${["Malar","Sulco","Lábios","Mandíbula","Mento"].map(n=>`<div class="prod-row"><span>${n}</span><span class="num">${ah.filter(x=>x.n===n).map(x=>x.u).join(" + ")}</span></div>`).join("")}</div>
   </div></div>`;
}
function pMedidas(p){
  const r=rng(p.id+"md"); const ses=between(4,8,r); const rows=[]; let ab=between(88,104,r), ci=ab-between(12,18,r), qu=ab+between(6,14,r), pe=between(62,86,r)+.0;
  for(let i=0;i<ses;i++){ rows.push({d:addD(TODAY,-(ses-i)*7), ab, ci, qu, pe:pe.toFixed(1)}); ab-=between(0,2,r); ci-=between(0,2,r); qu-=between(0,1,r); pe-=r()*.7; }
  const f=rows[0], l=rows[rows.length-1];
  return `<div class="map-wrap"><div><div class="map">${BODY}${BODY_ZONES.map(z=>`<span class="pt zone" style="left:${z.x}%;top:${z.y}%" data-toast="${esc(z.n)}">${esc(z.n)}</span>`).join("")}</div><div class="map-hint">Áreas tratadas no protocolo atual</div></div>
   <div><div class="muted" style="font-size:12px">${esc(C.protocoloCorporal||"Protocolo corporal")}</div><h3 class="disp" style="margin:4px 0 14px;font-size:22px">${ses} sessões · ${f.ab-l.ab} cm a menos no abdômen</h3>
    <div class="g3" style="margin-bottom:14px">${[["Abdômen",f.ab,l.ab],["Cintura",f.ci,l.ci],["Quadril",f.qu,l.qu]].map(([n,a,b])=>`<div class="card" style="padding:12px 14px"><div class="muted" style="font-size:12px">${n}</div><div class="disp num" style="font-size:22px">${b} cm</div><div style="font-size:12px;color:var(--ok);font-weight:600">−${a-b} cm</div></div>`).join("")}</div>
    <div class="card tw"><table class="tbl"><thead><tr><th>Sessão</th><th class="r">Abdômen</th><th class="r">Cintura</th><th class="r">Quadril</th><th class="r">Peso</th></tr></thead><tbody>${rows.map((x,i)=>`<tr style="cursor:default"><td>${i+1}ª · ${fmtD(x.d)}</td><td class="r num">${x.ab}</td><td class="r num">${x.ci}</td><td class="r num">${x.qu}</td><td class="r num">${String(x.pe).replace(".",",")} kg</td></tr>`).join("")}</tbody></table></div></div></div>`;
}
const SIL = {
  cabelo:`<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M30 52c-2-22 10-38 26-38 18 0 28 14 26 34"/><path d="M30 52c0 26 10 44 26 50 14-6 24-22 26-54"/><path d="M30 50c8-10 22-16 36-14 8 1 14 6 16 12" opacity=".6"/><path d="M44 102v14M64 98v18"/></svg>`,
  pet:`<svg viewBox="0 0 100 110" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M26 30c-10 2-14 22-8 34l10-6M74 30c10 2 14 22 8 34l-10-6"/><path d="M28 40c2-14 12-22 22-22s20 8 22 22c3 20-6 44-22 48-16-4-25-28-22-48z"/><circle cx="40" cy="50" r="2.4"/><circle cx="60" cy="50" r="2.4"/><path d="M45 66c3 3 7 3 10 0M50 62v4"/></svg>`,
  unha:`<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M30 110V60c0-6 8-6 8 0v-26c0-6 8-6 8 0v-6c0-6 8-6 8 0v8c0-6 8-6 8 0v34c4-6 12-4 10 4l-8 22c-3 8-8 14-14 14"/><rect x="38" y="30" width="6" height="7" rx="3"/><rect x="46" y="24" width="6" height="7" rx="3"/><rect x="54" y="30" width="6" height="7" rx="3"/></svg>`,
};
function photoPh(kind,i,tone){
  const hue = tone; const sil = SIL[kind] ? SIL[kind] : kind==="corpo" ? `<svg viewBox="0 0 100 140" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M30 10c-4 30-8 60 0 80 4 14 6 30 4 46M70 10c4 30 8 60 0 80-4 14-6 30-4 46"/><path d="M38 70c8 4 16 4 24 0" opacity=".5"/></svg>` : `<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M50 8C28 8 18 28 18 52c0 26 12 46 32 58 20-12 32-32 32-58C82 28 72 8 50 8z"/><path d="M34 52c5 3 10 3 14 0M54 52c4 3 9 3 14 0M41 84c6 4 12 4 18 0"/></svg>`;
  return `<div class="img" style="background:linear-gradient(160deg,hsl(${hue} 38% 86%),hsl(${hue-8} 30% 74%));color:hsl(${hue} 25% 35%)">${sil}</div>`;
}
function pFotos(p){
  const r=rng(p.id+"ft"); const kinds=p.hist.slice(-3).map(h=>({h, k: (procByNome(h.proc).area||(PETSEG?"pet":"face"))}));
  return `<div style="display:flex;justify-content:space-between;margin-bottom:16px;gap:8px;flex-wrap:wrap"><span class="muted" style="font-size:13px">${esc(TX.fotoNota)}</span><button class="btn s p" data-toast="Câmera aberta">${ic("cam")}Adicionar fotos</button></div>
   ${kinds.map(({h,k})=>`<h4 style="margin:6px 0 10px;font-size:13px">${esc(h.proc)} · ${fmtDL(h.data)}</h4><div class="ph" style="margin-bottom:18px">${["Antes",TX.depois].map((l,i)=>`<div class="ph-i">${photoPh(k,i,C.fotoTom?C.fotoTom+between(-6,6,r):between(18,32,r))}<div class="cap"><b>${l}</b><span>${i&&SEG==="estetica"?fmtD(addD(h.data,30)):fmtD(h.data)}</span></div></div>`).join("")}<div class="ph-i" style="display:grid;place-items:center;border-style:dashed;min-height:120px;color:var(--muted);font-size:12.5px;cursor:pointer" data-toast="Comparador aberto">Comparar lado a lado</div></div>`).join("")}`;
}
function pVacinas(p){
  const r=rng(p.id+"vac"); const gato=p.especie==="Gato";
  const vs=(gato?[["V4 · quádrupla felina",365],["Antirrábica",365],["FeLV",365]]:[["V10 · polivalente",365],["Antirrábica",365],["Gripe canina",365],["Giárdia",365]]).concat([["Vermífugo",90],["Antipulgas e carrapatos",30]]);
  const rows=vs.map(([n,int],i)=>{ const ult=addD(TODAY,-between(Math.round(int*.15),Math.round(int*(i===0?1.08:.95)),r)); const prox=addD(ult,int); return {n,ult,prox,d:Math.round((prox-TODAY)/864e5)}; });
  const venc=rows.filter(x=>x.d<0).length, logo=rows.filter(x=>x.d>=0&&x.d<=30).length;
  return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px"><span class="muted" style="font-size:13px">Carteirinha d${p.sx} ${esc(p.nome)}${venc?` · <b style="color:var(--bd)">${venc} vencida${venc>1?"s":""}</b>`:""}${logo?` · ${logo} vence${logo>1?"m":""} em até 30 dias`:""}</span><button class="btn s" data-wa="vacina|${p.id}">${ic("wa")}Lembrar o tutor</button></div>
   <div class="card tw" style="border:0"><table class="tbl"><thead><tr><th>Vacina / proteção</th><th class="hm">Última dose</th><th>Próxima</th></tr></thead><tbody>${rows.map(x=>`<tr style="cursor:default"><td><div style="display:flex;gap:10px;align-items:center"><span class="vac-ic">${ic("vacina")}</span><b style="font-weight:600">${esc(x.n)}</b></div></td><td class="hm">${fmtDL(x.ult)}</td><td><span class="tag ${x.d<0?"bd":x.d<=30?"wn":"ok"}">${x.d<0?`vencida há ${-x.d}d`:x.d<=30?`em ${x.d} dias`:fmtDL(x.prox)}</span></td></tr>`).join("")}</tbody></table></div>
   <div class="muted" style="font-size:12px;margin-top:12px">O sistema avisa o tutor pelo WhatsApp 7 dias antes de cada vencimento.</div>`;
}
function pTermos(p){
  const ts=p.hist.filter(h=>procByNome(h.proc).termo).slice(-5).reverse();
  return `<div style="display:flex;justify-content:space-between;margin-bottom:10px;gap:8px;flex-wrap:wrap"><span class="muted" style="font-size:13px">${PETSEG?"O tutor":(GN==="o"?"O ":"A ")+C.termoPaciente.singular.toLowerCase()} assina pelo celular, com data, hora e IP registrados.</span><button class="btn s" ${C.recursos.copiarMsg?`data-wa="termo|${p.id}"`:`data-toast="Termo enviado pelo WhatsApp"`}>${ic("sign")}Enviar termo para assinar</button></div>
   ${(ts.length?ts:p.hist.slice(-2)).map(h=>`<div class="term"><span class="ic">${ic("doc")}</span><div style="flex:1"><div style="font-weight:600">${PETSEG?"Autorização":"Termo de consentimento"} · ${esc(h.proc)}</div><div class="muted" style="font-size:12px">Assinado em ${fmtDL(h.data)} às ${pad(between(8,18))}:${pad(between(0,59))}</div></div><span class="tag ok">${ic("check",2)}Assinado</span></div>`).join("")}
   <div class="term"><span class="ic">${ic("doc")}</span><div style="flex:1"><div style="font-weight:600">Autorização de uso de imagem</div><div class="muted" style="font-size:12px">Para postar antes e depois nas redes</div></div><span class="tag ${p.id.charCodeAt(1)%2?"ok":"wn"}">${p.id.charCodeAt(1)%2?"Autorizado":"Pendente"}</span></div>`;
}
function pFin(p){
  return `<div class="card tw" style="border:0"><table class="tbl"><thead><tr><th>Data</th><th>${esc(TX.procSg)}</th><th class="hm">Forma</th><th class="r">Valor</th></tr></thead><tbody>${p.hist.slice().reverse().map((h,i)=>`<tr style="cursor:default"><td>${fmtDL(h.data)}</td><td>${esc(h.proc)}</td><td class="hm">${["Pix","Crédito 3x","Pix","Débito","Crédito 6x"][i%5]}</td><td class="r num">${brl(h.valor)}</td></tr>`).join("")}</tbody></table></div>`;
}

/* ---------- PROCEDIMENTOS ---------- */
function vProc(){
  const groups=C.categorias.map(c=>({c, l:PROC.filter(p=>p.cat===c.k)})).filter(g=>g.l.length);
  return top(TX.procPl, `${PROC.length} ${TX.procPl.toLowerCase()} · preços, duração e retorno${PETSEG?" · valor por porte":""}`, `<button class="btn p" data-toast="Cadastro aberto">${ic("plus",2)}Nov${SEG==="estetica"?"o procedimento":"o serviço"}</button>`) + (C.planos?`<div class="g3" style="margin-bottom:18px">${C.planos.map(pl=>`<div class="card kpi plano"><div class="l">${esc(TX.pacote)}</div><div class="v" style="font-size:20px">${esc(pl.nome)}</div><div class="d">${esc(pl.desc||"")}</div><div class="disp num" style="font-size:26px;margin-top:10px">${brl0(pl.preco)}<span class="muted" style="font-size:13px">/mês</span></div><div class="d">${PAC.filter(p=>p.pacote&&p.pacote.proc===pl.nome).length} assinantes</div></div>`).join("")}</div>`:"") +
   groups.map(g=>`<div class="card" style="margin-bottom:16px"><div class="ch"><h3><span class="tag" style="background:color-mix(in srgb,${g.c.cor} 14%,transparent);color:${g.c.cor}"><i style="background:${g.c.cor}"></i>${esc(g.c.l)}</span></h3></div><div class="cb tw" style="padding-top:6px"><table class="tbl"><thead><tr><th>${esc(TX.procSg)}</th><th class="hm">Duração</th><th class="hm">Retorno</th><th class="hm">${PETSEG?"Porte M / G":"Pacote"}</th><th class="r">${PETSEG?"Porte P":"Valor"}</th></tr></thead><tbody>
    ${g.l.map(p=>`<tr style="cursor:default"><td style="font-weight:600">${esc(p.nome)}${p.insumo?`<div class="muted" style="font-size:12px;font-weight:400">${esc(p.insumo)}</div>`:""}</td><td class="hm">${p.dur} min</td><td class="hm">${p.retorno?(p.retorno>=45?(Math.round(p.retorno/30)===12?"1 ano":Math.round(p.retorno/30)+" meses"):p.retorno+" dias"):"—"}</td><td class="hm">${PETSEG&&p.porte!==false?`${brl0(precoDe(p,{porte:"M"}))} / ${brl0(precoDe(p,{porte:"G"}))}`:p.sessoes>1?`${p.sessoes} sessões · ${brl0(p.preco*p.sessoes*.85)}`:"—"}</td><td class="r num" style="font-weight:600">${p.precoTxt||brl0(p.preco)}</td></tr>`).join("")}</tbody></table></div></div>`).join("");
}

/* ---------- FINANCEIRO ---------- */
function vFin(){
  const mx=Math.max(...FIN.meses.map(m=>m.v));
  const tot=FIN.formas.reduce((a,x)=>a+x.v,0); let acc=0;
  const arcs=FIN.formas.map(f=>{ const a0=acc/tot*Math.PI*2, a1=(acc+f.v)/tot*Math.PI*2; acc+=f.v; const r=46, cx=60, cy=60; const p=(a)=>[cx+r*Math.sin(a), cy-r*Math.cos(a)]; const [x0,y0]=p(a0),[x1,y1]=p(a1); return `<path d="M${x0} ${y0}A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${x1} ${y1}" stroke="${f.c}" stroke-width="16" fill="none"/>`; }).join("");
  const com = PROF.map((pr,i)=>({pr, v:Math.round(FIN.cur*(i===0?.55:.45/(PROF.length-1||1)))})).map(x=>({...x, c:Math.round(x.v*(x.pr.comissao||0))}));
  const desp = Math.round(FIN.cur*.31);
  const ftabs = C.recursos.equipe ? `<div class="card ftabs"><div class="tabs">${[["visao","Visão geral"],["com","Comissões da equipe"]].map(([k,l])=>`<button class="tab ${S.finTab===k?"on":""}" data-ftab="${k}">${l}</button>`).join("")}</div></div>` : "";
  if(C.recursos.equipe && S.finTab==="com") return top("Financeiro", `Comissões de ${MES[TODAY.getMonth()]} · do dia 1 ao dia ${TODAY.getDate()}`, `<button class="btn" data-toast="Relatório de comissões em PDF gerado">Exportar</button><button class="btn p" data-eqnovo="1">${ic("plus",2)}Cadastrar ${PROFT}</button>`) + ftabs + vComissoes();
  const fimMes=new Date(TODAY.getFullYear(),TODAY.getMonth()+1,0); let agend=0, nAg=0;
  for(let d=new Date(TODAY); d<=fimMes; d=addD(d,1)) diaAgenda(d).forEach(a=>{ if(a.valor>0 && a.status!=="faltou" && a.status!=="atendido" && a.status!=="atendimento"){ agend+=a.valor; nAg++; } });
  const prevMes=FIN.cur+agend; const util=d=>d.getDay()!==0; let du=0,dr=0; for(let d=new Date(TODAY.getFullYear(),TODAY.getMonth(),1); d<=fimMes; d=addD(d,1)){ if(!util(d)) continue; if(d<=TODAY) du++; else dr++; }
  const ritmo=FIN.cur/Math.max(1,du); const tend=Math.round(FIN.cur+ritmo*dr); const pctF=Math.round(FIN.cur/Math.max(1,prevMes)*100);
  const prevCard=`<div class="card prevf" style="margin-bottom:18px"><div class="ch"><h3>Previsão de faturamento de ${MES[TODAY.getMonth()]}</h3><span class="muted" style="font-size:12.5px">${dr?`${dr} ${dr>1?"dias úteis":"dia útil"} pela frente`:"último dia do mês"}</span></div><div class="cb">
    <div class="pf-top"><div><div class="muted" style="font-size:12px">Previsão para o mês</div><div class="disp num" style="font-size:34px;margin-top:2px">${brl0(prevMes)}</div><div class="muted" style="font-size:12.5px;margin-top:2px">faturado + o que já está agendado até ${fmtD(fimMes)}</div></div>
    <div class="pf-k"><div><span>Já faturado</span><b class="num">${brl0(FIN.cur)}</b></div><div><span>Agendado até o fim do mês</span><b class="num">${brl0(agend)}</b><small>${nAg} atendimento${nAg===1?"":"s"}</small></div><div><span>Mês passado inteiro</span><b class="num">${brl0(FIN.meses[4].v)}</b><small><b style="color:${prevMes>=FIN.meses[4].v?"var(--ok)":"var(--bd)"}">${pct(prevMes,FIN.meses[4].v)}</b> na previsão · ${brl0(ritmo)} por dia útil</small></div></div></div>
    <div class="pf-bar"><span class="a" style="width:${pctF}%"></span><span class="b" style="width:${100-pctF}%"></span></div>
    <div class="pf-leg"><span><i class="a"></i>Faturado ${pctF}%</span><span><i class="b"></i>Agendado ${100-pctF}%</span></div>
  </div></div>`;
  return top("Financeiro", `${cap(MES[TODAY.getMonth()])} até o dia ${TODAY.getDate()}`, `<button class="btn" data-toast="Relatório em PDF gerado">Exportar</button><button class="btn p" data-toast="Lançamento aberto">${ic("plus",2)}Lançamento</button>`) + ftabs + prevCard + `
  <div class="g4"><div class="card kpi hl"><div class="l">Faturamento</div><div class="v num">${brl0(FIN.cur)}</div><div class="d"><b>${pct(FIN.cur,FIN.prev)}</b> vs. mês passado</div></div>
   <div class="card kpi"><div class="l">Despesas</div><div class="v num">${brl0(desp)}</div><div class="d">${SEG==="estetica"?"produtos, aluguel e equipe":"produtos, aluguel e comissões"}</div></div>
   <div class="card kpi"><div class="l">Lucro</div><div class="v num">${brl0(FIN.cur-desp)}</div><div class="d">margem de <b>${Math.round((1-desp/FIN.cur)*100)}%</b></div></div>
   <div class="card kpi"><div class="l">A receber</div><div class="v num">${brl0(FIN.receber.reduce((a,x)=>a+x.valor,0))}</div><div class="d">${C.planos?"renovações dos próximos 20 dias":"parcelas dos próximos 20 dias"}</div></div></div>
  <div class="g2"><div class="card"><div class="ch"><h3>Faturamento dos últimos 6 meses</h3></div><div class="cb"><div class="bars">${FIN.meses.map((m,i)=>`<div class="b ${i===5?"cur":""}"><div class="v">${brl0(m.v/1000).replace(/\s?R\$\s?/,"R$ ")}k</div><div class="col" style="height:${m.v/mx*100}%"></div><div class="m">${MES[m.d.getMonth()].slice(0,3)}</div></div>`).join("")}</div></div></div>
   <div class="card"><div class="ch"><h3>Formas de pagamento</h3></div><div class="cb donut"><svg viewBox="0 0 120 120">${arcs}</svg><div style="flex:1">${FIN.formas.map(f=>`<div class="lg-l"><span><i style="background:${f.c}"></i>${f.l}</span><b class="num">${Math.round(f.v/tot*100)}%</b></div>`).join("")}</div></div></div></div>
  <div class="g2e"><div class="card"><div class="ch"><h3>${esc(TX.procPl)} que mais faturam</h3></div><div class="cb">${FIN.rank.map(x=>`<div class="li"><div class="gr"><div class="t">${esc(x.p.nome)}</div><div class="s">${x.n} realizados no mês</div><div class="prog"><span style="width:${x.v/FIN.rank[0].v*100}%;background:${pc(x.p)}"></span></div></div><b class="num">${brl0(x.v)}</b></div>`).join("")}</div></div>
   <div class="card"><div class="ch"><h3>${C.planos?"Assinaturas a renovar":"Parcelas a receber"}</h3></div><div class="cb">${FIN.receber.map(x=>{ const d=Math.round((x.venc-TODAY)/864e5); return `<div class="li"><div class="gr"><div class="t">${esc(x.pac.nome)}</div><div class="s">${esc(x.desc)}</div></div><div style="text-align:right"><b class="num">${brl(x.valor)}</b><div style="font-size:11.5px;color:${d<0?"var(--bd)":"var(--muted)"};font-weight:600">${d<0?`venceu há ${-d}d`:d===0?"vence hoje":`vence ${fmtD(x.venc)}`}</div></div></div>`; }).join("")}</div></div></div>
  ${PROF.length>1&&!C.recursos.equipe?`<div class="card"><div class="ch"><h3>Comissões do mês</h3></div><div class="cb tw"><table class="tbl"><thead><tr><th>Profissional</th><th class="r">Produziu</th><th class="r">Comissão</th></tr></thead><tbody>${com.map(x=>`<tr style="cursor:default"><td><div style="display:flex;gap:10px;align-items:center"><span class="av sm" style="background:${x.pr.cor}">${esc(ini(x.pr.nome))}</span>${esc(x.pr.nome)}</div></td><td class="r num">${brl0(x.v)}</td><td class="r num" style="font-weight:600">${x.c?brl0(x.c)+` <span class="muted" style="font-weight:400">(${Math.round(x.pr.comissao*100)}%)</span>`:`<span class="muted">${TX.socio}</span>`}</td></tr>`).join("")}</tbody></table></div></div>`:""}`;
}

/* ---------- GESTÃO: assinaturas, pote, caixa e indicadores ---------- */
const CLUBE = (function(){ if(!C.recursos.gestao||!C.planos) return null; const r=rng(C.slug+"clube"); const L=[];
  PAC.filter(p=>p.pacote&&p.pacote.plano).forEach(p=>{ const pl=C.planos.find(x=>x.nome===p.pacote.proc)||C.planos[0]; const x=r(); const st = x<.8?"ok":x<.9?"atraso":x<.95?"pausa":"ok";
    const dia=p.desde.getDate()>28?28:p.desde.getDate(); let prox=new Date(TODAY.getFullYear(),TODAY.getMonth(),dia); if(prox<=TODAY && st!=="atraso") prox=new Date(TODAY.getFullYear(),TODAY.getMonth()+1,dia);
    const atraso = st==="atraso" ? between(2,12,r) : 0; const meses=Math.max(1,Math.round((TODAY-p.desde)/2.6e9));
    L.push({pac:p, pl, st, prox: st==="atraso"?addD(TODAY,-atraso):prox, atraso, forma: r()<.76?"Cartão recorrente":"Pix recorrente", meses, usos: st==="pausa"?0:between(1,5,r)}); });
  const motivos=[["Preço apertado este mês","Desconto de 20% por 3 meses","retido"],["Vou viajar","Pausa de 30 dias","retido"],["Mudei de bairro","Cancelamento","cancelado"],["Pouco tempo para vir","Pausa de 60 dias","retido"],["Trocou de barbearia","Conversa com o Rodrigo","cancelado"],["Corte ficou caro com barba","Troca para o plano de corte","retido"],["Desempregado","Pausa de 90 dias","retido"]];
  const nomes=PAC.filter(p=>!p.pacote).slice(3,10);
  const canc=motivos.map((m,i)=>({nome:nomes[i]?nomes[i].nome:"Cliente", motivo:m[0], oferta:m[1], res:m[2], dia:addD(TODAY,-between(1,Math.max(2,TODAY.getDate()-1),r))}));
  return {L, canc};
})();
function clubeNums(){ const A=CLUBE.L.filter(x=>x.st!=="pausa"); const mrr=A.reduce((a,x)=>a+x.pl.preco,0); const pago=CLUBE.L.filter(x=>x.st==="ok").reduce((a,x)=>a+x.pl.preco,0); const cn=CLUBE.canc.filter(c=>c.res==="cancelado").length; const churn=cn/(A.length+cn); const perm=Math.round(CLUBE.L.reduce((a,x)=>a+x.meses,0)/CLUBE.L.length); return {A,mrr,pago,cn,churn,ltv:Math.round(mrr/A.length*Math.max(perm,1/churn)),perm:Math.max(perm,Math.round(1/churn)),atraso:CLUBE.L.filter(x=>x.st==="atraso")}; }
const PLANO_PROC = ["Corte","Barba","Barba Express","Acabamento","Corte infantil"];
const ehPlano = a => { const pc=pacById(a.pac); return !!(pc&&pc.pacote&&pc.pacote.plano&&PLANO_PROC.includes(a.proc)); };
const FICHA = proc => proc==="Acabamento"?0.5:1;
let POTE=null;
function poteCalc(){ if(POTE) return POTE; if(!CLUBE) return null; const n=clubeNums(); const pote=Math.round(n.pago*(C.potePct||.4)); const by={}; let tot=0;
  PROF.forEach(pr=>{ const p=prodMes(pr.nome); const pl=p.it.filter(ehPlano), av=p.it.filter(a=>!ehPlano(a)); const f=pl.reduce((a,x)=>a+FICHA(x.proc),0); tot+=f; by[pr.nome]={fichas:f, avIt:av, avV:av.reduce((a,x)=>a+x.valor,0), avN:av.length, plN:pl.length}; });
  const vf = tot? pote/tot : 0; Object.values(by).forEach(b=>b.atr=Math.round(b.fichas*vf)); return POTE={pote, receita:n.pago, tot, vf, by}; }
const poteDe = pr => { const P=poteCalc(); return P?P.by[pr.nome]||null:null; };
function poteCard(){ const P=poteCalc(); if(!P) return "";
  return `<div class="card pote"><div class="ch"><h3>Pote do ${esc(C.clubeNome||"clube")}</h3><span class="muted" style="font-size:12.5px">a receita das assinaturas é dividida pelas fichas de cada ${PROFT}</span></div>
   <div class="cb"><div class="pflow"><div><span>Assinaturas pagas no mês</span><b class="num">${brl0(P.receita)}</b></div><i>→</i><div><span>Pote da equipe (${Math.round((C.potePct||.4)*100)}%)</span><b class="num">${brl0(P.pote)}</b></div><i>÷</i><div><span>Fichas da equipe</span><b class="num">${String(P.tot).replace(".",",")}</b></div><i>=</i><div class="hl"><span>Valor da ficha</span><b class="num">${brl(P.vf)}</b></div></div>
   <p class="muted" style="font-size:12.5px;margin:12px 0 0">Cada atendimento pelo plano vale 1 ficha (acabamento vale meia). A barbearia fica com ${100-Math.round((C.potePct||.4)*100)}% e com as taxas do cartão. ${PROF.filter(pr=>poteDe(pr)&&poteDe(pr).fichas).map(pr=>`<b>${esc(first(pr.nome))}</b> ${String(poteDe(pr).fichas).replace(".",",")}`).join(" · ")}</p></div></div>`; }

function vClube(){ const n=clubeNums(); const T=S.clTab||"ass"; const vagas=pl=>pl.vagas||80;
  const st={ok:["Em dia","ok"],atraso:["Atrasado","bd"],pausa:["Pausado",""]};
  const lista = CLUBE.L.slice().sort((a,b)=>({atraso:0,ok:1,pausa:2}[a.st]-{atraso:0,ok:1,pausa:2}[b.st])||a.prox-b.prox);
  const tabs=`<div class="card ftabs"><div class="tabs">${[["ass","Assinantes"],["planos","Planos"],["ret","Cancelamentos e retenção"]].map(([k,l])=>`<button class="tab ${T===k?"on":""}" data-cltab="${k}">${l}</button>`).join("")}</div></div>`;
  let body="";
  if(T==="ass") body=`<div class="card"><div class="cb" style="padding:0;overflow-x:auto"><table class="tbl cltbl"><thead><tr><th>Assinante</th><th class="hm">Plano</th><th>Situação</th><th class="hm">Próxima cobrança</th><th class="hm r">Usos no mês</th><th></th></tr></thead><tbody>${lista.map(x=>`<tr style="cursor:default"><td><div style="display:flex;gap:10px;align-items:center">${avatar(x.pac,"sm")}<div><b>${esc(nomeCurto(x.pac))}</b><div class="muted" style="font-size:12px">há ${x.meses} ${x.meses===1?"mês":"meses"} · ${x.forma}</div></div></div></td><td class="hm">${esc(x.pl.nome.replace(/^.*·\s*/,""))}<div class="muted num" style="font-size:12px">${brl0(x.pl.preco)}/mês</div></td><td><span class="tag ${st[x.st][1]}">${st[x.st][0]}${x.atraso?` ${x.atraso} dias`:""}</span>${x.st==="atraso"?`<div class="muted" style="font-size:11.5px;margin-top:3px">bloqueado para agendar pelo plano</div>`:""}</td><td class="hm num">${x.st==="pausa"?"—":fmtD(x.prox)}</td><td class="hm r num">${x.usos}</td><td class="r">${x.st==="atraso"?`<a class="btn s p" target="_blank" rel="noopener" href="${waLink(x.pac.tel,`Oi, ${first(x.pac.nome)}! Tudo bem? A mensalidade do ${C.clubeNome} não passou no cartão. Segue o link para pagar e liberar seus horários: https://pag.137barbershop.com/${x.pac.id}`)}">${ic("wa")}<span class="bt">Cobrar</span></a>`:`<button class="btn s" data-toast="${x.st==="pausa"?"Assinatura reativada":"Assinatura pausada por 30 dias"}">${x.st==="pausa"?"Reativar":"Pausar"}</button>`}</td></tr>`).join("")}</tbody></table></div></div>`;
  if(T==="planos") body=`<div class="eqg">${C.planos.map(pl=>{ const q=CLUBE.L.filter(x=>x.pl===pl&&x.st!=="pausa").length; const v=vagas(pl); return `<div class="card eqc"><div class="eqh"><span class="av" style="background:var(--accent)">${ic("star")}</span><div class="gr"><div class="t">${esc(pl.nome)}</div><div class="s">${esc(pl.desc||"")}</div></div></div>
    <div class="eqr"><span>Mensalidade</span><b class="num">${brl0(pl.preco)}</b></div><div class="eqr"><span>Assinantes</span><b class="num">${q}</b></div><div class="eqr"><span>Receita do mês</span><b class="num">${brl0(q*pl.preco)}</b></div><div class="eqr"><span>Vale para</span><b>${esc(pl.dias||"todos os dias")}</b></div>
    <div class="eqr" style="border:0"><span>Vagas</span><b class="num">${q} de ${v}</b></div><div class="vbar"><i style="width:${Math.min(100,q/v*100)}%"></i></div>
    <div class="eqb"><button class="btn s" data-v="precos">Editar plano</button><button class="btn s" data-toast="Link do plano copiado">Link de venda</button></div></div>`; }).join("")}</div>
   <div class="card"><div class="ch"><h3>Como funciona para o cliente</h3></div><div class="cb"><div class="li"><div class="gr"><div class="t">Assina pelo link e paga no cartão ou Pix, todo mês automático</div><div class="s">Sem maquininha e sem cobrar na hora. A renovação cai sozinha.</div></div></div><div class="li"><div class="gr"><div class="t">Agenda pelo próprio link de agendamento</div><div class="s">O sistema reconhece o assinante e não cobra o serviço do plano.</div></div></div><div class="li"><div class="gr"><div class="t">Atrasou, bloqueia</div><div class="s">Assinante com mensalidade atrasada só volta a agendar pelo plano depois de pagar.</div></div></div></div></div>`;
  if(T==="ret"){ const ret=CLUBE.canc.filter(c=>c.res==="retido").length; body=`<div class="g4"><div class="card kpi"><div class="l">Pedidos de cancelamento</div><div class="v num">${CLUBE.canc.length}</div><div class="d">neste mês</div></div><div class="card kpi hl"><div class="l">Clientes retidos</div><div class="v num">${ret}</div><div class="d"><b>${Math.round(ret/CLUBE.canc.length*100)}%</b> ficaram com uma oferta</div></div><div class="card kpi"><div class="l">Cancelados</div><div class="v num">${CLUBE.canc.length-ret}</div><div class="d">churn de ${(n.churn*100).toFixed(1).replace(".",",")}%</div></div><div class="card kpi"><div class="l">Receita salva</div><div class="v num">${brl0(ret*C.planos[0].preco)}</div><div class="d">por mês</div></div></div>
   <div class="card"><div class="ch"><h3>Quando o cliente pede para cancelar</h3><span class="muted" style="font-size:12.5px">o sistema oferece uma saída de acordo com o motivo</span></div><div class="cb" style="padding:0;overflow-x:auto"><table class="tbl"><thead><tr><th>Cliente</th><th>Motivo</th><th class="hm">Oferta</th><th>Resultado</th></tr></thead><tbody>${CLUBE.canc.map(c=>`<tr style="cursor:default"><td><b>${esc(c.nome.split(" ").slice(0,2).join(" "))}</b><div class="muted" style="font-size:12px">${fmtD(c.dia)}</div></td><td>${esc(c.motivo)}</td><td class="hm">${esc(c.oferta)}</td><td><span class="tag ${c.res==="retido"?"ok":"bd"}">${c.res==="retido"?"Ficou":"Cancelou"}</span></td></tr>`).join("")}</tbody></table></div></div>`; }
  return top(esc(C.clubeNome||"Assinaturas"), `${n.A.length} assinantes ativos · ${brl0(n.mrr)} por mês garantidos`, `<button class="btn" data-toast="Link de assinatura copiado">Link de assinatura</button><button class="btn p" data-toast="Novo assinante: envie o link de assinatura pelo WhatsApp">${ic("plus",2)}Novo assinante</button>`) +
   `<div class="g4"><div class="card kpi hl"><div class="l">Receita recorrente</div><div class="v num">${brl0(n.mrr)}</div><div class="d"><b>${n.A.length}</b> assinantes ativos</div></div><div class="card kpi"><div class="l">Inadimplentes</div><div class="v num">${n.atraso.length}</div><div class="d"><b>${brl0(n.atraso.reduce((a,x)=>a+x.pl.preco,0))}</b> para cobrar</div></div><div class="card kpi"><div class="l">Churn do mês</div><div class="v num">${(n.churn*100).toFixed(1).replace(".",",")}%</div><div class="d">${n.cn} cancelamentos</div></div><div class="card kpi"><div class="l">Valor por assinante (LTV)</div><div class="v num">${brl0(n.ltv)}</div><div class="d">fica em média ${n.perm} meses</div></div></div>` + tabs + body;
}
const waLink=(tel,t)=>`https://wa.me/55${String(tel).replace(/\D/g,"")}?text=${encodeURIComponent(t)}`;

/* caixa do dia */
const CXK=()=> "kria-cx-"+C.slug+"-"+iso(TODAY);
function cxSt(){ try{ return JSON.parse(localStorage.getItem(CXK()))||{mov:[],fechado:null}; }catch(e){ return {mov:[],fechado:null}; } }
function cxSave(x){ try{ localStorage.setItem(CXK(),JSON.stringify(x)); }catch(e){} }
function cxDia(){ const r=rng(C.slug+"cx"+iso(TODAY)); const formas=["Pix","Pix","Pix","Crédito","Crédito","Débito","Dinheiro","Dinheiro"];
  const at=diaAgenda(TODAY).filter(a=>a.status==="atendido").sort((a,b)=>a.fim-b.fim).map(a=>({hora:a.fim, desc:a.proc, quem:nomeCurto(pacById(a.pac)), prof:a.prof, valor:ehPlano(a)?0:a.valor, forma:ehPlano(a)?(C.clubeCurto||"Clube"):pick(formas,r)}));
  const prods=(C.loja||[]).slice(0,4); const pv=[]; at.forEach(a=>{ if(prods.length&&r()<.18){ const p=pick(prods,r); pv.push({hora:a.hora+3, desc:p.nome, quem:a.quem, prof:a.prof, valor:p.preco, forma:pick(formas,r), prod:true}); } });
  return at.concat(pv).sort((a,b)=>a.hora-b.hora); }
function vCaixa(){ const X=cxSt(); const L=cxDia(); const abertura=200; const sg=X.mov.filter(m=>m.t==="sangria").reduce((a,m)=>a+m.v,0), sp=X.mov.filter(m=>m.t==="suprimento").reduce((a,m)=>a+m.v,0);
  const fs=["Pix","Crédito","Débito","Dinheiro"]; const por=fs.map(f=>({f,v:L.filter(x=>x.forma===f).reduce((a,x)=>a+x.valor,0),n:L.filter(x=>x.forma===f).length}));
  const tot=por.reduce((a,x)=>a+x.v,0); const din=por.find(x=>x.f==="Dinheiro").v; const gaveta=abertura+din+sp-sg; const pl=L.filter(x=>x.valor===0).length;
  return top("Caixa do dia", `${cap(DOW[TODAY.getDay()])}, ${fmtD(TODAY)} · aberto às 08:52 por ${esc(first(C.equipe[0].nome))}`, X.fechado?`<span class="tag ok">Caixa fechado</span>`:`<button class="btn" data-cxmov="sangria">Sangria</button><button class="btn" data-cxmov="suprimento">Suprimento</button><button class="btn p" data-cxfechar="1">Fechar caixa</button>`) +
  `<div class="g4"><div class="card kpi hl"><div class="l">Entrou hoje</div><div class="v num">${brl0(tot)}</div><div class="d"><b>${L.length}</b> lançamentos${pl?` · ${pl} pelo clube`:""}</div></div>${por.slice(0,3).map(x=>`<div class="card kpi"><div class="l">${x.f}</div><div class="v num">${brl0(x.v)}</div><div class="d">${x.n} ${x.n===1?"pagamento":"pagamentos"}</div></div>`).join("")}</div>
  <div class="g2e"><div class="card"><div class="ch"><h3>Movimento do dia</h3></div><div class="cb" style="padding:0;overflow-x:auto">${L.length?`<table class="tbl"><thead><tr><th>Hora</th><th>Descrição</th><th class="hm">${cap(PROFT)}</th><th>Forma</th><th class="r">Valor</th></tr></thead><tbody>${L.slice().reverse().map(x=>`<tr style="cursor:default"><td class="num">${hm(x.hora)}</td><td><b>${esc(x.desc)}</b>${x.prod?` <span class="tag">produto</span>`:""}<div class="muted" style="font-size:12px">${esc(x.quem)}</div></td><td class="hm">${esc(first(x.prof))}</td><td>${esc(x.forma)}</td><td class="r num">${x.valor?brl0(x.valor):"—"}</td></tr>`).join("")}</tbody></table>`:`<div class="empty" style="padding:30px">Nenhum atendimento finalizado ainda hoje.</div>`}</div></div>
   <div><div class="card"><div class="ch"><h3>Dinheiro na gaveta</h3></div><div class="cb">
    <div class="eqr"><span>Abertura (troco)</span><b class="num">${brl0(abertura)}</b></div><div class="eqr"><span>Vendas em dinheiro</span><b class="num">${brl0(din)}</b></div><div class="eqr"><span>Suprimentos</span><b class="num">${sp?"+ "+brl0(sp):"—"}</b></div><div class="eqr"><span>Sangrias</span><b class="num">${sg?"− "+brl0(sg):"—"}</b></div><div class="eqr tot"><span>Deve ter na gaveta</span><b class="num">${brl0(gaveta)}</b></div>
    ${X.fechado?`<div class="cxok ${X.fechado.dif===0?"":"wn"}">Contado: <b>${brl0(X.fechado.contado)}</b> · ${X.fechado.dif===0?"bateu certinho":`diferença de ${brl0(Math.abs(X.fechado.dif))} ${X.fechado.dif>0?"a mais":"a menos"}`}</div>`:""}</div></div>
    <div class="card"><div class="ch"><h3>Sangrias e suprimentos</h3></div><div class="cb">${X.mov.length?X.mov.map(m=>`<div class="li"><div class="gr"><div class="t">${m.t==="sangria"?"Sangria":"Suprimento"} · ${esc(m.obs||"")}</div><div class="s">${m.h}</div></div><b class="num">${m.t==="sangria"?"−":"+"} ${brl0(m.v)}</b></div>`).join(""):`<div class="muted" style="font-size:13px">Nenhuma ainda. Use Sangria para tirar dinheiro da gaveta (pagar fornecedor, vale) e Suprimento para colocar troco.</div>`}</div></div></div></div>`; }

/* indicadores */
function vInd(){ const dd=(a,b)=>Math.round((a-b)/864e5);
  const ativos=PAC.filter(p=>dd(TODAY,p.ult.data)<=90), sumindo=PAC.filter(p=>{const x=dd(TODAY,p.ult.data);return x>60&&x<=150;}), perdidos=PAC.filter(p=>dd(TODAY,p.ult.data)>150); const atend=new Set(); PROF.forEach(pr=>prodMes(pr.nome).it.forEach(a=>atend.add(a.pac)));
  let gaps=[]; PAC.forEach(p=>{ for(let i=1;i<p.hist.length;i++) gaps.push(dd(p.hist[i].data,p.hist[i-1].data)); });
  const freq=Math.round(gaps.reduce((a,b)=>a+b,0)/gaps.length); const ret=Math.round(gaps.filter(g=>g<=45).length/gaps.length*100);
  const novos=PAC.filter(p=>p.desde.getMonth()===TODAY.getMonth()&&p.desde.getFullYear()===TODAY.getFullYear()).length;
  const PR=PROF.filter(p=>!p.novo).map(pr=>{ const p=prodMes(pr.nome); let min=0,disp=0; for(let d=1;d<=TODAY.getDate();d++){ const dt=new Date(TODAY.getFullYear(),TODAY.getMonth(),d); if(dt.getDay()===0) continue; disp+=((dt.getDay()===6?(C.sabadoAte||C.fechaAs||19):(C.fechaAs||19))-(C.abreAs||8))*60; diaAgenda(dt).forEach(a=>{ if(a.prof===pr.nome&&a.status!=="faltou") min+=a.fim-a.ini; }); }
    const cl=PAC.filter(c=>c.hist.length>=2&&c.hist.slice(-2).every(h=>h.prof===pr.nome)).length; return {pr,n:p.n,v:p.v,tk:p.n?p.v/p.n:0,oc:Math.min(99,Math.round(min/disp*100)),cl}; });
  const tkm=Math.round(PR.reduce((a,x)=>a+x.v,0)/Math.max(1,PR.reduce((a,x)=>a+x.n,0)));
  const meses=[5,4,3,2,1,0].map(k=>{ const fim=new Date(TODAY.getFullYear(),TODAY.getMonth()-k+1,0); const ref=k===0?TODAY:fim; const base=PAC.filter(p=>p.desde<=ref); let at=0,pd=0; base.forEach(p=>{ const vs=p.hist.filter(h=>h.data<=ref); if(!vs.length) return; const g=dd(ref,vs[vs.length-1].data); if(g<=90) at++; else if(g<=180) pd++; }); return {m:MES[ref.getMonth()].slice(0,3), at, pd}; });
  const mx=Math.max(...meses.map(m=>m.at+m.pd));
  const H={}; let hmx=0; for(let k=1;k<=28;k++){ const d=addD(TODAY,-k); if(d.getDay()===0) continue; diaAgenda(d).forEach(a=>{ const key=d.getDay()+"-"+Math.floor(a.ini/60); H[key]=(H[key]||0)+1; hmx=Math.max(hmx,H[key]); }); }
  const hrs=[]; for(let h=(C.abreAs||8);h<(C.fechaAs||19);h++) hrs.push(h);
  return top("Indicadores", `Quem volta, quem some e onde crescer · atualizado agora`, `<button class="btn" data-toast="Relatório em PDF gerado">Exportar</button>`) +
  `<div class="g4"><div class="card kpi hl"><div class="l">Clientes atendidos no mês</div><div class="v num">${atend.size}</div><div class="d"><b>${ativos.length}</b> ativos na base (últimos 90 dias)${novos?` · ${novos} novos`:""}</div></div><div class="card kpi"><div class="l">Retenção</div><div class="v num">${ret}%</div><div class="d">voltam em até 45 dias</div></div><div class="card kpi"><div class="l">Frequência média</div><div class="v num">${freq} dias</div><div class="d">entre uma visita e outra</div></div><div class="card kpi"><div class="l">Ticket médio</div><div class="v num">${brl0(tkm)}</div><div class="d">por atendimento avulso</div></div></div>
  <div class="g2e"><div class="card"><div class="ch"><h3>Base ativa × sumindo</h3><span class="muted" style="font-size:12.5px"><i class="lg" style="background:var(--primary)"></i>ativos (até 90 dias) <i class="lg" style="background:color-mix(in srgb,#c0392b 40%,#fff)"></i>sumindo (90 a 180 dias)</span></div><div class="cb"><div class="bars">${meses.map((m,i)=>`<div class="b ${i===5?"cur":""}"><div class="v">${m.at}</div><div class="col stk" style="height:${(m.at+m.pd)/mx*100}%"><i style="height:${m.pd/(m.at+m.pd)*100}%"></i></div><div class="m">${m.m}</div></div>`).join("")}</div></div></div>
   <div class="card"><div class="ch"><h3>Para agir agora</h3></div><div class="cb"><div class="li"><span class="av sm" style="background:var(--accent)">${sumindo.length}</span><div class="gr"><div class="t">Clientes sumindo</div><div class="s">de 60 a 150 dias sem vir: hora de chamar</div></div><button class="btn s" data-v="rel">Ver</button></div><div class="li"><span class="av sm" style="background:#8A5A3B">${perdidos.length}</span><div class="gr"><div class="t">Clientes perdidos</div><div class="s">mais de 150 dias: campanha de volta</div></div><button class="btn s" data-toast="Campanha de volta criada">Criar</button></div>${CLUBE?`<div class="li"><span class="av sm" style="background:var(--primary)">${clubeNums().atraso.length}</span><div class="gr"><div class="t">Assinantes atrasados</div><div class="s">cobrar antes de perder</div></div><button class="btn s" data-v="clube">Cobrar</button></div>`:""}
   ${sumindo.slice(0,4).map(p=>`<div class="li">${avatar(p,"sm")}<div class="gr"><div class="t">${esc(nomeCurto(p))}</div><div class="s">${dd(TODAY,p.ult.data)} dias sem vir · ${esc(p.ult.proc)}</div></div><a class="btn s" target="_blank" rel="noopener" href="${waLink(p.tel,`Fala, ${first(p.nome)}! Sentimos sua falta aqui na ${C.nome}. Bora dar aquele tapa no visual? Agende aqui: ${location.origin+location.pathname}#agendar`)}">${ic("wa")}</a></div>`).join("")}</div></div></div>
  <div class="card"><div class="ch"><h3>Visão por ${PROFT}</h3><span class="muted" style="font-size:12.5px">${MES[TODAY.getMonth()]} até hoje</span></div><div class="cb" style="padding:0;overflow-x:auto"><table class="tbl"><thead><tr><th>${cap(PROFT)}</th><th class="r">Atendimentos</th><th class="r">Faturado</th><th class="r">Ticket médio</th><th class="r">Ocupação</th><th class="r hm">Clientes fiéis</th></tr></thead><tbody>${PR.map(x=>`<tr style="cursor:default"><td><div style="display:flex;gap:10px;align-items:center"><span class="av sm" style="background:${x.pr.cor}">${esc(ini(x.pr.nome))}</span><b>${esc(x.pr.nome)}</b></div></td><td class="r num">${x.n}</td><td class="r num">${brl0(x.v)}</td><td class="r num">${brl0(x.tk)}</td><td class="r"><div class="ocb"><i style="width:${x.oc}%"></i></div><span class="num">${x.oc}%</span></td><td class="r hm num">${x.cl}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="card"><div class="ch"><h3>Horários de pico</h3><span class="muted" style="font-size:12.5px">últimas 4 semanas · quanto mais escuro, mais cheio</span></div><div class="cb" style="overflow-x:auto"><div class="heat" style="grid-template-columns:46px repeat(${hrs.length},minmax(30px,1fr))"><span></span>${hrs.map(h=>`<span class="hh">${h}h</span>`).join("")}${[1,2,3,4,5,6].map(dw=>`<span class="hd">${DOW[dw].slice(0,3)}</span>${hrs.map(h=>{ const v=H[dw+"-"+h]||0; return `<span class="hc" title="${v} atendimentos" style="background:color-mix(in srgb,var(--primary) ${Math.round(v/hmx*90)+4}%,transparent)"></span>`; }).join("")}`).join("")}</div></div></div>`; }

function vMais(){ const n=CLUBE?clubeNums():null; const it=[["ind","Indicadores","chart","Retenção, frequência, pico e visão por "+PROFT],["clube",C.clubeNome||"Assinaturas","star",n?`${n.A.length} assinantes · ${brl0(n.mrr)}/mês`:""],["caixa","Caixa do dia","cash","Entradas, sangrias e fechamento"],["com","Comissões da equipe","fin","Avulsos, pote do clube e vales"],["rel","Relacionamento","rel","Clientes sumidos e mensagens"],["estoque","Estoque","estoque","Produtos e alertas"],["loja","Loja","loja","Venda de produtos"],["proc",TX.procPl,"tesoura","Serviços e preços"],["precos","Preços e produtos","doc","Editar valores"]].filter(x=>x[0]==="com"||navFor().some(n=>n[0]===x[0]));
  return top("Mais","Toda a gestão da barbearia")+`<div class="mgrid">${it.map(([k,l,i,s])=>`<button class="card mcard" ${k==="com"?`data-gocom="1"`:`data-v="${k}"`}><span class="mi">${ic(i)}</span><b>${esc(l)}</b><span>${esc(s)}</span></button>`).join("")}</div>`; }
document.addEventListener("click", e=>{ const t=e.target.closest("[data-cltab],[data-gocom],[data-cxmov],[data-cxfechar],[data-cxok]"); if(!t) return; const d=t.dataset;
  if(d.cltab){ S.clTab=d.cltab; render(); return; }
  if(d.gocom){ S.view="fin"; S.finTab="com"; render(); window.scrollTo(0,0); return; }
  if(d.cxmov){ modal(`<div class="mod-h"><h3>${d.cxmov==="sangria"?"Sangria (retirar da gaveta)":"Suprimento (colocar troco)"}</h3><button class="x" data-close>×</button></div><div class="mod-b"><div class="fld"><label>Valor (R$)</label><input id="cxv" type="number" inputmode="decimal" placeholder="0,00"></div><div class="fld"><label>Motivo</label><input id="cxo" placeholder="${d.cxmov==="sangria"?"Ex.: pagamento do fornecedor":"Ex.: troco"}"></div></div><div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-cxok="${d.cxmov}">Lançar</button></div>`); setTimeout(()=>$("#cxv")?.focus(),50); return; }
  if(d.cxok){ const v=Math.round(+($("#cxv").value||0)*100)/100; if(!(v>0)){ toast("Informe o valor"); return; } const X=cxSt(); const n=new Date(); X.mov.push({t:d.cxok, v, obs:$("#cxo").value, h:pad(n.getHours())+":"+pad(n.getMinutes())}); cxSave(X); closeModal(); render(); toast(d.cxok==="sangria"?"Sangria lançada":"Suprimento lançado"); return; }
  if(d.cxfechar){ const X=cxSt(); const L=cxDia(); const sg=X.mov.filter(m=>m.t==="sangria").reduce((a,m)=>a+m.v,0), sp=X.mov.filter(m=>m.t==="suprimento").reduce((a,m)=>a+m.v,0); const g=200+L.filter(x=>x.forma==="Dinheiro").reduce((a,x)=>a+x.valor,0)+sp-sg;
    modal(`<div class="mod-h"><h3>Fechar o caixa</h3><button class="x" data-close>×</button></div><div class="mod-b"><p class="muted" style="margin:0 0 12px">Conte o dinheiro da gaveta e digite o total. O sistema compara com o que deveria ter (${brl0(g)}).</p><div class="fld"><label>Dinheiro contado (R$)</label><input id="cxc" type="number" inputmode="decimal" value="${g}"></div></div><div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-cxfim="${g}">Fechar caixa</button></div>`); return; }
});
document.addEventListener("click", e=>{ const t=e.target.closest("[data-cxfim]"); if(!t) return; const g=+t.dataset.cxfim; const c=Math.round(+($("#cxc").value||0)*100)/100; const X=cxSt(); X.fechado={contado:c, dif:Math.round((c-g)*100)/100}; cxSave(X); closeModal(); render(); toast("Caixa fechado · resumo enviado para o dono no WhatsApp"); });

/* ---------- COMISSÕES E EQUIPE ---------- */
const PROFT = C.seg==="barbearia" ? "barbeiro" : "profissional";
function prodMes(nome){ let v=0,n=0; const it=[]; for(let d=1; d<=TODAY.getDate(); d++){ const dd=new Date(TODAY.getFullYear(),TODAY.getMonth(),d); diaAgenda(dd).forEach(a=>{ if(a.prof===nome && a.status!=="faltou" && a.valor>0 && (dd<TODAY||a.status==="atendido"||a.status==="atendimento")){ v+=a.valor; n++; it.push(a); } }); } return {v,n,it}; }
function comDe(pr){ const p=prodMes(pr.nome); const pt=poteDe(pr); if(pt){ p.v=pt.avV; p.n=pt.avN; p.it=pt.avIt; } const r=rng(C.slug+"cm"+pr.nome); const prodV = pr.novo?0:Math.round(p.v*(0.05+r()*0.06)/5)*5; const cs=pr.comissao||0, cp=pr.comProd ?? (cs?0.1:0); const vale = EQ.vale[pr.nome] ?? (pr.novo||!cs?0:[0,100,150,200][Math.floor(r()*4)]); const c=Math.round(p.v*cs), c2=Math.round(prodV*cp); const pc=pt&&cs?Math.round(pt.atr*(C.poteCom||cs)):0; return Object.assign({pr,prodV,cs,cp,c,c2,vale,pote:pt,pc,pagar:Math.max(0,c+c2+pc-vale),pago:!!EQ.pago[pr.nome]},p); }
const pctF = v => Math.round((v||0)*100)+"%";
function vComissoes(){
  const L=PROF.map(comDe); const com=L.filter(x=>x.cs);
  const tProd=L.reduce((a,x)=>a+x.v,0), tC=com.reduce((a,x)=>a+x.c+x.pc,0), tP=com.reduce((a,x)=>a+x.c2,0), aPagar=com.filter(x=>!x.pago).reduce((a,x)=>a+x.pagar,0), pago=com.filter(x=>x.pago).reduce((a,x)=>a+x.pagar,0);
  const fech = new Date(TODAY.getFullYear(),TODAY.getMonth()+1,5);
  return `<div class="g4">
    <div class="card kpi hl"><div class="l">${C.recursos.gestao?"Serviços avulsos da equipe":"Produção da equipe"}</div><div class="v num">${brl0(tProd)}</div><div class="d"><b>${L.reduce((a,x)=>a+x.n,0)}</b> atendimentos no mês</div></div>
    <div class="card kpi"><div class="l">${C.recursos.gestao?"Comissão serviços + pote":"Comissão de serviços"}</div><div class="v num">${brl0(tC)}</div><div class="d">calculada a cada atendimento</div></div>
    <div class="card kpi"><div class="l">Comissão de produtos</div><div class="v num">${brl0(tP)}</div><div class="d">sobre pomadas, óleos e balms vendidos</div></div>
    <div class="card kpi"><div class="l">A pagar</div><div class="v num">${brl0(aPagar)}</div><div class="d">${pago?`<b>${brl0(pago)}</b> já pagos · `:""}fechamento em ${fmtD(fech)}</div></div></div>
  ${C.recursos.gestao?poteCard():""}<div class="eqg">${L.map(x=>{ const pr=x.pr;
    return `<div class="card eqc"><div class="eqh"><span class="av" style="background:${pr.cor}">${esc(ini(pr.nome))}</span><div class="gr"><div class="t">${esc(pr.nome)}${pr.novo?` <span class="tag ok">novo</span>`:""}</div><div class="s">${esc(pr.funcao||cap(PROFT))}</div></div>${x.cs?(x.pago?`<span class="tag ok">Pago</span>`:`<span class="tag wn">A pagar</span>`):`<span class="tag">Sócio</span>`}</div>
      <div class="eqr"><span>Atendimentos</span><b class="num">${x.n}</b></div>
      <div class="eqr"><span>${C.recursos.gestao?"Serviços avulsos":"Produziu em serviços"}</span><b class="num">${brl0(x.v)}</b></div>
      ${x.cs?`<div class="eqr"><span>Comissão serviços <i>${pctF(x.cs)}</i></span><b class="num">${brl0(x.c)}</b></div>
      ${x.pote?`<div class="eqr"><span>Pote do ${esc(C.clubeCurto||"clube")} <i>${x.pote.fichas} fichas</i></span><b class="num">${brl0(x.pc)}</b></div>`:""}
      <div class="eqr"><span>Produtos vendidos ${brl0(x.prodV)} <i>${pctF(x.cp)}</i></span><b class="num">${brl0(x.c2)}</b></div>
      <div class="eqr"><span>Vales e adiantamentos</span><b class="num" style="color:var(--bd)">${x.vale?"− "+brl0(x.vale):"—"}</b></div>
      <div class="eqr tot"><span>Total a receber</span><b class="num">${brl0(x.pagar)}</b></div>`
      :`<div class="eqr"><span>Comissão</span><b class="muted" style="font-weight:500">recebe pelo lucro</b></div>`}
      <div class="eqb"><button class="btn s" data-eqext="${esc(pr.nome)}">Extrato</button>${x.cs?`<button class="btn s" data-eqedit="${esc(pr.nome)}">Comissão e vale</button>${x.pago?"":`<button class="btn s p" data-eqpagar="${esc(pr.nome)}">Pagar</button>`}`:""}${pr.novo?`<button class="btn s" data-eqdel="${esc(pr.nome)}">Remover</button>`:""}</div></div>`; }).join("")}
    <button class="card eqadd" data-eqnovo="1">${ic("plus",2)}<b>Cadastrar ${PROFT}</b><span>Ele já entra na agenda e no agendamento online dos clientes</span></button></div>
  <div class="card"><div class="ch"><h3>Como a comissão funciona</h3></div><div class="cb"><div class="li"><div class="gr"><div class="t">Automática</div><div class="s">Cada atendimento finalizado já soma na comissão do ${PROFT} que atendeu. Faltas e cancelamentos não contam.</div></div></div><div class="li"><div class="gr"><div class="t">Serviços e produtos com percentuais diferentes</div><div class="s">Cada ${PROFT} tem o seu percentual, e dá para mudar quando quiser.</div></div></div><div class="li"><div class="gr"><div class="t">Vales descontados no fechamento</div><div class="s">Adiantamentos lançados durante o mês saem do total na hora de pagar.</div></div></div></div></div>`;
}
function eqCadModal(){
  const grp=C.categorias.map(c=>({c,l:PROC.filter(p=>p.cat===c.k)})).filter(g=>g.l.length);
  modal(`<div class="mod-h"><div><h3>Cadastrar ${PROFT}</h3><div class="muted" style="margin-top:4px">Ele já aparece na agenda e no agendamento online</div></div><button class="x" data-close>×</button></div>
  <div class="mod-b"><div class="fld"><label>Nome</label><input id="eqN" placeholder="Ex.: Lucas Ferreira" autocomplete="off"></div>
   <div class="qa" style="gap:0 14px"><div class="fld" style="border:0;padding:0"><label>WhatsApp</label><input id="eqT" placeholder="(85) 9 0000-0000" inputmode="tel"></div><div class="fld" style="border:0;padding:0"><label>Função</label><select id="eqF"><option>${cap(PROFT)}</option><option>${cap(PROFT)} sênior</option><option>Aprendiz</option></select></div></div>
   <div class="qa" style="gap:0 14px"><div class="fld" style="border:0;padding:0"><label>Comissão em serviços (%)</label><input id="eqC" type="number" value="40" min="0" max="100"></div><div class="fld" style="border:0;padding:0"><label>Comissão em produtos (%)</label><input id="eqP" type="number" value="10" min="0" max="100"></div></div>
   <div class="fld"><label>Serviços que ele faz</label><div id="eqS" class="eqs">${grp.map(g=>`<div class="eqsg"><div class="eqst">${esc(g.c.l)}</div>${g.l.map(p=>`<label><input type="checkbox" value="${esc(p.nome)}" ${g.c.k==="qui"?"":"checked"}> ${esc(p.nome)}</label>`).join("")}</div>`).join("")}</div></div></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-eqsalvar="1">Cadastrar</button></div>`, true);
  setTimeout(()=>$("#eqN")?.focus(),50);
}
function eqSalvar(){
  const nome=($("#eqN").value||"").trim().replace(/\s+/g," "); if(nome.length<3){ toast("Informe o nome"); return; }
  if(C.equipe.some(e=>e.nome.toLowerCase()===nome.toLowerCase())){ toast("Já existe alguém com esse nome"); return; }
  const servs=[...document.querySelectorAll("#eqS input:checked")].map(i=>i.value); if(!servs.length){ toast("Marque ao menos um serviço"); return; }
  const cores=["#4E6E5D","#5B6B7A","#7A5B6B","#8C6D4F","#6B5B8C","#3F6B7A"];
  const pc_=v=>Math.min(100,Math.max(0,Number(v)||0))/100;
  const n={nome, funcao:$("#eqF").value, cor:cores[EQ.add.length%cores.length], comissao:pc_($("#eqC").value), comProd:pc_($("#eqP").value), tel:$("#eqT").value, servs, desde:iso(TODAY)};
  EQ.add.push(n); eqSave();
  const o=Object.assign({},n,{novo:true}); C.equipe.push(o); PROF.push(o);
  PROC.forEach(p=>{ const faz=servs.includes(p.nome); if(!p.prof){ if(!faz) p.prof=PROF.filter(x=>x!==o).map(x=>x.nome); } else if(faz && !p.prof.includes(nome)) p.prof.push(nome); });
  render();
  modal(`<div class="mod-h"><h3>${esc(first(nome))} foi cadastrado</h3><button class="x" data-close>×</button></div><div class="mod-b"><div class="eqok">${ic("check",2.2)}</div><p style="text-align:center;margin:0 0 6px">${esc(nome)} já aparece na <b>agenda</b> e no <b>agendamento online</b> para os clientes escolherem.</p><p class="muted" style="text-align:center;font-size:13px;margin:0">${servs.length} serviços · comissão de ${pctF(n.comissao)} em serviços e ${pctF(n.comProd)} em produtos</p></div>
  <div class="mod-f"><button class="btn" data-v="agenda">Ver na agenda</button><a class="btn p" href="#agendar">Abrir agendamento do cliente</a></div>`);
}
function eqExtrato(nome){
  const pr=PROF.find(x=>x.nome===nome); const x=comDe(pr); const it=x.it.slice().reverse();
  modal(`<div class="mod-h"><div><h3>Extrato de ${esc(first(nome))}</h3><div class="muted" style="margin-top:4px">${x.n} atendimentos em ${MES[TODAY.getMonth()]} · ${brl0(x.v)} produzidos</div></div><button class="x" data-close>×</button></div>
  <div class="mod-b" style="max-height:60vh;overflow:auto">${it.length?`<table class="tbl"><thead><tr><th>Dia</th><th>${esc(TX.procSg)}</th><th class="r">Valor</th>${x.cs?`<th class="r">Comissão</th>`:""}</tr></thead><tbody>${it.map(a=>`<tr style="cursor:default"><td class="num">${a.dia.slice(8)}/${a.dia.slice(5,7)} <span class="muted">${hm(a.ini)}</span></td><td>${esc(a.proc)}<div class="muted" style="font-size:12px">${esc(nomeCurto(pacById(a.pac)))}</div></td><td class="r num">${brl0(a.valor)}</td>${x.cs?`<td class="r num" style="font-weight:600">${brl(a.valor*x.cs)}</td>`:""}</tr>`).join("")}</tbody></table>`:`<div class="empty" style="padding:30px 0">Nenhum atendimento finalizado este mês ainda.</div>`}</div>
  <div class="mod-f"><button class="btn" data-close>Fechar</button><button class="btn p" data-toast="Extrato enviado pelo WhatsApp">${ic("wa")}Enviar para ${esc(first(nome))}</button></div>`, true);
}
function eqEditModal(nome){
  const pr=PROF.find(x=>x.nome===nome); const x=comDe(pr);
  modal(`<div class="mod-h"><h3>${esc(nome)}</h3><button class="x" data-close>×</button></div><div class="mod-b">
   <div class="qa" style="gap:0 14px"><div class="fld" style="border:0;padding:0"><label>Comissão em serviços (%)</label><input id="eeC" type="number" value="${Math.round(x.cs*100)}"></div><div class="fld" style="border:0;padding:0"><label>Comissão em produtos (%)</label><input id="eeP" type="number" value="${Math.round(x.cp*100)}"></div></div>
   <div class="fld"><label>Vales e adiantamentos do mês (R$)</label><input id="eeV" type="number" value="${x.vale}"></div></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-eqeditok="${esc(nome)}">Salvar</button></div>`);
}
document.addEventListener("click", e=>{
  const t=e.target.closest("[data-ftab],[data-eqnovo],[data-eqsalvar],[data-eqext],[data-eqedit],[data-eqeditok],[data-eqpagar],[data-eqdel]"); if(!t) return; const d=t.dataset;
  if(d.ftab){ S.finTab=d.ftab; render(); return; }
  if(d.eqnovo){ eqCadModal(); return; }
  if(d.eqsalvar){ eqSalvar(); return; }
  if(d.eqext){ eqExtrato(d.eqext); return; }
  if(d.eqedit){ eqEditModal(d.eqedit); return; }
  if(d.eqeditok){ const pr=PROF.find(x=>x.nome===d.eqeditok); const f=v=>Math.min(100,Math.max(0,Number(v)||0))/100; pr.comissao=f($("#eeC").value); pr.comProd=f($("#eeP").value); EQ.pct[pr.nome]={s:pr.comissao,p:pr.comProd}; EQ.vale[pr.nome]=Math.max(0,Number($("#eeV").value)||0); eqSave(); closeModal(); render(); toast("Comissão atualizada"); return; }
  if(d.eqpagar){ const x=comDe(PROF.find(y=>y.nome===d.eqpagar)); EQ.pago[d.eqpagar]=true; eqSave(); render(); toast(`${brl0(x.pagar)} pagos a ${first(d.eqpagar)} · recibo enviado pelo WhatsApp`); return; }
  if(d.eqdel){ const n=d.eqdel; EQ.add=EQ.add.filter(x=>x.nome!==n); delete EQ.pct[n]; delete EQ.vale[n]; delete EQ.pago[n]; eqSave(); [C.equipe,PROF].forEach(arr=>{ const i=arr.findIndex(x=>x.nome===n); if(i>=0) arr.splice(i,1); }); PROC.forEach(p=>{ if(p.prof) p.prof=p.prof.filter(x=>x!==n); }); render(); toast(`${first(n)} removido da equipe`); return; }
});

/* ---------- ESTOQUE ---------- */
function vEstoque(){
  const crit=EST.filter(e=>estSit(e)==="bd").length, ven=EST.filter(e=>e.vence<=45).length;
  return top("Estoque", TX.estSub, `<button class="btn p" data-toast="Entrada de nota aberta">${ic("plus",2)}Entrada de produto</button>`) + `
  <div class="g4"><div class="card kpi"><div class="l">Itens</div><div class="v num">${EST.length}</div><div class="d">${EST.reduce((a,e)=>a+e.qtd,0)} unidades</div></div><div class="card kpi"><div class="l">Valor em estoque</div><div class="v num">${brl0(EST.reduce((a,e)=>a+e.qtd*e.custo,0))}</div><div class="d">pelo preço de compra</div></div><div class="card kpi"><div class="l">Abaixo do mínimo</div><div class="v num" style="color:${crit?"var(--bd)":"inherit"}">${crit}</div><div class="d">repor esta semana</div></div><div class="card kpi"><div class="l">Vencendo em 45 dias</div><div class="v num" style="color:${ven?"var(--wn)":"inherit"}">${ven}</div><div class="d">usar primeiro</div></div></div>
  <div class="card tw"><table class="tbl"><thead><tr><th>Produto</th><th class="hm">Lote</th><th>Validade</th><th class="r">Quantidade</th><th class="hm r">Custo</th><th class="r"></th></tr></thead><tbody>
  ${EST.slice().sort((a,b)=>({bd:0,wn:1,ok:2}[estSit(a)]-{bd:0,wn:1,ok:2}[estSit(b)])).map(e=>`<tr data-ested="${e._i}" style="cursor:pointer" title="Toque para corrigir"><td><div style="font-weight:600">${esc(e.item)}</div><div class="muted" style="font-size:12px">${esc(e.cat||"")}</div></td><td class="hm num">${esc(e.lote)}</td><td><span class="tag ${e.vence<=45?"wn":""}">${fmtDL(e.validade)}</span></td><td class="r"><span class="tag ${e.qtd<=e.min?"bd":"ok"}">${e.qtd} ${esc(e.unid)}</span><div class="muted" style="font-size:11px;margin-top:3px">mínimo ${e.min}</div></td><td class="hm r num">${brl(e.custo)}</td><td class="r"><button class="btn xs" data-ested="${e._i}">${ic("doc")}<span class="hm">Editar</span></button></td></tr>`).join("")}
  </tbody></table></div>
  <div class="muted" style="font-size:12.5px;margin:10px 2px 0">Lançou algo errado? Toque no produto para corrigir quantidade, mínimo, lote ou validade.</div>
  ${ESTED.log.length?`<div class="card" style="margin-top:16px"><div class="ch"><h3>Correções recentes</h3><span class="muted" style="font-size:12.5px">${ESTED.log.length} registro${ESTED.log.length>1?"s":""}</span></div><div class="cb">${ESTED.log.slice(0,8).map(x=>`<div class="li"><div class="gr"><div class="t">${esc(x.item)}</div><div class="s">${esc(x.mud)} · ${esc(x.motivo)}</div></div><div style="text-align:right;font-size:12px" class="muted">${esc(x.quem)}<br>${esc(fmtD(new Date(x.quando)))} ${new Date(x.quando).toTimeString().slice(0,5)}</div></div>`).join("")}</div></div>`:""}`;
}

/* ---------- LOJA (produtos para revenda) ---------- */
function vLoja(){
  const L=C.loja||[]; const r=rng(C.slug+"loja");
  const vend=L.map(x=>({...x, n:between(4,26,r)}));
  return top("Loja", TX.lojaSub, `<button class="btn p" data-toast="Venda aberta">${ic("plus",2)}Registrar venda</button>`) + `
  <div class="g4"><div class="card kpi hl"><div class="l">Vendas no mês</div><div class="v num">${brl0(vend.reduce((a,x)=>a+x.n*x.preco,0))}</div><div class="d">${vend.reduce((a,x)=>a+x.n,0)} itens</div></div>${vend.slice(0,3).map(x=>`<div class="card kpi"><div class="l">${esc(x.nome)}</div><div class="v num">${x.n}</div><div class="d">vendidos · ${x.est} em estoque</div></div>`).join("")}</div>
  <div class="card tw"><table class="tbl"><thead><tr><th>Produto</th><th class="r">Preço</th><th class="r hm">Vendidos no mês</th><th class="r">Estoque</th></tr></thead><tbody>${vend.map(x=>`<tr style="cursor:default"><td><div style="font-weight:600">${esc(x.nome)}</div><div class="muted" style="font-size:12px">${esc(x.desc)}</div></td><td class="r num">${brl(x.preco)}</td><td class="r hm num">${x.n}</td><td class="r"><span class="tag ${x.est<=5?"bd":"ok"}">${x.est} un</span></td></tr>`).join("")}</tbody></table></div>`;
}

/* ---------- RELACIONAMENTO ---------- */
function vRel(){
  const ret = PAC.filter(p=>p.volta && p.volta<=addD(TODAY,30) && p.volta>=addD(TODAY,-60)).sort((a,b)=>a.volta-b.volta).slice(0,8);
  const cols=["novo","aval","prop","fechou"].map((k,i)=>[k,TX.funil[i]]);
  const sumF=LEADS.fechou.reduce((a,x)=>a+x.valor,0);
  return top("Relacionamento", TX.relSub, "") + `
  <div class="card" style="margin-bottom:18px"><div class="ch"><h3>Funil de ${TX.novos} ${esc(C.termoPaciente.plural.toLowerCase())}</h3><span class="muted" style="font-size:12.5px">${LEADS.fechou.length} fecharam este mês · ${brl0(sumF)}</span></div><div class="cb"><div class="kanban">
   ${cols.map(([k,l])=>`<div class="kcol"><h4>${l}<span class="muted">${LEADS[k].length}</span></h4>${LEADS[k].map((x,j)=>{ const ci=FUN_K.indexOf(k); return `<div class="kc"><div class="t">${esc(x.nome)}</div><div class="s">${esc(x.interesse)}</div><div class="f"><span class="tag">${esc(x.origem)}</span><span class="muted">${x.quando===0?"hoje":`${x.quando}d`}</span></div>
     <div class="kmv"><button class="kar" data-kmv="${k}|${j}|-1" ${ci===0?"disabled":""} title="Voltar para ${esc(TX.funil[ci-1]||"")}" aria-label="Mover para a esquerda">‹</button><span>${ci+1}/${FUN_K.length}</span><button class="kar" data-kmv="${k}|${j}|1" ${ci===FUN_K.length-1?"disabled":""} title="Avançar para ${esc(TX.funil[ci+1]||"")}" aria-label="Mover para a direita">›</button></div></div>`; }).join("")}</div>`).join("")}
  </div></div></div>
  <div class="g2e"><div class="card"><div class="ch"><h3>${esc(TX.retornos)}</h3></div><div class="cb">${ret.map(p=>{ const d=Math.round((p.volta-TODAY)/864e5); return `<div class="li"><span class="click" data-pac="${p.id}" style="cursor:pointer">${avatar(p,"sm")}</span><div class="gr"><div class="t">${esc(p.nome)}${p.tutor?` <span class="muted" style="font-weight:400">· ${esc(first(p.tutor))}</span>`:""}</div><div class="s">${esc(p.ult.proc)} · ${d<0?`venceu há ${-d} dias`:`vence ${fmtD(p.volta)}`}</div></div><button class="btn xs" data-wa="retorno|${p.id}">${ic("wa")}Chamar</button></div>`; }).join("")}</div></div>
   ${MSGA?msgCard():`<div class="card"><div class="ch"><h3>Mensagens automáticas</h3></div><div class="cb">${C.mensagens.map((m,i)=>`<div class="li"><div class="gr"><div class="t">${esc(m.t)}</div><div class="s">${esc(m.q)}</div></div><span class="tag ok">Ativa</span><button class="btn xs" data-msg="${i}">Ver</button></div>`).join("")}</div></div>`}</div>${posCard()}`;
}

/* ---------- AGENDAMENTO ONLINE LIGADO À AGENDA (C.recursos.agOnline) ---------- */
const AGON=!!C.recursos.agOnline;
const profDe=sv=>PROF.filter(e=>!sv.prof||sv.prof.includes(e.nome));
const livreEm=(nome,d,ini,dur)=>!diaAgenda(d).some(a=>a.prof===nome&&a.status!=="faltou"&&a.ini<ini+dur&&a.fim>ini);
function horasLivres(sv,d,prof){
  const fim=(d.getDay()===6?(C.sabadoAte||13):(C.fechaAs||19))*60, P=profDe(sv).filter(e=>!prof||prof==="Sem preferência"||e.nome===prof), L=[];
  for(let m=(C.abreAs||8)*60;m+sv.dur<=fim;m+=30){ if(iso(d)===iso(TODAY)&&m<nowMin+30) continue; if(P.some(e=>livreEm(e.nome,d,m,sv.dur))) L.push(m); } return L;
}
function reservaOnline(){
  const b=S.book, sv=PROC.filter(p=>p.online!==false).slice(0,C.bookMax||8)[b.svc], days=[]; for(let i=0;days.length<12;i++){ const d=addD(TODAY,i); if(d.getDay()!==0) days.push(d); }
  const nome=(b.nome||"").trim().replace(/\s+/g," "); let tel=(b.tel||"").replace(/\D/g,""); if(tel.length>11&&tel.startsWith("55")) tel=tel.slice(2);
  if(nome.length<3){ toast("Escreva o seu nome"); $("#bkN").focus(); return false; }
  if(tel.length<10||tel.length>11){ toast("Escreva o seu WhatsApp com DDD"); $("#bkT").focus(); return false; }
  const d=days[b.dia], [h,m]=b.hora.split(":").map(Number), ini=h*60+m, pr=profDe(sv).find(e=>(!b.prof||b.prof==="Sem preferência"||e.nome===b.prof)&&livreEm(e.nome,d,ini,sv.dur));
  if(!pr){ b.hora=null; renderBooking(); toast("Esse horário acabou de ser ocupado. Escolha outro."); return false; }
  let p=PAC.find(x=>x.tel.replace(/\D/g,"")===tel);
  if(!p){ const o={id:"pn"+Date.now(),nome,tel:`(${tel.slice(0,2)}) ${tel.slice(2,-4)}-${tel.slice(-4)}`,nasc:"",origem:"Agendamento online",alergia:"",desde:iso(TODAY)}; TG.novos.push(o); tgSalvar(); p=pacNova(o); PAC.push(p); }
  const a={id:"n"+Date.now(),dia:iso(d),ini,fim:ini+sv.dur,prof:pr.nome,proc:sv.nome,pac:p.id,sala:C.salas?C.salas[0]:"",valor:precoDe(sv,p),origem:"Agendamento online",status:"aguardando"};
  const L=diaAgenda(d); L.push(Object.assign({},a)); L.sort((x,y)=>x.ini-y.ini); DIA.add.push(Object.assign({nv:1},a)); diaSalvar(); b.prof=pr.nome; return true;
}
const onNovos=()=>AGON?DIA.add.filter(a=>a.nv&&a.dia>=iso(TODAY)&&pacById(a.pac)):[];
function onAviso(){
  const L=onNovos(); if(!L.length||S.role==="prof") return "";
  return `<div class="card on-av"><div class="ch"><h3>${L.length===1?"1 novo agendamento online":`${L.length} novos agendamentos online`}</h3></div><div class="cb">${L.slice().sort((a,b)=>(a.dia+pad(a.ini)).localeCompare(b.dia+pad(b.ini))).map(a=>{ const p=pacById(a.pac), d=pData(a.dia); return `<div class="li"><div class="gr"><div class="t">${esc(p.nome)}</div><div class="s">${cap(DOW[d.getDay()])}, ${fmtD(d)} às ${hm(a.ini)} · ${esc(a.proc)} · ${esc(a.prof)}</div></div><button class="btn xs p" data-onver="${a.id}">Ver na agenda</button></div>`; }).join("")}</div></div>`;
}
document.addEventListener("input", e=>{ if(e.target.id==="bkN") S.book.nome=e.target.value; if(e.target.id==="bkT") S.book.tel=e.target.value; });
document.addEventListener("click", e=>{ const t=e.target.closest("[data-onver]"); if(!t) return; const a=DIA.add.find(x=>x.id===t.dataset.onver); delete a.nv; diaSalvar(); S.dia=pData(a.dia); S.dia.setHours(0); S.view="agenda"; render();
  setTimeout(()=>{ const el=document.querySelector(`#ag [data-ap="${a.id}"]`); if(!el) return; el.scrollIntoView({block:"center",behavior:"smooth"}); el.classList.add("fl-alvo"); setTimeout(()=>el.classList.remove("fl-alvo"),5000); },150); });
/* se a cliente agendar em outra aba deste navegador, a tela da equipe atualiza sozinha */
if(AGON) window.addEventListener("storage", e=>{
  if(e.key!==DIAK||!e.newValue) return; const N=lerLS(DIAK,{}), T=lerLS(TGK,{}); (T.novos||[]).forEach(o=>{ if(!pacById(o.id)){ TG.novos.push(o); PAC.push(pacNova(o)); } }); Object.assign(TG.pac,T.pac||{});
  const antes=new Set(DIA.add.map(a=>a.id)); Object.assign(DIA,N); const nv=DIA.add.filter(a=>!antes.has(a.id));
  nv.forEach(a=>{ const L=AGENDA[a.dia]; if(L&&!L.some(x=>x.id===a.id)){ L.push(Object.assign({},a)); L.sort((x,y)=>x.ini-y.ini); } }); Object.values(AGENDA).flat().forEach(a=>{ if(DIA.st[a.id]) a.status=DIA.st[a.id]; });
  if(!S.logged||S.role==="cliente"||PUB()||S.view==="online") return; const f=document.activeElement; if(!(f&&/INPUT|TEXTAREA/.test(f.tagName)&&f.closest("#main"))) render();
  const o=nv.find(a=>a.nv); if(o) toast(`Novo agendamento online: ${pacById(o.pac).nome}, ${fmtD(pData(o.dia))} às ${hm(o.ini)}`);
});

/* ---------- AGENDAMENTO ONLINE (visão da cliente) ---------- */
function renderBooking(){
  const b=S.book; const svcs=PROC.filter(p=>p.online!==false).slice(0,C.bookMax||8);
  const days=[]; for(let i=0,d=new Date(TODAY);days.length<12;i++){ d=addD(TODAY,i); if(d.getDay()!==0) days.push(d); }
  const r=rng(C.slug+"bk"+b.dia);
  const ESCPROF=(C.seg==="barbearia"||C.seg==="salao"||AGON)&&PROF.length>1;
  let base=["08:00","09:00","09:30","10:30","11:00","13:30","14:00","15:00","15:30","16:30","17:00","18:00"];
  if(ESCPROF){ base=[]; for(let m=(C.abreAs||8)*60;m<(C.fechaAs||19)*60;m+=30) base.push(`${String(Math.floor(m/60)).padStart(2,"0")}:${m%60?"30":"00"}`); }
  const r2=rng(C.slug+"bk"+b.dia+(b.prof||""));
  const hrs=base.map(h=>({h, off:(ESCPROF?r2():r())<.35 || (b.dia===0 && Number(h.slice(0,2))<=NOW.getHours())}));
  const sv=svcs[b.svc];
  if(AGON) hrs.splice(0,hrs.length,...(sv?horasLivres(sv,days[b.dia],b.prof):[]).map(m=>({h:hm(m),off:false})));
  const profs=sv&&ESCPROF?PROF.filter(e=>!sv.prof||sv.prof.includes(e.nome)):[];
  const nProf=ESCPROF?1:0; const temProf=!ESCPROF||b.prof!=null;
  const linkCli=location.origin+location.pathname+"#agendar";
  $("#root").innerHTML = `${PUB()?"":S.role==="cliente"?`<button class="btn s book-back" data-v="portal">${ic("left")}Minha área</button>`:`<button class="btn s book-back" data-v="hoje">${ic("left")}Voltar ao sistema</button><div class="book-link"><div><b>Link de agendamento para os ${esc((C.termoPaciente&&C.termoPaciente.plural||"clientes").toLowerCase())}</b><span>${esc(linkCli)}</span></div><button class="btn s" data-copylink="1">Copiar</button><a class="btn s" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("Agende seu horário na "+C.nome+" por aqui: "+linkCli)}">WhatsApp</a><a class="btn s" href="#agendar" target="_blank" rel="noopener">Abrir</a></div>`}
  <div class="book"><div class="book-hero">${C.logo(true,false,true)}<div class="tg">${esc(C.frase||"")}</div></div>
   <div class="book-b">${b.ok?`<div style="text-align:center;padding:30px 6px"><div style="width:64px;height:64px;border-radius:50%;background:var(--ok-bg);color:var(--ok);display:grid;place-items:center;margin:0 auto 16px">${ic("check",2.2).replace('<svg','<svg width="30" height="30"')}</div><h2 class="disp" style="margin:0 0 8px">Horário reservado</h2><p class="muted">${esc(sv.nome)}${b.prof&&b.prof!=="Sem preferência"?` com ${esc(pnome(b.prof))}`:""} · ${cap(DOW[days[b.dia].getDay()])}, ${fmtD(days[b.dia])} às ${b.hora}</p><p class="muted" style="font-size:13px">${esc(TX.bookOk)}</p><button class="btn" style="margin-top:12px" data-book="reset">Fazer outro agendamento</button></div>`:`
    <h4>1. Escolha o ${esc(TX.procSg.toLowerCase())}</h4>${(()=>{ const card=(p,i)=>`<div class="svc ${b.svc===i?"on":""}" data-book="svc|${i}"><div><div class="t">${esc(p.nome)}</div><div class="s">${p.dur} min${p.online==="avaliacao"?" · avaliação gratuita":""}</div></div><div class="num" style="font-weight:600">${p.online==="avaliacao"?"Avaliação":(p.precoTxt||(PETSEG&&p.porte!==false?"a partir de "+brl0(p.preco):brl0(p.preco)))}</div></div>`;
      const muitos=svcs.length>8;
      if(muitos && b.svc!=null) return card(sv,b.svc)+`<button class="lk trocar" data-book="svc|x">Trocar ${esc(TX.procSg.toLowerCase())}</button>`;
      if(!muitos) return svcs.map(card).join("");
      return [...C.categorias,{k:null,l:"Outros"}].map(c=>{ const l=svcs.map((p,i)=>[p,i]).filter(([p])=>c.k===null?!CAT[p.cat]:p.cat===c.k); return l.length?`<div class="svct">${esc(c.l)}</div><div class="svcg">${l.map(([p,i])=>card(p,i)).join("")}</div>`:""; }).join(""); })()}
    ${b.svc!=null&&ESCPROF?`<h4>2. Escolha o ${C.seg==="barbearia"?"barbeiro":"profissional"}</h4><div class="profs">${[{nome:"Sem preferência",funcao:"o primeiro livre"},...profs].map((e,i)=>`<div class="pf ${b.prof===e.nome?"on":""}" data-book="prof|${esc(e.nome)}"><span class="pfa" style="background:${e.cor||"var(--tint)"};color:${e.cor?"#fff":"var(--ink)"}">${i?esc(e.nome.split(" ").map(x=>x[0]).slice(0,2).join("")):"★"}</span><div><b>${esc(i?pnome(e.nome):e.nome)}</b><small>${esc(e.funcao||"")}</small></div></div>`).join("")}</div>`:""}
    ${b.svc!=null&&temProf?`<h4>${2+nProf}. Escolha o dia</h4><div class="days">${days.map((d,i)=>`<div class="dy ${b.dia===i?"on":""}" data-book="dia|${i}"><small>${DOW[d.getDay()].slice(0,3)}</small><b>${d.getDate()}</b></div>`).join("")}</div>
    <h4>${3+nProf}. Escolha o horário</h4><div class="hrs">${hrs.map(x=>`<div class="hr ${x.off?"off":""} ${b.hora===x.h?"on":""}" data-book="hora|${x.h}">${x.h}</div>`).join("")||`<p class="muted" style="grid-column:1/-1;margin:0">Sem horário livre neste dia. Escolha outro.</p>`}</div>`:""}
    ${b.hora?`<h4>${4+nProf}. Seus dados</h4><div class="fld"><label for="bkN">Nome</label><input id="bkN" autocomplete="name" value="${esc(b.nome||"")}" placeholder="Seu nome completo"></div>${PETSEG?`<div class="fld"><label>Nome e raça do pet</label><input placeholder="Ex.: Thor, Shih-tzu"></div>`:""}${C.recursos.taxi?`<label style="display:flex;gap:8px;align-items:center;font-size:13px;margin:-2px 0 14px"><input type="checkbox"> Quero táxi dog (buscamos e levamos)</label>`:""}<div class="fld"><label for="bkT">WhatsApp</label><input id="bkT" autocomplete="tel" value="${esc(b.tel||"")}" placeholder="(85) 9 0000-0000" inputmode="tel"></div><button class="btn p w" data-book="ok">Confirmar agendamento</button>`:""}`}
    <p class="muted" style="text-align:center;font-size:12px;margin-top:26px">${esc(C.endereco||"")}</p>${PUB()?`<div style="text-align:center;margin-top:18px;padding-bottom:20px"><a class="btn s" href="#" data-gestao="1">${ic("left")}Acesso da equipe (gestão)</a></div>`:""}</div></div>`;
}

/* ---------- PROFISSIONAL: minha agenda ---------- */
function vMinha(){
  const me=meProf(); const d=S.dia; const isT=iso(d)===iso(TODAY);
  const ag=diaAgenda(d).filter(a=>a.prof===me.nome);
  const feitos=ag.filter(a=>a.status==="atendido").length;
  const prox=ag.find(a=>a.status==="atendimento") || ag.find(a=>a.status==="confirmado"||a.status==="aguardando");
  const pm=prodMes(me.nome); const cm=me.comissao?comDe(me):null;
  const h=NOW.getHours(); const saud=h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
  return top(`${saud}, ${esc(first(me.nome.replace(/^(Dra?\.)\s*/,"")))}`, `${esc(me.funcao)} · ${cap(DOW[d.getDay()])}, ${d.getDate()} de ${MES[d.getMonth()]}`, `<div class="pp-dias"><button class="btn s" data-dia="-1">${ic("left")}</button><button class="btn s ${isT?"p":""}" data-dia="0">Hoje</button><button class="btn s" data-dia="1" style="transform:scaleX(-1)">${ic("left")}</button></div>`) + `
  <div class="g4">
   <div class="card kpi hl"><div class="l">${isT?"Hoje":"No dia"}</div><div class="v num">${ag.length}</div><div class="d">${feitos} feito${feitos===1?"":"s"} · ${ag.length-feitos} pela frente</div></div>
   <div class="card kpi"><div class="l">${prox&&prox.status==="atendimento"?"Atendendo agora":"Próximo"}</div><div class="v" style="font-size:20px">${prox?esc(nomeCurto(pacById(prox.pac))):"—"}</div><div class="d">${prox?`${hm(prox.ini)} · ${esc(prox.proc)}`:"agenda livre"}</div></div>
   <div class="card kpi"><div class="l">Produção do mês</div><div class="v num">${brl0(pm.v)}</div><div class="d">${pm.n} atendimentos</div></div>
   <div class="card kpi"><div class="l">${cm?"Sua comissão":"Ticket médio"}</div><div class="v num">${cm?brl0(cm.c+cm.c2):brl0(pm.v/Math.max(1,pm.n))}</div><div class="d">${cm?`${Math.round(cm.cs*100)}% dos serviços${cm.vale?` · vale ${brl0(cm.vale)}`:""}`:"por atendimento"}</div></div>
  </div>
  <div class="card"><div class="ch"><h3>${isT?"Minha agenda de hoje":"Minha agenda"}</h3><span class="muted" style="font-size:12.5px">toque no ${esc(C.termoPaciente.singular.toLowerCase())} para abrir a ${esc(TX.ficha)}</span></div>
   <div class="cb tl">${ag.length?ag.map(a=>{ const p=pacById(a.pac); const pr=procByNome(a.proc)||{}; const now=a.status==="atendimento";
     const bt = a.status==="atendimento" ? `<button class="btn xs p" data-fin="${a.id}">${ic("check",2)}Finalizar</button>` : (a.status==="confirmado"||a.status==="aguardando") && isT ? `<button class="btn xs" data-start="${a.id}">Iniciar</button>` : stTag(a.status);
     return `<div class="tl-i ${now?"now":""}" style="--c:${pc(pr)}"><div class="h">${hm(a.ini)}<small>${a.fim-a.ini} min</small></div><div class="bar click" data-pac="${p.id}"><div class="t">${esc(p.nome)}${p.alergia?` <span class="tag bd" style="font-size:10.5px">alergia</span>`:""}</div><div class="s">${p.tutor?`${esc(p.raca)} · `:""}${esc(a.proc)}${a.sala?` · ${esc(a.sala)}`:""}${p.pacote?` · ${esc(TX.pacote)} ${p.pacote.usadas+1}/${p.pacote.total}`:""}</div></div><div style="display:flex;gap:6px;align-items:center">${bt}</div></div>`; }).join("") : `<div class="empty">Nenhum atendimento seu neste dia.</div>`}</div></div>`;
}
/* ---------- PROFISSIONAL: minha produção / comissão ---------- */
function vProducao(){
  const me=meProf(); const pm=prodMes(me.nome); const cm=comDe(me);
  const it=pm.it.slice().sort((a,b)=>b.dia.localeCompare(a.dia)||b.ini-a.ini);
  return top("Minha produção", `${cap(MES[TODAY.getMonth()])} · do dia 1 ao dia ${TODAY.getDate()}`, `<button class="btn" data-toast="Extrato enviado para o seu WhatsApp">${ic("wa")}Receber extrato</button>`) + `
  <div class="g4">
   <div class="card kpi hl"><div class="l">Você produziu</div><div class="v num">${brl0(pm.v)}</div><div class="d">${pm.n} atendimentos</div></div>
   <div class="card kpi"><div class="l">Comissão dos serviços</div><div class="v num">${brl0(cm.c)}</div><div class="d">${Math.round(cm.cs*100)}% de ${brl0(pm.v)}</div></div>
   <div class="card kpi"><div class="l">Comissão de produtos</div><div class="v num">${brl0(cm.c2)}</div><div class="d">${Math.round(cm.cp*100)}% de ${brl0(cm.prodV)} vendidos</div></div>
   <div class="card kpi"><div class="l">A receber</div><div class="v num" style="color:var(--ok)">${brl0(cm.pagar)}</div><div class="d">${cm.vale?`já descontado vale de ${brl0(cm.vale)}`:"sem vales no mês"}${cm.pago?" · pago":""}</div></div>
  </div>
  ${cm.cs?"":`<div class="card" style="margin-bottom:16px"><div class="cb muted" style="font-size:13px">Você não tem comissão cadastrada. O gestor define o percentual de cada profissional em Financeiro › Comissões.</div></div>`}
  <div class="card tw"><div class="ch"><h3>Atendimentos do mês</h3><span class="muted" style="font-size:12.5px">${it.length} registros</span></div><table class="tbl"><thead><tr><th>Dia</th><th>${esc(C.termoPaciente.singular)}</th><th class="hm">${esc(TX.procSg)}</th><th class="r">Valor</th><th class="r hm">Sua parte</th></tr></thead><tbody>
   ${it.slice(0,40).map(a=>{ const p=pacById(a.pac); const [y,m,d]=a.dia.split("-"); return `<tr data-pac="${p.id}"><td class="num">${d}/${m}<div class="muted" style="font-size:11.5px">${hm(a.ini)}</div></td><td style="font-weight:600">${esc(nomeCurto(p))}</td><td class="hm">${esc(a.proc)}</td><td class="r num">${brl0(a.valor)}</td><td class="r hm num">${brl0(a.valor*cm.cs)}</td></tr>`; }).join("")}
  </tbody></table></div>`;
}
/* ---------- GESTOR: preços e produtos ---------- */
function preDraft(){
  if(S.preDraft) return S.preDraft;
  S.preDraft={serv:C.procedimentos.map(p=>({...p})), loja:(C.loja||[]).map(x=>({...x})), planos:(C.planos||[]).map(x=>({...x})), estoque:C.estoque.map(e=>({...e}))};
  return S.preDraft;
}
function vPrecos(){
  const D=preDraft(); const T=S.preTab;
  const tabs=[["serv",TX.procPl],...(C.loja?[["loja","Produtos à venda"]]:[]),...(C.planos?[["planos",TX.pacote==="Clube"?"Clube":"Planos"]]:[]),["estoque","Estoque e custos"]];
  const inp=(t,i,k,v,cls="",ty="text",ex="")=>`<input class="pp-in ${cls}" data-pe="${t}|${i}|${k}" value="${esc(v??"")}" type="${ty}" ${ex}>`;
  const money=(t,i,k,v)=>`<div class="pp-money"><span>R$</span>${inp(t,i,k,v,"num","text",'inputmode="decimal"')}</div>`;
  const del=(t,i,x)=>`<button class="btn xs g pp-del" data-prem="${t}|${i}" title="${x.off?"Voltar":"Remover"}">${x.off?"Desfazer":"✕"}</button>`;
  let body="";
  if(T==="serv") body=`<table class="tbl pp-tbl"><thead><tr><th>${esc(TX.procSg)}</th><th class="hm">Categoria</th><th>Valor${PETSEG?" (porte P)":""}</th><th class="hm">Duração</th><th class="hm">Retorno</th><th></th></tr></thead><tbody>
    ${D.serv.map((x,i)=>`<tr class="${x.off?"pp-off":""}"><td>${inp("serv",i,"nome",x.nome,"w")}</td><td class="hm"><select class="pp-in" data-pe="serv|${i}|cat">${C.categorias.map(c=>`<option value="${esc(c.k)}" ${x.cat===c.k?"selected":""}>${esc(c.l)}</option>`).join("")}</select></td><td>${money("serv",i,"preco",x.preco)}</td><td class="hm"><div class="pp-money">${inp("serv",i,"dur",x.dur,"num s","text",'inputmode="numeric"')}<span>min</span></div></td><td class="hm"><div class="pp-money">${inp("serv",i,"retorno",x.retorno||"","num s","text",'inputmode="numeric" placeholder="—"')}<span>dias</span></div></td><td class="r">${del("serv",i,x)}</td></tr>`).join("")}
    </tbody></table><div class="pp-add"><button class="btn s" data-padd="serv">${ic("plus",2)}Novo ${esc(TX.procSg.toLowerCase())}</button>${PETSEG?`<span class="muted" style="font-size:12px">Porte M e G são calculados sozinhos (+30% e +65%).</span>`:""}</div>`;
  if(T==="loja") body=`<table class="tbl pp-tbl"><thead><tr><th>Produto</th><th class="hm">Descrição</th><th>Preço</th><th>Estoque</th><th></th></tr></thead><tbody>
    ${D.loja.map((x,i)=>`<tr class="${x.off?"pp-off":""}"><td>${inp("loja",i,"nome",x.nome,"w")}</td><td class="hm">${inp("loja",i,"desc",x.desc,"w")}</td><td>${money("loja",i,"preco",x.preco)}</td><td><div class="pp-money">${inp("loja",i,"est",x.est,"num s","text",'inputmode="numeric"')}<span>un</span></div></td><td class="r">${del("loja",i,x)}</td></tr>`).join("")}
    </tbody></table><div class="pp-add"><button class="btn s" data-padd="loja">${ic("plus",2)}Novo produto</button></div>`;
  if(T==="planos") body=`<table class="tbl pp-tbl"><thead><tr><th>Nome</th><th class="hm">O que inclui</th><th>Mensalidade</th><th>Usos no mês</th></tr></thead><tbody>
    ${D.planos.map((x,i)=>`<tr><td>${inp("planos",i,"nome",x.nome,"w")}</td><td class="hm">${inp("planos",i,"desc",x.desc,"w")}</td><td>${money("planos",i,"preco",x.preco)}</td><td>${inp("planos",i,"usos",x.usos,"num s","text",'inputmode="numeric"')}</td></tr>`).join("")}
    </tbody></table>`;
  if(T==="estoque") body=`<table class="tbl pp-tbl"><thead><tr><th>Produto</th><th>Custo</th><th>Quantidade</th><th>Mínimo</th></tr></thead><tbody>
    ${D.estoque.map((x,i)=>`<tr><td><div style="font-weight:600">${esc(x.item)}</div><div class="muted" style="font-size:12px">${esc(x.cat||"")}</div></td><td>${money("estoque",i,"custo",x.custo)}</td><td><div class="pp-money">${inp("estoque",i,"qtd",x.qtd,"num s","text",'inputmode="numeric"')}<span>${esc(x.unid)}</span></div></td><td>${inp("estoque",i,"min",x.min,"num s","text",'inputmode="numeric"')}</td></tr>`).join("")}
    </tbody></table>`;
  const mexido=Object.keys(PRE).length>0;
  return top("Preços e produtos", `Edite ${TX.procPl.toLowerCase()}, valores${C.loja?", produtos":""}${C.planos?", "+(TX.pacote==="Clube"?"clube":"planos"):""} e custos. Vale na hora para a agenda e o agendamento online.`, `${mexido?`<button class="btn" data-act="preReset">Voltar ao original</button>`:""}<button class="btn p" data-act="preSalvar">${ic("check",2)}Salvar alterações</button>`) + `
   <div class="card ftabs"><div class="tabs">${tabs.map(([k,l])=>`<button class="tab ${T===k?"on":""}" data-ptab2="${k}">${esc(l)}</button>`).join("")}</div></div>
   <div class="card tw" style="margin-top:14px">${body}</div>
   <div class="muted" style="font-size:12px;margin-top:10px">No sistema de verdade isso fica salvo no banco e muda para toda a equipe. Neste protótipo, as mudanças ficam salvas neste navegador.</div>`;
}
function preSalvar(){
  const D=preDraft(); const out={};
  const nume=v=>{ const t=String(v??"").trim().replace(/\s/g,""); if(!t) return 0; const n=t.includes(",")?Number(t.replace(/\./g,"").replace(",",".")):Number(t); return isFinite(n)?n:0; };
  const proc={}, novos=[];
  D.serv.forEach(x=>{ const o={nome:String(x.nome||"").trim()||"Sem nome", preco:nume(x.preco), dur:Math.max(5,Math.round(nume(x.dur))||30), retorno:Math.round(nume(x.retorno))||0, cat:x.cat};
    if(x._orig){ const b=BASE0.proc.find(p=>p.nome===x._orig)||{}; if(x.off) proc[x._orig]={off:true}; else if(o.nome!==b.nome||o.preco!==b.preco||o.dur!==b.dur||(o.retorno||0)!==(b.retorno||0)||o.cat!==b.cat){ proc[x._orig]=o; if(o.preco!==b.preco) o.precoTxt=""; } }
    else if(!x.off) novos.push(o); });
  BASE0.proc.forEach(b=>{ if(!D.serv.some(x=>x._orig===b.nome)) proc[b.nome]={off:true}; });
  if(Object.keys(proc).length) out.proc=JSON.parse(JSON.stringify(proc)); if(novos.length) out.novos=novos;
  if(C.loja){ const lj={}, ln=[]; D.loja.forEach(x=>{ const o={nome:String(x.nome||"").trim()||"Produto", desc:x.desc||"", preco:nume(x.preco), est:Math.round(nume(x.est))};
      if(x._orig){ const b=BASE0.loja.find(p=>p.nome===x._orig)||{}; if(x.off) lj[x._orig]={off:true}; else if(o.nome!==b.nome||o.desc!==(b.desc||"")||o.preco!==b.preco||o.est!==b.est) lj[x._orig]=o; } else if(!x.off) ln.push(o); });
    if(Object.keys(lj).length) out.loja=lj; if(ln.length) out.lojaNovos=ln; }
  if(C.planos){ const pl={}; D.planos.forEach((x,i)=>{ const b=BASE0.planos[i]||{}; const o={nome:String(x.nome||"").trim()||b.nome, desc:x.desc||"", preco:nume(x.preco), usos:Math.round(nume(x.usos))||b.usos}; if(o.nome!==b.nome||o.desc!==(b.desc||"")||o.preco!==b.preco||o.usos!==b.usos) pl[i]=o; }); if(Object.keys(pl).length) out.planos=pl; }
  const es={}; D.estoque.forEach(x=>{ const b=BASE0.estoque.find(e=>e.item===x.item)||{}; const o={custo:nume(x.custo), qtd:Math.round(nume(x.qtd)), min:Math.round(nume(x.min))}; if(o.custo!==b.custo||o.qtd!==b.qtd||o.min!==b.min) es[x.item]=o; }); if(Object.keys(es).length) out.estoque=es;
  try{ if(Object.keys(out).length) localStorage.setItem(PREK,JSON.stringify(out)); else localStorage.removeItem(PREK); sessionStorage.setItem("kria-v-"+C.slug,"precos"); sessionStorage.setItem("kria-toast-"+C.slug,"Preços e produtos salvos"); }catch(e){}
  location.reload();
}
/* ---------- CLIENTE / TUTOR: minha área ---------- */
function cliDemo(){
  if(S.cliPac && pacById(S.cliPac)) return pacById(S.cliPac);
  const hoje=diaAgenda(TODAY); let a = PETSEG ? hoje.find(x=>x.status==="atendimento") : null;
  a = a || hoje.find(x=>x.ini>nowMin && (x.status==="aguardando"||x.status==="confirmado")) || diaAgenda(addD(TODAY,1)).find(x=>x.status==="aguardando") || diaAgenda(addD(TODAY,1))[0] || hoje[0];
  S.cliPac = a ? a.pac : PAC[0].id; return pacById(S.cliPac);
}
function proxDo(p){ for(let i=0;i<10;i++){ const d=addD(TODAY,i); const a=diaAgenda(d).find(x=>x.pac===p.id && x.status!=="atendido" && x.status!=="faltou" && (i>0||x.fim>nowMin)); if(a) return {a,d}; } return null; }
const pnome = n => /^Dra?\./.test(n) ? n.split(" ").slice(0,2).join(" ") : first(n);
function renderCliente(){
  const p=cliDemo(); const px=proxDo(p); const nm=first(p.tutor||p.nome); const a=px&&px.a; const pr=a&&procByNome(a.proc);
  const quando = px ? (iso(px.d)===iso(TODAY)?"Hoje":iso(px.d)===iso(addD(TODAY,1))?"Amanhã":cap(DOW[px.d.getDay()])+", "+fmtD(px.d)) : "";
  const live = PETSEG && a && a.status==="atendimento";
  const passos=["Recebido","Banho","Secagem","Pronto"]; const at=live?Math.min(2,1+Math.floor(((nowMin-a.ini)/(a.fim-a.ini))*2)):0;
  const hist=p.hist.slice().reverse().slice(0,6);
  const endMaps=`https://www.google.com/maps/search/${encodeURIComponent((C.nome||"")+" "+(C.endereco||""))}`;
  const pacote=p.pacote;
  $("#root").innerHTML = `<div class="book pp-cli"><div class="book-hero">${C.logo(true,false,true)}<div class="tg">Olá, ${esc(nm)}!${PETSEG?` Esta é a área d${p.sx} ${esc(p.nome)}.`:""}</div></div><div class="book-b">
   ${a?`<div class="pp-card pp-next ${live?"live":""}"><div class="pp-k">${live?"Agora":"Próximo horário"}</div>
      <div class="pp-big">${live?`${esc(p.nome)} ${["chegou","está no banho","está na secagem","está pront"+p.sx][at]}`:`${quando} às ${hm(a.ini)}`}</div>
      <div class="pp-s">${esc(a.proc)} · com ${esc(pnome(a.prof))}${a.valor?` · ${brl0(a.valor)}`:""}${a.taxi?` · táxi dog`:""}</div>
      ${live?`<div class="pp-steps">${passos.map((x,i)=>`<div class="${i<at?"ok":i===at?"cur":""}"><i></i><span>${x}</span></div>`).join("")}</div><div class="pp-s" style="margin-top:10px">Você recebe uma foto pelo WhatsApp assim que ${p.sx==="a"?"ela":"ele"} ficar pront${p.sx}.</div>`
      :`<div class="pp-btns">${a.status==="aguardando"?`<button class="btn p s" data-cli="confirmar|${a.id}">${ic("check",2)}Confirmar presença</button>`:`<span class="tag ok">${ic("check",2)}Confirmado</span>`}<button class="btn s" data-v="online">Remarcar</button><button class="btn s" data-cli="cancelar|${a.id}">Cancelar</button><a class="btn s" href="${esc(endMaps)}" target="_blank" rel="noopener">Como chegar</a></div>`}
    </div>`:`<div class="pp-card"><div class="pp-k">Próximo horário</div><div class="pp-big">Nenhum horário marcado</div></div>`}
   <button class="btn p w" data-v="online" style="margin:4px 0 18px">${ic("plus",2)}Agendar ${PETSEG?"banho ou consulta":"novo horário"}</button>
   ${pacote?`<div class="pp-card"><div class="pp-k">Meu ${esc(TX.pacote.toLowerCase())}</div><div class="pp-row"><b>${esc(pacote.proc)}</b><span class="num">${pacote.usadas}/${pacote.total} usados</span></div><div class="prog" style="margin:8px 0 6px"><span style="width:${pacote.usadas/pacote.total*100}%"></span></div><div class="pp-s">${pacote.plano?`Renova todo mês · ${brl0(pacote.valor)}`:(pacote.total-pacote.usadas===1?"Resta 1 sessão":`Restam ${pacote.total-pacote.usadas} sessões`)}</div></div>`
     :C.planos?`<div class="pp-card"><div class="pp-k">${esc(TX.pacote==="Clube"?"Clube":"Planos")} da ${esc(C.nome)}</div>${C.planos.slice(0,3).map(pl=>`<div class="pp-row" style="padding:8px 0;border-top:1px solid var(--line2)"><div><b>${esc(pl.nome)}</b><div class="pp-s">${esc(pl.desc||"")}</div></div><button class="btn xs" data-toast="Pedido enviado · a ${esc(C.nome)} vai te chamar no WhatsApp">${brl0(pl.preco)}/mês</button></div>`).join("")}</div>`:""}
   ${PETSEG?`<div class="pp-card"><div class="pp-k">Carteirinha d${p.sx} ${esc(p.nome)}</div><div class="pp-s" style="margin-bottom:8px">${esc(p.especie)} · ${esc(p.raca)} · ${p.peso} kg${p.alergia?` · <b style="color:var(--bd)">alergia: ${esc(p.alergia)}</b>`:""}</div>${pVacinas(p).replace(/<button[^>]*data-wa[^>]*>[\s\S]*?<\/button>/,"").replace("O sistema avisa o tutor pelo WhatsApp","Você recebe um aviso pelo WhatsApp").replace(`Carteirinha d${p.sx} ${esc(p.nome)}`,"Vacinas")}</div>`:""}
   <div class="pp-card"><div class="pp-k">${PETSEG?"Histórico d"+p.sx+" "+esc(p.nome):"Meu histórico"}</div>${hist.map(h=>`<div class="pp-row" style="padding:8px 0;border-top:1px solid var(--line2)"><div><b>${esc(h.proc)}</b><div class="pp-s">${fmtDL(h.data)} · com ${esc(pnome(h.prof))}</div></div><span class="num muted">${brl0(h.valor)}</span></div>`).join("")}
    ${SEG==="estetica"&&p.fotos?`<div class="pp-s" style="margin-top:8px">${p.fotos} fotos de antes e depois guardadas no seu histórico.</div>`:""}</div>
   ${C.loja&&C.loja.length?`<div class="pp-card"><div class="pp-k">Reserve e retire aqui</div>${C.loja.slice(0,3).map(x=>`<div class="pp-row" style="padding:8px 0;border-top:1px solid var(--line2)"><div><b>${esc(x.nome)}</b><div class="pp-s">${esc(x.desc||"")}</div></div><button class="btn xs" data-toast="Reservado · retire no balcão">${brl(x.preco)}</button></div>`).join("")}</div>`:""}
   <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px"><a class="btn s" target="_blank" rel="noopener" href="https://wa.me/${String(C.whatsapp||"").replace(/\D/g,"").replace(/^(?=\d{10,11}$)/,"55")}">${ic("wa")}Falar com a ${esc(C.nome)}</a><button class="btn s g" data-act="sair">Sair</button></div>
   <p class="muted" style="text-align:center;font-size:12px;margin-top:18px">${esc(C.endereco||"")}</p></div></div>`;
}

/* ---------- LOGIN / CAPA ---------- */
const PAW = c => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><g fill='${c}'><g transform='translate(18 20) rotate(-18)'><ellipse cx='12' cy='16' rx='6' ry='5'/><circle cx='4' cy='8' r='2.6'/><circle cx='9.5' cy='3' r='2.6'/><circle cx='16' cy='3' r='2.6'/><circle cx='21' cy='8' r='2.6'/></g><g transform='translate(74 70) rotate(22)'><ellipse cx='12' cy='16' rx='6' ry='5'/><circle cx='4' cy='8' r='2.6'/><circle cx='9.5' cy='3' r='2.6'/><circle cx='16' cy='3' r='2.6'/><circle cx='21' cy='8' r='2.6'/></g></g></svg>`)}")`;
function capa(){
  const K=C.capa||{}, L=K.layout||"editorial", q=esc(C.frase||""), end=esc(C.endereco||""), mk=K.marca||"";
  const ag=diaAgenda(TODAY);
  const H = {
    editorial:()=>({dark:1, art:`<div class="ca-top">${C.logo(true)}<span class="ca-num">${esc(K.selo||"")}</span></div><div class="ca-letra">${esc(K.letra||C.nome[0])}</div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    painel:()=>({dark:1, art:`<div>${C.logo(true)}<div class="quote sm">${q}</div></div>
      <div class="ca-stage"><div class="fc f1"><div class="fl">Agenda de hoje</div><div class="fv num">${ag.length}<small> ${PETSEG?"pets":"atendimentos"}</small></div>${ag.slice(0,3).map(a=>`<div class="fr"><i style="background:${pc(procByNome(a.proc))}"></i><span>${hm(a.ini)}</span><span class="fn">${esc(a.proc)}</span></div>`).join("")}</div>
      <div class="fc f2"><div class="fl">Faturamento do mês</div><div class="fv num">${brl0(FIN.cur)}</div><div class="spark">${FIN.meses.map(m=>`<span style="height:${Math.round(m.v/Math.max(...FIN.meses.map(x=>x.v))*100)}%"></span>`).join("")}</div></div>
      <div class="fc f3"><span class="dot"></span>${esc(K.aviso||"Confirmação enviada pelo WhatsApp")}</div></div><div class="meta">${end}</div>`}),
    tipo:()=>({dark:0, art:`<div>${C.logo(false)}</div><div class="ca-titulo">${(K.titulo||C.nome).split("|").map(x=>`<span>${esc(x)}</span>`).join("")}</div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    arco:()=>({dark:0, art:`<div class="ca-arco-t">${C.logo(false)}</div><div class="ca-arco"><div class="in">${mk}</div></div><div class="ca-arco-q"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    faixa:()=>({dark:1, art:`<div class="ca-top">${C.logo(true)}</div><div class="ca-faixas">${[0,1,2,3].map(i=>`<div class="fx ${i%2?"o":""}">${Array(4).fill(esc(K.faixa||C.nome)).join(" <i>✦</i> ")}</div>`).join("")}</div><div class="ca-bot"><div class="quote">${q}</div><div class="ca-fita">${Array.from({length:40},(_,i)=>`<span ${i%5===0?`data-n="${i*2}"`:""}></span>`).join("")}</div></div>`}),
    neon:()=>({dark:1, art:`<div class="ca-top">${C.logo(true)}</div><div class="ca-neon"><div class="n1">${esc(K.neon||C.nome)}</div><svg class="nh" viewBox="0 0 120 60" fill="none"><path d="M6 40c20 0 26-30 46-30 10 0 14 10 8 18-8 10-24 4-18-6 6-10 26-8 34 2 6 8 14 14 34 14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><div class="n2">${esc(K.neon2||"")}</div></div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    colagem:()=>({dark:0, art:`<div>${C.logo(false)}</div><div class="ca-col">${[0,1,2].map(i=>`<div class="tile t${i}">${photoPh(i===1?"corpo":"face",i,(C.fotoTom||24)+i*5)}${K.tags&&K.tags[i]?`<span class="chip-f">${esc(K.tags[i])}</span>`:""}</div>`).join("")}</div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    listras:()=>({dark:1, art:`<div class="ca-poste"></div><div class="ca-top">${C.logo(true)}</div><div class="ca-mk">${mk}<div class="ca-pal">${esc(K.palavra||"")}</div></div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    carimbo:()=>({dark:1, art:`<div class="ca-selo"><svg viewBox="0 0 300 300"><defs><path id="cir" d="M150 150m-118 0a118 118 0 1 1 236 0a118 118 0 1 1-236 0"/></defs><circle cx="150" cy="150" r="140" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/><circle cx="150" cy="150" r="98" fill="none" stroke="currentColor" stroke-width="1" opacity=".35"/><text font-size="15" letter-spacing="6" fill="currentColor"><textPath href="#cir">${esc(K.circulo||C.nome)}</textPath></text></svg><div class="in">${C.logo(true,false,true)}</div></div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    mosaico:()=>({dark:1, art:`<div class="ca-top">${C.logo(true)}</div><div class="ca-mos">${(K.tiles||[]).map((t,i)=>`<div class="mt m${i}"><b>${esc(t)}</b><span>${String(i+1).padStart(2,"0")}</span></div>`).join("")}</div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    patas:()=>({dark:1, art:`<div class="ca-top">${C.logo(true)}</div><div class="ca-pet"><div class="ring">${C.logo(false,false,true)}</div>${(K.tags||[]).map((t,i)=>`<span class="bub b${i}">${esc(t)}</span>`).join("")}</div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}),
    carteira:()=>{ const p=PAC.find(x=>x.especie==="Cão"&&x.porte!=="G")||PAC[0]; return {dark:1, art:`<div class="ca-top">${C.logo(true)}</div><div class="ca-cart"><div class="ch1"><span>Carteirinha de saúde</span><b>${esc(C.nome)}</b></div><div class="cr">${avatar(p,"lg")}<div><div class="cn">${esc(p.nome)}</div><div class="cs">${esc(p.raca)} · ${p.peso} kg · ${esc(p.especie)}</div><div class="cs">Tutor${NF.includes(first(p.tutor))?"a":""}: ${esc(p.tutor)}</div></div></div><div class="cv">${["V10","Antirrábica","Giárdia","Vermífugo"].map((v,i)=>`<div><span>${v}</span><i class="${i===2?"wn":"ok"}">${i===2?"vence em 9 dias":"em dia"}</i></div>`).join("")}</div></div><div class="ca-bot"><div class="quote">${q}</div><div class="meta">${end}</div></div>`}; },
  };
  return Object.assign({L}, (H[L]||H.editorial)());
}
function renderLogin(){
  const K=C.capa||{}; const c=capa();
  const LR=S.loginRole; const dom=String(C.loginDemo||"recepcao@clinica.com.br").split("@")[1]||"clinica.com.br";
  const cp=LR==="cliente"?cliDemo():null;
  const campos = LR==="cliente"
    ? `<div class="fld"><label>Seu WhatsApp</label><input value="${esc(cp.tel)}" inputmode="tel"></div><div class="fld"><label>Código recebido por SMS</label><input value="4 8 2 1" inputmode="numeric"></div>`
    : LR==="prof"
    ? `<div class="fld"><label>Quem é você?</label><select id="lP">${PROF.filter(e=>!e.novo).map(e=>`<option ${e.nome===(S.profNome||(PROF.find(x=>x.comissao>0&&!x.novo)||PROF[0]).nome)?"selected":""}>${esc(e.nome)}</option>`).join("")}</select></div><div class="fld"><label>Senha</label><input type="password" value="••••••••"></div>`
    : `<div class="fld"><label>E-mail</label><input id="lE" value="${esc(LR==="gestor"?"gestor@"+dom:C.loginDemo)}" autocomplete="off"></div><div class="fld"><label>Senha</label><input type="password" value="••••••••"></div>`;
  const form = `<div class="lf"><div class="mlogo">${C.logo(false)}</div>
    <div class="pp-roles">${ROLES.map(r=>`<button class="${LR===r?"on":""}" data-role="${r}">${esc(ROLE_L[r])}</button>`).join("")}</div>
    <h1>${LR==="cliente"?(PETSEG?"Área do tutor":"Área d"+(GN==="a"&&SEG==="estetica"?"a paciente":"o cliente")):esc(TX.bemvindo)}</h1><p class="s">${esc(ROLE_S[LR])}</p>
    ${campos}
    <button class="btn p w" data-act="entrar">Entrar${LR==="cliente"?"":" como "+esc(ROLE_L[LR].toLowerCase())}</button>
    ${LR==="cliente"?`<a class="btn w cli-btn" href="#agendar" style="margin-top:10px">${ic("online")}Agendar sem cadastro</a>`:`<div class="or-sep"><span>é ${esc((C.termoPaciente&&C.termoPaciente.singular||"cliente").toLowerCase())}?</span></div><a class="btn w cli-btn" href="#agendar">${ic("online")}Agendar meu horário</a>`}
    <div class="demo-note">Protótipo de demonstração · dados fictícios · escolha o perfil acima</div></div>`;
  if(c.L==="centro"){
    $("#root").innerHTML = `<div class="login L-centro"><div class="cc-mk">${K.marca||""}</div><div class="cc-in"><div class="cc-logo">${C.logo(true,false,true)}</div><div class="cc-card">${form}</div><div class="quote">${esc(C.frase||"")}</div></div></div>`;
    return;
  }
  $("#root").innerHTML = `<div class="login L-${c.L} ${K.inv?"inv":""}"><div class="login-art ${c.dark?"dk":"lt"}">${c.art}</div><div class="login-form">${form}</div></div>`;
  const pw=$(".L-patas .login-art"); if(pw){ pw.style.setProperty("--paw", PAW(K.pawCor||"rgba(255,255,255,.14)")); if(K.bg) pw.style.backgroundColor=K.bg; }
}

/* ---------- modal / toast / mensagens ---------- */
function modal(h,wide){ let s=$("#scrim"); if(!s){ s=document.createElement("div"); s.id="scrim"; s.className="scrim"; document.body.appendChild(s); s.addEventListener("click",e=>{ if(e.target===s) s.classList.remove("on"); }); } s.innerHTML=`<div class="mod ${wide?"wide":""}">${h}</div>`; s.classList.add("on"); }
const closeModal=()=>$("#scrim")?.classList.remove("on");
function toast(t){ let el=$("#toast"); if(!el){ el=document.createElement("div"); el.id="toast"; el.className="toast"; document.body.appendChild(el); } el.textContent=t; el.classList.add("on"); clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove("on"),2300); }
function waTxt(kind,pid){
  const p=pacById(pid); const nm=quem(p); const auto=autoTxt(kind,pid); if(auto!==null) return auto;
  if(kind.startsWith("promo-")) return ((PROMO.find(x=>x.id===kind.slice(6))||{}).msg||"").replace(/\{nome\}/g,nm);
  if(/^(rx|pos|lem)-/.test(kind)) return posTxt(kind,pid);
  if(kind==="anam") return `Oi, ${nm}! Aqui é da ${C.nome}. Pode ${p.novo?"preencher":"atualizar"} a sua ficha de anamnese antes do atendimento? É rapidinho, pelo celular: [link da ficha]`;
  if(kind==="termo") return `Oi, ${nm}! Aqui é da ${C.nome}. Segue o termo de consentimento do seu procedimento para ler e assinar pelo celular: [link do termo]`;
  return kind==="aniv" ? (p.tutor ? `Oi, ${nm}! Hoje é aniversário d${p.sx} ${p.nome} e a gente não podia deixar passar. Tem um presente esperando aqui: ${C.presenteAniv||"um petisco e 10% no próximo banho"}.` : `Feliz aniversário, ${nm}! Toda a equipe da ${C.nome} deseja um ano lindo para você. Preparamos um presente: ${C.presenteAniv||"10% de desconto no seu próximo procedimento este mês"}.`)
    : kind==="retorno" ? (p.tutor ? `Oi, ${nm}! Já faz ${Math.max(7,Math.round((TODAY-p.ult.data)/864e5))} dias do último ${p.ult.proc.toLowerCase()}${doPet(p)}. Quer que eu reserve um horário essa semana?${C.recursos.taxi?" Se precisar, a gente busca de táxi dog.":""}` : SEG==="estetica" ? `Oi, ${nm}! Tudo bem? Já está chegando a hora do retorno do seu ${p.ult.proc} (feito em ${fmtD(p.ult.data)}). Quer que eu reserve um horário para você esta semana?` : `Fala, ${nm}! Já faz ${Math.round((TODAY-p.ult.data)/864e5)} dias do seu último ${p.ult.proc.toLowerCase()} aqui na ${C.nome}. Bora deixar na régua? Tenho horário essa semana.`)
    : kind.startsWith("ac-deb") ? (()=>{ const r=FIN.receber[Number(kind.slice(6))]||{}; const d=r.venc?dd(r.venc):0;
        return d<0 ? `Oi, ${nm}! Tudo bem? Aqui é da ${C.nome}. Passando para lembrar do pagamento do seu ${String(r.desc||"").split(" · ")[0]} (${String(r.desc||"parcela").split(" · ").pop()}), no valor de ${brl(r.valor||0)}, que venceu em ${fmtD(r.venc)}. Se já pagou, pode desconsiderar e me mandar o comprovante. 💛 Se preferir, te passo a chave Pix por aqui: ${C.pix||"pix@clinica.com.br"}.`
          : `Oi, ${nm}! Tudo bem? Só um lembrete carinhoso: o pagamento do seu ${String(r.desc||"").split(" · ")[0]} (${String(r.desc||"parcela").split(" · ").pop()}), de ${brl(r.valor||0)}, vence ${d===0?"hoje":"em "+fmtD(r.venc)}. A chave Pix é ${C.pix||"pix@clinica.com.br"}. Qualquer dúvida, estou por aqui!`; })()
    : kind==="ac-pos1" ? `Oi, ${nm}! Aqui é da ${C.nome}. Passando para saber como você está depois do ${p.ult.proc}. Algum inchaço ou desconforto? Qualquer coisa, me chama por aqui. 💛`
    : kind==="ac-pos7" ? `Oi, ${nm}! Já faz uma semana do seu ${p.ult.proc}. Como está se sentindo com o resultado? Se puder, me manda uma foto para a gente acompanhar a evolução.`
    : kind==="ac-pos15" ? `Oi, ${nm}! 15 dias do seu ${p.ult.proc}: é quando o resultado aparece de verdade. Está gostando? Se quiser, já deixo o seu próximo horário reservado.`
    : kind==="ac-ret" ? `Oi, ${nm}! Tudo bem? Seu ${p.ult.proc} foi em ${fmtD(p.ult.data)} e o efeito costuma durar até ${fmtD(addD(p.ult.data,(procByNome(p.ult.proc)||{}).retorno||180))}. Quer que eu reserve um horário para manter o resultado? Tenho vaga esta semana.`
    : kind==="ac-sum" ? `Oi, ${nm}! Que saudade de você aqui na ${C.nome}. Separei um horário de avaliação de cortesia para você esta semana. Posso reservar?`
    : kind==="ac-aniv" ? `Feliz aniversário, ${nm}! 🎉 Toda a equipe da ${C.nome} deseja um ano lindo. Seu presente: ${C.presenteAniv||"10% no próximo procedimento este mês"}.`
    : kind==="vacina" ? `Oi, ${nm}! Passando para lembrar que a carteirinha d${p.sx} ${p.nome} tem vacina vencendo. Quer agendar a aplicação aqui na ${C.nome}? Dá para aproveitar e fazer o banho no mesmo dia.`
    : `Oi, ${nm}! Aqui é da ${C.nome}.`;
}
function waModal(kind,pid){
  const p=pacById(pid); const nm=quem(p); const txt=waTxt(kind,pid);
  modal(`<div class="mod-h"><div><h3>Mensagem para ${esc(nm)}</h3><div class="muted" style="margin-top:4px">${esc(p.tel)}</div></div><button class="x" data-close>×</button></div><div class="mod-b"><div class="msg"><div class="bubble" contenteditable="true">${esc(txt)}</div></div><div class="muted" style="font-size:12px;margin-top:8px">Dá para editar o texto antes de enviar.</div></div><div class="mod-f">${rxDoKind(kind,pid)?`<button class="btn" data-ypdf="${rxDoKind(kind,pid).id}">${ic("doc")}Baixar PDF</button>`:""}${C.recursos.copiarMsg?btnsMsg(kind,pid):`<button class="btn" data-close>Cancelar</button><button class="btn p" data-sent="${esc(kind)}|${esc(pid)}">${ic("wa")}Enviar no WhatsApp</button>`}</div>`);
}

/* ---------- COPIAR MENSAGEM (C.recursos.copiarMsg) ----------
   No computador a recepção copia e cola no WhatsApp Web que já está aberto; no celular, abre direto. */
const CELULAR = (()=>{ try{ return matchMedia("(pointer:coarse)").matches; }catch(e){ return false; } })();
async function copiar(txt){
  try{ await navigator.clipboard.writeText(txt); return true; }catch(e){}
  const a=document.createElement("textarea"); a.value=txt; a.style.cssText="position:fixed;opacity:0"; document.body.appendChild(a); a.select(); let ok=false; try{ ok=document.execCommand("copy"); }catch(e){} a.remove(); return ok;
}
// pacientes de demonstração têm telefone fictício: o WhatsApp abre sem número. Quem foi cadastrada aqui abre na conversa certa.
const waAbrir = (p,txt) => window.open(p&&p.novo ? waLink(p.tel,txt) : "https://wa.me/?text="+encodeURIComponent(txt), "_blank", "noopener");
const btnsMsg = (kind,pid) => { const cp=`<button class="btn ${CELULAR?"":"p"}" data-xcopy="${esc(kind)}|${esc(pid)}">${ic("copy")}Copiar mensagem</button>`, wa=`<button class="btn wa" data-sent="${esc(kind)}|${esc(pid)}">${ic("wa")}Enviar pelo WhatsApp</button>`; return CELULAR?wa+cp:cp+wa; };
function falado(kind,pid){
  if(kind.startsWith("ac-")){ acFeitos[pid+"|"+kind.slice(3)]=true; acSalvar(); return " · marcado como falado"; }
  if(kind.startsWith("promo-")){ const pr=PROMO.find(x=>x.id===kind.slice(6)); if(pr){ pr.env[pid]=iso(TODAY); promoSalvar(); return " · marcada como enviada"; } }
  if(/^(pos|lem)-/.test(kind)){ DIA.env[kind]=1; diaSalvar(); return " · marcado como enviado"; }
  if(kind.startsWith("rx-")){ const x=RX.L.find(y=>y.id===kind.slice(3)); x.env=1; rxSalvar(); return " · marcado como enviado"; }
  return "";
}
async function copiarMsg(kind,pid){
  const aberto=$("#scrim.on .bubble"); const txt=(aberto?aberto.innerText:waTxt(kind,pid)).trim();
  if(!await copiar(txt)){ toast("Não consegui copiar. Selecione o texto e copie."); return; }
  const m=falado(kind,pid); if(kind!=="conf") closeModal(); toast(`Mensagem para ${quem(pacById(pid))} copiada${m}`); if(m) render();
}

/* ---------- ETIQUETAS E CADASTRO DE PACIENTE (C.recursos.etiquetas) ---------- */
const TGK="kria-etq-"+C.slug;
const TG=(()=>{ try{ return JSON.parse(localStorage.getItem(TGK))||{}; }catch(e){ return {}; } })();
TG.cat=TG.cat||[]; TG.pac=TG.pac||{}; TG.novos=TG.novos||[];
const tgSalvar=()=>{ try{ localStorage.setItem(TGK,JSON.stringify(TG)); }catch(e){} };
const ETQ0=C.etiquetas||[];
const etqTodas=()=>[...ETQ0.map(x=>x.n),...TG.cat];
// sem edição manual, a etiqueta vem dos procedimentos que a paciente já fez
const etqDe=p=>TG.pac[p.id]||ETQ0.filter(x=>(x.procs||[]).some(n=>p.hist.some(h=>h.proc===n))).map(x=>x.n);
const etqCont=n=>PAC.filter(p=>etqDe(p).includes(n)).length;
const etqTags=(p,max=9)=>{ const L=etqDe(p); return L.slice(0,max).map(n=>`<span class="etq">${esc(n)}</span>`).join("")+(L.length>max?`<span class="etq">+${L.length-max}</span>`:""); };
const pacNova=o=>{ const [a,m,d]=(o.nasc||"1990-01-01").split("-").map(Number); return {id:o.id, novo:true, semNasc:!o.nasc, nome:o.nome, tel:o.tel, nasc:new Date(a,m-1,d), origem:o.origem, alergia:o.alergia||"", desde:new Date(o.desde+"T12:00"), hist:[], ult:{proc:"Ainda sem atendimento",data:TODAY,prof:PROF[0].nome,valor:0}, volta:null, pacote:null, fotos:0, termos:0, cor:C.avatarCores[0], ticket:0}; };
if(C.recursos.etiquetas) TG.novos.forEach(o=>PAC.push(pacNova(o)));
const etqPicker=sel=>`<div class="chips" id="etqP">${etqTodas().map(n=>`<button type="button" class="chip ${sel.includes(n)?"on":""}" data-xetq="${esc(n)}" aria-pressed="${sel.includes(n)}">${esc(n)}</button>`).join("")}</div>
  <div class="etq-nova"><input id="etqN" maxlength="28" placeholder="Criar outra etiqueta"><button type="button" class="btn s" data-xact="etqAdd">${ic("plus",2)}Adicionar</button></div>`;
const etqMarcadas=()=>[...document.querySelectorAll("#etqP .chip.on")].map(b=>b.dataset.xetq);
function etqAdd(){
  const el=$("#etqN"), n=(el.value||"").trim().replace(/\s+/g," "); if(!n){ el.focus(); return; }
  const ja=etqTodas().find(x=>x.toLowerCase()===n.toLowerCase()); const sel=etqMarcadas();
  if(!ja){ TG.cat.push(n); tgSalvar(); } const nome=ja||n; if(!sel.includes(nome)) sel.push(nome);
  el.closest(".etq-box").innerHTML=etqPicker(sel); $("#etqN").focus();
}
function pacModal(){
  const T=C.termoPaciente;
  modal(`<div class="mod-h"><h3>Nov${T.genero} ${esc(T.singular.toLowerCase())}</h3><button class="x" data-close aria-label="Fechar">×</button></div>
  <div class="mod-b"><div class="fld"><label for="npN">Nome completo</label><input id="npN" autocomplete="off"></div>
   <div class="g2x"><div class="fld"><label for="npT">WhatsApp</label><input id="npT" inputmode="tel" placeholder="(85) 90000-0000" autocomplete="off"></div>
   <div class="fld"><label for="npA">Aniversário</label><input id="npA" type="date" max="${iso(TODAY)}"></div>
   <div class="fld"><label for="npO">Como chegou</label><select id="npO">${["Instagram","Anúncio","Google","Indicação","WhatsApp"].map(x=>`<option>${x}</option>`).join("")}</select></div>
   <div class="fld"><label for="npL">Alergias</label><input id="npL" placeholder="Nenhuma"></div></div>
   <div class="etq-t">Etiquetas</div><div class="etq-s">Marque o que ela faz ou tem interesse em fazer. É por aqui que as promoções chegam às pessoas certas.</div>
   <div class="etq-box">${etqPicker([])}</div></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-xact="pacSalvar">Cadastrar</button></div>`);
  $("#npN").focus();
}
function pacSalvar(){
  const nome=$("#npN").value.trim().replace(/\s+/g," "); let tel=$("#npT").value.replace(/\D/g,""); if(tel.length>11&&tel.startsWith("55")) tel=tel.slice(2);
  if(nome.length<3){ toast("Informe o nome"); $("#npN").focus(); return; }
  if(tel.length<10||tel.length>11){ toast("Informe o WhatsApp com DDD"); $("#npT").focus(); return; }
  if(PAC.some(p=>p.novo&&p.tel.replace(/\D/g,"")===tel)){ toast("Já existe um cadastro com esse WhatsApp"); return; }
  const o={id:"pn"+Date.now(), nome, tel:`(${tel.slice(0,2)}) ${tel.slice(2,-4)}-${tel.slice(-4)}`, nasc:$("#npA").value, origem:$("#npO").value, alergia:$("#npL").value.trim(), desde:iso(TODAY)};
  TG.novos.push(o); TG.pac[o.id]=etqMarcadas(); tgSalvar(); PAC.push(pacNova(o));
  closeModal(); S.voltar=S.view; S.pac=o.id; S.pacTab="resumo"; S.view="paciente"; render(); window.scrollTo(0,0); toast(`${first(nome)} foi cadastrada`);
}
function etqModal(pid){
  const p=pacById(pid);
  modal(`<div class="mod-h"><div><h3>Etiquetas</h3><div class="muted" style="margin-top:4px">${esc(p.nome)}</div></div><button class="x" data-close aria-label="Fechar">×</button></div><div class="mod-b"><div class="etq-box">${etqPicker(etqDe(p))}</div></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-xact="etqSalvar" data-id="${p.id}">Salvar</button></div>`);
}

/* ---------- PROMOÇÕES (C.recursos.promocoes) ---------- */
const brlC=n=>n%1?brl(n):brl0(n);
const domingoN=(a,m,n)=>{ const d=new Date(a,m,1); return new Date(a,m,1+(7-d.getDay())%7+(n-1)*7); };
const pascoa=Y=>{ const a=Y%19,b=Math.floor(Y/100),c=Y%100,d=b>>2,e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),x=h+l-7*m+114; return new Date(Y,Math.floor(x/31)-1,x%31+1); };
const TEMAS=[
  {k:"anonovo", n:"Ano Novo", e:"✨", d:Y=>new Date(Y,0,1), ini:0, fim:14, t:"Ano novo começando, e a gente quer você se sentindo linda."},
  {k:"carnaval", n:"Carnaval", e:"🎉", d:Y=>addD(pascoa(Y),-47), ini:-21, t:"O Carnaval está chegando, e dá tempo de se cuidar antes da folia."},
  {k:"mulher", n:"Dia da Mulher", e:"🌷", d:Y=>new Date(Y,2,8), ini:-7, fim:7, t:"No mês da mulher, o presente é para você."},
  {k:"maes", n:"Dia das Mães", e:"💐", d:Y=>domingoN(Y,4,2), ini:-14, t:"O Dia das Mães está chegando. Para se presentear ou presentear a sua mãe."},
  {k:"namorados", n:"Dia dos Namorados", e:"❤️", d:Y=>new Date(Y,5,12), ini:-12, t:"O Dia dos Namorados está chegando, e preparamos um mimo especial."},
  {k:"pais", n:"Dia dos Pais", e:"👔", d:Y=>domingoN(Y,7,2), ini:-12, t:"O Dia dos Pais está chegando. Que tal presentear quem cuida de você?"},
  {k:"cliente", n:"Dia do Cliente", e:"🎁", d:Y=>new Date(Y,8,15), ini:-3, fim:3, t:"É semana do cliente, e o presente é nosso para você."},
  {k:"rosa", n:"Outubro Rosa", e:"🎀", d:Y=>new Date(Y,9,1), ini:0, fim:30, t:"Outubro Rosa é mês de se cuidar por inteiro."},
  {k:"black", n:"Black Friday", e:"🖤", d:Y=>addD(new Date(Y,10,1),(11-new Date(Y,10,1).getDay())%7+22), ini:-4, fim:1, t:"A nossa Black Friday começou."},
  {k:"natal", n:"Natal", e:"🎄", d:Y=>new Date(Y,11,25), ini:-20, fim:-1, t:"O Natal está chegando, e separamos um presente para você."},
];
const TEMA0={k:"livre", n:"Outra data", e:"💛", t:"Preparamos uma condição especial para você."};
const temaDe=k=>TEMAS.find(x=>x.k===k)||TEMA0;
const temaPer=t=>{ if(!t.d) return [TODAY,addD(TODAY,15)]; let d=t.d(TODAY.getFullYear()); if(addD(d,t.fim||0)<TODAY) d=t.d(TODAY.getFullYear()+1); const i=addD(d,t.ini||0); return [i<TODAY?TODAY:i, addD(d,t.fim||0), d]; };
const PMK="kria-promo-"+C.slug;
const PROMO=(()=>{ try{ const x=JSON.parse(localStorage.getItem(PMK)); if(Array.isArray(x)) return x; }catch(e){}
  if(!C.recursos.promocoes) return [];
  const e=C.promoExemplo; if(!e) return []; return [Object.assign({id:"ex", tema:"livre", ini:iso(TODAY), fim:iso(addD(TODAY,20)), pub:"etq", etqs:[], fora:[], env:{}, exemplo:true}, e)]; })();
const promoSalvar=()=>{ try{ localStorage.setItem(PMK,JSON.stringify(PROMO)); }catch(e){ toast("Sem espaço para salvar. Use uma foto menor ou exclua promoções antigas."); } };
const pData=s=>new Date(s+"T12:00");
const promoSit=x=>iso(TODAY)>x.fim?"enc":iso(TODAY)<x.ini?"prog":"ativa";
const PSIT={ativa:["ok","Ativa"],prog:["pr","Programada"],enc:["","Encerrada"]};
const pubBase=x=>x.pub==="todas"||x.pub==="uma"?PAC:x.pub==="aniv"?PAC.filter(p=>!p.semNasc&&p.nasc.getMonth()===TODAY.getMonth()):PAC.filter(p=>etqDe(p).some(n=>x.etqs.includes(n)));
const pubMarc=(x,id)=>x.pub==="uma"?(x.sel||[]).includes(id):!x.fora.includes(id);
const pubDe=x=>pubBase(x).filter(p=>pubMarc(x,p.id));
const pubTxt=x=>x.pub==="todas"?"Todas as pacientes":x.pub==="aniv"?"Aniversariantes do mês":x.pub==="uma"?"Pacientes escolhidas":x.etqs.join(", ")||"Nenhuma etiqueta";
const promoTxt=x=>{ const t=temaDe(x.tema), o=[x.desc, x.por?(x.de?`de ${brlC(x.de)} por ${brlC(x.por)}`:`por ${brlC(x.por)}`):""].filter(Boolean).join(", ");
  return `Oi, {nome}! ${t.e} ${t.t}\n\n*${x.nome||"Nome da promoção"}*${o?`\n${o}`:""}${x.fim?`\nVálida até ${fmtD(pData(x.fim))}.`:""}\n\nQuer que eu reserve o seu horário?`; };
function vPromo(){
  if(S.promo){ const x=PROMO.find(y=>y.id===S.promo); if(x){ if(arteDe(x).on) arteMostra(x,"#arE"); if(S.pmQ) setTimeout(()=>filtraNomes(".pm-p",S.pmQ,"#envZ"),0); return vPromoEnvio(x); } S.promo=null; }
  const datas=TEMAS.map(t=>({t,p:temaPer(t)})).sort((a,b)=>a.p[2]-b.p[2]).slice(0,5);
  const ord={ativa:0,prog:1,enc:2}; const L=PROMO.slice().sort((a,b)=>ord[promoSit(a)]-ord[promoSit(b)]||a.fim.localeCompare(b.fim));
  return top("Promoções","Crie a campanha, escolha quem recebe e envie uma a uma pelo WhatsApp",`<button class="btn p" data-xnova="livre">${ic("plus",2)}Nova promoção</button>`)+`
  <div class="card" style="margin-bottom:18px"><div class="ch"><h3>Próximas datas</h3></div><div class="cb pm-datas">${datas.map(({t,p})=>{ const n=dd(p[2]); return `<button class="pm-data" data-xnova="${t.k}"><b>${esc(t.n)}</b><span>${fmtD(p[2])} · ${n<=0?"é agora":n===1?"amanhã":`em ${n} dias`}</span><em>Criar promoção</em></button>`; }).join("")}</div></div>
  <div class="card"><div class="ch"><h3>Suas promoções</h3></div><div class="cb">${L.map(x=>{ const s=promoSit(x), P=pubDe(x), e=P.filter(p=>x.env[p.id]).length; return `<div class="pm-li"><div class="gr"><div class="pm-t">${esc(x.nome)} <span class="tag ${PSIT[s][0]}">${PSIT[s][1]}</span>${x.exemplo?`<span class="tag">Exemplo</span>`:""}</div>
      <div class="pm-s">${[x.desc, x.por?(x.de?`de ${brlC(x.de)} por ${brlC(x.por)}`:brlC(x.por)):"", `${fmtD(pData(x.ini))} a ${fmtD(pData(x.fim))}`].filter(Boolean).map(esc).join(" · ")}</div><div class="pm-s">Para: ${esc(pubTxt(x))}</div></div>
      <div class="pm-pr"><span>${e} de ${P.length} enviadas</span><div class="prog"><span style="width:${P.length?e/P.length*100:0}%"></span></div></div>
      <div class="pm-ac"><button class="btn s" data-xedit="${x.id}">Editar</button><button class="btn s p" data-xenviar="${x.id}">${s==="enc"?"Ver envios":"Enviar"}</button></div></div>`; }).join("")||`<div class="empty">Nenhuma promoção ainda. Escolha uma data acima ou crie a sua.</div>`}</div></div>`;
}
function vPromoEnvio(x){
  const P=pubDe(x), falta=P.filter(p=>!x.env[p.id]), env=P.filter(p=>x.env[p.id]), f=S.pmTab||"falta", L=f==="env"?env:falta, enc=promoSit(x)==="enc";
  return `<button class="btn g s" data-xact="pmVoltar" style="margin:-6px 0 12px -10px">${ic("left")}Promoções</button>`+top(esc(x.nome),`${esc(pubTxt(x))} · válida até ${fmtD(pData(x.fim))}`,`<button class="btn" data-xedit="${x.id}">Editar</button>`)+`
  <div class="pm-env"><div class="card"><div class="ch"><h3>Mensagem</h3></div><div class="cb">${arteDe(x).on?`<div class="art-v art-g" id="arE"></div><div class="art-bs">${CELULAR?"":`<button class="btn s" data-wact="copiaImg">${ic("copy")}Copiar imagem</button>`}<button class="btn s" data-wact="baixaImg">Baixar imagem</button></div>`:""}<div class="bubble pm-b">${esc(x.msg)}</div><p class="muted" style="font-size:12.5px;margin:10px 0 0">{nome} vira o primeiro nome de cada paciente. Para mudar só a de uma pessoa, clique em Personalizar.${arteDe(x).on&&!CELULAR?" No computador, cole a imagem na conversa e depois o texto. O botão WhatsApp já deixa a imagem copiada.":""}</p></div></div>
  <div class="card"><div class="ch"><div class="chips">${[["falta","Falta enviar",falta.length],["env","Enviadas",env.length]].map(([k,l,n])=>`<button class="chip ${f===k?"on":""}" data-xpmtab="${k}">${l}<span class="ac-n">${n}</span></button>`).join("")}</div></div>
   <div class="cb">${L.length>8?`<div class="search bp-s">${ic("search")}<input id="envQ" autocomplete="off" aria-label="Buscar paciente" placeholder="Buscar por nome ou telefone" value="${esc(S.pmQ||"")}"></div><div class="bp-v" id="envZ" hidden>Nenhuma paciente encontrada nesta lista.</div>`:""}${enc?`<div class="empty">Esta promoção terminou em ${fmtD(pData(x.fim))}. Para voltar a enviar, edite a data final.</div>`:""}${L.map(p=>`<div class="pm-p" data-nome="${p.id}"><span class="click" data-pac="${p.id}" style="cursor:pointer">${avatar(p,"sm")}</span><div class="gr"><div class="pm-t">${esc(p.nome)}</div><div class="etqs">${etqTags(p,3)}</div></div>
     <div class="pm-ac">${f==="env"?`<span class="muted" style="font-size:12.5px">${fmtD(pData(x.env[p.id]))}</span><button class="btn xs" data-xdesf="${p.id}">Desfazer</button>`:enc?"":`<button class="btn xs g" data-wa="promo-${x.id}|${p.id}">Personalizar</button>${CELULAR?"":`<button class="btn xs" data-xcopy="promo-${x.id}|${p.id}">${ic("copy")}Copiar</button>`}<button class="btn xs wa" data-xwa="promo-${x.id}|${p.id}">${ic("wa")}WhatsApp</button>`}</div></div>`).join("")||(enc?"":`<div class="empty">${f==="env"?"Nenhuma enviada ainda.":P.length?"Tudo enviado.":"Ninguém neste grupo. Edite a promoção e escolha outras etiquetas."}</div>`)}</div></div></div>`;
}
let PD=null;
function promoModal(id,tema){
  const x=id?PROMO.find(y=>y.id===id):null;
  if(x) PD=JSON.parse(JSON.stringify(x)); else { const t=temaDe(tema), p=temaPer(t); PD={id:null, tema:t.k, nome:t.d?`Especial ${t.n}`:"", desc:"", de:0, por:0, ini:iso(p[0]), fim:iso(p[1]), pub:"todas", etqs:[], fora:[], env:{}}; if(S.etq&&S.view==="pacientes"){ PD.pub="etq"; PD.etqs=[S.etq]; } PD.msg=promoTxt(PD); }
  PD.auto = PD.msg===promoTxt(PD); pubQ="";
  const v=n=>n?String(n).replace(".",","):"";
  modal(`<div class="mod-h"><h3>${x?"Editar promoção":"Nova promoção"}</h3><button class="x" data-close aria-label="Fechar">×</button></div>
  <div class="mod-b"><div class="g2x"><div class="fld"><label for="pmTema">Data</label><select id="pmTema">${[...TEMAS,TEMA0].map(t=>`<option value="${t.k}" ${t.k===PD.tema?"selected":""}>${esc(t.n)}</option>`).join("")}</select></div>
    <div class="fld"><label for="pmNome">Nome da promoção</label><input id="pmNome" value="${esc(PD.nome)}" placeholder="Ex.: Dia de spa para a mãe"></div>
    <div class="fld full"><label for="pmDesc">O que está incluído</label><input id="pmDesc" value="${esc(PD.desc)}" placeholder="Ex.: Limpeza de pele + massagem"></div>
    <div class="fld"><label for="pmDe">Preço normal (R$)</label><input id="pmDe" inputmode="decimal" value="${v(PD.de)}" placeholder="Opcional"></div>
    <div class="fld"><label for="pmPor">Preço na promoção (R$)</label><input id="pmPor" inputmode="decimal" value="${v(PD.por)}" placeholder="Opcional"></div>
    <div class="fld"><label for="pmIni">Começa em</label><input id="pmIni" type="date" value="${PD.ini}"></div>
    <div class="fld"><label for="pmFim">Termina em</label><input id="pmFim" type="date" value="${PD.fim}"></div></div>
   <div class="etq-t">Quem recebe</div><div id="pmPub"></div>
   <div class="fld" style="margin-top:16px"><label for="pmMsg">Mensagem</label><textarea id="pmMsg" rows="8">${esc(PD.msg)}</textarea><span class="muted" style="font-size:12px">{nome} vira o primeiro nome de cada paciente.</span></div>${arteForm()}</div>
  <div class="mod-f">${x?`<button class="btn" data-xact="pmExcluir" style="margin-right:auto;color:var(--bd)">Excluir</button>`:""}<button class="btn" data-xact="pmSalvar">Salvar</button><button class="btn p" data-xact="pmSalvarEnviar">Salvar e enviar</button></div>`,true);
  pubRender(); arteAtual();
}
function pubRender(){
  const el=$("#pmPub"); if(!el) return; const sc=$("#pmL")?.scrollTop||0; const B=pubBase(PD).slice().sort((a,b)=>a.nome.localeCompare(b.nome)), n=pubDe(PD).length;
  el.innerHTML=`<div class="chips">${[["todas",`Todas (${PAC.length})`],["etq","Por etiqueta"],["aniv","Aniversariantes do mês"],["uma","Escolher uma a uma"]].map(([k,l])=>`<button type="button" class="chip ${PD.pub===k?"on":""}" data-xpub="${k}">${l}</button>`).join("")}</div>
   ${PD.pub==="etq"?`<div class="chips pm-etq">${etqTodas().map(t=>`<button type="button" class="chip ${PD.etqs.includes(t)?"on":""}" data-xpetq="${esc(t)}">${esc(t)}<span class="ac-n">${etqCont(t)}</span></button>`).join("")}</div>`:""}
   <div class="pm-sel"><b>${n===1?"1 paciente vai receber":`${n} pacientes vão receber`}</b>${B.length?`<button type="button" class="lk" data-xact="pmTodas">${n===B.length?"Desmarcar todas":"Marcar todas"}</button>`:""}</div>
   ${B.length?`<div class="search bp-s">${ic("search")}<input id="pubQ" autocomplete="off" aria-label="Buscar paciente" placeholder="Buscar por nome ou telefone" value="${esc(pubQ)}"></div><div class="pm-l" id="pmL">${B.map(p=>`<label data-nome="${p.id}"><input type="checkbox" data-xfora="${p.id}" ${pubMarc(PD,p.id)?"checked":""}><span>${esc(p.nome)}</span></label>`).join("")}<div class="bp-v" id="pubZ" hidden>Nenhuma paciente encontrada.</div></div>`:`<div class="muted" style="font-size:13px">${PD.pub==="etq"&&!PD.etqs.length?"Escolha uma ou mais etiquetas.":"Ninguém neste grupo ainda."}</div>`}`;
  if(pubQ&&$("#pmL")) filtraNomes("#pmL label",pubQ,"#pubZ");
  const l=$("#pmL"); if(l) l.scrollTop=sc;
}
const numBR=s=>{ const t=String(s).replace(/[^\d.,]/g,""); return Number(t.includes(",")?t.replace(/\./g,"").replace(",","."):t.replace(/\.(?=\d{3}\b)/g,""))||0; };
function pmLer(){ PD.nome=$("#pmNome").value.trim(); PD.desc=$("#pmDesc").value.trim(); PD.de=numBR($("#pmDe").value); PD.por=numBR($("#pmPor").value); PD.ini=$("#pmIni").value; PD.fim=$("#pmFim").value; if(PD.auto) $("#pmMsg").value=promoTxt(PD); PD.msg=$("#pmMsg").value; arteAtual(); }
function pmSalvar(enviar){
  pmLer();
  if(!PD.nome){ toast("Dê um nome para a promoção"); $("#pmNome").focus(); return; }
  if(!PD.ini||!PD.fim||PD.fim<PD.ini){ toast("Confira as datas de início e fim"); return; }
  if(!PD.msg.trim()){ toast("Escreva a mensagem"); $("#pmMsg").focus(); return; }
  if(!pubDe(PD).length){ toast("Escolha quem vai receber"); return; }
  const novo=!PD.id; if(novo) PD.id="pm"+Date.now(); delete PD.auto; const i=PROMO.findIndex(y=>y.id===PD.id); if(i<0) PROMO.push(PD); else { delete PD.exemplo; PROMO[i]=PD; }
  promoSalvar(); closeModal(); if(enviar){ S.pmQ=""; S.promo=PD.id; S.pmTab="falta"; } S.view="promo"; render(); window.scrollTo(0,0); toast(novo?"Promoção criada":"Promoção salva");
}
document.addEventListener("click", e=>{
  const t=e.target.closest("[data-xcopy],[data-xwa],[data-xetq],[data-xedetq],[data-xfetq],[data-xnova],[data-xedit],[data-xenviar],[data-xpmtab],[data-xdesf],[data-xpub],[data-xpetq],[data-xact]"); if(!t) return; const d=t.dataset;
  if(d.xcopy){ const [k,id]=d.xcopy.split("|"); copiarMsg(k,id); return; }
  if(d.xwa){ const [k,id]=d.xwa.split("|"); enviarMarcar(k,id,waTxt(k,id)); return; }
  if(d.xetq){ t.classList.toggle("on"); t.setAttribute("aria-pressed",t.classList.contains("on")); return; }
  if(d.xedetq){ etqModal(d.xedetq); return; }
  if(d.xfetq!==undefined){ S.etq=S.etq===d.xfetq?"":d.xfetq; render(); return; }
  if(d.xnova){ promoModal(null,d.xnova); return; }
  if(d.xedit){ promoModal(d.xedit); return; }
  if(d.xenviar){ S.pmQ=""; S.promo=d.xenviar; S.pmTab="falta"; render(); window.scrollTo(0,0); return; }
  if(d.xpmtab){ S.pmQ=""; S.pmTab=d.xpmtab; render(); return; }
  if(d.xdesf){ const x=PROMO.find(y=>y.id===S.promo); delete x.env[d.xdesf]; promoSalvar(); render(); return; }
  if(d.xpub){ PD.pub=d.xpub; PD.fora=[]; PD.sel=[]; pubQ=""; pubRender(); if(d.xpub==="uma"&&!CELULAR) $("#pubQ").focus(); return; }
  if(d.xpetq){ const i=PD.etqs.indexOf(d.xpetq); if(i<0) PD.etqs.push(d.xpetq); else PD.etqs.splice(i,1); pubRender(); return; }
  const a=d.xact;
  if(a==="etqAdd") etqAdd();
  if(a==="pacSalvar") pacSalvar();
  if(a==="etqSalvar"){ TG.pac[d.id]=etqMarcadas(); tgSalvar(); closeModal(); render(); toast("Etiquetas salvas"); }
  if(a==="pmVoltar"){ S.promo=null; render(); window.scrollTo(0,0); }
  if(a==="pmTodas"&&PD.pub==="uma"){ PD.sel=pubDe(PD).length===PAC.length?[]:PAC.map(p=>p.id); pubRender(); }
  else if(a==="pmTodas"){ const B=pubBase(PD); PD.fora=pubDe(PD).length===B.length?B.map(p=>p.id):[]; pubRender(); }
  if(a==="pmSalvar") pmSalvar(false);
  if(a==="pmSalvarEnviar") pmSalvar(true);
  if(a==="pmExcluir"){ if(t.dataset.ok){ const i=PROMO.findIndex(y=>y.id===PD.id); PROMO.splice(i,1); promoSalvar(); S.promo=null; closeModal(); render(); toast("Promoção excluída"); } else { t.dataset.ok="1"; t.textContent="Confirmar exclusão"; } }
});
document.addEventListener("change", e=>{ const f=e.target.dataset&&e.target.dataset.xfora; if(f){ if(PD.pub==="uma"){ PD.sel=(PD.sel||[]).filter(x=>x!==f); if(e.target.checked) PD.sel.push(f); } else if(e.target.checked) PD.fora=PD.fora.filter(x=>x!==f); else PD.fora.push(f); pubRender(); return; }
  if(e.target.id==="pmTema"){ const t=temaDe(e.target.value), p=temaPer(t), ant=temaDe(PD.tema); PD.tema=t.k; $("#pmIni").value=iso(p[0]); $("#pmFim").value=iso(p[1]); const n=$("#pmNome"); if(!n.value.trim()||n.value===`Especial ${ant.n}`) n.value=t.d?`Especial ${t.n}`:""; pmLer(); } });
document.addEventListener("input", e=>{ const id=e.target.id; if(id==="pmMsg"){ PD.auto=false; return; } if(["pmNome","pmDesc","pmDe","pmPor","pmIni","pmFim"].includes(id)) pmLer(); });
document.addEventListener("keydown", e=>{ if(e.key==="Enter"&&e.target.id==="etqN"){ e.preventDefault(); etqAdd(); } });

/* ---------- RECEITUÁRIO (C.recursos.receituario) ---------- */
const semAc=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const lerLS=(k,d)=>{ try{ return JSON.parse(localStorage.getItem(k))||d; }catch(e){ return d; } };
const RXK="kria-rx-"+C.slug, RX=lerLS(RXK,{}); RX.L=RX.L||[]; RX.meds=RX.meds||[]; RX.sig=RX.sig||{};
const rxSalvar=()=>{ try{ localStorage.setItem(RXK,JSON.stringify(RX)); }catch(e){ toast("Sem espaço para salvar neste navegador"); } };
const RC=C.receita||{meds:[],modelos:[]};
const rxMeds=()=>[...RC.meds,...RX.meds];
const rxSig=()=>({nome:RX.sig.nome||RC.nome||C.equipe[0].nome, reg:RX.sig.reg||RC.registro||"", img:RX.sig.img||""});
const rxDoDia=pid=>RX.L.filter(x=>x.pid===pid&&x.data===iso(TODAY)).slice(-1)[0];
const rxDoKind=(k,pid)=>k.startsWith("rx-")?RX.L.find(x=>x.id===k.slice(3)):k.startsWith("pos-")?rxDoDia(pid):null;
const alergias=p=>semAc(p.alergia).split(/[,;/]| e /).map(x=>x.trim()).filter(x=>x.length>2&&!/^(nao|nenhum)/.test(x));
const alergiaEm=(p,txt)=>alergias(p).find(a=>semAc(txt).includes(a));
const podeReceitar=()=>S.role==="gestor";
function pReceita(p){
  const L=RX.L.filter(x=>x.pid===p.id).slice().reverse();
  return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:8px;flex-wrap:wrap"><span class="muted" style="font-size:13px">${podeReceitar()?"Cada receituário fica salvo aqui e sai em PDF com o cabeçalho da clínica e a sua assinatura.":"Receituários feitos pela Dra. Você pode baixar e reenviar para a paciente."}</span>${podeReceitar()?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn s" data-yact="sig">${ic("sign")}Minha assinatura</button><button class="btn s p" data-yrx="${p.id}">${ic("plus",2)}Novo receituário</button></div>`:""}</div>
  ${L.map(x=>`<div class="term rx-i"><span class="ic">${ic("doc")}</span><div style="flex:1;min-width:180px"><div style="font-weight:600">Receituário de ${fmtDL(pData(x.data))}${x.env?` <span class="tag ok">Enviado</span>`:""}</div><div class="muted" style="font-size:12.5px">${esc([...x.meds.map(m=>m.n),x.livre?"Manipulado / texto livre":""].filter(Boolean).join(", "))}</div></div>
    <div class="pm-ac" style="flex-wrap:wrap"><button class="btn xs" data-ypdf="${x.id}">${ic("doc")}Baixar PDF</button><button class="btn xs" data-xcopy="rx-${x.id}|${p.id}">${ic("copy")}Copiar mensagem</button><button class="btn xs wa" data-wa="rx-${x.id}|${p.id}">${ic("wa")}WhatsApp</button></div></div>`).join("")||`<div class="empty">Nenhum receituário ainda.</div>`}`;
}
function rxLista(p,marc){
  return rxMeds().map((m,i)=>{ const al=alergiaEm(p,m.n), on=m.n in marc; return `<div class="rx-m ${on?"on":""}"><label><input type="checkbox" data-ymed="${i}" ${on?"checked":""} ${al?"disabled":""}><b>${esc(m.n)}</b>${al?`<span class="tag bd">Paciente alérgica</span>`:""}</label><input class="rx-pos" data-ypos="${i}" aria-label="Como usar ${esc(m.n)}" value="${esc(marc[m.n]??m.pos)}"></div>`; }).join("");
}
const rxMarc=()=>Object.fromEntries([...document.querySelectorAll("[data-ymed]:checked")].map(c=>[rxMeds()[c.dataset.ymed].n, document.querySelector(`[data-ypos="${c.dataset.ymed}"]`).value.trim()]));
function rxModal(pid){
  const p=pacById(pid);
  modal(`<div class="mod-h"><div><h3>Novo receituário</h3><div class="muted" style="margin-top:4px">${esc(p.nome)}</div></div><button class="x" data-close aria-label="Fechar">×</button></div>
  <div class="mod-b">${p.alergia?`<div class="tag bd" style="margin-bottom:14px">Alergia: ${esc(p.alergia)}</div>`:""}
   ${RC.modelos.length?`<div class="etq-t">Começar por um modelo</div><div class="chips" style="margin-bottom:18px">${RC.modelos.map((m,i)=>`<button type="button" class="chip" data-ymod="${i}">${esc(m.n)}</button>`).join("")}</div>`:""}
   <div class="etq-t">Medicações</div><div class="etq-s">Marque a caixinha. O modo de usar pode ser editado para esta paciente.</div>
   <div id="rxL" class="rx-l">${rxLista(p,{})}</div>
   <div class="rx-add"><input id="rxN" placeholder="Outra medicação"><input id="rxP" placeholder="Como usar"><button type="button" class="btn s" data-yact="rxAdd">${ic("plus",2)}Adicionar à lista</button></div>
   <div class="fld" style="margin-top:18px"><label for="rxF">Manipulados e texto livre</label><textarea id="rxF" rows="5" placeholder="Escreva a fórmula, a quantidade e como usar"></textarea></div></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-yact="rxSalvar" data-id="${p.id}">Salvar receituário</button></div>`,true);
  $("#rxL").dataset.pid=pid;
}
const rxRedesenha=marc=>{ const l=$("#rxL"); l.innerHTML=rxLista(pacById(l.dataset.pid),marc); };
function rxGravar(bt){
  const p=pacById(bt.dataset.id), M=rxMarc(), livre=$("#rxF").value.trim(), meds=Object.entries(M).map(([n,pos])=>({n,pos}));
  if(!meds.length&&!livre){ toast("Marque uma medicação ou escreva no texto livre"); return; }
  const al=alergiaEm(p,livre+" "+meds.map(m=>m.n).join(" ")); if(al&&!bt.dataset.ok){ bt.dataset.ok="1"; bt.textContent="Salvar mesmo assim"; toast(`Atenção: ${first(p.nome)} tem alergia a ${al}, e isso aparece na receita`); return; }
  const x={id:"rx"+Date.now(), pid:p.id, data:iso(TODAY), meds, livre}; RX.L.push(x); rxSalvar(); render();
  modal(`<div class="mod-h"><h3>Receituário pronto</h3><button class="x" data-close aria-label="Fechar">×</button></div><div class="mod-b"><p style="margin:0 0 12px">Ficou salvo no prontuário de ${esc(p.nome)}.</p><div class="msg"><div class="bubble" contenteditable="true">${esc(waTxt("rx-"+x.id,p.id))}</div></div></div>
   <div class="mod-f"><button class="btn" data-ypdf="${x.id}">${ic("doc")}Baixar PDF</button>${btnsMsg("rx-"+x.id,p.id)}</div>`);
}
/* PDF gerado no próprio navegador */
let jsP=null;
const pdfLib=()=>jsP||(jsP=new Promise((ok,no)=>{ const s=document.createElement("script"); s.src="../estetica/vendor/jspdf.umd.min.js"; s.onload=()=>ok(window.jspdf.jsPDF); s.onerror=()=>{ jsP=null; no(new Error("pdf")); }; document.head.appendChild(s); }));
const imgPng=src=>new Promise(ok=>{ const i=new Image(); i.onload=()=>{ const c=document.createElement("canvas"); c.width=i.naturalWidth; c.height=i.naturalHeight; c.getContext("2d").drawImage(i,0,0); ok({u:c.toDataURL("image/png"),r:i.naturalWidth/i.naturalHeight}); }; i.onerror=()=>ok(null); i.src=src; });
async function rxPdf(x){
  const J=await pdfLib(), p=pacById(x.pid), g=rxSig(), d=new J({unit:"mm",format:"a4"}), W=210, M=22, L=W-2*M;
  const lim=s=>String(s||"").replace(/[\u2028\u2029\t]/g," ").replace(/[^\n\x20-\xFF–—•“”‘’…]/g,"");
  const cor=C.tema.vars.primary, tinta=C.tema.vars.ink, cinza="#6B6555";
  const lg=RC.logo?await imgPng(RC.logo):null; let y;
  const cab=()=>{ if(lg) d.addImage(lg.u,"PNG",W/2-11*lg.r/1.4,12,22*lg.r/1.4,22/1.4); d.setTextColor(tinta); d.setFont("times","normal"); d.setFontSize(20); d.text(lim(RC.clinica||C.nome),W/2,37,{align:"center"}); if(RC.contato){ d.setFont("helvetica","normal"); d.setFontSize(9); d.setTextColor(cinza); d.text(lim(RC.contato),W/2,43,{align:"center"}); } d.setDrawColor(cor); d.setLineWidth(.4); d.line(M,48,W-M,48); y=60; };
  const rod=()=>{ const by=252; if(g.img){ try{ const q=d.getImageProperties(g.img), h=18, w=Math.min(70,h*q.width/q.height); d.addImage(g.img,"PNG",W/2-w/2,by-h-1,w,h); }catch(e){} } d.setDrawColor(tinta); d.setLineWidth(.25); d.line(W/2-38,by,W/2+38,by); d.setTextColor(tinta); d.setFont("helvetica","bold"); d.setFontSize(11); d.text(lim(g.nome),W/2,by+6,{align:"center"}); d.setFont("helvetica","normal"); d.setFontSize(10); if(g.reg) d.text(lim(g.reg),W/2,by+11.5,{align:"center"}); d.setFontSize(9); d.setTextColor(cinza); d.text(fmtDL(pData(x.data)),W/2,by+17,{align:"center"}); };
  const cabe=h=>{ if(y+h>226){ rod(); d.addPage(); cab(); } };
  const linhas=(t,ident,tam,cr)=>{ d.setFont("helvetica","normal"); d.setFontSize(tam); d.splitTextToSize(lim(t),L-ident).forEach(s=>{ cabe(6); d.setFont("helvetica","normal"); d.setFontSize(tam); d.setTextColor(cr); d.text(s,M+ident,y); y+=tam*.5; }); };
  cab(); d.setTextColor(tinta); d.setFont("times","normal"); d.setFontSize(17); d.text("Receituário",M,y); y+=9;
  d.setFont("helvetica","normal"); d.setFontSize(11); d.setTextColor(cinza); d.text("Paciente:",M,y); d.setFont("helvetica","bold"); d.setTextColor(tinta); d.text(lim(p.nome),M+19,y); y+=13;
  x.meds.forEach((m,i)=>{ cabe(16); d.setFont("helvetica","bold"); d.setFontSize(12); d.setTextColor(tinta); d.text(`${i+1}.`,M,y); d.text(lim(m.n),M+8,y); y+=6; if(m.pos) linhas(m.pos,8,11,cinza); y+=5; });
  if(x.livre){ cabe(16); if(x.meds.length) y+=2; linhas(x.livre,0,11,tinta); }
  rod(); return {doc:d, nome:`Receituario ${p.nome} ${x.data}.pdf`.normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
}
async function rxBaixar(id){ try{ const {doc,nome}=await rxPdf(RX.L.find(x=>x.id===id)); doc.save(nome); return true; }catch(e){ toast("Não consegui gerar o PDF. Tente de novo."); return false; } }
/* envio com receita: no celular o PDF vai junto; no computador ele é baixado para anexar na conversa */
async function enviarWa(kind,p,txt){
  const x=rxDoKind(kind,p.id), pm=kind.startsWith("promo-")&&PROMO.find(y=>y.id===kind.slice(6));
  if(pm&&arteDe(pm).on){
    if(CELULAR&&navigator.canShare){ try{ const f=new File([await arteBlob(pm)],arteNome(pm),{type:"image/png"}); if(navigator.canShare({files:[f]})){ await navigator.share({files:[f],text:txt}); return "Imagem e texto enviados"; } }catch(e){ if(e&&e.name==="AbortError") return null; } }
    const ok=!CELULAR&&await arteCopiar(pm); waAbrir(p,txt); return ok?"WhatsApp aberto. Cole a imagem com Ctrl + V":"";
  }
  if(!x){ waAbrir(p,txt); return ""; }
  if(CELULAR&&navigator.canShare){ try{ const {doc,nome}=await rxPdf(x), f=new File([doc.output("blob")],nome,{type:"application/pdf"}); if(navigator.canShare({files:[f]})){ await navigator.share({files:[f],text:txt}); return "Mensagem e PDF enviados"; } }catch(e){ if(e&&e.name==="AbortError") return null; } }
  waAbrir(p,txt); return await rxBaixar(x.id) ? "WhatsApp aberto e PDF baixado para anexar" : "";
}
async function enviarMarcar(kind,pid,txt){ const p=pacById(pid), r=await enviarWa(kind,p,txt); if(r===null) return; const m=falado(kind,pid); if(kind!=="conf") closeModal(); toast((r||"WhatsApp aberto com a mensagem")+m); if(m) render(); }
function sigModal(){
  const g=rxSig();
  modal(`<div class="mod-h"><h3>Minha assinatura</h3><button class="x" data-close aria-label="Fechar">×</button></div><div class="mod-b"><div class="g2x"><div class="fld"><label for="sgN">Nome</label><input id="sgN" value="${esc(g.nome)}"></div><div class="fld"><label for="sgR">Registro</label><input id="sgR" value="${esc(g.reg)}" placeholder="CRF-CE 00000"></div></div>
   <div class="etq-t">Assine no quadro</div><canvas id="sgC" width="900" height="300" class="sg-c"></canvas><button type="button" class="btn s" data-yact="sigLimpa" style="margin-top:8px">Limpar</button></div>
  <div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-yact="sigSalva">Salvar</button></div>`);
  const c=$("#sgC"), x=c.getContext("2d"); x.lineWidth=5; x.lineCap=x.lineJoin="round"; x.strokeStyle="#1b2a4a"; c._usado=!!g.img;
  if(g.img){ const i=new Image(); i.onload=()=>x.drawImage(i,0,0); i.src=g.img; }
  const pt=e=>{ const r=c.getBoundingClientRect(); return [(e.clientX-r.left)*900/r.width,(e.clientY-r.top)*300/r.height]; }; let on=false;
  c.onpointerdown=e=>{ on=true; c.setPointerCapture(e.pointerId); x.beginPath(); x.moveTo(...pt(e)); c._usado=true; }; c.onpointermove=e=>{ if(on){ x.lineTo(...pt(e)); x.stroke(); } }; c.onpointerup=c.onpointercancel=()=>on=false;
}

/* ---------- SAÍDA DA PACIENTE E LEMBRETE DE VÉSPERA (C.recursos.posAtend) ---------- */
const PAT=!!C.recursos.posAtend;
if(PAT) DIA.fin.forEach(f=>{ const p=pacById(f.pid); if(p) registraHist(p,f); });
function registraHist(p,f){ const pr=procByNome(f.proc)||{}, d=pData(f.dia); d.setHours(0); p.hist.push({data:d,proc:f.proc,prof:f.prof,valor:f.valor}); p.ult=p.hist[p.hist.length-1]; p.volta=pr.retorno?addD(d,pr.retorno):null; p.ticket+=f.valor; }
const apById=id=>Object.values(AGENDA).flat().find(a=>a.id===id);
const posCfg=proc=>{ const c=(C.posAtend||[]).find(x=>x.procs.includes(proc)); if(!c) return null; return Object.assign({},c,DIA.pos[c.n]||{}); };
const posRet=a=>{ if(DIA.ret[a.id]) return DIA.ret[a.id]; const c=posCfg(a.proc); let d=addD(TODAY,c?c.dias:15); if(d.getDay()===0) d=addD(d,1); return {d:iso(d)}; };
const saidas=()=>diaAgenda(TODAY).filter(a=>a.status==="atendido"&&posCfg(a.proc)).sort((a,b)=>b.ini-a.ini);
const proxDiaAg=()=>{ for(let i=1;i<=2;i++){ const d=addD(TODAY,i), L=diaAgenda(d).filter(a=>a.status!=="faltou"); if(L.length||i===2) return {d,L,q:i===1?"amanhã":"na "+DOW[d.getDay()]}; } };
function posTxt(kind,pid){
  const p=pacById(pid), nm=quem(p);
  if(kind.startsWith("rx-")) return `Oi, ${nm}! Aqui é da ${C.nome}. Segue o seu receituário em PDF. Qualquer dúvida sobre como usar, me chama por aqui.`;
  if(kind.startsWith("pos-")){ const a=apById(kind.slice(4)), c=posCfg(a.proc), r=posRet(a), d=pData(r.d);
    return `Oi, ${nm}! Foi um prazer te receber hoje. 💛 Estes são os cuidados depois do seu procedimento (${a.proc}):\n\n${c.txt.split("\n").filter(Boolean).map(l=>"• "+l).join("\n")}\n\n${rxDoDia(pid)?"Sua receita vai junto, em PDF.\n\n":""}📅 Seu retorno: ${DOW[d.getDay()]}, ${fmtDL(d)}${r.h?` às ${r.h}`:""}.\n\nQualquer dúvida, me chama por aqui.`; }
  if(kind.startsWith("lem-")){ const a=apById(kind.slice(4)), q=proxDiaAg().q; return `Oi, ${nm}! Aqui é da ${C.nome}. Passando para lembrar do seu horário ${q}, dia ${fmtD(pData(a.dia))}, às ${hm(a.ini)}: ${a.proc} com ${a.prof}. Posso confirmar a sua presença? Se precisar remarcar, me avisa por aqui.`; }
}
function patCards(){
  if(!PAT||S.role==="prof") return "";
  const Sd=saidas(), sf=msgOn("pos")?Sd.filter(a=>!DIA.env["pos-"+a.id]):[], {d,L,q}=proxDiaAg(), lf=msgOn("lem")?L.filter(a=>!DIA.env["lem-"+a.id]):[];
  const desl=`<div class="empty">Esta mensagem está desativada.<br><button class="btn s" data-v="rel" style="margin-top:10px">Abrir mensagens automáticas</button></div>`;
  const acoes=(k,pid)=>`<button class="btn xs g" data-wa="${k}|${pid}">Ver</button>${CELULAR?"":`<button class="btn xs" data-xcopy="${k}|${pid}">${ic("copy")}Copiar</button>`}<button class="btn xs wa" data-xwa="${k}|${pid}">${ic("wa")}WhatsApp</button>`;
  return `<div class="g2e pat"><div class="card" id="cSaida"><div class="ch"><h3>Finalizados: enviar o pós</h3><span class="tag ${!msgOn("pos")?"":sf.length?"wn":"ok"}">${sf.length?`${sf.length} para enviar`:"Tudo enviado"}</span></div><div class="cb pat-l">
    ${!msgOn("pos")?desl:[...sf,...Sd.filter(a=>!sf.includes(a))].map(a=>{ const p=pacById(a.pac), k="pos-"+a.id, r=posRet(a), rx=rxDoDia(p.id), ok=DIA.env[k]; return `<div class="pat-i ${ok?"ok":""}"><div class="pat-h"><span class="click" data-pac="${p.id}" style="cursor:pointer">${avatar(p,"sm")}</span><div class="gr"><div class="pm-t">${esc(p.nome)}</div><div class="pm-s">${esc(a.proc)} · ${esc(a.prof)}</div></div>${ok?`<span class="tag ok">Enviado</span>`:""}</div>
      <div class="pat-r"><label>Retorno <input type="date" data-yret="${a.id}" min="${iso(addD(TODAY,1))}" value="${r.d}"></label>${r.h?`<span class="tag ok">Agendado ${r.h}</span>`:`<button class="lk" data-yag="${a.id}">Agendar</button>`}<span class="pat-x">${rx?`<button class="lk" data-ypdf="${rx.id}">Receita em PDF</button>`:podeReceitar()?`<button class="lk" data-yrx="${p.id}">Criar receita</button>`:"Sem receita"}</span></div>
      <div class="pm-ac">${ok?`<button class="btn xs g" data-ydesf="${k}">Desfazer</button>`:""}${acoes(k,p.id)}</div></div>`; }).join("")||`<div class="empty">Quando um atendimento for finalizado, as orientações aparecem aqui.</div>`}</div></div>
   <div class="card" id="cLemb"><div class="ch"><h3>Lembretes de ${q==="amanhã"?"amanhã":DOW[d.getDay()]}, ${fmtD(d)}</h3><span class="tag ${lf.length?"wn":"ok"}">${lf.length?`${lf.length} para enviar`:L.length?"Tudo enviado":"Sem horários"}</span></div><div class="cb pat-l">
    ${!msgOn("lem")?desl:[...lf,...L.filter(a=>!lf.includes(a))].map(a=>{ const p=pacById(a.pac), k="lem-"+a.id, ok=DIA.env[k]; return `<div class="pat-i ${ok?"ok":""}"><div class="pat-h"><b class="num pat-hr">${hm(a.ini)}</b><div class="gr"><div class="pm-t">${esc(p.nome)}</div><div class="pm-s">${esc(a.proc)} · ${esc(a.prof)}</div></div>${stTag(a.status)}</div>
      <div class="pm-ac">${a.status==="aguardando"?`<button class="btn xs g" data-yconf="${a.id}">${ic("check",2)}Confirmou</button>`:""}${ok?`<span class="tag ok">Enviado</span><button class="btn xs g" data-ydesf="${k}">Desfazer</button>`:acoes(k,p.id)}</div></div>`; }).join("")||`<div class="empty">Ninguém agendado.</div>`}</div></div></div>`;
}
function finalizar(id){
  const a=apById(id), p=pacById(a.pac); a.status="atendido"; DIA.st[id]="atendido"; const f={pid:p.id,proc:a.proc,prof:a.prof,valor:a.valor,dia:a.dia}; DIA.fin.push(f); diaSalvar(); registraHist(p,f); render();
  modal(`<div class="mod-h"><h3>Atendimento finalizado</h3><button class="x" data-close aria-label="Fechar">×</button></div><div class="mod-b"><p style="margin:0">${posCfg(a.proc)?`As orientações de pós e o retorno de ${esc(first(p.nome))} já estão na tela da recepção, prontos para enviar.`:`O atendimento de ${esc(first(p.nome))} foi registrado no prontuário.`}</p></div>
   <div class="mod-f"><button class="btn" data-close>Fechar</button>${podeReceitar()?`<button class="btn p" data-yrx="${p.id}">Criar receituário</button>`:""}</div>`);
}
function posCard(){
  if(!PAT||S.role!=="gestor") return "";
  return `<div class="card" style="margin-top:18px"><div class="ch"><h3>Orientações de pós por procedimento</h3></div><div class="cb">${(C.posAtend||[]).map((c0,i)=>{ const c=posCfg(c0.procs[0]); return `<div class="li"><div class="gr"><div class="t">${esc(c.n)}</div><div class="s">Retorno em ${c.dias} dias · ${esc(c.txt.split("\n").join(" · "))}</div></div><button class="btn xs" data-ypos0="${i}">Editar</button></div>`; }).join("")}</div></div>`;
}
document.addEventListener("click", e=>{
  const t=e.target.closest("[data-yrx],[data-ypdf],[data-ymod],[data-yact],[data-yag],[data-ydesf],[data-yconf],[data-yfim],[data-ypos0]"); if(!t) return; const d=t.dataset;
  if(d.yrx){ S.voltar=S.view; S.pac=d.yrx; S.pacTab="receita"; S.view="paciente"; render(); rxModal(d.yrx); return; }
  if(d.ypdf){ rxBaixar(d.ypdf).then(ok=>ok&&toast("PDF baixado")); return; }
  if(d.ymod){ const p=pacById($("#rxL").dataset.pid), m=RC.modelos[d.ymod], M=rxMarc(); m.meds.forEach(n=>{ const x=rxMeds().find(y=>y.n===n); if(x&&!alergiaEm(p,n)&&!(n in M)) M[n]=x.pos; }); rxRedesenha(M); document.querySelectorAll("[data-ymod]").forEach(b=>b.classList.toggle("on",b===t)); return; }
  if(d.yag){ const a=apById(d.yag), r=posRet(a); novoModal(); S.retAp=a.id; pacEscolhe(a.pac); $("#nProc").value=a.proc; $("#nProf").value=a.prof; $("#nDia").value=r.d; $("#nHora").value="09:00"; return; }
  if(d.ydesf){ delete DIA.env[d.ydesf]; diaSalvar(); render(); return; }
  if(d.yconf){ apById(d.yconf).status="confirmado"; DIA.st[d.yconf]="confirmado"; diaSalvar(); render(); toast("Horário confirmado"); return; }
  if(d.yfim){ finalizar(d.yfim); return; }
  if(d.ypos0){ const c=posCfg(C.posAtend[d.ypos0].procs[0]); modal(`<div class="mod-h"><h3>Pós: ${esc(c.n)}</h3><button class="x" data-close aria-label="Fechar">×</button></div><div class="mod-b"><div class="fld"><label for="poD">Retorno em quantos dias</label><input id="poD" inputmode="numeric" value="${c.dias}"></div><div class="fld"><label for="poT">Orientações (uma por linha)</label><textarea id="poT" rows="7">${esc(c.txt)}</textarea></div></div><div class="mod-f"><button class="btn" data-close>Cancelar</button><button class="btn p" data-yact="posSalva" data-n="${esc(c.n)}">Salvar</button></div>`); return; }
  const a=d.yact;
  if(a==="sig") sigModal();
  if(a==="sigLimpa"){ const c=$("#sgC"); c.getContext("2d").clearRect(0,0,900,300); c._usado=false; }
  if(a==="sigSalva"){ const c=$("#sgC"); RX.sig={nome:$("#sgN").value.trim(), reg:$("#sgR").value.trim(), img:c._usado?c.toDataURL("image/png"):""}; rxSalvar(); closeModal(); toast("Assinatura salva"); }
  if(a==="rxSalvar") rxGravar(t);
  if(a==="rxAdd"){ const n=$("#rxN").value.trim(), pos=$("#rxP").value.trim(), M=rxMarc(), p=pacById($("#rxL").dataset.pid); if(!n){ $("#rxN").focus(); return; } if(!rxMeds().some(m=>semAc(m.n)===semAc(n))){ RX.meds.push({n,pos}); rxSalvar(); } const nome=rxMeds().find(m=>semAc(m.n)===semAc(n)).n; if(alergiaEm(p,nome)) toast(`${first(p.nome)} tem alergia a essa medicação`); else M[nome]=pos||M[nome]||""; $("#rxN").value=$("#rxP").value=""; rxRedesenha(M); }
  if(a==="posSalva"){ const txt=$("#poT").value.trim(), n=Math.round(Number($("#poD").value)); if(!txt||!(n>0)){ toast("Preencha os dias e as orientações"); return; } DIA.pos[d.n]={dias:n,txt}; diaSalvar(); closeModal(); render(); toast("Orientações salvas"); }
});
document.addEventListener("change", e=>{ const d=e.target.dataset||{}; if(d.ymed!==undefined) e.target.closest(".rx-m").classList.toggle("on",e.target.checked); if(d.yret&&e.target.value){ DIA.ret[d.yret]={d:e.target.value}; diaSalvar(); render(); toast("Data de retorno atualizada"); } });

/* ---------- BUSCA DE PACIENTE (C.recursos.buscaPac) ---------- */
const BUSCA=!!C.recursos.buscaPac;
function pacBusca(q){
  const n=semAc(q).trim(), d=q.replace(/\D/g,""), W=n.split(/\s+/).filter(Boolean);
  return PAC.filter(p=>{ const m=semAc(p.nome); return W.every(w=>m.includes(w))||(d.length>2&&p.tel.replace(/\D/g,"").includes(d)); })
    .sort((a,b)=>(semAc(b.nome).startsWith(n)-semAc(a.nome).startsWith(n))||a.nome.localeCompare(b.nome));
}
function pacEscolhe(id){ const h=$("#nPac"); h.value=id; const q=$("#nPacQ"); if(!q) return; q.value=pacById(id).nome; q.setAttribute("aria-expanded","false"); $("#nPacL").hidden=true; }
let bpI=0;
function pacLista(){
  const q=$("#nPacQ"), l=$("#nPacL"), L=pacBusca(q.value).slice(0,8); bpI=0; $("#nPac").value=""; l.hidden=false; q.setAttribute("aria-expanded","true");
  l.innerHTML=L.map((p,i)=>`<button type="button" role="option" class="bp-i ${i?"":"on"}" data-bpac="${p.id}">${avatar(p,"sm")}<span><b>${esc(p.nome)}</b><small>${esc(p.tel)}</small></span></button>`).join("")||`<div class="bp-v">Nenhuma paciente encontrada.${C.recursos.etiquetas?`<button type="button" class="btn s" data-act="novaPac">${ic("plus",2)}Cadastrar nova paciente</button>`:""}</div>`;
}
document.addEventListener("focusin", e=>{ if(e.target.id==="nPacQ"){ const v=$("#nPac").value; if(v) e.target.select(); else pacLista(); } });
document.addEventListener("click", e=>{ const b=e.target.closest("[data-bpac]"); if(b){ pacEscolhe(b.dataset.bpac); return; } const l=$("#nPacL"); if(l&&!l.hidden&&!e.target.closest(".bp")) l.hidden=true; });
document.addEventListener("keydown", e=>{ if(e.target.id!=="nPacQ") return; const I=[...document.querySelectorAll("#nPacL .bp-i")]; if(!I.length||$("#nPacL").hidden) return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){ e.preventDefault(); I[bpI].classList.remove("on"); bpI=(bpI+(e.key==="ArrowDown"?1:-1)+I.length)%I.length; I[bpI].classList.add("on"); I[bpI].scrollIntoView({block:"nearest"}); }
  if(e.key==="Enter"){ e.preventDefault(); pacEscolhe(I[bpI].dataset.bpac); } });
/* filtra uma lista já desenhada, sem perder o que está marcado */
function filtraNomes(sel,q,vazio){ const L=[...document.querySelectorAll(sel)], ok=new Set(pacBusca(q).map(p=>p.id)); let n=0; L.forEach(x=>{ const v=!q.trim()||ok.has(x.dataset.nome); x.hidden=!v; n+=v; }); const z=$(vazio); if(z) z.hidden=!L.length||n>0; }
let pubQ="";
document.addEventListener("input", e=>{ const id=e.target.id; if(id==="nPacQ") pacLista(); if(id==="pubQ"){ pubQ=e.target.value; filtraNomes("#pmL label",pubQ,"#pubZ"); } if(id==="envQ"){ S.pmQ=e.target.value; filtraNomes(".pm-p",S.pmQ,"#envZ"); } });

/* ---------- MENSAGENS AUTOMÁTICAS EDITÁVEIS (C.recursos.msgEdit) ----------
   Cada modelo abaixo é o texto que o sistema usa de verdade. {campos} são preenchidos na hora. */
const MSGA=!!C.recursos.msgEdit;
const MSGK="kria-msg-"+C.slug, MSGS=lerLS(MSGK,{});
const msgSalvar=()=>{ try{ localStorage.setItem(MSGK,JSON.stringify(MSGS)); }catch(e){} };
const MODELOS=[
 {k:"lem",t:"Lembrete do horário",q:"Um dia antes do atendimento",c:["nome","clinica","quando","data","hora","procedimento","profissional"],txt:"Oi, {nome}! Aqui é da {clinica}. Passando para lembrar do seu horário {quando}, dia {data}, às {hora}: {procedimento} com {profissional}. Posso confirmar a sua presença? Se precisar remarcar, me avisa por aqui."},
 {k:"pos",t:"Cuidados e retorno",q:"Ao finalizar o atendimento",c:["nome","clinica","procedimento","cuidados","retorno"],txt:"Oi, {nome}! Foi um prazer te receber hoje. 💛 Estes são os cuidados depois do seu procedimento ({procedimento}):\n\n{cuidados}\n\n📅 Seu retorno: {retorno}.\n\nQualquer dúvida, me chama por aqui."},
 {k:"pos1",t:"Como você está?",q:"24 horas depois",c:["nome","clinica","procedimento"],txt:"Oi, {nome}! Aqui é da {clinica}. Passando para saber como você está depois do {procedimento}. Algum inchaço ou desconforto? Qualquer coisa, me chama por aqui. 💛"},
 {k:"pos7",t:"Evolução do resultado",q:"7 dias depois",c:["nome","clinica","procedimento"],txt:"Oi, {nome}! Já faz uma semana do seu {procedimento}. Como está se sentindo com o resultado? Se puder, me manda uma foto para a gente acompanhar a evolução."},
 {k:"pos15",t:"Resultado final",q:"15 dias depois",c:["nome","clinica","procedimento"],txt:"Oi, {nome}! 15 dias do seu {procedimento}: é quando o resultado aparece de verdade. Está gostando? Se quiser, já deixo o seu próximo horário reservado."},
 {k:"goo",t:"Avaliação no Google",q:"3 dias depois do primeiro atendimento",c:["nome","clinica"],txt:"Oi, {nome}! Foi muito bom te conhecer aqui na {clinica}. A sua opinião ajuda outras mulheres a nos encontrarem. Pode deixar uma avaliação rapidinha? [link do Google]"},
 {k:"ret",t:"Hora do retorno",q:"Quando o efeito está acabando",c:["nome","clinica","procedimento","data","validade"],txt:"Oi, {nome}! Tudo bem? Seu {procedimento} foi em {data} e o efeito costuma durar até {validade}. Quer que eu reserve um horário para manter o resultado? Tenho vaga esta semana."},
 {k:"sum",t:"Paciente sumida",q:"Mais de 6 meses sem vir",c:["nome","clinica"],txt:"Oi, {nome}! Que saudade de você aqui na {clinica}. Separei um horário de avaliação de cortesia para você esta semana. Posso reservar?"},
 {k:"aniv",t:"Aniversário",q:"Na semana do aniversário",c:["nome","clinica","presente"],txt:"Feliz aniversário, {nome}! 🎉 Toda a equipe da {clinica} deseja um ano lindo. Seu presente: {presente}."},
 {k:"debv",t:"Pagamento perto do vencimento",q:"Até 3 dias antes de vencer",c:["nome","clinica","procedimento","parcela","valor","data","pix"],txt:"Oi, {nome}! Tudo bem? Só um lembrete carinhoso: o pagamento do seu {procedimento} ({parcela}), de {valor}, vence em {data}. A chave Pix é {pix}. Qualquer dúvida, estou por aqui!"},
 {k:"deb",t:"Pagamento em atraso",q:"Depois do vencimento",c:["nome","clinica","procedimento","parcela","valor","data","pix"],txt:"Oi, {nome}! Tudo bem? Aqui é da {clinica}. Passando para lembrar do pagamento do seu {procedimento} ({parcela}), no valor de {valor}, que venceu em {data}. Se já pagou, pode desconsiderar e me mandar o comprovante. 💛 Se preferir, te passo a chave Pix por aqui: {pix}."},
];
const modelo=k=>Object.assign({},MODELOS.find(m=>m.k===k),MSGS[k]&&MSGS[k].txt?{txt:MSGS[k].txt}:{});
const msgOn=k=>!MSGA||!(MSGS[k]&&MSGS[k].off);
const preenche=(k,v)=>modelo(k).txt.replace(/\{(\w+)\}/g,(m,c)=>v[c]??m);
const MSGEX=()=>({nome:C.nomeExemplo||"Mariana",clinica:C.nome,quando:"amanhã",data:fmtD(addD(TODAY,1)),hora:"14:30",procedimento:PROC[Math.min(3,PROC.length-1)].nome,profissional:PROF[0].nome,cuidados:"• Primeira orientação\n• Segunda orientação",retorno:fmtDL(addD(TODAY,15)),validade:fmtD(addD(TODAY,20)),presente:C.presenteAniv||"10% no próximo procedimento",parcela:"parcela 2/3",valor:brl(590),pix:C.pix||"pix@clinica.com.br"});
/* devolve o texto pronto, ou null quando a mensagem não vem de um modelo */
function autoTxt(kind,pid){
  if(!MSGA) return null; const p=pacById(pid), u=p.ult, pr=procByNome(u.proc)||{}, v={nome:quem(p),clinica:C.nome,procedimento:u.proc,data:fmtD(u.data),presente:C.presenteAniv||"10% no próximo procedimento este mês",pix:C.pix||"pix@clinica.com.br"};
  if(kind.startsWith("lem-")){ const a=apById(kind.slice(4)); return preenche("lem",Object.assign(v,{quando:proxDiaAg().q,data:fmtD(pData(a.dia)),hora:hm(a.ini),procedimento:a.proc,profissional:a.prof})); }
  if(kind.startsWith("pos-")){ const a=apById(kind.slice(4)), c=posCfg(a.proc), r=posRet(a), d=pData(r.d); return preenche("pos",Object.assign(v,{procedimento:a.proc,cuidados:c.txt.split("\n").filter(Boolean).map(l=>"• "+l).join("\n")+(rxDoDia(pid)?"\n\nSua receita vai junto, em PDF.":""),retorno:`${DOW[d.getDay()]}, ${fmtDL(d)}${r.h?` às ${r.h}`:""}`})); }
  if(kind.startsWith("ac-deb")){ const r=FIN.receber[Number(kind.slice(6))]; if(!r) return null; const D=String(r.desc||"").split(" · "); return preenche(dd(r.venc)<0?"deb":"debv",Object.assign(v,{procedimento:D[0],parcela:D[D.length-1],valor:brl(r.valor),data:fmtD(r.venc)})); }
  const k={"ac-pos1":"pos1","ac-pos7":"pos7","ac-pos15":"pos15","ac-goo":"goo","ac-ret":"ret","retorno":"ret","ac-sum":"sum","ac-aniv":"aniv","aniv":"aniv"}[kind]; if(!k) return null;
  return preenche(k,Object.assign(v,{validade:fmtD(addD(u.data,pr.retorno||180))}));
}
function msgCard(){
  const g=S.role==="gestor";
  return `<div class="card"><div class="ch"><h3>Mensagens automáticas</h3></div><div class="cb">${MODELOS.map(m=>{ const on=msgOn(m.k); return `<div class="li ma ${on?"":"ma-off"}"><div class="gr"><div class="t">${esc(m.t)}</div><div class="s">${esc(m.q)}</div></div><button class="btn xs g" data-wver="${m.k}">Ver</button>${g?`<button class="btn xs" data-wedit="${m.k}">Editar</button><button class="sw ${on?"on":""}" role="switch" aria-checked="${on}" aria-label="${on?"Desativar":"Ativar"} ${esc(m.t)}" title="${on?"Ativa. Clique para desativar":"Desativada. Clique para ativar"}" data-wsw="${m.k}"><i></i></button>`:`<span class="tag ${on?"ok":""}">${on?"Ativa":"Desativada"}</span>`}</div>`; }).join("")}</div></div>`;
}
function msgModal(k,edita){
  const m=modelo(k);
  modal(`<div class="mod-h"><div><h3>${esc(m.t)}</h3><div class="muted" style="margin-top:4px">${esc(m.q)}</div></div><button class="x" data-close aria-label="Fechar">×</button></div><div class="mod-b">
   ${edita?`<div class="fld"><label for="wT">Mensagem</label><textarea id="wT" rows="8" data-k="${k}">${esc(m.txt)}</textarea></div><div class="etq-s" style="margin:0 0 8px">Clique para colocar no texto. O sistema troca pelo dado de cada paciente.</div><div class="chips" style="margin-bottom:16px">${m.c.map(c=>`<button type="button" class="chip" data-wcp="${c}">{${c}}</button>`).join("")}</div><div class="etq-t">Como a paciente recebe</div>`:""}
   <div class="bubble pm-b" id="wP">${esc(preenche(k,MSGEX()))}</div></div>
   <div class="mod-f">${edita?`${MSGS[k]&&MSGS[k].txt?`<button class="btn" data-wori="${k}" style="margin-right:auto">Voltar ao original</button>`:""}<button class="btn" data-close>Cancelar</button><button class="btn p" data-wsalva="${k}">Salvar</button>`:`<button class="btn" data-close>Fechar</button>${S.role==="gestor"?`<button class="btn p" data-wedit="${k}">Editar</button>`:""}`}</div>`);
}
const wPrev=()=>{ const v=MSGEX(); $("#wP").textContent=$("#wT").value.replace(/\{(\w+)\}/g,(m,c)=>v[c]??m); };
document.addEventListener("click", e=>{
  const t=e.target.closest("[data-wver],[data-wedit],[data-wsw],[data-wcp],[data-wori],[data-wsalva]"); if(!t) return; const d=t.dataset;
  if(d.wver) msgModal(d.wver,false);
  if(d.wedit) msgModal(d.wedit,true);
  if(d.wsw){ const o=MSGS[d.wsw]=MSGS[d.wsw]||{}; o.off=!o.off; msgSalvar(); render(); toast(`${modelo(d.wsw).t}: ${o.off?"desativada":"ativada"}`); }
  if(d.wcp){ const a=$("#wT"); a.setRangeText(`{${d.wcp}}`,a.selectionStart,a.selectionEnd,"end"); a.focus(); wPrev(); }
  if(d.wori){ delete MSGS[d.wori].txt; msgSalvar(); msgModal(d.wori,true); render(); toast("Texto original de volta"); }
  if(d.wsalva){ const txt=$("#wT").value.trim(); if(!txt){ toast("Escreva a mensagem"); return; }
    const ruim=(txt.match(/\{(\w+)\}/g)||[]).find(x=>!modelo(d.wsalva).c.includes(x.slice(1,-1))); if(ruim){ toast(`${ruim} não funciona nesta mensagem`); return; }
    const o=MSGS[d.wsalva]=MSGS[d.wsalva]||{}; if(txt===MODELOS.find(m=>m.k===d.wsalva).txt) delete o.txt; else o.txt=txt; msgSalvar(); closeModal(); render(); toast("Mensagem salva"); }
});
document.addEventListener("input", e=>{ if(e.target.id==="wT") wPrev(); });

/* ---------- ARTE DA PROMOÇÃO ----------
   Desenhada no navegador com a marca da clínica: na hora e sem custo por imagem. */
const ARTES=[
 {n:"Dourado",   bg:"#F7EEDC",arc:"#E8CF9C",ink:"#38290F",ac:"#96671A",f:["#FFFAEE","#F3DDAF","#C9963F"],v:"#7C7A45"},
 {n:"Noite",     bg:"#211C14",arc:"#40351F",ink:"#F8EBCB",ac:"#E0B964",f:["#F6E2B4","#D9AE57","#9C722A"],v:"#8B8250"},
 {n:"Rosa",      bg:"#FBE8E6",arc:"#F0BFBD",ink:"#4B1A25",ac:"#B23F58",f:["#FFF6F4","#F08FA0","#C44861"],v:"#7F8F62"},
 {n:"Vinho",     bg:"#4B1023",arc:"#741C38",ink:"#FFEAE2",ac:"#F5B89C",f:["#FFDCCF","#EE8E86","#C24B5C"],v:"#A79A6A"},
 {n:"Sálvia",    bg:"#E8EEE1",arc:"#BCCFAF",ink:"#1F3220",ac:"#41693E",f:["#FFFFFF","#F4E3B5","#D9A441"],v:"#55784F"},
 {n:"Esmeralda", bg:"#0D3A32",arc:"#1B5D4F",ink:"#F3F4E2",ac:"#E8C86E",f:["#FFF7E0","#EFCB7A","#C08B33"],v:"#5FA286"},
 {n:"Azul",      bg:"#E1ECF5",arc:"#AFCDE4",ink:"#12304A",ac:"#256596",f:["#FFFFFF","#9CC3E3","#3F7FB2"],v:"#5C8A7B"},
 {n:"Lilás",     bg:"#EEE6F7",arc:"#CFB9E8",ink:"#2F1B4A",ac:"#7443AB",f:["#FFFFFF","#C39BE6","#8450BE"],v:"#6D8B66"},
 {n:"Terracota", bg:"#FCE7D9",arc:"#F2B692",ink:"#4A2011",ac:"#B94A22",f:["#FFF5EC","#F28D5E","#C9502A"],v:"#7E8452"},
 {n:"Preto",     bg:"#141314",arc:"#2D2A2D",ink:"#FFFFFF",ac:"#FF8FA6",f:["#FFE3E8","#FF9DB1","#D9506F"],v:"#7C8A78"},
];
const arteDe=x=>Object.assign({on:true,cor:0,fmt:"post",foto:""},x.arte||{});
const carregaImg=src=>new Promise(ok=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=()=>ok(null); i.src=src; });
const marcaImg=C.recursos.promocoes&&RC.logo?carregaImg(RC.logo):Promise.resolve(null);
function pincel(g,P){
  const T=(x,y,a,s,fn)=>{ g.save(); g.translate(x,y); g.rotate(a); g.scale(s,s); fn(); g.restore(); };
  const petala=(l,w,c,b)=>{ g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(-w,-l*.3,-w*.95,-l*.85,0,-l); g.bezierCurveTo(w*.95,-l*.85,w,-l*.3,0,0); g.fillStyle=c; g.fill(); if(b){ g.strokeStyle=b; g.lineWidth=1.6; g.stroke(); } };
  const folha=(x,y,a,l,c=P.v)=>T(x,y,a,1,()=>{ petala(l,l*.24,c); g.beginPath(); g.moveTo(0,0); g.lineTo(0,-l*.86); g.strokeStyle="rgba(255,255,255,.28)"; g.lineWidth=2; g.stroke(); });
  const flor=(x,y,r,rot=0)=>T(x,y,rot,r/100,()=>{ [[11,100,27,P.f[1]],[9,76,24,P.f[0]],[7,50,19,P.f[1]]].forEach(([n,l,w,c],k)=>{ for(let i=0;i<n;i++){ g.save(); g.rotate(i*2*Math.PI/n+k*.3); petala(l,w,c,"rgba(0,0,0,.09)"); g.restore(); } }); g.beginPath(); g.arc(0,0,17,0,7); g.fillStyle=P.f[2]; g.fill(); for(let i=0;i<12;i++){ g.beginPath(); g.arc(Math.cos(i*.524)*22,Math.sin(i*.524)*22,3,0,7); g.fill(); } });
  const lotus=(x,y,s)=>T(x,y,0,s,()=>{ [[1.28,78,20,P.f[2]],[.98,104,26,P.f[1]],[.66,126,30,P.f[0]],[.33,142,31,P.f[1]],[0,152,32,P.f[0]]].forEach(([a,l,w,c])=>(a?[-a,a]:[0]).forEach(q=>{ g.save(); g.rotate(q); petala(l,w,c,"rgba(0,0,0,.1)"); g.restore(); })); });
  const tulipa=(x,y,h,a,s=1)=>T(x,y,a,1,()=>{ g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(10,-h/2,0,-h); g.strokeStyle=P.v; g.lineWidth=9; g.lineCap="round"; g.stroke(); T(0,-h+14,0,s,()=>{ [[-.36,108,34,P.f[2]],[.36,108,34,P.f[2]],[-.17,118,34,P.f[1]],[.17,118,34,P.f[1]],[0,112,32,P.f[0]]].forEach(([q,l,w,c])=>{ g.save(); g.rotate(q); petala(l,w,c,"rgba(0,0,0,.08)"); g.restore(); }); }); });
  const coracao=(x,y,s,c,a=0)=>T(x,y,a,s/100,()=>{ g.beginPath(); g.moveTo(0,88); g.bezierCurveTo(-128,8,-92,-84,-42,-84); g.bezierCurveTo(-14,-84,0,-62,0,-46); g.bezierCurveTo(0,-62,14,-84,42,-84); g.bezierCurveTo(92,-84,128,8,0,88); g.fillStyle=c; g.fill(); });
  const estrela=(x,y,r,c)=>{ g.beginPath(); for(let i=0;i<8;i++){ const q=i*Math.PI/4, R=i%2?r*.24:r; g[i?"lineTo":"moveTo"](x+Math.sin(q)*R,y-Math.cos(q)*R); } g.closePath(); g.fillStyle=c; g.fill(); };
  const fogos=(x,y,r,c,n=18)=>{ for(let i=0;i<n;i++){ const q=i*2*Math.PI/n, R=r*(i%2?.72:1); g.beginPath(); g.moveTo(x+Math.cos(q)*r*.24,y+Math.sin(q)*r*.24); g.lineTo(x+Math.cos(q)*R,y+Math.sin(q)*R); g.strokeStyle=c; g.lineWidth=5; g.lineCap="round"; g.stroke(); g.beginPath(); g.arc(x+Math.cos(q)*(R+13),y+Math.sin(q)*(R+13),5.5,0,7); g.fillStyle=c; g.fill(); } };
  const pinho=(x,y,a,l)=>T(x,y,a,1,()=>{ g.strokeStyle=P.v; g.lineCap="round"; g.lineWidth=7; g.beginPath(); g.moveTo(0,0); g.lineTo(0,-l); g.stroke(); g.lineWidth=5; for(let k=10;k<l;k+=11){ const w=(1-k/l)*56+16; [-1,1].forEach(z=>{ g.beginPath(); g.moveTo(0,-k); g.lineTo(z*w,-k-w*.62); g.stroke(); }); } });
  const bola=(x,y,r,c,top)=>{ g.strokeStyle=P.f[2]; g.lineWidth=3; g.beginPath(); g.moveTo(x,top); g.lineTo(x,y-r); g.stroke(); g.fillStyle=P.f[2]; g.fillRect(x-10,y-r-12,20,16); g.beginPath(); g.arc(x,y,r,0,7); g.fillStyle=c; g.fill(); g.beginPath(); g.arc(x-r*.34,y-r*.36,r*.2,0,7); g.fillStyle="rgba(255,255,255,.55)"; g.fill(); };
  const laco=(x,y,s,c,c2)=>T(x,y,0,s,()=>{ [-1,1].forEach(z=>{ g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(z*30,-70,z*125,-85,z*118,-5); g.bezierCurveTo(z*112,60,z*35,38,0,0); g.fillStyle=c; g.fill(); g.beginPath(); g.moveTo(0,0); g.bezierCurveTo(z*32,-30,z*84,-40,z*82,-6); g.bezierCurveTo(z*78,24,z*30,18,0,0); g.fillStyle=c2; g.fill(); }); g.beginPath(); g.ellipse(0,0,21,25,0,0,7); g.fillStyle=c; g.fill(); });
  const fita=(x,y,s)=>T(x,y,0,s,()=>{ g.lineCap="butt"; g.lineWidth=52; g.lineJoin="round"; g.strokeStyle=P.f[2]; g.beginPath(); g.moveTo(88,190); g.bezierCurveTo(10,60,-92,-40,-66,-122); g.quadraticCurveTo(-46,-182,0,-182); g.stroke(); g.strokeStyle=P.f[1]; g.beginPath(); g.moveTo(-88,190); g.bezierCurveTo(-10,60,92,-40,66,-122); g.quadraticCurveTo(46,-182,-2,-182); g.stroke(); });
  const presente=(x,y,s)=>T(x,y,0,s,()=>{ g.fillStyle=P.f[1]; g.fillRect(-140,-190,280,190); g.fillStyle=P.f[2]; g.fillRect(-26,-190,52,190); g.fillStyle=P.f[0]; g.fillRect(-160,-246,320,66); g.fillStyle=P.f[2]; g.fillRect(-26,-246,52,66); laco(0,-262,1.05,P.f[2],P.f[1]); });
  const confete=(x0,y0,w,h,n,sem)=>{ const r=rng("arte"+sem), cs=[...P.f,P.ac]; for(let i=0;i<n;i++){ const x=x0+r()*w,y=y0+r()*h,c=cs[Math.floor(r()*4)],q=r()*6,k=r(); g.save(); g.translate(x,y); g.rotate(q); g.fillStyle=g.strokeStyle=c; if(k<.45) g.fillRect(-10,-4,20,8); else if(k<.75){ g.beginPath(); g.arc(0,0,6.5,0,7); g.fill(); } else { g.lineWidth=5; g.beginPath(); g.arc(0,0,13,0,3.6); g.stroke(); } g.restore(); } };
  const mascara=(x,y,s)=>T(x,y,0,s,()=>{ [-1,0,1].forEach(z=>{ [0,1,2].forEach(j=>{ g.save(); g.translate(z*34+(z||0)*j*10,-66); g.rotate(z*.5+(j-1)*.24); petala(190-Math.abs(j-1)*30,24,[P.f[1],P.f[0],P.f[2]][j],"rgba(0,0,0,.08)"); g.restore(); }); }); g.beginPath(); g.moveTo(-205,-62); g.bezierCurveTo(-120,-96,-50,-86,0,-60); g.bezierCurveTo(50,-86,120,-96,205,-62); g.bezierCurveTo(196,38,120,84,62,60); g.bezierCurveTo(30,46,18,18,0,18); g.bezierCurveTo(-18,18,-30,46,-62,60); g.bezierCurveTo(-120,84,-196,38,-205,-62); g.fillStyle=P.ac; g.fill(); g.strokeStyle=P.f[0]; g.lineWidth=6; g.stroke(); [-1,1].forEach(z=>{ g.save(); g.scale(z,1); g.beginPath(); g.moveTo(44,2); g.bezierCurveTo(74,-44,128,-40,154,-22); g.bezierCurveTo(140,24,84,34,44,2); g.fillStyle=P.arc; g.fill(); g.stroke(); g.restore(); }); });
  return {folha,flor,lotus,tulipa,coracao,estrela,fogos,pinho,bola,fita,presente,confete,mascara,laco};
}
/* cena dentro do arco: origem no centro da base, ~600 de largura por 520 de altura */
function cena(g,P,k,foto){
  const D=pincel(g,P);
  const buque=()=>{ [[-215,-20,-1.15,130],[-150,-40,-.75,150],[215,-20,1.15,130],[150,-40,.75,150],[-60,-60,-.4,120],[70,-60,.4,120]].forEach(a=>D.folha(...a)); };
  if(foto){ buqueMini(); return; }
  function buqueMini(){ [[-300,-34,-.8,110],[-262,-20,-1.4,110],[300,-34,.8,110],[262,-20,1.4,110]].forEach(a=>D.folha(...a)); D.flor(-280,-40,62,.2); D.flor(-204,-22,38,.6); D.flor(280,-40,62,.5); D.flor(204,-22,38,.1); }
  if(k==="mulher"){ [[-120,10,250,-.42,.92],[120,10,250,.42,.92],[-62,10,330,-.18,1.05],[70,10,320,.2,1.05],[2,10,370,0,1.15]].forEach(a=>D.tulipa(...a)); [[-60,20,-.95,240],[60,20,.95,240],[-20,20,-.5,210],[30,20,.52,210]].forEach(a=>D.folha(...a)); }
  else if(k==="namorados"){ D.coracao(0,-215,205,P.f[1]); D.coracao(0,-215,150,P.f[0]); D.coracao(-205,-90,62,P.f[2],-.25); D.coracao(205,-120,74,P.f[2],.25); D.coracao(165,-370,34,P.f[0],.3); D.coracao(-170,-350,40,P.f[0],-.3); buqueMini(); }
  else if(k==="natal"){ [[-230,-430,2.2],[-90,-505,2.75],[90,-505,-2.75],[230,-430,-2.2]].forEach(([x,y,a])=>D.pinho(x,y,a,190)); D.bola(-150,-190,62,P.f[1],-420); D.bola(0,-120,78,P.f[2],-470); D.bola(150,-215,56,P.f[0],-420); [[-60,-300],[85,-330],[-225,-90],[225,-100]].forEach(([x,y])=>D.estrela(x,y,24,P.f[0])); }
  else if(k==="anonovo"){ D.fogos(0,-290,168,P.f[0],22); D.fogos(-165,-125,96,P.f[1]); D.fogos(170,-140,104,P.f[2]); [[-190,-330,24],[200,-320,28],[10,-60,26],[-60,-480,18],[90,-90,16]].forEach(([x,y,r])=>D.estrela(x,y,r,P.f[0])); }
  else if(k==="carnaval"){ D.confete(-260,-440,520,420,52,"c"); D.mascara(0,-190,1.12); }
  else if(k==="cliente"){ D.confete(-240,-470,480,200,26,"p"); D.presente(0,-20,1.12); }
  else if(k==="rosa"){ D.fita(0,-262,1.12); buqueMini(); }
  else if(k==="black"){ [[0,-250,190,P.f[1]],[-180,-120,70,P.f[0]],[185,-130,84,P.f[2]],[170,-370,46,P.f[0]],[-165,-360,54,P.f[2]]].forEach(a=>D.estrela(...a)); }
  else if(k==="pais"){ [[-10,10,-.95,270],[10,10,.95,270],[-8,10,-.6,360],[8,10,.6,360],[-5,10,-.28,430],[5,10,.28,430],[0,10,0,460]].forEach(([x,y,a,l],i)=>D.folha(x,y,a,l,[P.v,P.v,P.f[2],P.f[2],P.v,P.v,P.f[1]][i])); }
  else if(k==="maes"){ buque(); D.flor(-150,-110,104,.2); D.flor(150,-105,104,.5); D.flor(0,-215,138,0); D.flor(-55,-40,66,.7); D.flor(75,-30,58,.3); [[-120,-330],[130,-335]].forEach(([x,y])=>D.folha(x,y+60,x/240,120)); }
  else { [[-110,-20,-1.2,190],[110,-20,1.2,190],[-60,-14,-1.45,230],[60,-14,1.45,230]].forEach(a=>D.folha(...a)); D.lotus(0,-40,2.25); }
}
async function arteCanvas(x,escala=1){
  const A=arteDe(x), P=ARTES[A.cor]||ARTES[0], W=1080, H=A.fmt==="story"?1920:1350, tit=C.tema.vars["f-disp"], ui=C.tema.vars["f-ui"];
  try{ await Promise.all([document.fonts.load(`600 90px ${tit}`),document.fonts.load(`500 34px ${ui}`),document.fonts.load(`700 34px ${ui}`)]); }catch(e){}
  const mk=await marcaImg, ft=A.foto?await carregaImg(A.foto):null;
  const c=document.createElement("canvas"); c.width=W*escala; c.height=H*escala; const g=c.getContext("2d"); g.scale(escala,escala);
  g.fillStyle=P.bg; g.fillRect(0,0,W,H); const st=A.fmt==="story", y0=st?150:0;
  // marca
  if(mk){ const h=92,w=h*mk.width/mk.height,o=document.createElement("canvas"); o.width=mk.width; o.height=mk.height; const q=o.getContext("2d"); q.drawImage(mk,0,0); q.globalCompositeOperation="source-in"; q.fillStyle=P.ac; q.fillRect(0,0,o.width,o.height); g.drawImage(o,W/2-w/2,y0+44,w,h); }
  g.textAlign="center"; g.fillStyle=P.ink; g.font=`600 40px ${tit}`; g.fillText(RC.clinica||C.nome,W/2,y0+180);
  // arco
  const aw=600, ax=W/2-aw/2, ay=y0+216, base=y0+(st?860:716); const arco=()=>{ g.beginPath(); g.moveTo(ax,base); g.lineTo(ax,ay+aw/2); g.arc(W/2,ay+aw/2,aw/2,Math.PI,0); g.lineTo(ax+aw,base); g.closePath(); };
  arco(); g.fillStyle=P.arc; g.fill();
  if(ft){ g.save(); arco(); g.clip(); const h=base-ay, s=Math.max(aw/ft.width,h/ft.height); g.drawImage(ft,W/2-ft.width*s/2,ay+(h-ft.height*s)*.35,ft.width*s,ft.height*s); g.restore(); }
  g.save(); if(!ft){ g.beginPath(); g.rect(0,0,W,base+(["mulher","maes","pais","cliente"].includes(x.tema)?0:80)); g.clip(); } g.translate(W/2,base-(ft?6:0)); const es=(base-ay)/540; if(!ft) g.scale(Math.min(1.12,es),Math.min(1.12,es)); cena(g,P,x.tema,ft); g.restore();
  // textos
  const quebra=(t,f,tam,min,max,larg)=>{ let s=tam, L; for(;;){ g.font=f(s); L=[]; let l=""; String(t).split(/\s+/).forEach(w=>{ const n=l?l+" "+w:w; if(g.measureText(n).width>larg&&l){ L.push(l); l=w; } else l=n; }); if(l) L.push(l); if((L.length<=max&&L.every(q=>g.measureText(q).width<=larg))||s<=min) break; s-=3; } if(L.length>max){ L=L.slice(0,max); L[max-1]=L[max-1].replace(/\s?\S*$/,"…"); } else if(L.length>1){ g.font=f(s); const ws=String(t).split(/\s+/), qb=lg=>{ const R=[]; let l=""; ws.forEach(w=>{ const n=l?l+" "+w:w; if(g.measureText(n).width>lg&&l){ R.push(l); l=w; } else l=n; }); R.push(l); return R; }; for(let lg=larg-20;lg>larg*.4;lg-=20){ const R=qb(lg); if(R.length>L.length||R.some(q=>g.measureText(q).width>lg)) break; L=R; } } return {s,L}; };
  const tem=!!x.por, rod=H-(st?190:66), livre=rod-44-(base+34);
  let N,De,hP,hV,tot,q=1;
  for(;;){ N=quebra(x.nome||"Nome da promoção",s=>`600 ${s}px ${tit}`,(st?124:104)*q,50,2,940); De=x.desc?quebra(x.desc,s=>`500 ${s}px ${ui}`,(st?40:36)*q,26,2,860):{s:0,L:[]};
    hP=tem?(st?190:146)*q:0; hV=x.fim?50:0; tot=N.L.length*N.s*.98+(De.L.length?18+De.L.length*De.s*1.35:0)+hP+hV; if(tot<=livre||q<.7) break; q-=.04; }
  let y=base+34+Math.max(0,(livre-tot)/2);
  g.fillStyle=P.ink; g.font=`600 ${N.s}px ${tit}`; N.L.forEach(l=>{ y+=N.s*.98; g.fillText(l,W/2,y-N.s*.2); });
  if(De.L.length){ y+=18; g.font=`500 ${De.s}px ${ui}`; De.L.forEach(l=>{ y+=De.s*1.35; g.fillText(l,W/2,y-De.s*.35); }); }
  if(tem){ const pr=brlC(x.por), tp=(st?122:102)*q; g.font=`700 ${tp}px ${ui}`; const wp=g.measureText(pr).width; let wd=0, de=""; if(x.de){ de=brlC(x.de); g.font=`500 40px ${ui}`; wd=g.measureText(de).width+34; } const xi=W/2-(wp+wd)/2, by=y+hP*.76; if(de){ g.textAlign="left"; g.globalAlpha=.78; g.fillText(de,xi,by-8); g.fillRect(xi-4,by-24,wd-26,4); g.globalAlpha=1; } g.textAlign="left"; g.font=`700 ${tp}px ${ui}`; g.fillStyle=P.ac; g.fillText(pr,xi+wd,by); g.textAlign="center"; y+=hP; }
  if(x.fim){ g.fillStyle=P.ink; g.font=`500 30px ${ui}`; g.fillText(`Válida até ${fmtD(pData(x.fim))}`,W/2,y+38); }
  g.fillStyle=P.ink; g.font=`700 30px ${ui}`; g.fillText(`Agende pelo WhatsApp${C.instagram?`  ·  ${C.instagram}`:""}`,W/2,rod);
  return c;
}
const arteBlob=async x=>{ const c=await arteCanvas(x); return new Promise(ok=>c.toBlob(ok,"image/png")); };
const arteNome=x=>`${x.nome||"promocao"}.png`.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\\/:*?"<>|]/g,"");
async function arteBaixar(x){ const b=await arteBlob(x), a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=arteNome(x); a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000); }
async function arteCopiar(x){ try{ await navigator.clipboard.write([new ClipboardItem({"image/png":arteBlob(x)})]); return true; }catch(e){ return false; } }
let arteT=0, arteN=0;
function arteMostra(x,sel){ clearTimeout(arteT); arteT=setTimeout(async()=>{ const n=++arteN, c=await arteCanvas(x,.5), el=$(sel); if(!el||n!==arteN) return; c.setAttribute("role","img"); c.setAttribute("aria-label",`Arte da promoção ${x.nome||""}`); el.replaceChildren(c); },60); }
const arteForm=()=>{ const A=arteDe(PD); return `<div class="etq-t" style="margin-top:20px">Imagem da promoção</div><label class="art-on"><input type="checkbox" id="arOn" ${A.on?"checked":""}> Enviar com imagem</label>
  <div class="art" id="arBox" ${A.on?"":"hidden"}><div class="art-v" id="arV"></div><div class="art-c"><div class="art-l">Cores</div><div class="art-cs">${ARTES.map((p,i)=>`<button type="button" class="art-b ${A.cor===i?"on":""}" data-war="${i}" aria-pressed="${A.cor===i}"><i style="background:linear-gradient(135deg,${p.bg} 0 50%,${p.arc} 50% 72%,${p.ac} 72%)"></i>${esc(p.n)}</button>`).join("")}</div>
   <div class="art-l">Formato</div><div class="chips">${[["post","Mensagem e feed"],["story","Status e stories"]].map(([k,l])=>`<button type="button" class="chip ${A.fmt===k?"on":""}" data-wfmt="${k}">${l}</button>`).join("")}</div>
   <div class="art-l">Foto da clínica (opcional)</div><div class="chips"><label class="btn s">${ic("cam")}Escolher foto<input type="file" id="arF" accept="image/*" hidden></label><button type="button" class="btn s g" data-wact="tiraFoto" ${A.foto?"":"hidden"}>Remover foto</button></div>
   <div class="etq-s" style="margin:12px 0 0">O desenho muda com a data escolhida. Os textos vêm do que você preencheu acima.</div><button type="button" class="btn s" data-wact="baixaForm" style="margin-top:12px">Baixar imagem</button></div></div>`; };
const arteAtual=()=>{ if(PD&&$("#arV")) arteMostra(PD,"#arV"); };
document.addEventListener("click", async e=>{
  const t=e.target.closest("[data-war],[data-wfmt],[data-wact]"); if(!t) return; const d=t.dataset;
  if(d.war!==undefined){ PD.arte=Object.assign(arteDe(PD),{cor:Number(d.war)}); document.querySelectorAll("[data-war]").forEach(b=>{ b.classList.toggle("on",b===t); b.setAttribute("aria-pressed",b===t); }); arteAtual(); return; }
  if(d.wfmt){ PD.arte=Object.assign(arteDe(PD),{fmt:d.wfmt}); document.querySelectorAll("[data-wfmt]").forEach(b=>b.classList.toggle("on",b===t)); arteAtual(); return; }
  if(d.wact==="tiraFoto"){ PD.arte=Object.assign(arteDe(PD),{foto:""}); t.hidden=true; $("#arF").value=""; arteAtual(); return; }
  if(d.wact==="baixaForm"){ pmLer(); await arteBaixar(PD); toast("Imagem baixada"); return; }
  const x=PROMO.find(y=>y.id===S.promo); if(!x) return;
  if(d.wact==="copiaImg") toast(await arteCopiar(x)?"Imagem copiada. Cole na conversa com Ctrl + V":"Este navegador não copia imagem. Use Baixar imagem.");
  if(d.wact==="baixaImg"){ await arteBaixar(x); toast("Imagem baixada"); }
});
document.addEventListener("change", async e=>{
  if(e.target.id==="arOn"){ PD.arte=Object.assign(arteDe(PD),{on:e.target.checked}); $("#arBox").hidden=!e.target.checked; arteAtual(); }
  if(e.target.id==="arF"&&e.target.files[0]){ const u=URL.createObjectURL(e.target.files[0]), i=await carregaImg(u); URL.revokeObjectURL(u); if(!i){ toast("Não consegui abrir essa foto"); return; } const s=Math.min(1,1000/Math.max(i.width,i.height)), c=document.createElement("canvas"); c.width=i.width*s; c.height=i.height*s; c.getContext("2d").drawImage(i,0,0,c.width,c.height); PD.arte=Object.assign(arteDe(PD),{foto:c.toDataURL("image/jpeg",.82)}); const b=$('[data-wact="tiraFoto"]'); if(b) b.hidden=false; arteAtual(); }
});

/* ---------- ASSISTENTE DO SISTEMA (C.assistente) ----------
   Responde pelo guia abaixo, sem internet e sem custo. */
const FL=C.assistente;
const GUIA=[
 {q:"Cadastrar uma nova paciente", k:"cadastr nova paciente cliente registr adicion inclu", s:["Abra **Pacientes** no menu.","Clique em **Nova paciente**.","Preencha o nome e o WhatsApp. Aniversário e alergias são opcionais, mas ajudam muito.","Marque as **etiquetas** do que ela faz ou quer fazer.","Clique em **Cadastrar**."], v:"pacientes", a:'[data-act="novaPac"]'},
 {q:"Encontrar uma paciente", k:"encontr busc procur ach pesquis localiz paciente cliente", s:["Abra **Pacientes**.","Digite o nome ou o telefone na busca.","Clique na paciente para abrir a ficha dela."], v:"pacientes", a:"#q"},
 {q:"Criar ou mudar etiquetas", k:"etiquet tag cria mud edit coloc classific", s:["Abra **Pacientes** e clique na paciente.","Embaixo do nome dela, clique em **Editar etiquetas**.","Marque as que servem. Para uma nova, escreva em **Criar outra etiqueta** e clique em **Adicionar**.","Clique em **Salvar**."], v:"pacientes", a:".tbl tbody tr"},
 {q:"Filtrar pacientes por etiqueta", k:"filtr etiquet list separ botox bioestimulador lipolift grupo quem fez", s:["Abra **Pacientes**.","Clique na etiqueta, por exemplo **Botox**. A lista mostra só quem tem essa etiqueta.","Clique de novo na etiqueta para voltar a ver todas."], v:"pacientes", a:".etq-f"},
 {q:"Agendar um horário", k:"agend marc horario consult atendimento encaix novo", s:["Abra **Agenda**.","Clique em **Novo agendamento**.","Digite o nome ou o telefone da paciente e clique nela.","Escolha o procedimento, o profissional, a data e o horário.","Clique em **Agendar**."], v:"agenda", a:'[data-act="novo"]'},
 {q:"Confirmar um horário", k:"confirm presenc horario agend aguard", s:["Abra **Agenda** e clique no horário que está **Aguardando confirmação**.","Copie a mensagem ou envie pelo WhatsApp.","Quando ela responder, clique em **Ela confirmou**."], v:"agenda", a:"#ag"},
 {q:"Enviar o lembrete de amanhã", k:"mand lembret amanha vespera dia antes lembr falt", s:["Abra **Acompanhamento**.","No quadro **Lembretes**, estão todas as pacientes do próximo dia.","No computador, clique em **Copiar** e cole na conversa. No celular, clique em **WhatsApp**.","Quando ela responder, clique em **Confirmou**."], v:"acomp", a:"#cLemb"},
 {q:"Finalizar um atendimento", k:"finaliz termin encerr conclu atendimento inici comec", s:["Na **Agenda**, clique no horário e em **Iniciar atendimento** quando a paciente entrar.","Ao terminar, clique em **Finalizar atendimento**, na ficha dela ou no horário da agenda.","As orientações de pós aparecem na hora no **Acompanhamento**, para a recepção enviar."], v:"agenda", a:"#ag"},
 {q:"Enviar as orientações de pós", k:"mand pos cuidado orientac procedimento depois envi retorno", s:["Abra **Acompanhamento**.","No quadro **Finalizados: enviar o pós**, confira a data de **Retorno**. Dá para mudar a data ali mesmo.","Clique em **Agendar** se ela já quiser deixar o horário marcado.","Clique em **Copiar** ou **WhatsApp**. Se houver receita, baixe em **Receita em PDF** e anexe."], v:"acomp", a:"#cSaida"},
 {q:"Fazer um receituário", k:"receit receituario medic remedi prescri manipulad dipirona criar fazer", r:"gestor", s:["Abra **Pacientes** e clique na paciente.","Clique na aba **Receituário** e em **Novo receituário**.","Escolha um modelo ou marque as medicações. Manipulados vão no texto livre.","Clique em **Salvar receituário**. O PDF já sai com cabeçalho e assinatura."], v:"pacientes", a:".tbl tbody tr"},
 {q:"Reenviar uma receita", k:"receit receituario pdf mand envi reenvi perd baix segunda via", s:["Abra **Pacientes** e clique na paciente.","Clique na aba **Receituário**.","Clique em **Baixar PDF**, **Copiar mensagem** ou **WhatsApp** na receita que ela pediu."], v:"pacientes", a:".tbl tbody tr"},
 {q:"Mudar a assinatura da receita", k:"assinatur crf registro carimbo assin", r:"gestor", s:["Abra uma paciente e clique na aba **Receituário**.","Clique em **Minha assinatura**.","Confira o nome e o CRF, assine no quadro e clique em **Salvar**."], v:"pacientes", a:".tbl tbody tr"},
 {q:"Criar uma promoção", k:"promoc campanh desconto oferta dia maes mulher namorados natal sazona cria", s:["Abra **Promoções**.","Clique em uma das **Próximas datas** ou em **Nova promoção**.","Preencha o que está incluído, os preços e o período.","Em **Quem recebe**, escolha todas, por etiqueta, aniversariantes ou **Escolher uma a uma**. Use a busca para achar uma paciente na lista.","Clique em **Salvar e enviar**."], v:"promo", a:'.top [data-xnova]'},
 {q:"Criar a imagem da promoção", k:"imagem arte foto cor desenh flyer card banner post stories status promoc", s:["Abra **Promoções** e crie ou edite uma promoção.","Em **Imagem da promoção**, escolha uma das 10 cores e o formato.","Se quiser, clique em **Escolher foto** para usar uma foto da clínica.","Clique em **Salvar e enviar**. A imagem vai com o texto no celular; no computador, use **Copiar imagem**."], v:"promo", a:'.top [data-xnova]'},
 {q:"Editar ou desativar mensagens automáticas", k:"mensagem automatic edit mud troc desativ ativ deslig lig texto", r:"gestor", s:["Abra **Relacionamento** e vá até **Mensagens automáticas**.","Clique em **Editar** para mudar o texto e em **Salvar**.","Use a chavinha ao lado para ativar ou desativar. Desativada, ela sai das telas de envio."], v:"rel", a:"[data-wsw]"},
 {q:"Enviar uma promoção", k:"promoc envi dispar mand mand mensagem campanh list", s:["Abra **Promoções** e clique em **Enviar** na promoção.","Para cada paciente, clique em **Copiar** ou **WhatsApp**. Ela sai da lista e vai para **Enviadas**.","Envie aos poucos. Muitas mensagens seguidas podem bloquear o número no WhatsApp."], v:"promo", a:"[data-xenviar]"},
 {q:"Copiar ou enviar pelo WhatsApp?", k:"copi whatsapp zap mensagem envi diferenc computador celular web", s:["**No computador:** clique em **Copiar**, vá para a aba do WhatsApp que já está aberta, procure a paciente e cole com **Ctrl + V**.","**No celular:** clique em **WhatsApp**, que abre com a mensagem pronta."], v:"acomp", a:".ac-list"},
 {q:"Cobrar um pagamento em aberto", k:"cobr pagamento aberto parcel atras dev pix vencid receb", s:["Abra **Acompanhamento** e clique no filtro **Em aberto**.","Copie ou envie a mensagem de cobrança.","Quando ela pagar, clique em **✓ Recebido**."], v:"acomp", a:'.chip[data-act-tab="deb"]'},
 {q:"Chamar pacientes para o retorno", k:"retorn volt vencend sumid cham reativ sumiu", s:["Abra **Acompanhamento**.","Clique no filtro **Retornos** ou **Sumidas**.","Envie a mensagem. Ela vai sozinha para **Falados hoje**."], v:"acomp", a:'.chip[data-act-tab="ret"]'},
 {q:"Ver as aniversariantes", k:"aniversari parabens nasciment", s:["Abra **Pacientes** e clique em **Aniversariantes** para ver as do mês.","Para dar parabéns, abra **Hoje**, vá até **Aniversariantes do mês** e clique em **Parabenizar**."], v:"pacientes", a:'[data-f="aniv"]'},
 {q:"Enviar a ficha de anamnese", k:"anamnes ficha preench formular questionar", s:["Abra a paciente e clique na aba **Anamnese**.","Clique em **Enviar para atualizar** (ou **Enviar para preencher**, se for nova).","Copie a mensagem ou envie pelo WhatsApp."], v:"pacientes", a:".tbl tbody tr"},
 {q:"Enviar um termo para assinar", k:"term consentiment contrat assin imagem autorizac", s:["Abra a paciente e clique na aba **Termos**.","Clique em **Enviar termo para assinar**.","Copie a mensagem ou envie pelo WhatsApp."], v:"pacientes", a:".tbl tbody tr"},
 {q:"Corrigir o estoque", k:"estoq produt quantidad entrad baix lote validad insum corrig falt", s:["Abra **Estoque**.","Clique no produto.","Ajuste a quantidade, o mínimo, o lote ou a validade e escolha o motivo.","Clique em salvar. A correção fica registrada com o seu nome de perfil."], v:"estoque", a:".tbl tbody tr"},
 {q:"Mudar preço ou criar procedimento", k:"prec valor procediment servic novo cadastr mud alter duracao", r:"gestor", s:["Abra **Preços e produtos**.","Mude o valor, a duração ou o retorno direto na linha.","Para um novo, clique em **Novo procedimento** no fim da lista.","Clique em **Salvar alterações**."], v:"precos", a:'[data-act="preSalvar"]'},
 {q:"Ver o faturamento", k:"faturament financeir dinheir lucr ganh relatori receit mes comiss", r:"gestor", s:["Abra **Financeiro**.","No topo está a previsão do mês. Abaixo, os meses anteriores, as formas de pagamento e os procedimentos que mais faturam."], v:"fin", a:".prevf"},
 {q:"Acompanhar novos contatos", k:"funil contat lead orcament vend relacionament negoci", s:["Abra **Relacionamento**.","Cada coluna é uma etapa do funil.","Use as setas **‹** e **›** no cartão para mudar a pessoa de etapa."], v:"rel", a:".kanban"},
 {q:"Mudar as orientações de pós", k:"orientac pos texto mud edit alter dias retorno padrao", r:"gestor", s:["Abra **Relacionamento**.","Vá até **Orientações de pós por procedimento** e clique em **Editar**.","Mude os dias de retorno e o texto, e clique em **Salvar**."], v:"rel", a:"[data-ypos0]"},
 {q:"Enviar o link de agendamento", k:"link agendament onlin sozinh site paciente marc", s:["Abra **Agendamento online** no menu.","Clique em **Copiar** ao lado do link.","Cole na conversa. A paciente escolhe o horário e ele aparece na agenda."], v:"online", a:"[data-copylink]"},
 {q:"Ver quem agendou pelo link", k:"agend onlin link site novo quem marc avis notific", s:["O aviso **novo agendamento online** aparece no alto de **Acompanhamento** e da **Agenda**.","Clique em **Ver na agenda**. O sistema abre o dia certo e destaca o horário.","Clique no horário para enviar a mensagem de confirmação."], v:"agenda", a:"#ag"},
 {q:"Trocar de perfil ou sair", k:"sair troc perfil login entr senha usuari recepc", s:["No computador, clique em **Trocar**, no alto do menu.","No celular, clique no botão de saída, no alto da tela."], a:'[data-act="sair"]'},
];
const FLP=("como faco fazer para pra uma um o a os as de do da no na em eu que e quero posso onde qual com por se meu minha voce me ela dela sistema preciso consigo tem ter").split(" ");
function flBusca(txt){
  const W=semAc(txt).split(/[^a-z0-9]+/).filter(w=>w.length>2&&!FLP.includes(w)); if(!W.length) return [];
  return GUIA.map((g,i)=>{ const K=g.k.split(" "), Q=semAc(g.q).split(/[^a-z0-9]+/); let s=0; W.forEach(w=>{ const g=/^(pacient|client)/.test(w)?.35:1; if(K.some(k=>k.length>2&&(w.startsWith(k)||(w.length>3&&k.startsWith(w))))) s+=2*g; if(Q.some(q=>q.length>3&&q.slice(0,5)===w.slice(0,5))) s+=1.5*g; }); if(s&&!flOk(i)) s-=.6; return {i,s:s/Math.sqrt(W.length)}; }).filter(x=>x.s>=1.6).sort((a,b)=>b.s-a.s);
}
const FLAV=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#F3E3C3"/><path d="M14 40c-3-20 5-31 18-31s21 11 18 31l-4 10H18z" fill="#4A2F22"/><circle cx="32" cy="9.500" r="6.500" fill="#4A2F22"/><path d="M12 64c1-11 9-15 20-15s19 4 20 15z" fill="#8A6526"/><path d="M26 42h12v8c0 4-12 4-12 0z" fill="#D9A07C"/><ellipse cx="32" cy="32" rx="12.500" ry="14" fill="#EBB792"/><path d="M19 30c1-11 8-14 15-14 5 0 11 4 11 14-5-1-9-4-11-8-3 5-9 8-15 8z" fill="#4A2F22"/><circle cx="27" cy="33" r="1.700" fill="#2B201A"/><circle cx="37" cy="33" r="1.700" fill="#2B201A"/><path d="M27.500 39c2.500 2.800 6.500 2.800 9 0" stroke="#A4493D" stroke-width="1.800" fill="none" stroke-linecap="round"/><g fill="#FFF"><circle cx="46" cy="17" r="3"/><circle cx="50.500" cy="20" r="3"/><circle cx="49" cy="25" r="3"/><circle cx="43.500" cy="25" r="3"/><circle cx="42" cy="20" r="3"/></g><circle cx="46.300" cy="21.300" r="2.400" fill="#E0A93B"/></svg>`;
const fl={on:false, msgs:[]};
const flMd=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const flOk=i=>!(GUIA[i].r&&S.role!==GUIA[i].r);
const flSug=()=>(S.role==="recepcao"?["Enviar as orientações de pós","Enviar o lembrete de amanhã","Cadastrar uma nova paciente","Agendar um horário"]:["Cadastrar uma nova paciente","Fazer um receituário","Criar uma promoção","Finalizar um atendimento"]).map(q=>GUIA.findIndex(g=>g.q===q));
const flBts=L=>`<div class="fl-bt">${L.map(i=>`<button data-zq="${i}">${esc(GUIA[i].q)}</button>`).join("")}</div>`;
function flResp(i){ const g=GUIA[i];
  if(!flOk(i)) return `<p><b>${esc(g.q)}</b></p><p>Essa parte fica só no acesso da gestora. Peça para ela fazer ou entrar com o perfil dela.</p>`;
  return `<p><b>${esc(g.q)}</b></p><ol>${g.s.map(x=>`<li>${flMd(x)}</li>`).join("")}</ol><button class="btn xs" data-zvai="${i}">Me mostra onde fica</button>`; }
function flPergunta(txt){
  fl.msgs.push({eu:true,h:esc(txt)}); const R=flBusca(txt);
  if(/^(oi|ola|bom dia|boa tarde|boa noite|obrigad[ao]|valeu)\b/.test(semAc(txt))&&!R.length) fl.msgs.push({h:`<p>Oi! Me diga o que você quer fazer no sistema.</p>`});
  else if(!R.length) fl.msgs.push({h:`<p>Ainda não sei responder isso. Tente com outras palavras, ou veja se é um destes:</p>${flBts(flSug())}`});
  else { const o=R.slice(1,3).filter(x=>x.s>=R[0].s*.6).map(x=>x.i); fl.msgs.push({h:flResp(R[0].i)+(o.length?`<p class="fl-o">Ou era isto?</p>${flBts(o)}`:"")}); }
  flRender();
}
function flRender(){
  let el=$("#flora"); if(!FL) return; if(!el){ el=document.createElement("div"); el.id="flora"; document.body.appendChild(el); }
  const vis=S.logged&&S.role!=="cliente"&&!PUB(); el.style.display=vis?"":"none"; if(!vis){ fl.on=false; }
  if(!fl.on){ el.innerHTML=`<button class="fl-b" data-zact="abre" aria-label="Abrir a ajuda da ${esc(FL.nome)}" title="Dúvida? Pergunte para a ${esc(FL.nome)}">${FLAV}</button>`; return; }
  const v=$("#flI")?.value||"";
  el.innerHTML=`<section class="fl-p" role="dialog" aria-label="Ajuda da ${esc(FL.nome)}"><header>${FLAV}<div><b>${esc(FL.nome)}</b><span>Ajuda com o sistema</span></div><button class="x" data-zact="fecha" aria-label="Fechar">×</button></header>
   <div class="fl-m" id="flM"><div class="fl-r"><p>Oi! Eu sou a ${esc(FL.nome)}. Escreva o que você quer fazer e eu mostro o passo a passo.</p>${flBts(flSug())}</div>${fl.msgs.map(m=>`<div class="${m.eu?"fl-e":"fl-r"}">${m.h}</div>`).join("")}</div>
   <form class="fl-f" id="flF"><input id="flI" autocomplete="off" placeholder="Ex.: como cadastro uma paciente?" aria-label="Sua dúvida" value="${esc(v)}"><button class="btn p s">Enviar</button></form></section>`;
  const m=$("#flM"), u=m.lastElementChild; if(fl.msgs.length) m.scrollTop=Math.max(0,(fl.msgs.length>1?u.previousElementSibling:u).offsetTop-m.offsetTop-8);
}
function flVai(i){
  const g=GUIA[i]; closeModal(); if(g.v){ S.promo=null; if(g.v==="acomp") S.acTab="hoje"; if(g.v==="fin") S.finTab="visao"; S.view=g.v; render(); window.scrollTo(0,0); } if(innerWidth<900){ fl.on=false; } flRender();
  setTimeout(()=>{ const el=[...document.querySelectorAll(g.a)].find(x=>x.offsetParent&&!x.closest("#flora")); if(!el) return; el.scrollIntoView({block:"center",behavior:"smooth"}); el.classList.add("fl-alvo"); setTimeout(()=>el.classList.remove("fl-alvo"),4000); },150);
}
document.addEventListener("click", e=>{ const t=e.target.closest("[data-zact],[data-zq],[data-zvai]"); if(!t) return; const d=t.dataset;
  if(d.zact){ fl.on=d.zact==="abre"; flRender(); if(fl.on&&!CELULAR) $("#flI").focus(); return; }
  if(d.zq){ const i=Number(d.zq); fl.msgs.push({eu:true,h:esc(GUIA[i].q)},{h:flResp(i)}); flRender(); return; }
  if(d.zvai) flVai(Number(d.zvai)); });
document.addEventListener("submit", e=>{ if(e.target.id!=="flF") return; e.preventDefault(); const v=$("#flI").value.trim(); if(!v) return; $("#flI").value=""; flPergunta(v); if(!CELULAR) $("#flI").focus(); });

/* ---------- eventos ---------- */
document.addEventListener("click", e=>{
  const t=e.target.closest("[data-v],[data-act],[data-ap],[data-pac],[data-dia],[data-f],[data-ptab],[data-wa],[data-toast],[data-close],[data-confirm],[data-start],[data-sent],[data-msg],[data-book],[data-role],[data-fin],[data-cli],[data-ptab2],[data-pe],[data-prem],[data-padd],[data-acok],[data-acpago],[data-act-tab],[data-ested],[data-estsave],[data-estq],[data-kmv]");
  if(!t) return;
  const d=t.dataset;
  if(d.close!==undefined){ closeModal(); return; }
  if(d.role){ S.loginRole=d.role; renderLogin(); return; }
  if(d.fin){ const a=Object.values(AGENDA).flat().find(x=>x.id===d.fin); a.status="atendido"; render(); toast(PETSEG?"Pronto · o tutor recebeu a foto pelo WhatsApp":"Atendimento finalizado · a comanda foi para a recepção"); return; }
  if(d.cli){ const [k,id]=d.cli.split("|"); const a=Object.values(AGENDA).flat().find(x=>x.id===id); if(k==="confirmar"){ a.status="confirmado"; toast("Presença confirmada. Até lá!"); } if(k==="cancelar"){ a.status="faltou"; toast("Horário cancelado · a recepção foi avisada"); } render(); return; }
  if(d.ptab2){ S.preTab=d.ptab2; render(); return; }
  if(d.prem){ const [t,i]=d.prem.split("|"); const x=preDraft()[t][Number(i)]; if(x._novo||!x._orig) preDraft()[t].splice(Number(i),1); else x.off=!x.off; render(); return; }
  if(d.padd){ const D=preDraft(); if(d.padd==="serv") D.serv.push({nome:"", cat:C.categorias[0].k, preco:"", dur:30, retorno:"", _novo:true}); else D.loja.push({nome:"", desc:"", preco:"", est:0, _novo:true}); render(); requestAnimationFrame(()=>{ const ins=document.querySelectorAll(`[data-pe^="${d.padd}|"][data-pe$="|nome"]`); ins[ins.length-1]?.focus(); }); return; }
  if(d.pe) return;
  if(d.v){ closeModal(); S.promo=null; if(d.v!=="paciente") S.voltar=S.view; S.view=d.v; if(d.v!=="online") S.book={svc:null,dia:0,hora:null,ok:false}; render(); window.scrollTo(0,0); return; }
  if(d.ap){ apModal(d.ap); return; }
  if(d.pac){ closeModal(); S.voltar=S.view; S.pac=d.pac; S.pacTab="resumo"; S.view="paciente"; render(); window.scrollTo(0,0); return; }
  if(d.dia!==undefined){ const n=Number(d.dia); S.dia = n===0? new Date(TODAY) : addD(S.dia,n); render(); return; }
  if(d.f){ S.filtro=d.f; render(); return; }
  if(d.ptab){ S.pacTab=d.ptab; render(); return; }
  if(d.wa){ const [k,id]=d.wa.split("|"); waModal(k,id); return; }
  if(d.toast){ toast(d.toast); return; }
  if(d.sent!==undefined && C.recursos.copiarMsg){ const [k,id]=d.sent.split("|"); enviarMarcar(k,id,($("#scrim .bubble")?.innerText||"").trim()); return; }
  if(d.sent!==undefined){ const txt=($("#scrim .bubble")?.innerText||"").trim(); const [k,id]=String(d.sent).split("|");
    if(ACOMP && txt){ window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank","noopener"); }
    if(k&&k.startsWith("ac-")){ acFeitos[id+"|"+k.slice(3)]=true; acSalvar(); }
    closeModal(); toast(ACOMP?"WhatsApp aberto com a mensagem · marcado como falado":"Mensagem enviada pelo WhatsApp"); render(); return; }
  if(d.kmv){ const [k,j,dir]=d.kmv.split("|"); moverLead(k,Number(j),Number(dir)); return; }
  if(d.ested!==undefined){ estModal(Number(d.ested)); return; }
  if(d.estsave!==undefined){ estSalvarModal(Number(d.estsave)); return; }
  if(d.estq){ const el=$("#eQ"); el.value=Math.max(0,(Number(el.value)||0)+Number(d.estq)); return; }
  if(d.acpago){ if(acFeitos[d.acpago]==="pago") delete acFeitos[d.acpago]; else acFeitos[d.acpago]="pago"; acSalvar(); toast(acFeitos[d.acpago]?"Pagamento registrado":"Desfeito"); render(); return; }
  if(d.acok){ if(acFeitos[d.acok]) delete acFeitos[d.acok]; else acFeitos[d.acok]=true; acSalvar(); render(); return; }
  if(d.actTab){ S.acTab=d.actTab; render(); return; }
  if(d.confirm){ const a=Object.values(AGENDA).flat().find(x=>x.id===d.confirm); a.status="confirmado"; DIA.st[a.id]="confirmado"; diaSalvar(); closeModal(); toast(C.recursos.copiarMsg?"Horário confirmado":"Confirmação enviada e horário confirmado"); render(); return; }
  if(d.start){ const a=Object.values(AGENDA).flat().find(x=>x.id===d.start); a.status="atendimento"; DIA.st[a.id]="atendimento"; diaSalvar(); closeModal(); S.voltar=S.view; S.pac=a.pac; S.pacTab= (C.recursos.mapaFacial && procByNome(a.proc).area==="face" && procByNome(a.proc).cat==="inj") ? "mapa" : (C.recursos.mapaCorporal && procByNome(a.proc).area==="corpo") ? "medidas" : "prontuario"; S.view="paciente"; render(); toast(PETSEG?"Pet recebido · o tutor foi avisado":SEG==="estetica"?"Atendimento iniciado":"Comanda aberta"); return; }
  if(d.msg!==undefined){ const m=C.mensagens[Number(d.msg)]; modal(`<div class="mod-h"><div><h3>${esc(m.t)}</h3><div class="muted" style="margin-top:4px">${esc(m.q)}</div></div><button class="x" data-close>×</button></div><div class="mod-b"><div class="msg"><div class="bubble">${esc(m.txt.replace("{nome}",C.nomeExemplo||"Mariana").replace("{clinica}",C.nome).replace("{pet}","Thor"))}</div></div></div><div class="mod-f"><button class="btn" data-close>Fechar</button></div>`); return; }
  if(d.book){ const [k,v]=d.book.split("|"); const b=S.book;
    if(k==="svc"){ b.svc=v==="x"?null:Number(v); b.hora=null; b.prof=null; } if(k==="prof"){ b.prof=v; b.hora=null; } if(k==="dia"){ b.dia=Number(v); b.hora=null; } if(k==="hora") b.hora=v; if(k==="ok"){ if(AGON&&!reservaOnline()) return; b.ok=true; } if(k==="reset") S.book={svc:null,dia:0,hora:null,ok:false};
    renderBooking(); if(!(k==="svc"&&v==="x")) requestAnimationFrame(()=>{ const h=[...document.querySelectorAll(".book h4")]; const i={svc:1,prof:2,hora:h.length-1}[k]; if(i!=null&&h[i]) h[i].scrollIntoView({behavior:"smooth",block:"start"}); }); else window.scrollTo(0,0); return; }
  const a=d.act;
  if(a==="entrar"){ S.role=S.loginRole; S.profNome = S.role==="prof" ? ($("#lP")?.value||PROF[0].nome) : null; S.logged=true; S.view=ROLE_HOME[S.role]; S.dia=new Date(TODAY); S.q=""; try{ sessionStorage.setItem(SSK,JSON.stringify({role:S.role,prof:S.profNome})); }catch(e){} if(HROLE[location.hash]) history.replaceState("",document.title,location.pathname); $("#root").innerHTML=""; render(); window.scrollTo(0,0); }
  if(a==="sair"){ S.logged=false; S.loginRole=S.role||"gestor"; S.role=null; S.preDraft=null; try{ sessionStorage.removeItem(SSK); }catch(e){} $("#root").innerHTML=""; render(); window.scrollTo(0,0); }
  if(a==="preSalvar") preSalvar();
  if(a==="preReset"){ try{ localStorage.removeItem(PREK); sessionStorage.setItem("kria-v-"+C.slug,"precos"); sessionStorage.setItem("kria-toast-"+C.slug,"Preços originais restaurados"); }catch(e){} location.reload(); }
  if(a==="novo"){ S.retAp=null; novoModal(); if(PAT&&S.view==="paciente") pacEscolhe(S.pac); }
  if(a==="novaPac") C.recursos.etiquetas ? pacModal() : toast("Cadastro aberto · o link da anamnese vai junto pelo WhatsApp");
  if(a==="salvarAg"&&BUSCA&&!$("#nPac").value){ toast("Escolha a paciente na busca"); $("#nPacQ").focus(); return; }
  if(a==="salvarAg"){ const pid=$("#nPac").value, pn=$("#nProc").value, pr=$("#nProf").value, dia=$("#nDia").value, [hh,mm]=$("#nHora").value.split(":").map(Number);
    const dd=new Date(dia+"T12:00"); const list=diaAgenda(dd); const p=procByNome(pn); const ini=hh*60+mm;
    list.push({id:"n"+Date.now(), dia, ini, fim:ini+p.dur, prof:pr, proc:pn, pac:pid, sala:C.salas?C.salas[0]:"", valor:precoDe(p,pacById(pid)), origem:"Recepção", status:"aguardando"}); list.sort((x,y)=>x.ini-y.ini);
    if(PAT){ DIA.add.push(list.find(x=>x.id&&x.pac===pid&&x.ini===ini&&x.dia===dia&&String(x.id).startsWith("n"))); if(S.retAp){ DIA.ret[S.retAp]={d:dia,h:hm(ini)}; S.retAp=null; diaSalvar(); closeModal(); render(); toast("Retorno agendado · a data já entrou na mensagem"); return; } diaSalvar(); }
    closeModal(); S.dia=dd; S.view="agenda"; render(); toast("Agendado · confirmação enviada pelo WhatsApp"); }
});
document.addEventListener("input", e=>{ const pe=e.target.dataset&&e.target.dataset.pe; if(pe){ const [t,i,k]=pe.split("|"); preDraft()[t][Number(i)][k]=e.target.value; return; } if(e.target.id==="q"){ S.q=e.target.value; const pos=e.target.selectionStart; render(); const n=$("#q"); n.focus(); n.setSelectionRange(pos,pos); } });
document.addEventListener("click", e=>{ const g=e.target.closest("[data-gestao]"); if(!g) return; e.preventDefault(); history.pushState("",document.title,location.pathname); $("#root").innerHTML=""; render(); window.scrollTo(0,0); });
document.addEventListener("click", async e=>{ const t=e.target.closest("[data-copylink]"); if(!t) return; const u=location.origin+location.pathname+"#agendar"; try{ await navigator.clipboard.writeText(u); t.textContent="Copiado!"; }catch(err){ t.textContent="Copie o link acima"; } setTimeout(()=>t.textContent="Copiar",1800); });
window.addEventListener("hashchange", ()=>{ hashRole(); $("#root").innerHTML=""; S.book={svc:null,dia:0,hora:null,ok:false}; render(); window.scrollTo(0,0); });
document.addEventListener("change", e=>{ const pe=e.target.dataset&&e.target.dataset.pe; if(pe){ const [t,i,k]=pe.split("|"); preDraft()[t][Number(i)][k]=e.target.value; } });
document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeModal(); if(e.key==="Enter" && !S.logged) document.querySelector('[data-act="entrar"]')?.click(); });

/* pequeno selo da Kria */
const k=document.createElement("div"); k.className="kria"; k.innerHTML="Protótipo por <b>Kria</b> · sistemas sob medida"; document.body.appendChild(k);
const kriaVis=()=>{ k.style.display = (S.logged && S.role!=="cliente" && S.view!=="online" && !PUB()) ? "none" : ""; };
render(); kriaVis();
try{ const tt=sessionStorage.getItem("kria-toast-"+C.slug); if(tt){ sessionStorage.removeItem("kria-toast-"+C.slug); toast(tt); } }catch(e){}
document.addEventListener("click",()=>setTimeout(kriaVis,0));
})();
