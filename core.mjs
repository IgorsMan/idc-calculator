export const APP_VERSION="1.9",DB_VERSION=1;
export const IDS=["GRA","LIQ","SAS","STA","PUZ","ESP","RUM","URG","SOF"];
export const PHENOTYPES=["shredded","urination","flatwhite","ghost","birth","concrete","sniper","mural","betrayal","silentkiller","firecracker","nutella","meteor","zen","trojan","apocalypse","eruption","hygiene","chemical","pain","timer","concert","torpedo","mixed"];
export const canonical=v=>JSON.stringify(v===undefined?null:sort(v));
function sort(v){if(Array.isArray(v))return v.map(sort);if(v&&typeof v==="object")return Object.fromEntries(Object.keys(v).sort().map(k=>[k,sort(v[k])]));return v}
const str=v=>typeof v==="string"&&v.trim().length>0&&v.length<=2000;
const int=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const list=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(str);
const obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
export const scoreArray=s=>Array.isArray(s)&&s.length===9&&s.every(v=>int(v,0,10));
export const calculate=(c,s)=>c.categories.reduce((a,x,i)=>a+x.weight*s[i],0);
export const validDate=v=>typeof v==="string"&&v.length<=64&&Number.isFinite(Date.parse(v));
export function safeConfig(c){if(!obj(c)||!str(c.name)||!str(c.description)||typeof c.version!=="string"||!/^\d{1,4}\.\d{1,4}(?:\.\d{1,4})?$/.test(c.version)||!Array.isArray(c.categories)||c.categories.length!==9||new Set(c.categories.map(x=>x?.id)).size!==9||!c.categories.every(x=>obj(x)&&IDS.includes(x.id)&&str(x.name)&&str(x.description)&&int(x.weight,0,100)&&list(x.criteria,11)&&((x.titles===undefined&&x.details===undefined)||(list(x.titles,11)&&list(x.details,11))))||c.categories.reduce((a,x)=>a+x.weight,0)!==100||!list(c.classes,11))return false;
 if(c.phenotypes===undefined)return true;
 const bound=o=>o===undefined||(obj(o)&&Object.entries(o).every(([k,v])=>IDS.includes(k)&&int(v,0,10)));
 return Array.isArray(c.phenotypes)&&c.phenotypes.length>0&&c.phenotypes.length<=24&&new Set(c.phenotypes.map(p=>p?.id)).size===c.phenotypes.length&&c.phenotypes.some(p=>p?.id==="mixed")&&c.phenotypes.every(p=>obj(p)&&PHENOTYPES.includes(p.id)&&str(p.name)&&str(p.description)&&str(p.rule)&&typeof p.color==="string"&&/^#[a-f0-9]{6}$/i.test(p.color)&&Array.isArray(p.any)&&p.any.length>0&&p.any.length<=20&&p.any.every(a=>obj(a)&&Object.keys(a).every(k=>["min","max","count","total"].includes(k))&&(p.id==="mixed"||Object.keys(a).length>0)&&bound(a.min)&&bound(a.max)&&(a.total===undefined||int(a.total,0,1000))&&(a.count===undefined||(obj(a.count)&&int(a.count.min,0,10)&&int(a.count.atLeast,1,9)))));
}
export function eventValid(e){return obj(e)&&safeConfig(e.config)&&scoreArray(e.scores)&&validDate(e.date)&&e.total===calculate(e.config,e.scores)}
export function fingerprint(e){return canonical([e.date,e.scores,e.config])}
export function protocolBody(c){const {version,...rest}=c;return rest}
export function compatible(a,b){return canonical([a.categories,a.classes])===canonical([b.categories,b.classes])}
export async function digest(v){const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(v));return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,"0")).join("")}
export function normalizeNickname(s){if(typeof s!=="string")return "";return Array.from(s.normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,"").trim()).slice(0,40).join("")}
export async function prepareEvent(e,{legacyIndex=null}={}){if(!eventValid(e))throw Error("Evento non valido");const body=protocolBody(e.config),protocolId=await digest(canonical(body));const id=typeof e.id==="string"&&e.id.trim()&&e.id.length<=200?e.id:legacyIndex===null?crypto.randomUUID():"legacy-"+await digest(fingerprint(e)+":"+legacyIndex);return {protocol:{id:protocolId,body},record:{id,schemaVersion:2,protocolId,version:e.config.version,appVersion:e.appVersion||null,date:e.date,scores:[...e.scores],total:e.total}}}
export function hydrateEvent(record,protocol){if(!protocol)throw Error("Protocollo mancante");const e={id:record.id,schemaVersion:1,appVersion:record.appVersion,date:record.date,config:{...protocol.body,version:record.version},scores:record.scores,total:record.total};if(!eventValid(e))throw Error("Record non valido");return e}
export function mergeBackup(raw,existing){if(!obj(raw)||raw.format!=="IDC-backup"||raw.schemaVersion!==1||!Array.isArray(raw.events)||raw.events.length>10000)throw Error("Formato backup non supportato.");const result=[...existing],ids=new Map(existing.map(e=>[e.id,fingerprint(e)])),fingerprints=new Set(existing.map(fingerprint));let added=0,duplicates=0,corrected=0;
 for(const e of raw.events){if(!obj(e)||!safeConfig(e.config)||!scoreArray(e.scores)||!validDate(e.date)||typeof e.id!=="string"||!e.id.trim()||e.id.length>200||(e.schemaVersion!==undefined&&e.schemaVersion!==1))throw Error("Evento non valido nel backup. Nessun dato importato.");const fp=fingerprint(e);if(ids.has(e.id)&&ids.get(e.id)!==fp)throw Error("Conflitto tra identificativi. Nessun dato importato.");if(ids.has(e.id)||fingerprints.has(fp)){duplicates++;continue}const total=calculate(e.config,e.scores);if(total!==e.total)corrected++;const clean={id:e.id,schemaVersion:1,date:e.date,config:JSON.parse(JSON.stringify(e.config)),scores:[...e.scores],total,appVersion:typeof e.appVersion==="string"?e.appVersion:null};result.push(clean);ids.set(e.id,fp);fingerprints.add(fp);added++}
 result.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));return {events:result,added,duplicates,corrected}}
