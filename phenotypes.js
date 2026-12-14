/* Fenotipi: ordine e soglie in config.json. */
const phenotypePaths={
shredded:"M14 3l7 7-5 5-7-7z M12 11 3 21 M8 4 5 7 M19 16l2 3",
urination:"M3 6q4-4 9 0t9 0 M3 12q4-4 9 0t9 0 M3 18q4-4 9 0t9 0",
flatwhite:"M3 8h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z M17 9h2a3 3 0 0 1 0 6h-2 M2 22h19 M7 2v3 M12 2v3",
ghost:"M3 21V10a9 9 0 0 1 18 0v11l-4-3-5 3-5-3z M9 10v2 M15 10v2",
birth:"M12 21 3 12C-1 5 7 1 12 7c5-6 13-2 9 5z M3 12h5l2-4 3 8 2-4h6",
concrete:"M2 4h20v16H2z M2 9h20 M2 14h20 M8 4v5 M16 9v5 M8 14v6",
sniper:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 1v6 M12 17v6 M1 12h6 M17 12h6 M12 11v2",
mural:"M14 3l7 7-8 8-7-7z M6 11l-3 5q-2 5 3 5l7-3 M15 7l3 3",
betrayal:"M12 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16 M12 8v5l-3 2 M3 5l4-3 M17 2l4 3 M6 20l-2 2 M18 20l2 2",
silentkiller:"M7 17v4h10v-4c8-5 5-15-5-15S-1 12 7 17Z M8 10v2 M16 10v2 M12 14v2 M10 19v2 M14 19v2",
firecracker:"M5 10l9-5 6 9-9 5z M14 5l2-3 M18 3l3-1 M20 6h3 M4 14l-2 2 M7 20l-2 2",
nutella:"M6 3h12v4H6z M5 7h14l2 5v8H3v-8z M3 13h18 M3 17h18 M8 15h8",
meteor:"M16 3 9 12a6 6 0 1 0 7 8l6-9-6 2 3-7-6 4z M3 8l5-5 M2 15l4-4",
zen:"M12 21C3 21 2 14 2 10c6 0 10 5 10 11 M12 21c9 0 10-7 10-11-6 0-10 5-10 11 M8 13c-2-5 4-11 4-11s6 6 4 11",
trojan:"M4 20h16 M6 20v-7l3-4 1-6 5 3 5 7-4 3-4-3v7 M15 8v1",
apocalypse:"M12 2 22 20H2L12 2Z M12 8v5 M12 16v1",
eruption:"M2 21 8 11l4 4 4-4 6 10H2Z M12 10V3 M8 8 5 5 M16 8l3-3",
hygiene:"M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z M9 16c0 2 1 3 3 3",
chemical:"M5 18c-5 0-5-7 0-7 0-5 7-7 10-2 6-1 9 9 3 9H5Z M8 3l1-2 M16 4l2-2",
pain:"M2 12h5l3-8 4 16 3-8h5",
timer:"M12 6a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z M9 2h6 M12 2v4 M12 10v5l3 2 M18 6l2-2",
concert:"M2 14h4l5 4V6l-5 4H2v4Z M15 8c3 2 3 6 0 8 M18 4c6 4 6 12 0 16",
torpedo:"M4 20l5-8C12 6 17 3 22 2c-1 5-4 10-10 13l-8 5Z M10 10l-6 1-2 4 M14 14l-1 6-4 2 M16 8l1-1",
mixed:"M12 2 22 9 18 21H6L2 9Z M12 2v10 M22 9l-10 3 M18 21l-6-9 M6 21l6-9 M2 9l10 3"
};
function phenotypes(e,rules){
 const values=Object.fromEntries(e.config.categories.map((c,i)=>[c.id,e.scores[i]]));
 function match(a){return (!a.min||Object.entries(a.min).every(([k,v])=>values[k]>=v))&&(!a.max||Object.entries(a.max).every(([k,v])=>values[k]<=v))&&(!a.count||e.scores.filter(v=>v>=a.count.min).length>=a.count.atLeast)&&(a.total===undefined||e.total>=a.total)}
 const hits=rules.filter(p=>p.id!=="mixed"&&p.any.some(match));
 return hits.length?hits:[rules.find(p=>p.id==="mixed")||rules[rules.length-1]];
}
function phenotype(e,rules){return phenotypes(e,rules)[0]}
function phenotypeIcon(p){const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");path.setAttribute("d",phenotypePaths[p.id]||phenotypePaths.mixed);path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.65");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");svg.append(path);return svg}
function drawPhenotypeIcon(ctx,p,x,y,size){ctx.save();ctx.translate(x,y);ctx.scale(size/24,size/24);ctx.strokeStyle=p.color;ctx.lineWidth=1.65;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke(new Path2D(phenotypePaths[p.id]||phenotypePaths.mixed));ctx.restore()}
if(typeof module!=="undefined")module.exports={phenotype,phenotypes,phenotypePaths};
