"use strict";
// Undici composizioni distinte, indicative della massa e non della consistenza.
const quantityShapes=[
[["M90 105 Q100 110 110 104",12]],
[["M77 106 Q96 117 120 103",15]],
[["M65 100 Q94 123 135 97",18]],
[["M48 99 C76 130 140 119 151 85",20]],
[["M43 101 C70 128 147 125 156 89 Q162 65 139 57",23]],
[["M35 105 C65 132 153 126 165 88 C177 51 115 37 86 65",25]],
[["M29 112 C69 137 156 130 172 97",26],["M45 77 C65 43 128 37 151 69",25]],
[["M27 110 C66 140 163 134 174 99 C185 62 120 50 83 77",28],["M39 54 Q62 27 107 34",25]],
[["M25 115 C69 144 165 135 178 101 C188 65 112 55 65 82",30],["M40 49 C72 19 135 20 159 48",29]],
[["M24 119 C69 145 167 141 179 105 C190 73 111 60 60 88",32],["M35 53 C63 16 145 14 169 51 Q177 66 153 73",30]],
[["M23 122 C66 150 172 141 180 109 C191 75 110 62 52 93",35],["M30 61 C58 24 145 22 172 57",34],["M76 24 Q104 6 132 24",28]]
];
function scaleSvg(viewBox){const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox",viewBox);svg.setAttribute("aria-hidden","true");return svg}
function scalePart(svg,tag,attrs){const node=document.createElementNS("http://www.w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,String(v)));svg.append(node);return node}
function quantityIllustration(n){const svg=scaleSvg("-10 -15 220 190");svg.classList.add("quantity-art");scalePart(svg,"ellipse",{cx:100,cy:145,rx:90,ry:12,fill:"currentColor",opacity:.06});for(const [d,w] of quantityShapes[n]){const common={d,"stroke-linecap":"round",fill:"none"};scalePart(svg,"path",{...common,stroke:"#68442d","stroke-width":w+3});scalePart(svg,"path",{...common,stroke:"#97623d","stroke-width":w});scalePart(svg,"path",{...common,stroke:"#b48155","stroke-width":w*.72,transform:"translate(0 -2)"});scalePart(svg,"path",{...common,stroke:"#d3a57a","stroke-width":w*.19,transform:"translate(0 "+(-w*.22)+")",opacity:.55})}return svg}
function urgencyIllustration(n){const svg=scaleSvg("0 0 200 112");svg.classList.add("urgency-art");const a=Math.PI*n/10,x=100-80*Math.cos(a),y=95-80*Math.sin(a),color=severity(n);scalePart(svg,"path",{d:"M20 95 A80 80 0 0 1 180 95",stroke:"currentColor","stroke-opacity":.11,"stroke-width":14,fill:"none","stroke-linecap":"round"});if(n>0)scalePart(svg,"path",{d:"M20 95 A80 80 0 0 1 "+x+" "+y,stroke:color,"stroke-width":14,fill:"none","stroke-linecap":"round"});scalePart(svg,"line",{x1:100,y1:95,x2:100-59*Math.cos(a),y2:95-59*Math.sin(a),stroke:"currentColor","stroke-width":3,"stroke-linecap":"round"});scalePart(svg,"circle",{cx:100,cy:95,r:6,fill:"currentColor"});return svg}
function renderScalePreview(host,c,n){host.replaceChildren();if(n===null){host.hidden=true;return}host.hidden=false;host.style.setProperty("--scale-tone",severity(n));host.append(scaleIllustration(c.id,n));if(c.titles){host.append(el("strong",c.titles[n],"scale-title"),el("span",c.criteria[n],"scale-criterion"),el("span",c.details[n],"scale-detail"))}else host.append(el("strong",c.criteria[n],"scale-title scale-original-criterion"))}

function liquidityIllustration(n){
 const svg=scaleSvg("0 0 220 165");svg.classList.add("scale-category-art");
 const part=(tag,attrs)=>scalePart(svg,tag,attrs);
 const path=(d,attrs)=>part("path",{d,...attrs});
 const ellipse=(cx,cy,rx,ry,attrs)=>part("ellipse",{cx,cy,rx,ry,...attrs});
 const line=(d,stroke,w)=>path(d,{stroke,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none"});
 ellipse(110,142,91,12,{fill:"currentColor",opacity:.045});
 if(n===0){
  for(const [x,y,r] of [[55,70,15],[92,47,17],[133,62,16],[168,85,14],[80,111,17],[122,105,15],[153,121,13]]){part("circle",{cx:x,cy:y,r,fill:"#805437",stroke:"#674229","stroke-width":1.5});line("M"+(x-r*.5)+" "+(y-r*.2)+" q"+(r*.4)+" "+(-r*.65)+" "+(r*.9)+" "+(-r*.45),"#b58a61",3)}
 }else if(n===1){
  path("M37 106 Q60 134 99 118 Q160 117 181 83 Q179 53 144 47 Q94 65 67 70 Q37 75 37 106Z",{fill:"#795034",stroke:"#64412a","stroke-width":2});
  for(const [x,y,r] of [[52,98,19],[76,108,20],[104,99,22],[136,87,23],[160,65,21],[116,72,19],[83,75,18]]){ellipse(x,y,r,r*.83,{fill:"#94643f",stroke:"#69432b","stroke-width":1.6});line("M"+(x-10)+" "+(y-5)+" q8 -8 16 -5","#bd9165",3)}
 }else if(n===2||n===3){
  const d="M35 105 C65 137 160 127 180 89 C199 46 120 31 84 57";line(d,"#68442d",39);line(d,"#a4744c",35);line("M35 99 C65 131 160 121 180 83 C199 40 120 25 84 51","#cc9c70",8);
  if(n===2)for(const d of ["M53 98 l8 10 -4 9 10 5","M103 101 l-5 12 10 12","M153 95 l-9 5 1 11 8 4","M167 53 l-7 11 12 9","M111 37 l6 10 -7 9"])line(d,"#68442d",2.7);
 }else if(n===4){
  for(const [x,y,a] of [[61,64,-15],[132,50,12],[167,103,-20],[93,111,10],[45,119,-8]]){const g=part("g",{transform:"translate("+x+" "+y+") rotate("+a+")"});scalePart(g,"path",{d:"M-25 2 C-28 -18 -3 -20 16 -16 Q34 -8 25 10 Q12 24 -14 17 Q-27 12 -25 2Z",fill:"#ae7d51",stroke:"#805536","stroke-width":1.6});scalePart(g,"path",{d:"M-16 -5 Q-4 -14 12 -9",fill:"none",stroke:"#d3a97a","stroke-width":5,"stroke-linecap":"round"})}
 }else if(n===5||n===6){
  path(n===5?"M26 112 Q22 94 50 83 Q38 65 75 58 Q77 34 119 43 Q152 31 165 62 Q203 71 185 92 Q213 114 177 128 Q107 149 45 132Z":"M18 111 Q9 94 37 88 L29 78 Q53 79 53 63 L77 65 Q74 47 108 53 L135 48 Q140 67 167 60 L180 75 172 85 Q207 87 197 102 L208 114 Q178 142 154 131 L136 140 111 134 Q77 151 52 133 L33 137 39 122Z",{fill:n===5?"#ac7a4c":"#b58a56",stroke:"#89603c","stroke-width":2});
  line("M43 112 Q58 90 91 102 T161 96 M71 72 Q99 59 134 75 M95 125 Q133 112 168 119","#d2a678",n===5?9:5);
  if(n===6)for(const [x,y] of [[45,92],[72,118],[108,82],[142,116],[171,97],[121,61]])ellipse(x,y,6,4,{fill:"#956b40",opacity:.65});
 }else{
  const outline=n===7?"M21 109 C1 89 36 77 48 78 C28 53 83 48 103 58 C132 32 173 51 171 72 C218 76 213 114 178 126 Q116 153 38 133Z":n===8?"M17 106 C-5 78 47 65 64 69 C58 45 106 40 130 54 C177 42 204 66 192 86 C230 107 196 136 157 136 Q65 153 17 106Z":"M13 105 C-3 78 39 59 75 65 C83 43 136 43 153 59 C193 52 222 79 204 101 C220 132 166 144 128 138 C67 154 20 135 13 105Z";
  path(outline,{fill:["#b28a52","#bd995d","#c8a667","#d6b77a"][n-7],stroke:"#a88750","stroke-width":1.5});
  for(const [x,y,r] of [[51,91,19],[148,112,25],[126,70,15],[76,126,11]])line("M"+(x-r)+" "+y+" q"+r+" -9 "+(r*2)+" -2","#f0d7a2",3);
  if(n===7)for(const [x,y,r] of [[57,92,17],[112,75,19],[147,109,15],[97,119,12]])ellipse(x,y,r,r*.65,{fill:"#91623d",stroke:"#805536"});
  if(n===8){ellipse(85,92,14,7,{fill:"#a37b45"});ellipse(148,113,10,5,{fill:"#a37b45"})}
  if(n===9)ellipse(107,101,5,3,{fill:"#ad874b"});
  for(const [x,y,r] of [[34,57,4],[188,48,5],[205,122,3]])ellipse(x,y,r+n-7,r*.65,{fill:"#c4a16a"});
 }
 return svg;
}
function hasScaleIllustration(id){return ["GRA","URG","LIQ"].includes(id)}
function scaleIllustration(id,n){switch(id){case "GRA":return quantityIllustration(n);case "URG":return urgencyIllustration(n);case "LIQ":return liquidityIllustration(n);default:return null}}
