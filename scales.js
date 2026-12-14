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
function hasScaleIllustration(id){return ["GRA","URG","LIQ","SAS","STA","PUZ","ESP","RUM","SOF"].includes(id)}
function scaleIllustration(id,n){switch(id){case "GRA":return quantityIllustration(n);case "URG":return urgencyIllustration(n);case "LIQ":return liquidityIllustration(n);case "SAS":return personalHygieneIllustration(n);case "STA":return toiletHygieneIllustration(n);case "PUZ":return odorIllustration(n);case "ESP":return forceIllustration(n);case "RUM":return noiseIllustration(n);case "SOF":return painIllustration(n);default:return null}}

function personalHygieneIllustration(n){
 const svg=scaleSvg("0 0 250 190");svg.classList.add("scale-category-art");
 const part=(tag,attrs,parent=svg)=>scalePart(parent,tag,attrs);
 const path=(d,attrs,parent=svg)=>part("path",{d,...attrs},parent);
 const ellipse=(cx,cy,rx,ry,attrs,parent=svg)=>part("ellipse",{cx,cy,rx,ry,...attrs},parent);
 ellipse(125,170,100,9,{fill:"currentColor",opacity:.04});
 const body=part("g",{stroke:"#b48b74","stroke-width":1.8,"stroke-linejoin":"round"});
 path("M37 39 Q58 31 90 40 Q105 41 114 38 Q123 40 136 37 Q171 31 194 43 L201 86 Q204 121 185 139 Q164 156 138 139 L125 129 Q106 154 77 147 Q38 145 32 111 Q26 88 37 39Z",{fill:"#ecc4a9"},body);
 path("M116 55 Q111 79 121 100 Q129 115 125 129",{fill:"none","stroke-linecap":"round","stroke-width":2.4},body);
 path("M45 79 Q36 109 55 124 M187 79 Q197 108 180 124",{stroke:"#f8ddc8","stroke-width":6,"stroke-linecap":"round",fill:"none"},body);
 if(n===0){
  path("M57 30v16 M49 38h16 M179 17v18 M170 26h18 M204 126v14 M197 133h14",{stroke:"#43ab83","stroke-width":2.5,"stroke-linecap":"round",fill:"none"});
 }else{
  const dirt=part("g",{fill:"#986237"});
  if(n<8){ellipse(123,111,2+n*1.65,3+n*1.7,{opacity:.45+n*.05},dirt);if(n>=5)path("M115 113 Q106 121 115 131 Q123 138 126 124 Q130 112 115 113Z",{opacity:.8},dirt)}
  else path("M111 90 Q130 80 140 107 Q149 126 129 139 Q108 145 100 123 Q91 113 111 90Z",{opacity:.85},dirt);
  if(n>=9){path("M69 94 Q91 75 108 104 Q124 131 103 140 Q80 150 64 126 Q54 108 69 94Z",{opacity:.85},dirt);path("M153 83 Q174 79 183 103 Q192 124 169 135 Q143 140 137 117 Q132 98 153 83Z",{opacity:.8},dirt);part("circle",{cx:61,cy:79,r:5},dirt);part("circle",{cx:185,cy:78,r:4},dirt)}
  if(n===10){path("M80 143 Q91 149 88 164 Q76 171 72 158Z M159 140 Q176 142 175 161 Q164 174 154 160Z",{opacity:.9},dirt);part("circle",{cx:48,cy:58,r:6},dirt);part("circle",{cx:179,cy:49,r:7},dirt)}
 }
 if(n<=7){
  const stack=part("g",{transform:"translate(166 122)"});
  const count=[1,1,2,3,4,5,7,9][n];
  for(let i=count-1;i>=0;i--){
   const g=part("g",{transform:"translate("+(i*2.7)+" "+(-i*3.1)+") rotate("+(i%2===0?8:-5)+" 25 20)"},stack);
   part("rect",{x:0,y:0,width:49,height:40,rx:5,fill:"#fdfcf9",stroke:"#bcb9b1","stroke-width":1.2},g);
   path("M6 4v32 M43 4v32",{stroke:"#dad8d2","stroke-dasharray":"2 3",fill:"none"},g);
   if(n>0)ellipse(24,20,6+n*.75,4+n*.6,{fill:"#986237",opacity:.8},g);
  }
 }else if(n===8){
  const water=part("g",{fill:"#68b9e8",stroke:"#3893cb","stroke-width":1});
  for(const [x,y] of [[46,56],[57,32],[172,50],[186,65],[96,22],[140,27],[45,102]])path("M"+x+" "+(y-10)+" q-12 15 0 16 q12 -1 0 -16Z",{},water);
 }else if(n===10){
  const clothes=part("g",{transform:"translate(175 122) rotate(12)"});
  path("M0 0 H58 L52 40 H34 L29 23 L24 40 H6Z",{fill:"#8ca4b9",stroke:"#60798e","stroke-width":1.5},clothes);
  path("M0 7h58",{stroke:"#60798e","stroke-width":4},clothes);
  path("M12 11 Q30 4 43 14 Q49 29 33 32 Q12 34 12 11Z",{fill:"#986237",opacity:.9},clothes);
 }
 return svg;
}

