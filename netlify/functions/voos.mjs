// Kria · busca de voos (LATAM, GOL, Azul) via Google Flights (SerpApi).
// A chave fica só na Netlify (variável SERPAPI_KEY), nunca no navegador.
const PERMITIDOS = ['https://kriasistemas.github.io'];
const HORAS = { manha: '5,11', tarde: '12,17', noite: '18,23' };

export default async (req) => {
  const origem = req.headers.get('origin') || '';
  const cors = {
    'Access-Control-Allow-Origin': PERMITIDOS.includes(origem) || origem.endsWith('.netlify.app') ? origem : PERMITIDOS[0],
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
  };
  if (req.method === 'OPTIONS') return new Response('', { headers: cors });
  const resp = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: cors });

  const chave = process.env.SERPAPI_KEY;
  if (!chave) return resp({ erro: 'A chave SERPAPI_KEY ainda não foi configurada na Netlify.' }, 500);

  const q = new URL(req.url).searchParams;
  const org = (q.get('org') || '').toUpperCase(), dst = (q.get('dst') || '').toUpperCase(), ida = q.get('ida') || '';
  if (!/^[A-Z]{3}$/.test(org) || !/^[A-Z]{3}$/.test(dst) || !/^\d{4}-\d{2}-\d{2}$/.test(ida)) return resp({ erro: 'Origem, destino ou data inválidos.' }, 400);

  const p = new URLSearchParams({
    engine: 'google_flights', api_key: chave, departure_id: org, arrival_id: dst, outbound_date: ida,
    currency: 'BRL', hl: 'pt-br', gl: 'br',
    adults: String(Math.max(1, +q.get('adt') || 1)), children: String(Math.max(0, +q.get('chd') || 0)),
  });
  const volta = q.get('volta');
  if (volta && /^\d{4}-\d{2}-\d{2}$/.test(volta)) { p.set('type', '1'); p.set('return_date', volta); } else p.set('type', '2');
  if (HORAS[q.get('pi')]) p.set('outbound_times', HORAS[q.get('pi')]);
  if (volta && HORAS[q.get('pv')]) p.set('return_times', HORAS[q.get('pv')]);
  if (q.get('cias') !== 'todas') p.set('include_airlines', 'LA,G3,AD');
  if (q.get('token')) p.set('departure_token', q.get('token'));

  let j;
  try { j = await (await fetch('https://serpapi.com/search.json?' + p)).json(); }
  catch (e) { return resp({ erro: 'Não consegui falar com a busca de voos agora.' }, 502); }
  if (j.error && !/hasn't returned any results/i.test(j.error)) return resp({ erro: j.error });

  const voo = (o) => ({
    preco: o.price ?? null, dur: o.total_duration ?? null, token: o.departure_token || null,
    trechos: (o.flights || []).map((f) => ({
      de: f.departure_airport?.id, deN: f.departure_airport?.name, sai: f.departure_airport?.time,
      para: f.arrival_airport?.id, paraN: f.arrival_airport?.name, chega: f.arrival_airport?.time,
      cia: f.airline, logo: f.airline_logo, num: f.flight_number, dur: f.duration,
    })),
    escalas: (o.layovers || []).map((l) => ({ id: l.id, n: l.name, dur: l.duration })),
  });
  return resp({
    voos: [...(j.best_flights || []), ...(j.other_flights || [])].map(voo).filter((v) => v.preco),
    link: j.search_metadata?.google_flights_url || null,
  });
};

export const config = { path: '/api/voos' };
