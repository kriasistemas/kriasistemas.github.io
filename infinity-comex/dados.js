/* Infinity Comex · base compartilhada (sistema interno + página do cliente)
   Protótipo Kria: dados de exemplo gerados aqui e guardados no navegador. */
(function(){
"use strict";
const pad=n=>String(n).padStart(2,"0");
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const HOJE=new Date(); HOJE.setHours(12,0,0,0);
function rng(seed){let h=1779033703^seed.length;for(let i=0;i<seed.length;i++){h=Math.imul(h^seed.charCodeAt(i),3432918353);h=h<<13|h>>>19;}let a=h>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

/* ---------------- etapas do processo ---------------- */
const ETAPAS=[
 {k:"arrematado",l:"Arrematado",d:"Lance vencedor no leilão. O carro é seu.",dias:3},
 {k:"pago",l:"Pago ao leilão",d:"Pagamento enviado e título do carro liberado.",dias:7},
 {k:"origem",l:"No porto de origem",d:"Carro inspecionado, fotografado e aguardando o navio.",dias:10},
 {k:"transito",l:"Em trânsito",d:"Navegando até o Brasil.",dias:32},
 {k:"chegou",l:"Chegou ao Brasil",d:"Desembarcado no porto e armazenado.",dias:4},
 {k:"desembaraco",l:"Desembaraço aduaneiro",d:"Impostos pagos e liberação na Receita Federal.",dias:12},
 {k:"documentacao",l:"Documentação",d:"Homologação, nota fiscal e emplacamento.",dias:20},
 {k:"entregue",l:"Entregue",d:"Carro entregue ao cliente.",dias:0},
];

/* ---------------- perfis de alíquotas (editáveis no sistema) ---------------- */
const PERFIS=[
 {id:"col",nome:"Coleção · mais de 30 anos",ii:35,ipi:13,pis:2.1,cofins:9.65,icms:20,obs:"Veículo antigo de coleção. Confirmar enquadramento com o despachante."},
 {id:"n10",nome:"Novo · até 1.0",ii:35,ipi:7,pis:2.1,cofins:9.65,icms:20,obs:""},
 {id:"n20",nome:"Novo · 1.0 a 2.0",ii:35,ipi:13,pis:2.1,cofins:9.65,icms:20,obs:""},
 {id:"n2m",nome:"Novo · acima de 2.0",ii:35,ipi:25,pis:2.1,cofins:9.65,icms:20,obs:""},
 {id:"pic",nome:"Picape / utilitário novo",ii:35,ipi:8,pis:2.1,cofins:9.65,icms:20,obs:""},
 {id:"ele",nome:"Elétrico novo",ii:35,ipi:7,pis:2.1,cofins:9.65,icms:20,obs:"II de elétricos em escalonamento: conferir a alíquota do ano."},
];
const ORIGENS={EUA:{moeda:"USD",band:"🇺🇸",porto:"Jacksonville (FL)",frete:2400,dias:32},Japão:{moeda:"JPY",band:"🇯🇵",porto:"Yokohama",frete:3600,dias:48},Europa:{moeda:"EUR",band:"🇪🇺",porto:"Bremerhaven (DE)",frete:2900,dias:28},Indonésia:{moeda:"USD",band:"🇮🇩",porto:"Jacarta",frete:3900,dias:52},Emirados:{moeda:"USD",band:"🇦🇪",porto:"Jebel Ali (Dubai)",frete:3300,dias:38}};
const COT0={USD:5.42,EUR:6.34,JPY:0.0361};
const DESP0={siscomex:185,despachante:3500,armazenagem:2800,homolog:6500,emplacamento:2900,freteNacional:3200,afrmm:true,icmsPorDentro:true};

/* ---------------- cálculo do custo de importação ----------------
   CIF = (arremate + taxa do leilão + transporte na origem + frete internacional + seguro) × cotação
   II = CIF × II%   ·   IPI = (CIF + II) × IPI%   ·   PIS e COFINS = CIF × %
   AFRMM = 8% do frete marítimo   ·   ICMS "por dentro" sobre tudo o que veio antes */
function calcular(o,perfil,desp){
  desp=Object.assign({},DESP0,desp||{});
  const cot=Number(o.cotacao)||1, fx=v=>(Number(v)||0)*cot;
  const lance=fx(o.lance), taxa=fx(o.taxaLeilao), origem=fx(o.transpOrigem), frete=fx(o.frete);
  const seguro=(lance+frete)*((Number(o.seguroPct)||0)/100);
  const cif=lance+taxa+origem+frete+seguro;
  const p=perfil, ii=cif*p.ii/100, ipi=(cif+ii)*p.ipi/100, pis=cif*p.pis/100, cofins=cif*p.cofins/100;
  const afrmm=desp.afrmm?frete*0.08:0, sisc=Number(desp.siscomex)||0;
  const baseAntes=cif+ii+ipi+pis+cofins+afrmm+sisc;
  const icms=desp.icmsPorDentro?baseAntes/(1-p.icms/100)*(p.icms/100):baseAntes*p.icms/100;
  const tributos=ii+ipi+pis+cofins+icms+afrmm+sisc;
  const brasil=(Number(desp.despachante)||0)+(Number(desp.armazenagem)||0)+(Number(desp.homolog)||0)+(Number(desp.emplacamento)||0)+(Number(desp.freteNacional)||0);
  const custo=cif+tributos+brasil;
  const margem=Number(o.margem)||0, venda=o.precoVenda?Number(o.precoVenda):custo*(1+margem/100);
  return {lance,taxa,origem,frete,seguro,cif,ii,ipi,pis,cofins,afrmm,sisc,icms,tributos,brasil,custo,venda,lucro:venda-custo,
    linhas:[
      ["Veículo (arremate)",lance,"origem"],["Taxa do leilão",taxa,"origem"],["Transporte até o porto",origem,"origem"],["Frete internacional",frete,"origem"],["Seguro",seguro,"origem"],
      ["Imposto de Importação (II)",ii,"trib"],["IPI",ipi,"trib"],["PIS-Importação",pis,"trib"],["COFINS-Importação",cofins,"trib"],["AFRMM (8% do frete)",afrmm,"trib"],["Taxa Siscomex",sisc,"trib"],["ICMS",icms,"trib"],
      ["Despachante aduaneiro",Number(desp.despachante)||0,"br"],["Armazenagem e capatazia",Number(desp.armazenagem)||0,"br"],["Homologação / adequação",Number(desp.homolog)||0,"br"],["Emplacamento e documentação",Number(desp.emplacamento)||0,"br"],["Frete até o cliente",Number(desp.freteNacional)||0,"br"]]};
}

/* ---------------- carros (ilustração) ---------------- */
const BODY={
 sedan:{b:"M12 70 L14 57 Q16 50 30 49 L62 47 L82 30 Q86 27 94 27 L142 27 Q150 27 156 33 L172 47 L200 50 Q208 51 209 58 L209 69 Q209 74 204 74 L184 74 A17 17 0 0 0 152 74 L68 74 A17 17 0 0 0 36 74 L16 74 Q12 74 12 70 Z",w:["M87 46 L97 33 L119 33 L119 46 Z","M125 46 L125 33 L145 33 Q149 33 152 36 L161 46 Z"]},
 coupe:{b:"M10 69 L12 57 Q14 51 28 50 L72 47 L100 30 Q104 28 112 28 L138 29 Q144 29 152 36 L180 50 L204 54 Q210 55 210 62 L210 69 Q210 74 205 74 L184 74 A17 17 0 0 0 152 74 L68 74 A17 17 0 0 0 36 74 L14 74 Q10 74 10 69 Z",w:["M104 46 L114 34 L128 34 L128 46 Z","M133 46 L133 34 L138 34 Q144 34 150 39 L159 46 Z"]},
 esportivo:{b:"M8 68 Q10 59 26 57 L74 53 Q98 35 122 34 Q150 34 174 51 L202 56 Q211 58 211 66 L211 70 Q211 74 206 74 L184 74 A17 17 0 0 0 152 74 L68 74 A17 17 0 0 0 36 74 L12 74 Q8 74 8 68 Z",w:["M99 51 Q109 40 123 39 Q141 39 156 51 Z"]},
 suv:{b:"M12 70 L12 50 Q12 44 22 43 L52 41 L70 22 Q73 19 80 19 L196 19 Q204 19 205 27 L208 46 L209 70 Q209 74 204 74 L184 74 A17 17 0 0 0 152 74 L68 74 A17 17 0 0 0 36 74 L16 74 Q12 74 12 70 Z",w:["M75 40 L84 25 L112 25 L112 40 Z","M118 40 L118 25 L152 25 L152 40 Z","M158 40 L158 25 L198 25 L200 40 Z"]},
 picape:{b:"M10 70 L12 52 Q13 46 24 45 L56 44 L66 22 Q68 18 75 18 L120 18 Q126 18 126 25 L126 44 L206 44 Q209 44 209 48 L209 70 Q209 74 205 74 L184 74 A17 17 0 0 0 152 74 L68 74 A17 17 0 0 0 36 74 L14 74 Q10 74 10 70 Z",w:["M71 40 L78 24 L98 24 L98 40 Z","M103 40 L103 24 L120 24 L120 40 Z"]},
 jeep:{b:"M14 72 L14 48 Q14 43 20 43 L62 42 L72 23 L78 23 L76 42 L120 42 L120 26 L194 26 Q200 26 200 32 L200 72 Q200 74 198 74 L184 74 A17 17 0 0 0 152 74 L68 74 A17 17 0 0 0 36 74 L16 74 Z",w:["M126 32 L160 32 L160 42 L126 42 Z","M165 32 L194 32 L194 42 L165 42 Z"]},
};
function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=p<0?0:255,f=Math.abs(p);r=Math.round((t-r)*f+r);g=Math.round((t-g)*f+g);b=Math.round((t-b)*f+b);return "#"+(1<<24|r<<16|g<<8|b).toString(16).slice(1);}
let gid=0;
function carSVG(tipo,cor){
  const B=BODY[tipo]||BODY.sedan,id="ic"+(++gid);
  const wheel=x=>`<circle cx="${x}" cy="74" r="13.5" fill="#0d0d0d"/><circle cx="${x}" cy="74" r="7.5" fill="#2a2a2a"/><circle cx="${x}" cy="74" r="6" fill="url(#${id}c)"/>`;
  return `<svg viewBox="0 0 220 96" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(cor,.25)}"/><stop offset=".55" stop-color="${cor}"/><stop offset="1" stop-color="${shade(cor,-.4)}"/></linearGradient><linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f5f5f5"/><stop offset="1" stop-color="#8d9298"/></linearGradient><linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9c7d2"/><stop offset="1" stop-color="#3c4a55"/></linearGradient></defs><ellipse cx="110" cy="88" rx="92" ry="5" fill="rgba(0,0,0,.35)"/><path d="${B.b}" fill="url(#${id})" stroke="rgba(0,0,0,.4)"/>${B.w.map(w=>`<path d="${w}" fill="url(#${id}w)" stroke="rgba(0,0,0,.3)" stroke-width=".8"/>`).join("")}<rect x="9" y="66" width="12" height="4" rx="2" fill="url(#${id}c)"/><rect x="200" y="66" width="12" height="4" rx="2" fill="url(#${id}c)"/>${wheel(52)}${wheel(168)}</svg>`;
}

/* ---------------- dados de exemplo ---------------- */
const CLI=[["Ricardo Albuquerque","Fortaleza · CE"],["Marcos Feitosa","Fortaleza · CE"],["Dra. Helena Carvalho","Eusébio · CE"],["Grupo Atlântico Veículos","Fortaleza · CE"],["Paulo Sérgio Bezerra","Sobral · CE"],["Eduardo Matos","Natal · RN"],["Fernando Queiroz","Fortaleza · CE"],["Luciano Brandão","Recife · PE"],["Juliana Montenegro","Aquiraz · CE"],["Clube Cearense de Antigos","Fortaleza · CE"],["André Pimentel","Teresina · PI"]];
const CARROS=[
 ["Ford","Mustang Fastback","1967","EUA","Mecum Auctions · Kissimmee","coupe","#9E1B1B","col",46500,7],
 ["Toyota","Land Cruiser FJ40","1978","Japão","USS Tokyo","jeep","#5E6B3A","col",4380000,6],
 ["Porsche","911 Carrera 3.2","1986","Europa","Bonhams · Paris","esportivo","#C9C2B0","col",78000,5],
 ["Chevrolet","Camaro SS 396","1969","EUA","Barrett-Jackson · Scottsdale","coupe","#E3A21A","col",62000,4],
 ["Nissan","Skyline GT-R R32","1992","Japão","USS Nagoya","coupe","#1E2A3A","col",6950000,3],
 ["Mercedes-Benz","280 SL Pagoda","1969","Europa","RM Sotheby's · Londres","esportivo","#E8E2D4","col",88000,3],
 ["Ford","Bronco","1976","EUA","Copart · Dallas","suv","#2F6B8A","col",38000,2],
 ["Ford","F-150 Raptor R","2026","EUA","Manheim · Orlando","picape","#2B2B2E","n2m",98000,2],
 ["Toyota","Land Cruiser 300 GR Sport","2026","Indonésia","IBID Jakarta","suv","#F2F0EA","n2m",96000,1],
 ["RAM","1500 TRX","2025","EUA","IAAI · Houston","picape","#7A0F14","pic",72000,1],
 ["Chevrolet","Corvette C2 Stingray","1965","EUA","Mecum Auctions · Indianápolis","esportivo","#0E3B66","col",94000,0],
 ["BMW","M3 E30","1988","Europa","Catawiki · Bruxelas","coupe","#D6D6D2","col",68000,0],
 ["Toyota","Supra RZ A80","1994","Japão","USS Tokyo","esportivo","#C5161D","col",8200000,4],
 ["Lexus","LX 600 F Sport","2026","Emirados","Emirates Auction · Dubai","suv","#1C1C1E","n2m",112000,3],
];
const LANCE_MOEDA={USD:1,EUR:1,JPY:1};
function demo(){
  const r=rng("infinity-comex-2026");
  const clientes=CLI.map((c,i)=>({id:"cl"+i,nome:c[0],cidade:c[1],tel:`(85) 9${8000+i*37}-${pad(10+i*7)}${pad(i*3)}`,email:c[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z ]/g,"").split(" ").filter(Boolean).slice(0,2).join(".")+"@email.com",desde:iso(addD(HOJE,-Math.floor(r()*500)-30))}));
  const perfis=JSON.parse(JSON.stringify(PERFIS)), desp=Object.assign({},DESP0), cot=Object.assign({},COT0);
  const processos=CARROS.map((x,i)=>{
    const [marca,modelo,ano,origem,leilao,tipo,cor,perfilId,lance,etapa]=x; const O=ORIGENS[origem]; const moeda=O.moeda;
    const cli=clientes[i%clientes.length]; const perfil=perfis.find(p=>p.id===perfilId);
    const toM=v=>moeda==="JPY"?Math.round(v*150/10000)*10000:Math.round(v);
    const orc={moeda,cotacao:cot[moeda],lance,taxaLeilao:moeda==="JPY"?toM(Math.round(lance*0.06/150)):Math.round(lance*0.08),transpOrigem:toM(650),frete:toM(O.frete),seguroPct:1.5,margem:18};
    const c=calcular(orc,perfil,desp);
    const venda=Math.round(c.venda/1000)*1000;
    // datas das etapas
    let d=addD(HOJE,-ETAPAS.slice(0,etapa).reduce((a,e)=>a+e.dias,0)-Math.floor(r()*5)-1);
    const hist=[]; for(let k=0;k<=Math.min(etapa,7);k++){ hist.push({k:ETAPAS[k].k,data:iso(d)}); d=addD(d,ETAPAS[k].dias+Math.floor(r()*4)-1); }
    const prev=[];let dp=new Date(hist[hist.length-1].data); for(let k=etapa+1;k<ETAPAS.length;k++){ dp=addD(dp,ETAPAS[k-1].dias); prev.push({k:ETAPAS[k].k,data:iso(dp)}); }
    const entrega=etapa>=7?hist[7].data:prev[prev.length-1].data;
    // pagamentos do cliente
    const sinal=Math.round(venda*0.3/1000)*1000, parc=Math.round(venda*0.4/1000)*1000, saldo=venda-sinal-parc;
    const pg=[{desc:"Sinal na assinatura (30%)",valor:sinal,venc:hist[0].data,pago:true,pagoEm:hist[0].data},
      {desc:"Parcela no embarque (40%)",valor:parc,venc:(hist[2]||prev.find(p=>p.k==="origem")).data,pago:etapa>=3},
      {desc:"Saldo na liberação (30%)",valor:saldo,venc:(hist[5]||prev.find(p=>p.k==="desembaraco")).data,pago:etapa>=6}];
    pg.forEach(p=>{ if(p.pago&&!p.pagoEm) p.pagoEm=p.venc; });
    // custos realizados até a etapa atual
    const fase={origem:1,trib:5,br:6}; const real=c.linhas.map(([n,v,g],j)=>({nome:n,grupo:g,previsto:Math.round(v),real:(g==="origem"&&etapa>=fase.origem)||(g==="trib"&&etapa>=fase.trib)||(g==="br"&&etapa>=(n.startsWith("Despachante")||n.startsWith("Armazenagem")?5:7))?Math.round(v*(0.93+r()*0.16)):null}));
    const docs=[["Bill of sale / nota do leilão",0],["Título (Title) ou certificado",1],["Bill of Lading (BL)",2],["Invoice comercial",1],["LI / Licença de importação",2],["Declaração de importação (DUIMP)",5],["Comprovante de impostos",5],["CAT / homologação",6],["Nota fiscal de entrada",6],["CRLV",7]].map(([n,e])=>({nome:n,ok:etapa>=e}));
    const cod="IC"+ano.slice(-2)+String(1001+i*37);
    return {id:"p"+i,cod,token:(cod+"-"+Math.floor(r()*1e6).toString(36)).toLowerCase(),clienteId:cli.id,marca,modelo,ano,origem,leilao,lote:String(1000+Math.floor(r()*8999)),vin:(ano>"1980"?"":"#")+Array.from({length:ano>"1980"?17:11},()=>"ABCDEFGHJKLMNPRSTUVWXYZ0123456789"[Math.floor(r()*33)]).join(""),tipo,cor,perfilId,orc,venda,etapa,hist,prev,entrega,pagamentos:pg,custos:real,docs,navio:etapa>=3&&etapa<=4?pick(["MV Grande Tema","MV Höegh Trigger","MV Morning Celine","MV Glovis Courage"],r):"",obs:"",fotos:3+Math.floor(r()*4)};
  });
  // lançamentos do financeiro (despesas operacionais e entradas extras)
  const lanc=[]; for(let m=5;m>=0;m--){ const base=new Date(HOJE.getFullYear(),HOJE.getMonth()-m,5);
    [["Aluguel do escritório",4800],["Equipe e pró-labore",21000],["Marketing e anúncios",3500],["Contador",1800],["Sistemas e telefone",890]].forEach(([n,v],j)=>lanc.push({id:"l"+m+j,tipo:"saida",desc:n,valor:Math.round(v*(0.95+r()*0.1)),data:iso(addD(base,j*4)),cat:"Operacional"}));
    if(r()<.7) lanc.push({id:"le"+m,tipo:"entrada",desc:"Assessoria de importação avulsa",valor:Math.round(3000+r()*6000),data:iso(addD(base,12)),cat:"Serviços"});
  }
  return {v:1,clientes,processos,perfis,desp,cot,cotEm:"",lanc,orcamentos:[]};
}
function pick(a,r){return a[Math.floor(r()*a.length)];}

const KEY="kria-infinity-v1";
function load(){ let D=null; try{ D=JSON.parse(localStorage.getItem(KEY)); }catch(e){} if(!D||!D.processos) D=demo(); return D; }
function save(D){ try{ localStorage.setItem(KEY,JSON.stringify(D)); }catch(e){} }
async function cotacaoAoVivo(){
  try{ const r=await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,JPY-BRL",{cache:"no-store"}); if(!r.ok) return null; const j=await r.json();
    return {USD:Number(j.USDBRL.bid),EUR:Number(j.EURBRL.bid),JPY:Number(j.JPYBRL.bid),em:j.USDBRL.create_date}; }catch(e){ return null; }
}
const brl=n=>(Number(n)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const brl0=n=>(Number(n)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
const moeda=(v,m)=>m==="JPY"?"¥ "+Math.round(v).toLocaleString("pt-BR"):(m==="EUR"?"€ ":"US$ ")+(Number(v)||0).toLocaleString("pt-BR",{maximumFractionDigits:0});
const fmtD=s=>{ if(!s) return "—"; const [y,m,d]=s.split("-"); return `${d}/${m}/${y}`; };
const fmtDC=s=>{ if(!s) return "—"; const [y,m,d]=s.split("-"); return `${d}/${m}`; };
const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const fmtDE=s=>{ if(!s) return "—"; const [y,m,d]=s.split("-"); return `${Number(d)} ${MES[Number(m)-1]}`; };
const diasAte=s=>Math.round((new Date(s+"T12:00:00")-HOJE)/864e5);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

window.IC={ETAPAS,PERFIS,ORIGENS,COT0,DESP0,calcular,carSVG,demo,load,save,cotacaoAoVivo,brl,brl0,moeda,fmtD,fmtDC,fmtDE,diasAte,esc,iso,addD,HOJE,rng,pad};
})();
