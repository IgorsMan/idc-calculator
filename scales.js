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
function renderScalePreview(host,c,n){host.replaceChildren();if(n===null){host.hidden=true;return}host.hidden=false;host.style.setProperty("--scale-tone",severity(n));const title=el("strong",c.titles[n],"scale-title"),criterion=el("span",c.criteria[n],"scale-criterion"),detail=el("span",c.details[n],"scale-detail");host.append(c.id==="GRA"?quantityIllustration(n):urgencyIllustration(n),title,criterion,detail)}
