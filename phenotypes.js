/* Fenotipi: ordine e soglie in config.json. */
const phenotypePaths={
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
function phenotype(e,rules){
 const values=Object.fromEntries(e.config.categories.map((c,i)=>[c.id,e.scores[i]]));
 function match(a){return (!a.min||Object.entries(a.min).every(([k,v])=>values[k]>=v))&&(!a.max||Object.entries(a.max).every(([k,v])=>values[k]<=v))&&(!a.count||e.scores.filter(v=>v>=a.count.min).length>=a.count.atLeast)&&(a.total===undefined||e.total>=a.total)}
 return rules.find(p=>p.any.some(match))||rules[rules.length-1];
}
function phenotypeIcon(p){const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");path.setAttribute("d",phenotypePaths[p.id]||phenotypePaths.mixed);path.setAttribute("fill","none");path.setAttribute("stroke","currentColor");path.setAttribute("stroke-width","1.65");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");svg.append(path);return svg}
function drawPhenotypeIcon(ctx,p,x,y,size){ctx.save();ctx.translate(x,y);ctx.scale(size/24,size/24);ctx.strokeStyle=p.color;ctx.lineWidth=1.65;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke(new Path2D(phenotypePaths[p.id]||phenotypePaths.mixed));ctx.restore()}
if(typeof module!=="undefined")module.exports={phenotype,phenotypePaths};
