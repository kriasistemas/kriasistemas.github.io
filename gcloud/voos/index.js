// Kria · busca de voos (LATAM, GOL, Azul) via Google Flights (SerpApi)
// A chave fica só no Google Cloud (variável SERPAPI_KEY), nunca no navegador.
const functions = require('@google-cloud/functions-framework');

const PERMITIDOS = ['https://kriasistemas.github.io'];
const HORAS = { manha: '5,11', tarde: '12,17', noite: '18,23' };

functions.http('voos', async (req, res) => {
  const origem = req.get('origin') || '';
  res.set('Access-Control-Allow-Origin', PERMITIDOS.includes(origem) ? origem : PERMITIDOS[0]);
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Vary', 'Origin');
  if (req.method === 'OPTIONS') return res.status(204).send('');

  const chave = process.env.SERPAPI_KEY;
  if (!chave) return res.status(500).json({ erro: 'A chave SERPAPI_KEY ainda não foi configurada.' });

  const q = req.query;
  const org = String(q.org || '').toUpperCase(), dst = String(q.dst || '').toUpperCase(), ida = String(q.ida || '');
  if (!/^[A-Z]{3}$/.test(org) || !/^[A-Z]{3}$/.test(dst) || !/^\d{4}-\d{2}-\d{2}$/.test(ida)) {
    return res.status(400).json({ erro: 'Origem, destino ou data inválidos.' });
  }

  const p = new URLSearchParams({
    engine: 'google_flights', api_key: chave, departure_id: org, arrival_id: dst, outbound_date: ida,
    currency: 'BRL', hl: 'pt-br', gl: 'br',
    adults: String(Math.max(1, +q.adt || 1)), children: String(Math.max(0, +q.chd || 0)),
  });
  const volta = String(q.volta || '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(volta)) { p.set('type', '1'); p.set('return_date', volta); } else p.set('type', '2');
  if (HORAS[q.pi]) p.set('outbound_times', HORAS[q.pi]);
  if (volta && HORAS[q.pv]) p.set('return_times', HORAS[q.pv]);
  if (q.cias !== 'todas') p.set('include_airlines', 'LA,G3,AD');
  if (q.token) p.set('departure_token', String(q.token));

  let j;
  try { j = await (await fetch('https://serpapi.com/search.json?' + p)).json(); }
  catch (e) { return res.status(502).json({ erro: 'Não consegui falar com a busca de voos agora.' }); }
  if (j.error && !/hasn't returned any results/i.test(j.error)) return res.json({ erro: j.error });

  const voo = (o) => ({
    preco: o.price ?? null, dur: o.total_duration ?? null, token: o.departure_token || null,
    trechos: (o.flights || []).map((f) => ({
      de: f.departure_airport?.id, deN: f.departure_airport?.name, sai: f.departure_airport?.time,
      para: f.arrival_airport?.id, paraN: f.arrival_airport?.name, chega: f.arrival_airport?.time,
      cia: f.airline, logo: f.airline_logo, num: f.flight_number, dur: f.duration,
    })),
    escalas: (o.layovers || []).map((l) => ({ id: l.id, n: l.name, dur: l.duration })),
  });
  res.json({
    voos: [...(j.best_flights || []), ...(j.other_flights || [])].map(voo).filter((v) => v.preco),
    link: j.search_metadata?.google_flights_url || null,
  });
});