let toiletIllustrationSerial=0;
function toiletHygieneIllustration(n){
 const svg=scaleSvg("0 0 280 300");svg.classList.add("scale-category-art");
 const part=(tag,attrs,parent=svg)=>scalePart(parent,tag,attrs);
 const path=(d,attrs,parent=svg)=>part("path",{d,...attrs},parent);
 const ellipse=(cx,cy,rx,ry,attrs,parent=svg)=>part("ellipse",{cx,cy,rx,ry,...attrs},parent);
 const id="idc-toilet-"+(++toiletIllustrationSerial),url=k=>"url(#"+id+"-"+k+")",defs=part("defs",{});
 function gradient(k,stops,diagonal=false){const g=part("linearGradient",{id:id+"-"+k,x1:"0%",y1:"0%",x2:diagonal?"100%":"0%",y2:"100%"},defs);for(const [offset,color] of stops)part("stop",{offset,"stop-color":color},g)}
 gradient("ceramic",[["0%","#ffffff"],["100%","#d9e0e6"]],true);
 gradient("inner",[["0%","#d5dde5"],["45%","#ffffff"],["100%","#cbd6df"]]);
 gradient("water",[["0%","#d9eff5"],["100%","#a6cedf"]]);
 const bowl="M75 112 C75 80 205 80 205 112 C214 162 188 230 140 238 C92 230 66 162 75 112Z";
 const clip=part("clipPath",{id:id+"-clip"},defs);path(bowl,{},clip);
 ellipse(145,275,96,13,{fill:"currentColor",opacity:.06});
 if(n===10){const g=part("g",{fill:"#986237",opacity:.85});for(const d of ["M34 195 Q12 206 22 224 Q48 239 56 216 Q58 204 34 195Z","M231 166 Q257 152 269 174 Q275 196 251 197 Q228 193 231 166Z","M79 267 Q67 255 55 270 Q45 288 74 288 Q91 285 79 267Z"])path(d,{},g);ellipse(217,265,17,10,{transform:"rotate(-25 217 265)"},g);part("circle",{cx:24,cy:152,r:5},g);part("circle",{cx:252,cy:230,r:7},g);ellipse(168,286,10,5,{},g)}
 part("rect",{x:61,y:12,width:158,height:66,rx:17,fill:url("ceramic"),stroke:"#a5b0bc","stroke-width":1.8});
 part("rect",{x:69,y:19,width:142,height:49,rx:12,fill:"#edf1f4",stroke:"#cbd2da"});
 part("rect",{x:127,y:30,width:26,height:17,rx:8,fill:"#a9b5c1",stroke:"#8b99a7"});
 path("M140 31v15",{stroke:"#e8eef3","stroke-width":1.5});
 path("M54 111 C48 66 232 66 226 111 C245 186 200 267 140 274 C80 267 35 186 54 111Z",{fill:url("ceramic"),stroke:"#a0acb9","stroke-width":2});
 path("M64 112 C59 76 221 76 216 112 C232 181 192 254 140 261 C88 254 48 181 64 112Z",{fill:"#f8fafc",stroke:"#bdc7d0","stroke-width":1.6});
 path(bowl,{fill:url("inner"),stroke:"#c2ccd5","stroke-width":2});
 const dirt=part("g",{"clip-path":url("clip"),fill:"#936039"});
 const stain=(d,attrs={})=>path(d,attrs,dirt),dot=(cx,cy,r)=>part("circle",{cx,cy,r},dirt);
 if(n===1)dot(182,136,3.5);
 else if(n===2){dot(182,136,4);dot(88,159,3);dot(160,223,3.5)}
 else if(n>=3){
  stain("M184 112 Q194 121 184 141 Q177 153 174 141 Q180 126 176 119Z",{opacity:.9});dot(89,133,3.4);dot(175,151,3);
  if(n>=4){stain("M88 118 Q78 129 84 150 Q96 167 99 154 L95 140 Q103 116 88 118Z",{opacity:.85});ellipse(160,224,7,4,{},dirt)}
  if(n>=5){stain("M115 96 Q139 86 165 99 Q174 115 152 114 L135 107 Q112 118 115 96Z");stain("M189 164 Q199 171 182 194 Q176 203 171 195 Q181 177 180 170Z",{opacity:.8});dot(101,205,5)}
  if(n>=6){stain("M81 148 Q74 180 92 206 Q106 229 125 233 L134 225 Q104 206 108 185 Q96 170 101 153 Q86 144 81 148Z",{opacity:.93});stain("M198 118 Q210 147 197 167 L184 157 Q183 140 187 119Z",{opacity:.85});ellipse(111,121,9,6,{},dirt)}
  if(n>=7){stain("M75 102 Q89 89 116 91 Q136 97 120 118 Q103 136 101 153 Q87 171 73 153Z",{opacity:.94});stain("M168 194 Q186 177 199 180 Q194 216 162 235 L136 244 L118 230 Q146 227 168 194Z",{opacity:.92});ellipse(180,106,22,11,{},dirt)}
  if(n>=8){stain("M74 104 Q99 78 151 91 Q184 83 209 110 L215 168 Q200 185 178 170 Q188 143 162 129 Q128 116 107 141 Q93 164 112 203 Q123 219 153 223 L188 205 Q198 223 160 242 L103 244 Q61 206 64 163Z",{fill:"#89572f",opacity:.88});stain("M88 110 Q111 100 134 107 M84 169 Q88 195 104 212 M176 109 Q192 116 194 138",{stroke:"#b48b60","stroke-width":5,"stroke-linecap":"round",fill:"none"})}
 }
 // Water overlays the stains so the illustrated criterion excludes submerged material.
 ellipse(140,179,40,43,{fill:url("water"),stroke:"#a4c7d8","stroke-width":1.4});
 ellipse(140,196,20,12,{fill:"#7fa9bb",opacity:.45});
 path("M116 162 Q141 151 163 162 M123 174 Q141 167 157 174",{stroke:"#f0fbff","stroke-width":2.5,"stroke-linecap":"round",fill:"none",opacity:.8});
 if(n>=9){const g=part("g",{fill:"#936039",stroke:"#80512c","stroke-width":.7});for(const d of ["M66 138 Q53 143 56 164 Q62 181 72 176 Q80 169 73 154 Q76 142 66 138Z","M213 183 Q228 180 216 211 Q205 225 201 213 Q204 194 213 183Z","M115 247 Q139 260 155 247 Q170 253 155 262 Q130 268 115 255Z"])path(d,{},g);ellipse(182,89,10,5,{transform:"rotate(18 182 89)"},g);part("circle",{cx:85,cy:96,r:4},g)}
 if(n===10){const g=part("g",{fill:"#936039"});path("M49 193 Q36 206 50 231 Q61 244 69 238 Q71 225 61 213Z",{},g);path("M228 129 Q240 147 232 170 Q222 180 220 166Z",{},g);ellipse(181,57,9,5,{},g);part("circle",{cx:85,cy:44,r:3.5},g)}
 if(n===0)path("M43 71v20 M33 81h20 M224 47v18 M215 56h18 M240 221v22 M229 232h22",{stroke:"#48a98b","stroke-width":2.5,"stroke-linecap":"round",fill:"none"});
 return svg;
}

