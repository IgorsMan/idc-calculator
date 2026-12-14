"use strict";
/* Referti deterministici: nessuna API, nessuna trasmissione di dati. */
const narrativeTitles={
apocalypse:"Evento di rilevanza sistemica",shredded:"Criticità strutturale dell’apparato di espulsione",birth:"Procedura espulsiva ad alta complessità",meteor:"Impatto balistico di massa considerevole",firecracker:"Anomalia nel rapporto massa-energia",sniper:"Espulsione a precisione chirurgica",mural:"Deposizione artistica su supporto ceramico",betrayal:"Mobilitazione sproporzionata delle risorse",silentkiller:"Emissione olfattiva a bassa osservabilità",nutella:"Adesione persistente del materiale",trojan:"Evento a dinamica inattesa",ghost:"Evento a traccia residua nulla",zen:"Equilibrio operativo dell’apparato",urination:"Transizione verso il regime idraulico",eruption:"Espulsione a regime impulsivo",hygiene:"Intervento straordinario di bonifica",chemical:"Dispersione olfattiva significativa",pain:"Sollecitazione fisica riferita",timer:"Attivazione del protocollo di emergenza",concert:"Manifestazione acustica di rilievo",torpedo:"Transito di un corpo solido",concrete:"Materiale a elevata rigidità",flatwhite:"Assenza di residui a livello sfinterico",mixed:"Manifestazione a profilo composito"};
const narrativeOpen=[
["L’evento presenta un impatto complessivo contenuto.","Le operazioni si sono svolte entro parametri di bassa distruttività.","Il bilancio complessivo indica una perturbazione limitata."],
["L’evento presenta un impatto complessivo moderato.","Il sistema ha registrato una perturbazione apprezzabile.","Le operazioni hanno prodotto effetti di entità intermedia."],
["L’evento presenta un impatto complessivo elevato.","Il sistema ha operato in condizioni di significativa perturbazione.","Il bilancio operativo evidenzia un impatto marcato."]];
const narrativeCategory={
GRA:["La massa prodotta risulta contenuta.","La massa prodotta si colloca in un intervallo intermedio.","La massa espulsa assume dimensioni di rilievo."],
LIQ:["La componente solida risulta predominante.","La consistenza si colloca in un regime intermedio.","La componente liquida risulta predominante."],
SAS:["L’area sfinterica presenta residui limitati.","È stato necessario un intervento di pulizia apprezzabile.","L’area sfinterica richiede operazioni di bonifica estese."],
STA:["La superficie ceramica conserva condizioni favorevoli.","La superficie ceramica presenta tracce apprezzabili.","La superficie ceramica richiede una bonifica significativa."],
PUZ:["La perturbazione olfattiva è limitata.","La dispersione olfattiva è riconoscibile.","La dispersione olfattiva costituisce una criticità rilevante."],
ESP:["L’espulsione si è svolta in modo graduale.","La dinamica di espulsione presenta un impulso apprezzabile.","La dinamica di espulsione presenta una componente impulsiva marcata."],
RUM:["La firma acustica risulta contenuta.","La firma acustica è distinguibile.","La firma acustica assume rilevanza nel bilancio dell’evento."],
URG:["Il margine operativo disponibile risulta ampio.","Il margine operativo è risultato limitato.","L’evento ha richiesto una mobilitazione tempestiva."],
SOF:["Il disagio fisico riferito risulta contenuto.","Il disagio fisico riferito è apprezzabile.","È stato riferito un disagio fisico marcato."]};
function narrative(e,ps){
 const band=n=>n<=3?0:n<=6?1:2;
 const seed=e.scores.reduce((a,v,i)=>(a*31+v+i)>>>0,17);
 const p=ps[0],order=e.config.categories.map((c,i)=>({id:c.id,v:e.scores[i],impact:c.weight*e.scores[i]})).sort((a,b)=>b.impact-a.impact||a.id.localeCompare(b.id));
 const focus=order.slice(0,2).map(x=>narrativeCategory[x.id]?.[band(x.v)]).filter(Boolean);
 const closing=ps.length>1?"Sono inoltre documentate "+ps.slice(1).map(x=>x.name).join(", ")+".":"Il profilo fenotipico osservato è "+p.name+".";
 return {title:narrativeTitles[p.id]||narrativeTitles.mixed,body:[narrativeOpen[band(e.total/100)][seed%3],...focus,closing].join(" ")};
}
function narrativeCard(e){const n=narrative(e,profiles(e)),b=el("div",undefined,"narrative-card");b.append(el("small","REFERTO AUTOMATICO IDC"),el("h3",n.title),el("p",n.body));return b}