function odorIllustration(n){
 const svg=scaleSvg("0 0 260 240");svg.classList.add("scale-category-art");
 const part=(tag,attrs,parent=svg)=>scalePart(parent,tag,attrs);
 const path=(d,attrs={},parent=svg)=>part("path",{d,...attrs},parent);
 const line=(d,stroke,w,parent=svg,extra={})=>path(d,{stroke,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none",...extra},parent);
 const ellipse=(cx,cy,rx,ry,attrs,parent=svg)=>part("ellipse",{cx,cy,rx,ry,...attrs},parent);
 const rect=(x,y,width,height,rx,attrs,parent=svg)=>part("rect",{x,y,width,height,rx,...attrs},parent);
 ellipse(130,219,76,9,{fill:"currentColor",opacity:.06});
 if(n>=4)path("M22 131 Q-2 111 19 90 Q4 60 36 49 Q25 25 57 17 Q79 3 98 29 Q132 7 147 36 Q187 13 203 44 Q245 34 245 68 Q270 91 239 114 Q258 148 223 160 Q216 185 183 166 Q147 195 115 174 Q73 192 55 163 Q14 172 22 131Z",{fill:"#9ca85a",opacity:.06+(n-4)*.045});
 if(n===6){const win=part("g",{transform:"translate(184 38)"});rect(0,0,61,85,4,{fill:"#dbeaf1",stroke:"#829aaa","stroke-width":3},win);line("M30 0V85 M0 42H61","#829aaa",2,win);path("M0 0 L-20 13 V75 L0 85Z",{fill:"#b9dae8",stroke:"#829aaa","stroke-width":2},win);line("M-40 24q-15 -8 -23 2 M-40 43h-25 M-40 62q-15 8 -23 -2","#79b8d2",2.5,win)}
 if(n>=7)line("M16 151q22 -13 0 -29t0 -28 M42 112q-20 -17 0 -32t0 -26 M230 148q-22 -13 0 -29t0 -28","#9ba86a",2.4,svg,{opacity:.7});
 const g=part("g",{transform:"translate("+(n===7?16:n===9?-8:0)+" "+(n===9?9:0)+") rotate("+(n===7?12:n===9?17:n===10?-9:0)+" 130 158)"});
 const l=(d,c,w,extra={})=>line(d,c,w,g,extra);
 const e=(x,y,rx,ry,attrs)=>ellipse(x,y,rx,ry,attrs,g);
 const p=(d,attrs)=>path(d,attrs,g);
 const skin="#efc8aa",shirt="#91a9bf",eye="#4a403a",brow="#796052",mouth="#805849";
 if(n===7){l("M112 180L81 208 57 208 M147 180L172 204 192 204","#536479",19);l("M57 208h23 M184 204h18","#354254",13)}
 else{l("M111 178v28 M148 178v28","#536479",20);l("M111 209H96 M148 209h15","#354254",13)}
 rect(95,106,70,81,27,{fill:shirt,stroke:"#6d849a","stroke-width":1.7},g);l("M112 117q18 17 36 0","#d4e0ea",3);rect(120,91,20,23,8,{fill:"#d9aa8d"},g);
 e(87,66,9,13,{fill:"#eac2a4",stroke:"#c99d82","stroke-width":1.4});e(173,66,9,13,{fill:"#eac2a4",stroke:"#c99d82","stroke-width":1.4});rect(87,21,86,86,37,{fill:n===9?"#cbd2a0":n===10?"#ded6bb":skin,stroke:"#c49d84","stroke-width":1.8},g);
 p("M87 54 Q72 14 114 12 Q141 -1 164 19 Q185 34 173 51 L161 34 Q135 44 112 27 Q102 43 87 54Z",{fill:"#655248",stroke:"#534138","stroke-width":1.5});
 if(n<=2){e(113,62,3.5,n===0?4.7:4,{fill:eye});e(147,62,3.5,n===0?4.7:4,{fill:eye});l("M106 50q7 -3 14 0 M140 50q7 -3 14 0",brow,2.3)}
 else if(n<=4){l("M105 54l15 -4 M140 50l15 4",brow,2.6);e(113,63,3.3,4,{fill:eye});e(147,63,3.3,4,{fill:eye})}
 else if(n<=7){l("M103 52l17 5 M140 57l17 -5",brow,3);l("M105 65q8 -5 16 0 M139 65q8 -5 16 0",eye,3)}
 else if(n<=9)l("M104 52l15 6 M141 58l15 -6 M104 60l16 9 -15 5 M155 60l-16 9 15 5",eye,2.8);
 else l("M104 58l15 13 M119 58l-15 13 M141 58l15 13 M156 58l-15 13",eye,3);
 l("M130 66l-4 9q4 4 9 0","#c29377",1.8);
 if(n===0)p("M115 83 Q130 99 145 83",{fill:"#fff5ec",stroke:mouth,"stroke-width":2.1});
 else if(n===1)l("M120 85q10 8 20 -1",mouth,2.4);
 else if(n===2)l("M122 85q8 3 16 0",mouth,2.6);
 else if(n===3)e(130,86,5,4,{fill:mouth});
 else if(n<=5)l("M119 89q10 -10 22 0",mouth,2.8);
 else if(n<=8)p("M117 88 Q130 76 143 88 Q130 96 117 88Z",{fill:mouth});
 else if(n===9)e(132,89,11,7,{fill:"#657346"});
 else{e(130,87,11,13,{fill:mouth});e(130,94,7,5,{fill:"#ce9d90"})}
 if(n<=1){e(99,77,7,4,{fill:"#da9c92",opacity:.5});e(161,77,7,4,{fill:"#da9c92",opacity:.5})}
 const hand=(x,y,rx=10,ry=10,extra={})=>e(x,y,rx,ry,{fill:skin,stroke:"#c49d84","stroke-width":.8,...extra});
 if(n<=2){l("M101 127Q83 151 81 173 M159 127Q177 151 179 173",shirt,19);hand(81,174);hand(179,174)}
 else if(n===3||n===4){l("M101 127Q77 145 80 165 M159 127Q185 135 183 98",shirt,19);hand(80,166);rect(174,80,16,27,8,{fill:skin,stroke:"#c49d84"},g)}
 else if(n===5||n===8){l("M101 127Q75 113 99 86L126 73 M159 127Q183 151 171 170",shirt,17);l("M99 86L121 76",skin,14);hand(130,75,15,8);hand(171,170)}
 else if(n===6){l("M101 127Q81 151 83 165 M159 127L183 98 199 83",shirt,17);hand(83,166);hand(199,83)}
 else if(n===7){l("M101 127L78 147 61 125 M159 127L183 112 193 134",shirt,17);hand(61,125,9,9);hand(193,134,9,9)}
 else if(n===9){l("M101 127Q84 106 124 90 M159 127Q167 157 136 160",shirt,17);hand(128,90,15,8);hand(132,160,14,9)}
 else{l("M101 127L72 96 84 54 M159 127L188 96 176 54",shirt,18);hand(84,54,10,17,{transform:"rotate(15 84 54)"});hand(176,54,10,17,{transform:"rotate(-15 176 54)"})}
 if(n===0)line("M48 51v18 M39 60h18 M204 78v16 M196 86h16 M65 113v12 M59 119h12","#49a68b",2.5);
 else if(n<=2){for(let i=0;i<n;i++)line("M"+(208+i*15)+" "+(130-i*10)+"q-11 -9 0 -18t0 -18","#a9b383",2,svg,{opacity:.65})}
 else if(n<=4)line("M196 82q20 -10 9 -20 M202 101q22 -9 15 -18","#8f9b62",2.5);
 else if(n===5)line("M60 75q-12 -15 0 -26 M48 94q-15 -15 -3 -28","#8f9b62",3);
 else if(n===7)line("M23 171h35 M31 183h39 M21 194h28","#7f93a5",3);
 else if(n===8)path("M174 73q-7 11 0 14q8 -3 0 -14Z M88 73q-7 11 0 14q8 -3 0 -14Z",{fill:"#72b0d1"});
 else if(n===9){line("M203 95q-9 -16 -18 -3t-18 -3","#8f9b62",3);line("M45 42q19 -16 33 0q-15 17 -30 0q15 -12 23 0","#7c8955",2.5)}
 else if(n===10){for(const [x,y] of [[50,30],[210,42],[201,10]])path("M0 -9 3 -3 10 -3 5 2 7 9 0 5 -7 9 -5 2 -10 -3 -3 -3Z",{transform:"translate("+x+" "+y+")",fill:"#d9af49",stroke:"#b48b37","stroke-width":1});line("M30 91l-8 -15 M40 75l-5 -18 M227 80l11 -14 M221 65l5 -15","#b82747",3)}
 return svg;
}

let forceIllustrationSerial=0;
function forceIllustration(n){
 const svg=scaleSvg("0 0 280 260");svg.classList.add("scale-category-art");
 const part=(tag,attrs,parent=svg)=>scalePart(parent,tag,attrs);
 const path=(d,attrs={},parent=svg)=>part("path",{d,...attrs},parent);
 const line=(d,stroke,w,parent=svg,extra={})=>path(d,{stroke,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none",...extra},parent);
 const ellipse=(cx,cy,rx,ry,attrs,parent=svg)=>part("ellipse",{cx,cy,rx,ry,...attrs},parent);
 const rect=(x,y,width,height,rx,attrs,parent=svg)=>part("rect",{x,y,width,height,rx,...attrs},parent);
 const color=severity(n),id="idc-force-"+(++forceIllustrationSerial),url=k=>"url(#"+id+"-"+k+")",defs=part("defs",{});
 function gradient(k,stops,diagonal=false){const g=part("linearGradient",{id:id+"-"+k,x1:"0%",y1:"0%",x2:diagonal?"100%":"0%",y2:"100%"},defs);for(const [offset,c] of stops)part("stop",{offset,"stop-color":c},g)}
 gradient("ceramic",[["0%","#ffffff"],["100%","#cdd7e1"]],true);gradient("water",[["0%","#d9eff6"],["100%","#91bfd4"]]);
 ellipse(140,244,106,10,{fill:"currentColor",opacity:.06});
 if(n>=8)path("M0 -100 L16 -42 56 -82 48 -34 104 -48 65 -9 118 16 63 23 89 70 35 48 24 99 0 57 -35 91 -37 47 -90 69 -65 22 -115 8 -64 -10 -99 -53 -43 -35 -52 -84 -17 -42Z",{transform:"translate(145 153)",fill:color,opacity:.13+(n-8)*.055});
 rect(30,61,55,92,9,{fill:url("ceramic"),stroke:"#9eacb9","stroke-width":1.8});rect(26,58,63,13,5,{fill:"#f2f5f8",stroke:"#aab7c2","stroke-width":1.5});rect(67,77,10,5,2.5,{fill:"#94a1ae"});
 path("M48 143 L68 169 Q71 177 97 177 H183 Q222 177 236 151 L231 176 Q224 197 192 208 L184 234 H88 Q81 224 95 212 L101 201 Q65 194 51 171Z",{fill:url("ceramic"),stroke:"#a2afbb","stroke-width":2});
 path("M72 149 Q96 189 158 189 Q214 187 228 149Z",{fill:"#aebfce",stroke:"#94a5b6","stroke-width":1.6});path("M85 163 Q149 157 215 163 Q204 188 157 189 Q107 188 85 163Z",{fill:url("water")});ellipse(153,161,55,6,{fill:"#d9eff6",stroke:"#a7ccdd","stroke-width":1.1});rect(62,140,181,12,6,{fill:"#f8fafc",stroke:"#aab6c2","stroke-width":1.6});line("M107 216 Q136 225 174 217","#edf2f6",4);
 if(n===0){line("M142 78v20 M132 88h20 M191 105v14 M184 112h14","#48a98b",2.5);line("M118 160 Q153 157 187 160","#f5fcff",2.5);return svg}
 if(n>=4){const count=Math.min(7,n-2);for(let i=0;i<count;i++)line("M"+(144+(i-(count-1)/2)*12)+" "+(18+(i%2)*10)+" l"+((i-(count-1)/2)*2)+" "+(12+n*2+(i%2)*8),color,1.6+n*.17,svg,{opacity:.35+n*.045})}
 const g=part("g",{transform:"translate("+(150+(n>=7?9:0))+" "+[0,75,82,91,99,110,119,124,130,135,138][n]+") rotate("+[0,-4,4,-8,8,12,17,-20,26,-32,37][n]+")"});
 const d="M-19 -13 Q-27 4 -14 14 Q1 24 16 8 Q27 -5 16 -20";line(d,"#68442d",19,g);line(d,"#97623d",16,g);line("M-19 -16 Q-27 1 -14 11 Q1 21 16 5 Q27 -8 16 -23","#c3976b",5,g,{opacity:.75});
 for(let i=0;i<(n<=3?n:n<=6?3:5);i++)line("M"+(117+i*(n>=7?15:31))+" "+(n<=3?36+i*9:42+(i%2)*8)+" q"+(n>=7?(i-2)*3:0)+" "+(10+n*1.6)+" 0 "+(17+n*2.7),n<=3?"#8b9aaa":color,n<=3?1.8:2.4,svg,{opacity:.8});
 if(n>=5){line("M"+(143-n*3)+" 152 Q"+(132-n*4)+" "+(132-n*2)+" "+(113-n*3)+" "+(146-n*4)+" M"+(165+n*3)+" 152 Q"+(178+n*3)+" "+(132-n*2)+" "+(191+n*3)+" "+(146-n*4),color,n>=8?3:2);if(n>=7)line("M100 121l-17 -21 M195 121l20 -21 M84 139l-22 -8 M221 139l22 -8",color,3)}
 if(n>=6)for(let i=0;i<Math.min(4,n-5);i++)line("M"+(115-i*5)+" "+(165+i*4)+" Q153 "+(156-i*6)+" "+(194+i*5)+" "+(165+i*4),"#74b4d2",3,svg,{opacity:.9-i*.13});
 if(n>=7)line("M62 181l-9 5 M60 193l-10 5 M240 181l10 5 M242 193l10 5",color,3);
 if(n>=9)line("M30 105l14 9 -9 13 14 9 M251 77l-13 18 10 5 -14 18 M67 28l9 15 -4 5 10 15 M219 24l-10 16 5 5 -12 15",color,3.5);
 if(n===10){const b=part("g",{transform:"translate(150 145)"});path("M0 -21 L8 -9 27 -15 19 0 33 12 13 15 7 32 -5 20 -22 27 -20 9 -34 0 -18 -8 -20 -25 -7 -16Z",{fill:"#e7ad55",stroke:"#c47b36","stroke-width":1.8},b);path("M0 -12 L5 -3 15 -5 10 3 19 12 4 9 -4 18 -8 7 -19 6 -10 -2 -12 -12 -2 -7Z",{fill:"#fff1bc"},b);line("M19 150l17 -7 M24 164l17 -6 M259 150l-17 -7 M254 164l-17 -6","#98265c",3.5)}
 return svg;
}

function noiseIllustration(n){
 const svg=scaleSvg("0 0 280 240");svg.classList.add("scale-category-art");
 const part=(tag,attrs,parent=svg)=>scalePart(parent,tag,attrs);
 const path=(d,attrs={},parent=svg)=>part("path",{d,...attrs},parent);
 const line=(d,stroke,w,parent=svg,extra={})=>path(d,{stroke,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none",...extra},parent);
 const color=severity(n);
 part("ellipse",{cx:139,cy:214,rx:98,ry:9,fill:"currentColor",opacity:.045});
 if(n>=7){part("circle",{cx:140,cy:104,r:67+(n-7)*10,fill:color,opacity:.035+(n-7)*.025});part("circle",{cx:140,cy:104,r:80+(n-7)*10,stroke:color,"stroke-width":1.5,"stroke-dasharray":"4 7",fill:"none",opacity:.16})}
 for(let i=0;i<Math.min(5,Math.ceil(n/2));i++){
  const h=18+i*11+n*2;
  line("M"+(89-i*16)+" "+(100-h)+" Q"+(61-i*18-n*1.1)+" 100 "+(89-i*16)+" "+(100+h),color,1.8+n*.23,svg,{opacity:.95-i*.11});
  line("M"+(191+i*16)+" "+(100-h)+" Q"+(219+i*18+n*1.1)+" 100 "+(191+i*16)+" "+(100+h),color,1.8+n*.23,svg,{opacity:.95-i*.11});
 }
 const ear=part("g",{transform:"rotate("+(n>=8?(n-7)*3:0)+" 140 100)"});
 path("M111 128 C96 115 94 98 97 76 C99 44 120 31 146 35 C178 37 190 58 186 84 C183 107 164 112 157 137 C151 158 142 175 126 169 C111 165 111 149 111 128Z",{fill:"#ecc4a9",stroke:"#b48b74","stroke-width":2.2},ear);
 line("M112 89 C106 61 125 46 147 51 C168 55 175 73 164 91 C155 104 142 108 139 125 C137 136 139 147 128 150","#c2947d",7,ear);
 line("M117 81 C122 68 142 65 151 75 C162 87 148 96 138 100 C129 105 129 118 130 126","#b18470",5,ear);
 line("M110 66 Q121 44 143 44","#f8dfcc",5,ear);
 path("M114 100 Q128 90 132 105 Q132 116 120 119",{fill:"#d5a28a",stroke:"#b48b74","stroke-width":1.5},ear);
 part("ellipse",{cx:133,cy:104,rx:5,ry:7,fill:"#a77763",opacity:.75},ear);
 if(n===0)line("M63 55v20 M53 65h20 M208 42v18 M199 51h18 M207 144v16 M199 152h16","#48a98b",2.5);
 if(n>=7)line("M102 25l-8 -14 M178 23l8 -14 M86 152l-13 8 M193 152l13 8",color,3);
 if(n>=8){line("M45 31l12 12 -5 7 12 13 M235 31l-12 12 5 7 -12 13",color,n===10?3.5:2.5);if(n>=9)line("M20 121l14 5 -7 10 13 5 M260 121l-14 5 7 10 -13 5",color,3)}
 if(n===10){const g=part("g",{transform:"translate(140 15)"});path("M0 -12 12 9 H-12Z",{fill:"#98265c"},g);line("M0 -6v7","#ffffff",2.5,g);part("circle",{cy:5,r:1.3,fill:"#ffffff"},g)}
 part("rect",{x:34,y:185,width:212,height:43,rx:13,fill:"currentColor",opacity:.045});
 for(let i=0;i<27;i++){const h=n===0?3:Math.max(3,(3+n*3.1)*(.18+.82*Math.abs(Math.sin(i*1.74+n*.7)*Math.cos(i*.26))));part("rect",{x:46+i*7.1,y:206-h/2,width:3.8,height:h,rx:1.9,fill:n===0?"#87968b":color,opacity:n===0?.4:.85})}
 return svg;
}

let painIllustrationSerial=0;
function painIllustration(n){
 const svg=scaleSvg("0 0 280 280");svg.classList.add("scale-category-art");
 const part=(tag,attrs,parent=svg)=>scalePart(parent,tag,attrs);
 const path=(d,attrs={},parent=svg)=>part("path",{d,...attrs},parent);
 const line=(d,stroke,w,parent=svg,extra={})=>path(d,{stroke,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none",...extra},parent);
 const ellipse=(cx,cy,rx,ry,attrs,parent=svg)=>part("ellipse",{cx,cy,rx,ry,...attrs},parent);
 const rect=(x,y,width,height,rx,attrs,parent=svg)=>part("rect",{x,y,width,height,rx,...attrs},parent);
 const color=severity(n),id="idc-pain-"+(++painIllustrationSerial),defs=part("defs",{}),grad=part("linearGradient",{id,x1:"0%",y1:"0%",x2:"100%",y2:"100%"},defs);part("stop",{offset:"0%","stop-color":"#ffffff"},grad);part("stop",{offset:"100%","stop-color":"#cad5df"},grad);const ceramic="url(#"+id+")";
 ellipse(145,260,104,12,{fill:"currentColor",opacity:.055});
 if(n>=5)ellipse(146,135,65+(n-5)*7,76+(n-5)*5,{fill:color,opacity:.035+(n-5)*.015});
 if(n>=8){line("M66 54l-14 -16 M49 80l-22 -8 M220 55l15 -17 M234 80l20 -8",color,2.5,svg,{opacity:.7});if(n>=9)line("M42 113l-10 9 10 8 -11 10 M242 110l10 9 -10 8 11 10",color,2.5)}
 rect(34,106,62,90,10,{fill:ceramic,stroke:"#9eacb9","stroke-width":1.8});rect(30,102,70,14,5,{fill:"#edf2f6",stroke:"#aab7c2","stroke-width":1.5});rect(76,124,12,6,3,{fill:"#9ca9b5"});
 path("M67 184 H198 Q200 214 169 228 L165 250 H85 Q77 239 97 226 Q71 213 67 184Z",{fill:ceramic,stroke:"#a2afbb","stroke-width":2});rect(60,177,144,14,7,{fill:"#f8fafc",stroke:"#aab6c2","stroke-width":1.6});line("M100 236 Q125 244 157 237","#f8fafc",4);
 line("M114 172 L175 193 L175 235 M142 173 L211 192 L211 234","#63788f",24);line("M175 238h20 M211 238h20","#394a5d",15);
 const g=part("g",{transform:"rotate("+[0,0,3,7,12,17,23,29,36,43,51][n]+" 130 175)"});
 const l=(d,c,w,extra={})=>line(d,c,w,g,extra),e=(x,y,rx,ry,a)=>ellipse(x,y,rx,ry,a,g),p=(d,a)=>path(d,a,g);
 const skin="#efc8aa",shirt="#91a9bf",eye="#4a403a",brow="#796052",mouth="#805849";
 rect(94,99,72,86,28,{fill:shirt,stroke:"#6d849a","stroke-width":1.8},g);l("M114 110q15 16 31 0","#d4e0ea",3);rect(119,82,22,26,8,{fill:"#dbb397"},g);e(87,60,8,12,{fill:"#ecc4a9",stroke:"#c49d84"});e(173,60,8,12,{fill:"#ecc4a9",stroke:"#c49d84"});rect(87,18,86,84,38,{fill:skin,stroke:"#c49d84","stroke-width":1.8},g);
 if(n>=4){e(100,69,12,8,{fill:"#d78c81",opacity:.1+n*.035});e(160,69,12,8,{fill:"#d78c81",opacity:.1+n*.035})}
 if(n<=2){e(113,59,3.5,4.5,{fill:eye});e(147,59,3.5,4.5,{fill:eye});l(n===2?"M105 48l15 3 M140 51l15 -3":"M106 48q7 -3 14 0 M140 48q7 -3 14 0",brow,2.4)}
 else if(n<=5){l("M104 48l17 6 M139 54l17 -6",brow,2.8);l("M106 61q7 -4 14 0 M140 61q7 -4 14 0",eye,2.6)}
 else{l("M102 47l19 8 M139 55l19 -8",brow,3);l("M104 57l16 9 -15 5 M156 57l-16 9 15 5",eye,3)}
 l("M130 63l-4 9q4 4 9 0","#c29377",1.8);
 if(n===0)p("M115 80 Q130 94 145 80",{fill:"#fff5ec",stroke:mouth,"stroke-width":2});
 else if(n===1)l("M121 82q9 5 18 0",mouth,2.5);
 else if(n===2)l("M122 82h16",mouth,2.5);
 else if(n<=4)l("M119 86q11 -9 22 0",mouth,2.5);
 else if(n<=7){rect(118,78,24,13,5,{fill:"#fff5ec",stroke:mouth,"stroke-width":2},g);l("M118 84h24",mouth,1.2)}
 else{e(130,84,9+(n-8)*1.5,7+(n-8)*2.5,{fill:mouth});e(130,90,6,3,{fill:"#d69c92"})}
 if(n>=2){const h=part("g",{opacity:.15+n*.035},g);part("circle",{cx:132,cy:151,r:12+n*1.6,fill:color,opacity:.25},h);part("circle",{cx:132,cy:151,r:8+n*.8,fill:"none",stroke:color,"stroke-width":2},h)}
 const hand=(x,y,rx=10,ry=10,extra={})=>e(x,y,rx,ry,{fill:skin,stroke:"#c49d84","stroke-width":.8,...extra});
 if(n<=1){l("M102 121Q89 145 116 167 M159 121Q180 142 175 168",shirt,18);hand(116,167);hand(175,168)}
 else if(n<=4){l("M102 121Q85 146 117 151 M159 121Q180 143 175 167",shirt,18);hand(122,151,13,9);hand(175,167)}
 else if(n<=6){l("M102 121Q83 144 121 152 M159 121Q176 147 140 156",shirt,18);hand(123,152,14,9,{transform:"rotate(15 123 152)"});hand(139,156,14,9,{transform:"rotate(-15 139 156)"})}
 else if(n<=8){l("M102 121Q82 145 122 152 M159 121Q160 146 181 174",shirt,18);hand(123,152,14,9);hand(181,174,12,9)}
 else if(n===9){l("M102 121Q74 102 101 68 M159 121Q170 142 140 154",shirt,18);hand(101,68,10,15);hand(139,154,15,9)}
 else{l("M102 121Q81 100 97 58 M159 121Q184 98 163 58",shirt,18);hand(97,58,11,16);hand(163,58,11,16)}
 if(n>=4)l("M146 130l-8 12 10 -2 -9 15",color,3);
 if(n>=7){const h=part("g",{fill:"#78b8da",stroke:"#589bbb","stroke-width":.7},g);path("M166 42q-10 14 0 18q10 -4 0 -18Z",{},h);if(n>=8)path("M92 37q-8 12 0 15q8 -3 0 -15Z",{},h);if(n>=9)path("M177 66q-8 12 0 15q8 -3 0 -15Z",{},h)}
 if(n===0)line("M58 44v18 M49 53h18 M209 32v18 M200 41h18 M220 121v14 M213 128h14","#48a98b",2.5);
 if(n>=3&&n<=6){line("M193 124l-10 10 9 5 -10 10",color,2.6);if(n>=5)line("M79 138l-10 10 9 5 -10 9",color,2.6)}
 if(n>=7)line("M54 193l-10 5 M53 205l-13 6 M213 177l13 6 M216 190l14 7",color,3);
 if(n===10){const h=part("g",{transform:"translate(239 31)"});path("M0 -16 17 14 H-17Z",{fill:"#98265c"},h);line("M0 -7v10","#ffffff",3,h);part("circle",{cy:8,r:1.7,fill:"#ffffff"},h)}
 return svg;
}
