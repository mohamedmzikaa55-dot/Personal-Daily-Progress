(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();const ct="second-mind.json",Ke="daily-report.json",yn="second-mind-corrupt",ni="daily-report-fs",Nt="kv",ba=["dataDir","backupDir"];function Vt(){return typeof window<"u"&&typeof window.showDirectoryPicker=="function"&&typeof indexedDB<"u"}function ii(){return window.showDirectoryPicker({id:"second-mind-data",mode:"readwrite"})}function si(t){return!t||typeof t.queryPermission!="function"?Promise.resolve("granted"):t.queryPermission({mode:"readwrite"}).then(e=>["granted","denied","prompt"].includes(e)?e:"prompt",()=>"prompt")}function Ra(t){return!t||typeof t.requestPermission!="function"?Promise.resolve("granted"):t.requestPermission({mode:"readwrite"}).then(e=>["granted","denied","prompt"].includes(e)?e:"prompt",()=>"prompt")}function ya(){return new Promise((t,e)=>{if(typeof indexedDB>"u"){e(new Error("no-indexeddb"));return}const a=indexedDB.open(ni,1);a.onupgradeneeded=()=>{try{a.result.createObjectStore(Nt)}catch{}},a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)})}function oi(t){return ya().then(e=>new Promise((a,i)=>{const n=e.transaction(Nt,"readonly").objectStore(Nt).get(t);n.onsuccess=()=>a(n.result),n.onerror=()=>i(n.error)}))}function ri(t,e){return ya().then(a=>new Promise((i,n)=>{const s=a.transaction(Nt,"readwrite");s.objectStore(Nt).put(e,t),s.oncomplete=()=>i(),s.onerror=()=>n(s.error),s.onabort=()=>n(s.error)}))}function di(t){return ya().then(e=>new Promise((a,i)=>{const n=e.transaction(Nt,"readwrite");n.objectStore(Nt).delete(t),n.oncomplete=()=>a(),n.onerror=()=>i(n.error),n.onabort=()=>i(n.error)}))}async function li(){for(const t of ba)try{const e=await oi(t);if(e)return e}catch{}return null}async function ci(t){await ri(ba[0],t)}async function ui(){await Promise.all(ba.map(t=>di(t).catch(()=>{})))}async function ta(t,e){if(!t)return{missing:!0,raw:"",modified:0,error:"no-folder"};try{const i=await(await t.getFileHandle(e)).getFile();return{missing:!1,raw:await i.text(),modified:Number(i.lastModified)||0,error:""}}catch(a){return a&&(a.name==="NotFoundError"||a.name==="TypeMismatchError")?{missing:!0,raw:"",modified:0,error:""}:{missing:!1,raw:"",modified:0,error:String(a&&a.message||a)}}}async function pi(t){const e=await ta(t,ct);if(!e.missing)return{...e,name:ct};const a=await ta(t,Ke);return!a.missing&&!a.error?{...a,name:Ke}:{...e,name:ct}}async function va(t,e,a){if(!t)return{ok:!1,denied:!1,error:"no-folder"};try{const n=await(await t.getFileHandle(e,{create:!0})).createWritable();return await n.write(a),await n.close(),{ok:!0,denied:!1,error:""}}catch(i){return{ok:!1,denied:!!(i&&(i.name==="NotAllowedError"||i.name==="SecurityError")),error:String(i&&i.message||i)}}}function fi(t,e){return va(t,`${yn}-${Date.now()}.json`,e)}async function gi(t){const e=[];if(!t||typeof t.values!="function")return e;try{for await(const a of t.values())if(!(!a||a.kind!=="file"||!/\.json$/i.test(a.name)))try{const i=await a.getFile();e.push({name:a.name,modified:Number(i.lastModified)||0})}catch{}}catch{return e}return e}function mi(t){const e=String(t||"");return!(!/\.json$/i.test(e)||e===ct||e===Ke||e.startsWith(yn))}function hi(){return typeof navigator<"u"&&navigator.storage&&typeof navigator.storage.getDirectory=="function"}let ue=null,ja=!1;async function ka(){if(ja)return ue;if(ja=!0,!hi())return null;try{ue=await navigator.storage.getDirectory()}catch{ue=null}return ue}async function bi(t,e){const a=await ka();if(!a)return{ok:!1,error:"unsupported"};try{const n=await(await a.getFileHandle(t,{create:!0})).createWritable();return await n.write(e),await n.close(),{ok:!0,error:""}}catch(i){return{ok:!1,error:String(i&&i.message||i)}}}async function yi(t){const e=await ka();if(!e)return{missing:!0,raw:"",modified:0,error:"unsupported"};try{const i=await(await e.getFileHandle(t)).getFile();return{missing:!1,raw:await i.text(),modified:Number(i.lastModified)||0,error:""}}catch(a){return a&&(a.name==="NotFoundError"||a.name==="TypeMismatchError")?{missing:!0,raw:"",modified:0,error:""}:{missing:!1,raw:"",modified:0,error:String(a&&a.message||a)}}}const vi={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},ki="https://www.googleapis.com/auth/drive.appdata",vn="https://www.googleapis.com/drive/v3/files",Oa="https://www.googleapis.com/upload/drive/v3/files",ea="second-mind-drive-client-id",$a="second-mind-drive-token",aa="second-mind-drive-off",$i="https://accounts.google.com/gsi/client",kn=60*1e3;function wa(t){try{return typeof localStorage>"u"?null:localStorage.getItem(t)}catch{return null}}function Sa(t,e){try{if(typeof localStorage>"u")return;localStorage.setItem(t,e)}catch{}}function Aa(t){try{if(typeof localStorage>"u")return;localStorage.removeItem(t)}catch{}}function qe(){const t=wa(ea);if(t&&t.trim())return t.trim();try{const e=vi&&void 0;e&&String(e).trim()}catch{}return""}function wi(t){const e=String(t||"").trim();return e?Sa(ea,e):Aa(ea),me=null,qe()}function At(){return!!qe()}function Ba(){return wa(aa)==="1"}function pe(t){t?Sa(aa,"1"):Aa(aa)}function $n(){const t=wa($a);if(!t)return null;try{const e=JSON.parse(t);return!e||typeof e.access_token!="string"?null:e}catch{return null}}function Si(t){const e=Number(t&&t.expires_in)||3600,a={access_token:String(t.access_token),expires_at:Date.now()+e*1e3};return Sa($a,JSON.stringify(a)),a}function Ga(){const t=$n();return!!(t&&t.expires_at-kn>Date.now())}function wn(){Aa($a)}let fe=null;function Ai(){if(typeof window>"u")return Promise.reject(new Error("no-window"));const t=window.google&&window.google.accounts&&window.google.accounts.oauth2;return t&&typeof t.initTokenClient=="function"?Promise.resolve(t):typeof document>"u"?Promise.reject(new Error("no-document")):fe||(fe=new Promise((e,a)=>{const i=document.createElement("script");i.src=$i,i.async=!0,i.onload=()=>{const n=window.google&&window.google.accounts&&window.google.accounts.oauth2;n&&typeof n.initTokenClient=="function"?e(n):a(new Error("gis-unavailable"))},i.onerror=()=>a(new Error("gis-load-failed")),document.head.appendChild(i)}),fe)}let me=null,_a="",Tt=null;function xi(){const t=qe();if(!t)return null;if(me&&_a===t)return me;let e=null;try{e=window.google.accounts.oauth2.initTokenClient({client_id:t,scope:ki,callback:a=>{const i=Tt;Tt=null,i&&(a&&a.access_token?(Si(a),i.resolve(a)):i.reject(new Error(a&&a.error||"access_denied")))},error_callback:a=>{const i=Tt;Tt=null,i&&i.reject(new Error(a&&a.type||"popup-closed"))}})}catch{return null}return!e||typeof e.requestAccessToken!="function"?null:(me=e,_a=t,e)}function na(t){return Ai().then(()=>new Promise((e,a)=>{let i=null;try{i=xi()}catch(n){a(n);return}if(!i){a(new Error(At()?"gis-unavailable":"no-client-id"));return}if(Tt){a(new Error("busy"));return}Tt={resolve:e,reject:a};try{i.requestAccessToken({prompt:t||""})}catch(n){Tt=null,a(n)}}))}async function qa(){const t=$n();return t&&t.expires_at-kn>Date.now()?t.access_token:(await na("")).access_token}async function Ti(){if(!At())throw new Error("no-client-id");try{await na("")}catch(t){if(!Sn(t))throw t;await na("consent")}return{ok:!0}}function Sn(t){const e=String(t&&t.message||t||"");return e.includes("no-client-id")||e.includes("interaction_required")||e.includes("popup_closed")||e.includes("popup-closed")||e.includes("access_denied")||e.includes("login_required")||e.includes("gis-unavailable")}async function De(t,e){const a=await qa(),i=await fetch(t,{...e,headers:{...e&&e.headers,Authorization:`Bearer ${a}`}});if(i.status===401){wn();const n=await qa();return fetch(t,{...e,headers:{...e&&e.headers,Authorization:`Bearer ${n}`}})}return i}async function An(){const t=`name='${ct}' and 'appDataFolder' in parents`,e=`${vn}?q=${encodeURIComponent(t)}&spaces=appDataFolder&pageSize=1&fields=files(id,name,modifiedTime)`,a=await De(e,{method:"GET"});if(!a.ok)throw new Error(`drive-list-${a.status}`);const i=await a.json().catch(()=>({})),n=i&&Array.isArray(i.files)?i.files[0]:null;return n?{id:String(n.id),modified:Date.parse(n.modifiedTime)||0}:null}async function Di(){const t=await An();if(!t)return{missing:!0,raw:"",modified:0};const e=await De(`${vn}/${t.id}?alt=media`,{method:"GET"});if(!e.ok)throw new Error(`drive-read-${e.status}`);return{missing:!1,raw:await e.text(),modified:t.modified||Date.now()}}async function Ci(t){const e=await An();if(e){const o=await De(`${Oa}/${e.id}?uploadType=media`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:String(t)});if(!o.ok)throw new Error(`drive-write-${o.status}`);const l=await o.json().catch(()=>({}));return{ok:!0,id:e.id,modified:Date.parse(l.modifiedTime)||Date.now()}}const a=`secondmind${Date.now().toString(36)}`,i=JSON.stringify({name:ct,parents:["appDataFolder"]}),n=[`--${a}`,"Content-Type: application/json; charset=UTF-8","",i,`--${a}`,"Content-Type: application/json; charset=UTF-8","",String(t),`--${a}--`,""].join(`\r
`),s=await De(`${Oa}?uploadType=multipart`,{method:"POST",headers:{"Content-Type":`multipart/related; boundary=${a}`},body:n});if(!s.ok)throw new Error(`drive-create-${s.status}`);const r=await s.json().catch(()=>({}));return{ok:!0,id:String(r.id||""),modified:Date.parse(r.modifiedTime)||Date.now()}}const xa=Sn,xn="daily-report-v2",Tn="daily-report-v2-meta",se=[{id:"mentally",label:"Mentally"},{id:"psychology",label:"Psychology"},{id:"physically",label:"Physically"},{id:"spiritually",label:"Spiritually"},{id:"socially",label:"Socially"}];se.map(t=>t.id);const Dn={lockTime:"21:00",autoLock:!0,showConscious:!0,habitSort:"default",taskSort:"default",theme:"dark",habitOrder:[],pinnedTaskOrder:[],habitView:"compact",taskView:"compact",habitSectionCollapsed:!1,taskSectionCollapsed:!1,weekStart:1};function ia(t){const e=Number(t);return Number.isInteger(e)&&e>=0&&e<=6?e:1}function Ce(t){return t==="full"?"full":"compact"}const oe=[{id:"iron",label:"Iron",medal:"🥉",rank:1},{id:"bronze",label:"Bronze",medal:"🥉",rank:2},{id:"silver",label:"Silver",medal:"🥈",rank:3},{id:"gold",label:"Gold",medal:"🥇",rank:4}],Cn=[{id:"habit-streak",label:"Habit streak"},{id:"task-streak",label:"Pinned task streak"},{id:"perfect-days",label:"Perfect days (100%)"},{id:"task-list",label:"List of tasks goal"}];function Wa(t){var e;return((e=oe.find(a=>a.id===t))==null?void 0:e.rank)||0}function Pe(t){var e;return((e=oe.find(a=>a.id===t))==null?void 0:e.medal)||"🏅"}function Pn(t){var e;return((e=oe.find(a=>a.id===t))==null?void 0:e.label)||t||"Badge"}function L(t){const e=Array.isArray(t)?t:String(t||"").split(","),a=[];return e.forEach(i=>{const n=String(i||"").trim().slice(0,20);n&&!a.some(s=>s.toLowerCase()===n.toLowerCase())&&a.push(n),a.length>=10}),a.slice(0,10)}function ze(t,e){const a=[...t];return e==="points"?a.sort((i,n)=>(Number(n.points)||0)-(Number(i.points)||0)):e==="category"?a.sort((i,n)=>mt(M(i.category)).localeCompare(mt(M(n.category)))):e==="tags"&&a.sort((i,n)=>(i.tags&&i.tags[0]||"~~~").localeCompare(n.tags&&n.tags[0]||"~~~")),a}const Dt=[{value:1,label:"Mon"},{value:2,label:"Tue"},{value:3,label:"Wed"},{value:4,label:"Thu"},{value:5,label:"Fri"},{value:6,label:"Sat"},{value:0,label:"Sun"}];function R(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${i}`}function Ta(){return{habits:{},habitRatings:{},habitMissed:{},habitForwarded:{},tasks:[],note:"",locked:!1,lockOverride:null,submittedAt:null,lockedHabits:null,skippedPins:[]}}var Y=[],ut={};function Pi(t){const e=ut[t.id];return e?{...t,color:e.color||t.color,goals:e.goals!==void 0?e.goals:t.goals}:t}function pt(){return[...se.map(Pi),...Y]}function M(t){return pt().map(a=>a.id).includes(t)?t:"mentally"}function mt(t){var e;return((e=pt().find(a=>a.id===t))==null?void 0:e.label)||"Mentally"}const he=7e5;function J(t){const e=String(t||"");return e.startsWith("data:image/")?e.length>he?"":e:""}function Ua(t){const e=Math.max(0,Math.min(5,Number(t.rating)||0)),a=n=>/^\d{4}-\d{2}-\d{2}$/.test(String(n||""))?String(n):"",i=n=>Array.isArray(n)?n.filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,50):[];return{...t,description:t.description||"",category:M(t.category),tags:L(t.tags),rating:e,done:!!t.done,missed:!!t.missed,forwardedFrom:a(t.forwardedFrom),forwardedHabitId:String(t.forwardedHabitId||""),forwardedTo:i(t.forwardedTo),image:J(t.image)}}function K(t){const e=Number(t);return!Number.isFinite(e)||e<0?0:Math.min(100,Math.round(e))}function Da(t){return t==="degree"?"degree":"count"}function be(t,e){if(t==null||t==="")return null;if(Da(e)==="degree")return String(t).trim().slice(0,40)||null;const a=Number(t);return!Number.isFinite(a)||a<=0?null:Math.min(9999,Math.round(a))}function Ei(t){if(!t||typeof t!="object")return null;const e=et(t.from);if(!e)return null;const a=Da(t.type);return{from:e,type:a,value:be(t.value!=null?t.value:t.text,a)}}function kt(t){if(!Array.isArray(t))return[];const e=new Map;return t.forEach(a=>{const i=Ei(a);i&&e.set(i.from,i)}),[...e.values()].sort((a,i)=>a.from<i.from?-1:1).slice(-1e3)}function Li(t,e){const a=kt(t&&t.upgradeHistory),i=et(e)||R();let n=null;for(const s of a){if(s.from>i)break;n=s.value==null?null:s}return n}function za(t,e,a){const i=et(a)||R();let n;e&&typeof e=="object"?n={from:i,type:Da(e.type),value:be(e.value!=null?e.value:e.text,e.type)}:typeof e=="string"&&e.trim()&&Number.isNaN(Number(e))?n={from:i,type:"degree",value:be(e,"degree")}:n={from:i,type:"count",value:be(e,"count")};const s=kt(t&&t.upgradeHistory).filter(r=>r.from!==i);return s.push(n),kt(s)}function Ca(t){const e=Number(t);return!Number.isFinite(e)||e<=0?null:Math.max(1,Math.min(100,Math.round(e)))}function $t(t){if(!Array.isArray(t))return[];const e=new Map;return t.forEach(a=>{if(!a||typeof a!="object")return;const i=et(a.from),n=Ca(a.value!=null?a.value:a.points);!i||n==null||e.set(i,{from:i,value:n})}),[...e.values()].sort((a,i)=>a.from<i.from?-1:1).slice(-1e3)}function ot(t,e){const a=Ca(t&&t.points)||10,i=$t(t&&t.pointsHistory);if(!i.length)return a;const n=et(e)||R();let s=null;for(const r of i){if(r.from>n)break;s=r.value}return s??a}function Ni(t,e,a){const i=et(a)||R(),n=Ca(e);if(n==null)return $t(t&&t.pointsHistory);const s=$t(t&&t.pointsHistory).filter(r=>r.from!==i);return s.length||s.push({from:et(t&&t.startFrom)||"1970-01-01",value:ot(t,i)}),s.push({from:i,value:n}),$t(s)}function et(t){const e=String(t??"").slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(e)?e:""}function re(t,e){const a=et(t&&t.startFrom);return a?String(e)>=a:!0}function Pa(t,e,a){return{id:String(t.id||""),name:String(t.name||"").slice(0,80),description:String(t.description||"").slice(0,2e3),points:a?ot(t,a):Number(t.points)||0,pointsHistory:$t(t.pointsHistory),icon:t.icon||"star",category:M(t.category),consciousPoints:K(t.consciousPoints),upgradeHistory:kt(t.upgradeHistory),tags:L(t.tags),pin:U(t.pin),startFrom:et(t.startFrom),archivedAt:e||t.archivedAt||null}}function En(t,e,a){const i=/^\d{4}-\d{2}-\d{2}$/.test(String(a||""))?String(a):"",n=/^\d{4}-\d{2}-\d{2}$/.test(String(t&&t.forwardedFrom||""))?String(t.forwardedFrom):i;return{id:String(t.id||""),title:String(t.title||"Task").slice(0,120),points:Number(t.points)||0,description:String(t.description||"").slice(0,500),category:M(t.category),tags:L(t.tags),image:J(t.image),fromDate:i,originDate:n,archivedAt:e||t.archivedAt||null,sourcePinId:String(t.sourcePinId||"")}}function Mi(t){return Array.isArray(t)?t.filter(e=>e&&typeof e=="object"&&e.id).map(e=>En(e,e.archivedAt||null,e.fromDate)).filter(e=>e.id.length<=80).slice(0,500):[]}function U(t){if(!t||!t.mode)return null;const e=(n,s,r)=>Array.isArray(n)?n.map(Number).filter(o=>Number.isFinite(o)&&o>=s&&o<=r):[],a=n=>Array.isArray(n)?n.filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,365):[],i=n=>Array.isArray(n)?n.filter(s=>/^\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,366):[];return{mode:["forever","until","weekly","monthly","yearly","custom"].includes(t.mode)?t.mode:"forever",until:t.until||"",weekdays:e(t.weekdays,0,6),monthDays:e(t.monthDays,1,31),yearDays:i(t.yearDays),customDates:a(t.customDates),exceptDates:a(t.exceptDates||t.exceptions)}}function Hi(t,e){const a=`${t} ${e}`.toLowerCase();return a.includes("read")||a.includes("study")||a.includes("learn")?"mentally":a.includes("meditat")||a.includes("pray")||a.includes("journal")?"spiritually":a.includes("mood")||a.includes("calm")||a.includes("therapy")?"psychology":a.includes("friend")||a.includes("family")||a.includes("social")||a.includes("call")||a.includes("visit")?"socially":"physically"}function Ii(t){if(!Array.isArray(t))return[];const e=[];return t.forEach(a=>{if(!a||typeof a!="object")return;const i=String(a.title||a.text||"").trim().slice(0,120);i&&e.push({id:String(a.id||it("gt")),title:i,done:!!a.done,doneAt:a.doneAt||null,checked:Array.isArray(a.checked)?[...new Set(a.checked.map(String).filter(n=>n.length<=24))].slice(0,64):[]})}),e.slice(0,100)}function sa(t){const e=Cn.some(n=>n.id===t.kind)?t.kind:"habit-streak",a=e==="task-list",i=a?Ii(t.tasks):[];return{id:String(t.id||`g${Date.now()}`),title:String(t.title||"").trim().slice(0,60)||"My goal",kind:e,targetId:String(t.targetId||""),targetDays:Math.max(1,Math.min(365,Number(t.targetDays)||7)),tier:oe.some(n=>n.id===t.tier)?t.tier:"bronze",rewardTitle:String(t.rewardTitle||"").trim().slice(0,60)||"Reward",createdAt:t.createdAt||new Date().toISOString(),tasks:i,locked:a?!!t.locked:!1,terminated:a?!!t.terminated:!1}}function Fi(t){if(!Array.isArray(t))return[];const e=new Set(se.map(i=>i.id)),a=[];return t.forEach(i=>{if(!i||typeof i!="object")return;const n=String(i.id||"").trim().slice(0,40),s=String(i.label||"").trim().slice(0,30);!n||!s||e.has(n.toLowerCase())||(e.add(n.toLowerCase()),a.push({id:n,label:s,color:String(i.color||"").slice(0,20),goals:String(i.goals||"").slice(0,1e3)}))}),a.slice(0,20)}function Ri(t){const e=t&&typeof t=="object"?t:{},a={};return se.forEach(i=>{const n=e[i.id];if(!n||typeof n!="object")return;const s=String(n.color||"").trim().slice(0,20),r=n.goals===void 0?void 0:String(n.goals||"").slice(0,1e3);!s&&r===void 0||(a[i.id]={},s&&(a[i.id].color=s),r!==void 0&&(a[i.id].goals=r))}),a}const oa={name:80,wantToBe:1e3,vision:1e3,values:1e3,ideas:4e3},ra=["short","medium","long"],Qt={short:["1 Week","2 Weeks","3 Weeks","4 Weeks"],medium:["1 Month","2 Months","3 Months"],long:["1 Year","2 Years","3 Years","5 Years","10+ Years"]};function Q(t){return`${t||"id"}${Date.now().toString(36)}${Math.floor(Math.random()*9999)}`}function ji(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string")return{id:Q("w"),text:e.trim().slice(0,120)};if(!e||typeof e!="object")return null;const a=String(e.text||e.label||e.name||"").trim().slice(0,120);return a?{id:String(e.id||Q("w")),text:a}:null}).filter(Boolean).slice(0,50):[]}function Oi(t){return typeof t=="string"?t.split(`
`).map(e=>e.trim().replace(/^[-•*]\s+/,"")).filter(Boolean).slice(0,20).map(e=>({id:Q("a"),title:e.slice(0,60),description:""})):Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const i=e.trim().slice(0,60);return i?{id:Q("a"),title:i,description:""}:null}if(!e||typeof e!="object")return null;const a=String(e.title||e.name||"").trim().slice(0,60);return a?{id:String(e.id||Q("a")),title:a,description:String(e.description||"").slice(0,1e3)}:null}).filter(Boolean).slice(0,20):[]}function Bi(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const r=e.trim().slice(0,200);return r?{id:Q("g"),text:r,term:"short",duration:"1 Week",createdAt:new Date().toISOString()}:null}if(!e||typeof e!="object")return null;const a=String(e.text||e.title||"").trim().slice(0,200);if(!a)return null;const i=ra.includes(e.term)?e.term:"short",n=Qt[i],s=n.includes(e.duration)?e.duration:n[0];return{id:String(e.id||Q("g")),text:a,term:i,duration:s,createdAt:e.createdAt||new Date().toISOString()}}).filter(Boolean).slice(0,100):[]}function Gi(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const i=e.trim().slice(0,500);return i?{id:Q("q"),text:i,author:"",fav:!1,createdAt:new Date().toISOString()}:null}if(!e||typeof e!="object")return null;const a=String(e.text||e.quote||"").trim().slice(0,500);return a?{id:String(e.id||Q("q")),text:a,author:String(e.author||"").trim().slice(0,80),fav:!!(e.fav||e.favorite),createdAt:e.createdAt||new Date().toISOString()}:null}).filter(Boolean).slice(0,200):[]}function Zt(t){const e=t&&typeof t=="object"?t:{},a={};Object.entries(oa).forEach(([n,s])=>{n==="wantToBe"&&!e.wantToBe&&e.about?a[n]=String(e.about||"").slice(0,s):a[n]=String(e[n]||"").slice(0,s)}),a.locked=!!e.locked,a.whoAmI=ji(e.whoAmI||e.whoIAm||[]),a.lifeAreas=Oi(Array.isArray(e.lifeAreas)||typeof e.lifeAreas=="string"?e.lifeAreas:[]);let i=Bi(e.pGoals||e.goalsList||e.profileGoals||[]);return i.length||[["goalsShort","short","1 Week"],["goalsMid","medium","1 Month"],["goalsLong","long","1 Year"]].forEach(([s,r,o])=>{const l=String(e[s]||"");l.trim()&&l.split(`
`).map(u=>u.trim().replace(/^[-•*]\s+/,"")).filter(Boolean).forEach(u=>{i.length>=100||i.push({id:Q("g"),text:u.slice(0,200),term:r,duration:o,createdAt:new Date().toISOString()})})}),a.pGoals=i,a.quotes=Gi(e.quotes||e.favQuotes||[]),a}function _i(t,e){const a=String(t&&t.installedAt||"");if(/^\d{4}-\d{2}-\d{2}/.test(a))return a;const i=Object.keys(e||{}).sort();return i.length?`${i[0]}T00:00:00.000`:new Date().toISOString()}function qi(t,e){if(!t)return!1;if(Ue(t,e)>0)return!0;const a=t.habitForwarded&&t.habitForwarded[e];return Array.isArray(a)&&a.length>0?!0:Array.isArray(t.tasks)&&t.tasks.some(i=>String(i&&i.forwardedHabitId||"")===String(e))}function Wi(t,e){return!t||!Array.isArray(t.lockedHabits)?!1:t.lockedHabits.some(a=>String(a&&a.id||"")===String(e))}function Ui(t,e,a){const i=String(t||"");for(const n of e){const s=a[n];if(qi(s,i)||Wi(s,i))return n}return""}function zi(t,e){const a=Object.keys(e).sort(),i=a[0]||"";return t.map(n=>{const s=et(n&&n.startFrom);return s?{...n,startFrom:s}:{...n,startFrom:Ui(n&&n.id,a,e)||i}})}function Vi(t,e){const a=Object.keys(e).sort(),i=a[0]||"",n={};return a.forEach(s=>{const r=e[s]&&e[s].tasks;Array.isArray(r)&&r.forEach(o=>{const l=String(o&&o.sourcePinId||"");!l||n[l]||(n[l]=s)})}),t.map(s=>{const r=et(s&&s.startFrom);if(r)return{...s,startFrom:r};const o=String(s&&s.id||"");return{...s,startFrom:n[o]||i}})}function Ln(t){const e=new Set,a=new Set,i=new Set;return t.filter(n=>{if(!n||typeof n!="object")return!1;const s=String(n.id||"");if(s&&e.has(s))return!1;s&&e.add(s);const r=String(n.sourcePinId||"");if(r){if(a.has(r))return!1;a.add(r)}const o=`${String(n.title||"").trim().toLowerCase()}|${Number(n.points)||0}|${String(n.category||"")}`;return i.has(o)?!1:(i.add(o),!0)})}function We(t){Y=Fi(t.customCategories||[]),ut=Ri(t.categoryOverrides);const e={};Object.entries(t.days||{}).forEach(([o,l])=>{e[o]={...Ta(),habits:l.habits||{},habitRatings:l.habitRatings||{},habitMissed:l.habitMissed||{},habitForwarded:l.habitForwarded&&typeof l.habitForwarded=="object"?l.habitForwarded:{},tasks:Ln(Array.isArray(l.tasks)?l.tasks.map(Ua):[]),note:l.note||"",locked:!!l.locked,lockOverride:l.lockOverride||(l.locked?"locked":null),submittedAt:l.submittedAt||null,lockedHabits:Array.isArray(l.lockedHabits)?l.lockedHabits:null,skippedPins:Array.isArray(l.skippedPins)?l.skippedPins.map(String).filter(u=>u.length<=60).slice(0,100):[]}});const a=zi(Array.isArray(t.habits)?t.habits:[],e).map(o=>({...o,description:String(o.description||"").slice(0,2e3),category:M(o.category||Hi(o.id,o.name)),consciousPoints:K(o.consciousPoints),upgradeHistory:kt(o.upgradeHistory),pointsHistory:$t(o.pointsHistory),tags:L(o.tags),pin:U(o.pin)})),i=(Array.isArray(t.archivedHabits)?t.archivedHabits:[]).filter(o=>o&&typeof o=="object"&&o.id).map(o=>Pa(o,o.archivedAt||null)).filter(o=>o.id.length<=60).slice(0,500),n=Vi(Array.isArray(t.pinnedTasks)?t.pinnedTasks.map(o=>({...Ua(o),pin:U(o.pin)})):[],e),s=new Map(n.map(o=>[String(o.id),o])),r=new Map;return Object.entries(e).sort(([o],[l])=>o.localeCompare(l)).forEach(([o,l])=>{l.tasks.forEach(u=>{const g=U(u.pin);if(!g)return;const v=String(u.sourcePinId||""),h=v?s.get(v):null;if(h){h.pin||(h.pin=g);return}const p=[String(u.title||"").trim().toLowerCase(),Number(u.points)||0,String(u.category||""),String(u.description||""),JSON.stringify(L(u.tags)),J(u.image),JSON.stringify(g)].join("|"),A=r.get(v||p);if(A){u.sourcePinId=A.id;return}const w=v||`legacy-pin-${String(u.id||"task").slice(0,48)}`,k={id:w,title:String(u.title||"Task").slice(0,120),points:Number(u.points)||0,description:String(u.description||"").slice(0,500),category:M(u.category),tags:L(u.tags),pin:g,startFrom:o,image:J(u.image)};n.push(k),s.set(w,k),r.set(v||p,k),u.sourcePinId=w})}),{habits:a,archivedHabits:i,archivedTasks:Mi(t.archivedTasks),customCategories:Y,categoryOverrides:ut,installedAt:_i(t,e),profile:Zt(t.profile),pinnedTasks:n,days:e,goals:Array.isArray(t.goals)?t.goals.map(sa):[],badges:Array.isArray(t.badges)?t.badges.filter(o=>o&&o.id&&o.goalId).map(o=>({id:String(o.id),goalId:String(o.goalId),title:String(o.title||""),tier:o.tier||"bronze",rewardTitle:String(o.rewardTitle||""),earnedAt:o.earnedAt||new Date().toISOString()})):[],settings:{lockTime:t.settings&&t.settings.lockTime||Dn.lockTime,autoLock:!t.settings||t.settings.autoLock!==!1,showConscious:!t.settings||t.settings.showConscious!==!1,habitSort:["default","points","category","tags","custom"].includes(t.settings&&t.settings.habitSort)?t.settings.habitSort:"default",taskSort:["default","points","category","tags","custom"].includes(t.settings&&t.settings.taskSort)?t.settings.taskSort:"default",theme:["light","dark"].includes(t.settings&&t.settings.theme)?t.settings.theme:"dark",habitView:Ce(t.settings&&t.settings.habitView||t.settings&&t.settings.homeView),taskView:Ce(t.settings&&t.settings.taskView||t.settings&&t.settings.homeView),habitSectionCollapsed:!!(t.settings&&t.settings.habitSectionCollapsed===!0),taskSectionCollapsed:!!(t.settings&&t.settings.taskSectionCollapsed===!0),weekStart:ia(t.settings&&t.settings.weekStart),habitOrder:Array.isArray(t.settings&&t.settings.habitOrder)?t.settings.habitOrder.map(String).filter(Boolean).slice(0,300):[],pinnedTaskOrder:Array.isArray(t.settings&&t.settings.pinnedTaskOrder)?t.settings.pinnedTaskOrder.map(String).filter(Boolean).slice(0,300):[]}}}function Va(){return{habits:[],archivedHabits:[],archivedTasks:[],customCategories:[],categoryOverrides:{},installedAt:new Date().toISOString(),profile:Zt({}),pinnedTasks:[],days:{},goals:[],badges:[],settings:{...Dn}}}function Yi(){try{const t=localStorage.getItem(xn)||localStorage.getItem("daily-report-v1");return t?We(JSON.parse(t)):Va()}catch{return Va()}}let c=Yi();Y=c.customCategories||[];c.customCategories=Y;ut=c.categoryOverrides||{};c.categoryOverrides=ut;function ye(){c.goals.forEach(t=>{t.kind!=="task-list"||!Array.isArray(t.tasks)||t.tasks.forEach(e=>{if(!e||!e.done||Array.isArray(e.checked)&&e.checked.length)return;const a=In(e);a&&(e.checked=a.slots.map(i=>i.key))})})}ye();let H=null,E="boot",qt=Ji(),Ea=0,rt=!1,La=0,ee=!1,tt=!1,P="off",nt="",Nn=0,Mn=0,z=null,ve=0,Ya=Promise.resolve(),ke=0,ae=0,Ct=null,$e=0,Ja=Promise.resolve();function Ji(){try{const t=JSON.parse(localStorage.getItem(Tn)||"null"),e=t&&Number(t.savedAt);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Na(t){c=t,Y=c.customCategories||[],c.customCategories=Y,ut=c.categoryOverrides||{},c.categoryOverrides=ut}function Pt(){return!!H&&E==="granted"}function Qi(){if(!Pt()&&!rt)return;const t=Date.now();$e||($e=t);const e=t-$e,a=e>=3e3?0:Math.max(400,Math.min(900,900-e));Ct&&clearTimeout(Ct),Ct=setTimeout(()=>{Ct=null,Ee().catch(()=>{})},a)}function Ee(){Ct&&(clearTimeout(Ct),Ct=null),$e=0;const t=Pt(),e=rt;if(!t&&!e||!ee)return Promise.resolve(!1);const a=ae;let i="";try{i=JSON.stringify(c)}catch{return Promise.resolve(!1)}const n=H,s=Ja.then(async()=>{let r=!0;if(t)try{const o=await va(n,ct,i);o.ok?Ea=Date.now():(r=!1,o.denied&&(E="prompt"))}catch{r=!1}return e&&((await bi(ct,i)).ok?La=Date.now():r=!1),r&&ae===a&&(ee=!1),r});return Ja=s.then(()=>{},()=>{}),s}function Xi(){return Math.max(qt,Ea,La)}function da(t){if(!tt)return;if(typeof t=="number"){z&&clearTimeout(z),z=setTimeout(()=>{z=null,Ot().catch(()=>{})},Math.max(0,t));return}const e=Date.now();ve||(ve=e);const a=e-ve,i=a>=15e3?0:Math.max(1500,Math.min(6e3,6e3-a));z&&clearTimeout(z),z=setTimeout(()=>{z=null,Ot().catch(()=>{})},i)}function Ot(){if(!tt)return Promise.resolve(!1);z&&(clearTimeout(z),z=null),ve=0;let t="";try{t=JSON.stringify(c)}catch{return Promise.resolve(!1)}const e=ae,a=Ya.then(async()=>{P="syncing";try{const i=await Ci(t);return Nn=Date.now(),P="ok",nt="",ke=0,ae!==e&&da(),!!(i&&i.ok)}catch(i){return nt=String(i&&i.message||i),xa(i)?(tt=!1,P="needs-signin"):(P="error",ke+=1,da(Math.min(6e4,5e3*ke))),!1}});return Ya=a.then(()=>{},()=>{}),a}async function Ve(){if(!tt)return{status:P};P="syncing";try{const t=await Di();if(Mn=Date.now(),t.missing)return P="ok",nt="",{status:"ok",seeded:!0,pushed:await Ot()};P="ok",nt="";const e=Xi();if(e&&t.modified<=e+2e3)return{status:"ok",pushed:!0,uploaded:await Ot()};let a=null;try{a=JSON.parse(t.raw)}catch{a=null}if(!a||d.backupKind(a)!=="ok")return{status:"ok",corrupt:!0,uploaded:await Ot()};const i=a.data&&typeof a.data=="object"&&!Array.isArray(a.data)?a.data:a;return Na(We(i)),S(),{status:"ok",replaced:!0}}catch(t){return nt=String(t&&t.message||t),xa(t)?(tt=!1,P="needs-signin"):P="error",{status:P,error:nt}}}async function Ht(){const t=Pt();if(!t&&!rt)return{status:E};const e=[];let a=!1;if(t){const s=await pi(H);if(s.error)return{status:"granted",error:s.error};if(!s.missing){let r=null;try{r=JSON.parse(s.raw)}catch{r=null}!r||d.backupKind(r)!=="ok"?(await fi(H,s.raw),a=!0):e.push({raw:s.raw,parsed:r,modified:Number(s.modified)||0})}}if(rt){const s=await yi(ct);if(!s.missing&&!s.error&&s.raw){let r=null;try{r=JSON.parse(s.raw)}catch{r=null}r&&d.backupKind(r)==="ok"&&e.push({raw:s.raw,parsed:r,modified:Number(s.modified)||0})}}const i=t?"granted":E;if(!e.length)return ee=!0,await Ee(),{status:i,seeded:!0,corrupt:a};e.sort((s,r)=>s.modified-r.modified);const n=e[e.length-1];if(!qt||n.modified>qt+2e3){const s=n.parsed.data&&typeof n.parsed.data=="object"&&!Array.isArray(n.parsed.data)?n.parsed.data:n.parsed;return Na(We(s)),S(),{status:i,replaced:!0,corrupt:a}}return ee=!0,await Ee(),{status:i,pushed:!0,corrupt:a}}let Hn=0,Ye={key:null,value:null},la=0;function Ma(){return la>0}function bt(t){la+=1;try{return t()}finally{la-=1}}function S(){Hn+=1,ae+=1,ee=!0;try{localStorage.setItem(xn,JSON.stringify(c)),qt=Date.now(),localStorage.setItem(Tn,JSON.stringify({savedAt:qt}))}catch{}Qi(),da()}let Qa=0;function it(t){return Qa+=1,`${t||"id"}${Date.now().toString(36)}${Qa.toString(36)}${Math.floor(Math.random()*1296).toString(36)}`}function Zi(t){return new Date(`${t}T00:00:00`).getDay()}function Le(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()+1),R(e)}function Yt(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()-1),R(e)}function de(t,e){if(!t)return!0;if(Array.isArray(t.exceptDates)&&t.exceptDates.includes(e)||Array.isArray(t.exceptions)&&t.exceptions.includes(e))return!1;if((Array.isArray(t.customDates)?t.customDates:[]).includes(e)||t.mode==="forever")return!0;if(t.mode==="until")return!!t.until&&e<=t.until;if(t.mode==="weekly")return Array.isArray(t.weekdays)&&t.weekdays.includes(Zi(e));if(t.mode==="monthly"){const i=Array.isArray(t.monthDays)?t.monthDays.map(Number):[];return i.length?i.includes(Number(String(e).slice(8,10))):!0}if(t.mode==="yearly"){const i=Array.isArray(t.yearDays)?t.yearDays:[];return i.length?i.includes(String(e).slice(5,10)):!0}return t.mode!=="custom"}function Bt(t){if(!t)return"Not pinned";const e=(t.exceptDates||t.exceptions||[]).length,a=e?` · ⛔ ${e} exception${e>1?"s":""}`:"",i=t.mode==="custom"?0:Array.isArray(t.customDates)?t.customDates.length:0,n=i?` +${i} custom`:"";if(t.mode==="forever")return`Pinned forever${n}${a}`;if(t.mode==="until")return`${t.until?`Pinned until ${t.until}`:"Pinned until a date"}${n}${a}`;if(t.mode==="weekly"){const s=Array.isArray(t.weekdays)?t.weekdays:[],r=Dt.filter(o=>s.includes(o.value)).map(o=>o.label);return`${r.length?`Weekly: ${r.join(", ")}`:"Weekly (no days)"}${n}${a}`}if(t.mode==="monthly"){const s=Array.isArray(t.monthDays)?t.monthDays:[];return`${s.length?`Monthly: day${s.length>1?"s":""} ${[...s].sort((r,o)=>r-o).join(", ")}`:"Monthly"}${n}${a}`}if(t.mode==="yearly"){const s=Array.isArray(t.yearDays)?t.yearDays:[];return`${s.length?`Yearly: ${[...s].sort().join(", ")}`:"Yearly"}${n}${a}`}if(t.mode==="custom"){const s=Array.isArray(t.customDates)?t.customDates:[];return`${s.length?`Custom: ${s.length} date${s.length>1?"s":""}`:"Custom dates"}${a}`}return"Pinned"}function Ki(t){if(!t)return[];const e=[],a=(n,s)=>{e.some(r=>r.key===n)||e.push({key:n,label:s})},i=n=>(Dt.find(s=>s.value===n)||{label:`Day ${n}`}).label;return t.mode==="forever"?a("daily","Every day"):t.mode==="until"?a("daily",t.until?`Daily until ${t.until}`:"Daily"):t.mode==="weekly"?[...t.weekdays||[]].sort((n,s)=>(n+6)%7-(s+6)%7).forEach(n=>a(`w${n}`,i(n))):t.mode==="monthly"?[...t.monthDays||[]].sort((n,s)=>n-s).forEach(n=>a(`m${n}`,`Day ${n}`)):t.mode==="yearly"&&[...t.yearDays||[]].sort().forEach(n=>a(`y${n}`,n)),(t.customDates||[]).forEach(n=>a(`d${n}`,String(n).slice(5))),e}function In(t){if(!t||typeof t!="object")return null;const e=String(t.title||"").trim().toLowerCase();if(!e)return null;const a=c.pinnedTasks.find(n=>String(n&&n.title||"").trim().toLowerCase()===e);if(!a)return null;const i=Ki(a.pin);return i.length?{pin:a.pin,title:a.title,slots:i}:null}function ca(t){const[e,a]=(c.settings.lockTime||"21:00").split(":").map(Number),i=new Date(`${t}T00:00:00`);return i.setHours(e||0,a||0,0,0),i}function Ne(t){const e=c.days[t];return e?e.lockOverride==="locked"||e.locked===!0:!1}function Ue(t,e){return t?t.habitRatings&&t.habitRatings[e]!=null?Number(t.habitRatings[e])||0:t.habits&&t.habits[e]?5:0:0}function ua(t,e){return Ue(c.days[t],e)}function ts(t,e){if(!t)return!1;if(Ue(t,e)>0||t.habitMissed&&t.habitMissed[e])return!0;const i=t.habitForwarded&&t.habitForwarded[e];return Array.isArray(i)&&i.length>0?!0:Array.isArray(t.tasks)&&t.tasks.some(n=>String(n&&n.forwardedHabitId||"")===String(e))}function Fn(t){if(!t)return[...c.habits];const e=c.habits.filter(i=>re(i,t)&&de(i.pin,t)),a=c.days[t];if(a){const i=new Set(e.map(s=>s.id)),n=s=>{!s||i.has(s.id)||ts(a,s.id)&&(i.add(s.id),e.push(s))};c.habits.forEach(n),Ne(t)&&c.archivedHabits&&c.archivedHabits.length&&c.archivedHabits.forEach(n)}return e}function ge(t,e){if(!Array.isArray(e)||!e.length)return t;const a=new Map(e.map((i,n)=>[String(i),n]));return t.some(i=>a.has(String(i&&i.id)))?t.map((i,n)=>({item:i,i:n})).sort((i,n)=>{const s=a.has(String(i.item&&i.item.id))?a.get(String(i.item.id)):Number.MAX_SAFE_INTEGER,r=a.has(String(n.item&&n.item.id))?a.get(String(n.item.id)):Number.MAX_SAFE_INTEGER;return s===r?i.i-n.i:s-r}).map(i=>i.item):t}function Je(t){const e=c.habits.find(a=>a.id===t);return e||(c.archivedHabits||[]).find(a=>a.id===t)||null}function es(t){c.archivedHabits||(c.archivedHabits=[]),!c.archivedHabits.some(e=>e.id===t.id)&&(c.archivedHabits.push(Pa(t,new Date().toISOString())),c.archivedHabits.length>500&&c.archivedHabits.splice(0,c.archivedHabits.length-500))}function pa(t){const e=I(t),a=Fn(t);e.lockedHabits=a.map(i=>Pa(i,null,t)),e.habitMissed={},a.forEach(i=>{ua(t,i.id)<=0&&(e.habitMissed[i.id]=!0)}),e.tasks.forEach(i=>{i.missed=!i.done})}function wt(t){const e=c.days[t];return!e||e.lockOverride==="unlocked"?!1:e.lockOverride==="locked"||e.locked===!0?!0:c.settings.autoLock?Date.now()>=ca(t).getTime():!1}function Xa(t){if(Ma())return wt(t);const e=I(t);return e.lockOverride==="unlocked"?!1:e.lockOverride==="locked"||e.locked?((!Array.isArray(e.lockedHabits)||!e.habitMissed)&&pa(t),!0):c.settings.autoLock&&Date.now()>=ca(t).getTime()?(e.locked=!0,e.lockOverride="locked",e.submittedAt=e.submittedAt||ca(t).toISOString(),pa(t),S(),!0):!1}function I(t){if(!c.days[t]){const e=Ta();if(Ma())return e;c.days[t]=e}return c.days[t]}function Qe(t){const e=String(t);Object.values(c.days).forEach(a=>{!Array.isArray(a.skippedPins)||!a.skippedPins.includes(e)||(a.skippedPins=a.skippedPins.filter(i=>i!==e))})}function Za(t){const e=I(t);if(Ne(t)||Ma())return e;let a=!1;const i=new Set(Array.isArray(e.skippedPins)?e.skippedPins.map(String):[]);if(e.tasks.length>1){const n=Ln(e.tasks);n.length!==e.tasks.length&&(e.tasks=n,a=!0)}return c.pinnedTasks.forEach(n=>{re(n,t)&&de(n.pin,t)&&(i.has(String(n.id))||e.tasks.some(s=>s.sourcePinId===n.id)||(e.tasks.push({id:`ptask-${n.id}-${t}`,title:n.title,points:n.points,description:n.description||"",category:M(n.category),tags:L(n.tags),rating:0,done:!1,missed:!1,sourcePinId:n.id,image:J(n.image)}),a=!0))}),a&&S(),e}function Rn(t){return!(!t||t.pin&&t.pin.mode==="forever")}function as(t,e){let a=Le(e),i=0;for(;i<800;){if(i+=1,re(t,a)&&de(t.pin,a))return a;a=Le(a)}return""}function Me(t,e,a=[],i=[]){if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(String(e||"")))return{allowed:!1,next:"",days:[]};let n=t;if(a.length||i.length){const u=a.map(String),g=i.map(String),v=U(t.pin);v.exceptDates=(v.exceptDates||[]).filter(h=>!u.includes(h)),v.customDates=(v.customDates||[]).filter(h=>!g.includes(h)),n={...t,pin:v}}if(!Rn(n))return{allowed:!1,next:"",days:[]};if(!re(n,e)||!de(n.pin,e))return{allowed:!1,next:"",days:[]};const s=as(n,e);if(!s)return{allowed:!1,next:"",days:[]};const r=[];let o=Le(e),l=0;for(;o<s&&l<400;)l+=1,r.push(o),o=Le(o);return r.length?{allowed:!0,next:s,days:r}:{allowed:!1,next:s,days:[]}}function ns(t,e){const a=t.pin||{},i=Array.isArray(a.exceptDates)?a.exceptDates:[];return i.includes(e)&&(Array.isArray(a.customDates)?a.customDates:[]).filter(s=>s>e).filter(s=>!i.includes(s)).sort().find(s=>Me(t,e,[e],[s]).days.includes(s))||""}function is(t,e){const a=t.pin||{};if(!(Array.isArray(a.customDates)?a.customDates:[]).includes(e))return"";const n=Array.isArray(a.exceptDates)?a.exceptDates:[];let s="";return n.forEach(r=>{r>=e||Me(t,r,[r],[e]).days.includes(e)&&(!s||r>s)&&(s=r)}),s}function X(t){return!d.isLocked(t)}function Ka(t){const e=pt().find(a=>a.label.toLowerCase()===String(t||"").trim().toLowerCase());return e?e.id:"mentally"}function tn(t){return!t||typeof t!="object"||Array.isArray(t)?[]:Array.isArray(t.days)?t.days.filter(e=>e&&/^\d{4}-\d{2}-\d{2}$/.test(String(e.date||""))):[]}const d={todayKey:R,exportBackup(){return JSON.stringify({app:"Second Mind",kind:"full-backup",version:1,exportedAt:new Date().toISOString(),data:c},null,2)},backupKind(t){if(!t||typeof t!="object"||Array.isArray(t))return"invalid";const e=t.data&&typeof t.data=="object"&&!Array.isArray(t.data)?t.data:t;return Array.isArray(e.days)?"report-export":Array.isArray(e.categories)||Array.isArray(e.plans)||Array.isArray(e.schedule)?"wrong-app":typeof e!="object"||e===null||e.habits!==void 0&&!Array.isArray(e.habits)||e.days!==void 0&&(typeof e.days!="object"||e.days===null||Array.isArray(e.days))||e.settings!==void 0&&(typeof e.settings!="object"||e.settings===null||Array.isArray(e.settings))||!["habits","pinnedTasks","days","goals","badges","settings"].some(i=>e[i]!==void 0)?"invalid":"ok"},importBackup(t){if(this.backupKind(t)!=="ok")return!1;const e=t.data&&typeof t.data=="object"&&!Array.isArray(t.data)?t.data:t;return Na(We(e)),S(),!0},folderStatus(){return E},folderName(){return H&&H.name?String(H.name):""},folderFileName(){return ct},lastFileSavedAt(){return Ea},lastCacheSavedAt(){return qt},deviceSaveReady(){return rt},lastDeviceSavedAt(){return La},autoSaveStatus(){const t=Pt(),e=rt;return t&&e?"both":t?"folder":e?"device":"none"},driveStatus(){return P!=="off"?P:At()?Ba()?"off":Ga()?tt?"ok":"ready":"needs-signin":"needs-client"},driveError(){return nt},driveLastPushAt(){return Nn},driveLastPullAt(){return Mn},driveConfigured(){return At()},driveClientId(){return qe()},setDriveClientId(t){const e=wi(t);return e&&pe(!1),!e&&tt?(tt=!1,P="off"):e&&(P==="needs-client"||P==="off")&&(P="needs-signin"),e},async connectDrive(){if(!At())return P="needs-client",{status:"needs-client"};pe(!1),P="syncing";try{await Ti()}catch(e){return nt=String(e&&e.message||e),P=xa(e)?"needs-signin":"error",{status:P,error:nt}}tt=!0,nt="",ke=0;const t=await Ve();return{status:P,...t}},disconnectDrive(){return wn(),pe(!0),z&&(clearTimeout(z),z=null),tt=!1,P="off",nt="",{status:"off"}},resumeDriveSetup(){return pe(!1),P=At()?"needs-signin":"needs-client",{status:P}},async initDriveSync(){if(Ba())return P="off",{status:"off"};if(!At())return P="needs-client",{status:"needs-client"};if(!Ga())return P="needs-signin",{status:"needs-signin"};tt=!0;const t=await Ve();return{status:P,...t}},async syncDriveNow(){if(!tt){const t=await this.connectDrive();if(t.status!=="ok"&&t.status!=="syncing")return t}return Ve()},flushDriveWrite(){return tt?Ot().catch(()=>!1):Promise.resolve(!1)},getFolderHandle(){return H},async initFolderSync(){try{const e=typeof navigator<"u"&&navigator.storage&&navigator.storage.persist?navigator.storage.persist():null;e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}try{rt=!!await ka()}catch{rt=!1}if(!Vt())return E="unsupported",rt?Ht():{status:"unsupported"};const t=await this.refreshFolder();if(t==="granted")return Ht();if(t==="prompt"||t==="denied"){try{E=await Ra(H)}catch{E="prompt"}if(E==="granted")return Ht()}return rt?Ht():{status:E}},async refreshFolder(){if(!Vt())return E="unsupported",E;if(!H)try{H=await li()}catch{H=null}return H?(E=await si(H),E):(E="unset",E)},async chooseDataFolder(){if(!Vt())return E="unsupported",{status:"unsupported"};let t=null;try{t=await ii()}catch(a){return a&&a.name==="AbortError"?{status:E,cancelled:!0}:{status:E,error:String(a&&a.message||a)}}if(!t)return{status:E,error:"no-folder"};try{await ci(t)}catch{}return H=t,E="granted",{...await Ht(),name:String(t.name||"")}},async grantFolderAccess(){if(!Vt())return E="unsupported",{status:"unsupported"};if(!H){const e=await this.refreshFolder();if(e!=="granted")return{status:e}}return E=await Ra(H),E!=="granted"?{status:E}:{...await Ht(),name:this.folderName()}},async forgetDataFolder(){try{await ui()}catch{}return H=null,E=Vt()?"unset":"unsupported",{status:E}},async writeFolderFile(t,e){if(!Pt())return{ok:!1,denied:!1,error:"no-folder"};const a=await va(H,t,e);return a.denied&&(E="prompt"),a},async readFolderFile(t){return Pt()?ta(H,t):{missing:!0,raw:"",modified:0,error:"no-folder"}},async listFolderBackups(){return Pt()?(await gi(H)).filter(e=>mi(e.name)).sort((e,a)=>a.modified-e.modified).map(e=>({name:e.name,modified:e.modified})):[]},flushFolderWrite(){return Ee()},previewReport(t){const e=tn(t);if(!e.length)return{days:0,start:"",end:"",newHabits:0};const a=new Set(c.habits.map(s=>String(s.name||"").trim().toLowerCase())),i=new Set;e.forEach(s=>{(Array.isArray(s.habits)?s.habits:[]).forEach(r=>{const o=String(r&&r.name||"").trim().toLowerCase();o&&!a.has(o)&&i.add(o)})});const n=e.map(s=>String(s.date)).sort();return{days:e.length,start:n[0],end:n[n.length-1],newHabits:i.size}},importReport(t){const e=tn(t);if(!e.length)return!1;const a=e.map(o=>String(o.date)).sort(),i=a[a.length-1],n={};c.habits.forEach(o=>{n[String(o.name||"").trim().toLowerCase()]=o});let s=0;const r=Date.now();return e.forEach((o,l)=>{const u=String(o.date);(Array.isArray(o.habits)?o.habits:[]).forEach(h=>{const p=String(h&&h.name||"").trim().slice(0,80);if(!p)return;const A=p.toLowerCase();if(!n[A]){const w={id:`h${r}_${s}`,name:p,description:String(h&&h.description||"").slice(0,2e3),points:Number(h&&h.points||10)||10,icon:"star",category:Ka(h&&h.category),consciousPoints:K(h&&h.consciousPoints),tags:L(h&&h.tags),pin:{mode:"until",until:i,weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},startFrom:a[0]};c.habits.push(w),n[A]=w,s+=1}});const g=Ta();g.note=String(o.note||""),g.locked=!0,g.lockOverride="locked",g.submittedAt=null;const v=[];(Array.isArray(o.habits)?o.habits:[]).forEach(h=>{const p=n[String(h&&h.name||"").trim().toLowerCase()];if(!p)return;const A=Math.max(0,Math.min(5,Number(h&&h.rating||0)));g.habitRatings[p.id]=A,g.habits[p.id]=A>0,A<=0&&(g.habitMissed[p.id]=!0),p.startFrom&&u<p.startFrom&&(p.startFrom=u),v.push({id:p.id,name:p.name,description:p.description,points:ot(p,u),pointsHistory:$t(p.pointsHistory),icon:p.icon||"star",category:M(p.category),consciousPoints:K(p.consciousPoints),upgradeHistory:kt(p.upgradeHistory),tags:L(p.tags),pin:U(p.pin)})}),g.lockedHabits=v,g.tasks=(Array.isArray(o.tasks)?o.tasks:[]).map((h,p)=>({id:`t${r}_${l}_${p}`,title:String(h&&h.title||"Task").slice(0,120),points:Number(h&&h.points||5)||5,description:String(h&&h.description||""),category:Ka(h&&h.category),tags:L(h&&h.tags),rating:Math.max(0,Math.min(5,Number(h&&h.rating||0))),done:!!(h&&h.done),missed:!(h&&h.done),image:"",forwardedFrom:/^\d{4}-\d{2}-\d{2}$/.test(String(h&&h.forwardedFrom||""))?String(h.forwardedFrom):"",forwardedHabitId:"",forwardedTo:Array.isArray(h&&h.forwardedTo)?h.forwardedTo.filter(A=>/^\d{4}-\d{2}-\d{2}$/.test(String(A))).map(String).slice(0,50):[]})),c.days[u]=g}),S(),{days:e.length,habits:s}},getSettings(){return c.settings},setLockTime(t){c.settings.lockTime=t||"21:00",S()},setAutoLock(t){c.settings.autoLock=!!t,S()},setShowConscious(t){c.settings.showConscious=!!t,S()},consciousEnabled(){return c.settings.showConscious!==!1},setHabitSort(t){c.settings.habitSort=["default","points","category","tags","custom"].includes(t)?t:"default",S()},setTaskSort(t){c.settings.taskSort=["default","points","category","tags","custom"].includes(t)?t:"default",S()},getHomeView(t){return Ce(c.settings[t==="task"?"taskView":"habitView"])},setHomeView(t,e){c.settings[t==="task"?"taskView":"habitView"]=Ce(e),S()},getSectionCollapsed(t){return c.settings[t==="task"?"taskSectionCollapsed":"habitSectionCollapsed"]===!0},setSectionCollapsed(t,e){const a=t==="task"?"taskSectionCollapsed":"habitSectionCollapsed";c.settings[a]!==(e===!0)&&(c.settings[a]=e===!0,S())},getWeekStart(){return ia(c.settings.weekStart)},setWeekStart(t){c.settings.weekStart=ia(t),S()},getTheme(){return c.settings.theme==="light"?"light":"dark"},setTheme(t){c.settings.theme=t==="light"?"light":"dark",S()},getHabits(t,e){if(t&&Ne(t)){const s=c.days[t];if(s&&Array.isArray(s.lockedHabits)){const r=e||c.settings.habitSort||"default",o=[...s.lockedHabits];return r==="default"||r==="custom"?ge(o,c.settings.habitOrder):ze(o,r)}}const a=e||c.settings.habitSort||"default",i=Fn(t),n=a==="default"||a==="custom"?ge(i,c.settings.habitOrder):ze(i,a);return a==="default"||a==="custom"?n.slice().sort((s,r)=>+!!r.pin-+!!s.pin):n},getTasks(t,e){const a=this.getDay(t),i=e||c.settings.taskSort||"default";return i==="default"||i==="custom"?a.tasks:ze(a.tasks,i)},getAllHabits(){return c.habits},getPinnedHabits(){return ge(c.habits.filter(t=>!!t.pin),c.settings.habitOrder)},setPinnedHabitOrder(t){const e=new Set(c.habits.filter(s=>s.pin).map(s=>String(s.id))),a=(Array.isArray(t)?t:[]).map(String).filter(s=>e.has(s)),i=new Set(a);e.forEach(s=>{i.has(s)||a.push(s)});const n=c.settings.habitOrder.filter(s=>!e.has(s));c.settings.habitOrder=[...a,...n].slice(0,300),S()},getHabitActivity(t,e=30){const a=String(t||"");return a?Object.keys(c.days).sort().reverse().flatMap(i=>{const n=c.days[i],s=n.habitForwarded&&n.habitForwarded[a],r=!!(n.habits&&n.habits[a])||!!(n.habitMissed&&n.habitMissed[a])||[n.habitRatings,n.habitMissed].some(u=>u&&Object.prototype.hasOwnProperty.call(u,a))||Array.isArray(s)&&s.length>0,o=Array.isArray(n.lockedHabits)&&n.lockedHabits.some(u=>String(u.id)===a);if(!r&&!o)return[];const l=Ue(n,a);return[{date:i,rating:l,status:l?"Completed":n.habitMissed[a]||o&&wt(i)?"Missed":"Not rated",locked:wt(i)}]}).slice(0,Math.max(1,Math.min(365,Number(e)||30))):[]},getPinnedTasks(){return ge(c.pinnedTasks,c.settings.pinnedTaskOrder)},setPinnedTaskOrder(t){const e=new Set(c.pinnedTasks.map(n=>String(n.id))),a=(Array.isArray(t)?t:[]).map(String).filter(n=>e.has(n)),i=new Set(a);c.pinnedTasks.forEach(n=>{const s=String(n.id);i.has(s)||a.push(s)}),c.settings.pinnedTaskOrder=a.slice(0,300),S()},getDay(t){return Xa(t),Za(t)},isLocked(t){return Xa(t)},submitDay(t){const e=I(t);e.locked=!0,e.lockOverride="locked",e.submittedAt=new Date().toISOString(),pa(t),S(),this.checkGoals(t)},unlockDay(t){const e=I(t);e.locked=!1,e.lockOverride="unlocked",e.habitMissed={},e.lockedHabits=null,e.tasks.forEach(a=>{a.missed=!1}),S()},isHabitMissed(t,e){const a=c.days[t];return!a||!(a.locked||a.lockOverride==="locked")||!this.getHabits(t).some(i=>i.id===e)||ua(t,e)>0?!1:(a.habitMissed&&a.habitMissed[e],!0)},isTaskMissed(t,e){const a=c.days[t];if(!a)return!1;const i=(a.tasks||[]).find(n=>n.id===e);return i?i.missed===!0?!0:i.missed===!1?!1:!!(a.locked||a.lockOverride==="locked")&&!i.done:!1},missedCounts(t){return bt(()=>{const e=this.getDay(t),a=this.getHabits(t),i=wt(t);return{habits:a.filter(n=>e.habitMissed&&e.habitMissed[n.id]?!0:i&&ua(t,n.id)<=0).length,tasks:e.tasks.filter(n=>n.done?!1:n.missed===!0?!0:n.missed===!1?!1:i).length}})},lockDay(t){this.submitDay(t)},lockDays(t){let e=0;return t.forEach(a=>{this.isLocked(a)||(this.submitDay(a),e+=1)}),e},unlockDays(t){let e=0;return t.forEach(a=>{this.isLocked(a)&&(this.unlockDay(a),e+=1)}),e},lockedReports(){return bt(()=>Object.keys(c.days).sort().reverse().filter(t=>wt(t)).map(t=>({date:t,submittedAt:c.days[t].submittedAt,...this.scoreFor(t)})))},habitRating(t,e){const a=c.days[t];return a?a.habitRatings&&a.habitRatings[e]!=null?Number(a.habitRatings[e])||0:a.habits&&a.habits[e]?5:0:0},setHabitRating(t,e,a){if(!X(t))return;const i=I(t),n=Math.max(0,Math.min(5,Number(a)||0));i.habitRatings[e]=n,i.habits[e]=n>0,S(),this.checkGoals(t)},toggleHabit(t,e){if(!X(t))return;const a=this.habitRating(t,e)>0?0:5;this.setHabitRating(t,e,a)},addTask(t,e,a,i={}){if(!X(t))return;I(t).tasks.push({id:it("t"),title:e.trim(),points:Number(a)||5,description:String(i.description||"").trim(),category:M(i.category),tags:L(i.tags),rating:Math.max(0,Math.min(5,Number(i.rating)||0)),done:!1,missed:!1,forwardedFrom:/^\d{4}-\d{2}-\d{2}$/.test(String(i.forwardedFrom||""))?String(i.forwardedFrom):"",forwardedHabitId:String(i.forwardedHabitId||""),forwardedTo:[],image:J(i.image)}),S(),this.checkGoals(t)},setTaskRating(t,e,a){if(!X(t))return;const n=I(t).tasks.find(r=>r.id===e);if(!n)return;const s=Math.max(0,Math.min(5,Number(a)||0));n.rating=s,S()},setTaskOrder(t,e){if(!X(t))return;const a=I(t),i=(Array.isArray(e)?e:[]).map(String).filter(Boolean);if(!i.length)return;const n=new Map(i.map((r,o)=>[r,o])),s=a.tasks.slice().sort((r,o)=>{const l=n.has(r.id)?n.get(r.id):Number.MAX_SAFE_INTEGER,u=n.has(o.id)?n.get(o.id):Number.MAX_SAFE_INTEGER;return l-u});a.tasks=s,S()},setHabitOrder(t){const e=(Array.isArray(t)?t:[]).map(String).filter(Boolean);e.length&&(c.settings.habitOrder=e.slice(0,300),S())},toggleTask(t,e){if(!X(t))return;const i=I(t).tasks.find(n=>n.id===e);i&&(i.done=!i.done,S(),this.checkGoals(t))},removeTask(t,e){if(!X(t))return;const a=I(t),i=a.tasks.find(s=>s.id===e);a.tasks=a.tasks.filter(s=>s.id!==e);const n=i&&i.sourcePinId?String(i.sourcePinId):"";n&&(Array.isArray(a.skippedPins)||(a.skippedPins=[]),a.skippedPins.includes(n)||a.skippedPins.push(n),a.skippedPins.length>100&&a.skippedPins.splice(0,a.skippedPins.length-100)),S()},forwardTask(t,e,a){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a||"")))return{ok:!1,reason:"Pick a valid date"};if(t===a)return{ok:!1,reason:"Already on that day"};if(!X(t))return{ok:!1,reason:"Source day is locked"};if(this.isLocked(a))return{ok:!1,reason:"Target day is locked"};const n=I(t).tasks.find(l=>l.id===e);if(!n)return{ok:!1,reason:"Task not found"};const s=I(a),r=String(n.title||"").trim().toLowerCase();if(s.tasks.some(l=>String(l.title||"").trim().toLowerCase()===r))return{ok:!1,reason:"That task is already on that day"};s.tasks.push({id:it("t"),title:n.title,points:Number(n.points)||5,description:String(n.description||""),category:M(n.category),tags:L(n.tags),rating:0,done:!1,missed:!1,forwardedFrom:t,forwardedHabitId:String(n.forwardedHabitId||""),forwardedTo:[],image:J(n.image)});const o=Array.isArray(n.forwardedTo)?n.forwardedTo:[];return o.includes(a)||o.push(a),n.forwardedTo=o.slice(0,50),S(),this.checkGoals(a),{ok:!0}},habitForwardedTo(t,e){const a=c.days[t];if(!a||!a.habitForwarded)return[];const i=a.habitForwarded[e];return Array.isArray(i)?i:[]},habitReplaceDays(t,e){const a=c.habits.find(n=>n.id===e),i=Me(a,t);return{allowed:i.allowed,next:i.next,days:i.days.slice()}},replaceHabit(t,e,a){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a||"")))return{ok:!1,reason:"Pick a valid date"};if(String(a)===String(t))return{ok:!1,reason:"Already on that day"};const i=c.habits.find(r=>r.id===e);if(!i)return{ok:!1,reason:"Habit not found"};if(!Rn(i))return{ok:!1,reason:"This habit is pinned forever — every day is already its day"};if(!X(t))return{ok:!1,reason:"That day is locked"};if(this.isLocked(a))return{ok:!1,reason:"That day is locked"};const n=Me(i,t);if(!n.allowed)return{ok:!1,reason:"No replace days available for this habit"};if(!n.days.includes(a))return{ok:!1,reason:`Pick a day before ${n.next}`};const s=U(i.pin);return s.exceptDates.includes(t)||(s.exceptDates=[...s.exceptDates,t].sort()),s.customDates.includes(a)||(s.customDates=[...s.customDates,a].sort()),i.pin=s,S(),this.checkGoals(a),{ok:!0,from:t,to:a}},undoReplaceHabit(t,e,a){const i=c.habits.find(s=>s.id===t);if(!i)return{ok:!1,reason:"Habit not found"};const n=U(i.pin);return n.exceptDates=(n.exceptDates||[]).filter(s=>s!==e),n.customDates=(n.customDates||[]).filter(s=>s!==a),i.pin=n,S(),{ok:!0}},habitReplacedTo(t,e){const a=c.habits.find(i=>i.id===e);return a?ns(a,t):""},habitReplacedFrom(t,e){const a=c.habits.find(i=>i.id===e);return a?is(a,t):""},setNote(t,e){X(t)&&(I(t).note=e,S())},noteFor(t){const e=c.days[String(t||"")];return e?String(e.note||""):""},notedDays(t){const e=t?`${t}-`:"";return Object.keys(c.days).filter(a=>a.startsWith(e)&&String(c.days[a].note||"").trim()).sort()},addHabit(t,e,a={}){c.habits.push({id:it("h"),name:t.trim(),description:String(a.description||"").trim().slice(0,2e3),points:Number(e)||10,icon:"star",category:M(a.category||"physically"),consciousPoints:K(a.consciousPoints),upgradeHistory:a.upgrade!==void 0&&a.upgrade!==null&&a.upgrade!==""?za({},a.upgrade,et(a.startFrom)||R()):kt(a.upgradeHistory),pointsHistory:[],tags:L(a.tags),pin:U({mode:"forever"}),startFrom:et(a.startFrom)||R()}),S()},updateHabit(t,e,a){const i=c.habits.find(n=>n.id===t);i&&(e.name!=null&&(i.name=String(e.name).trim()||i.name),e.description!=null&&(i.description=String(e.description).trim().slice(0,2e3)),e.points!=null&&(i.pointsHistory=Ni(i,e.points,a)),e.category!=null&&(i.category=M(e.category)),e.consciousPoints!=null&&(i.consciousPoints=K(e.consciousPoints)),e.upgrade!==void 0&&(i.upgradeHistory=za(i,e.upgrade,a)),e.tags!=null&&(i.tags=L(e.tags)),S())},habitUpgradeEntry(t,e){const a=t&&typeof t=="object"?t:Je(t);return a?Li(a,e):null},habitUpgrade(t,e){const a=this.habitUpgradeEntry(t,e);return a?a.value:null},habitPoints(t,e){const a=t&&typeof t=="object"?t:Je(t);return a?ot(a,e):0},updateTask(t,e,a){if(!X(t))return;const n=I(t).tasks.find(s=>s.id===e);if(n){if(a.title!=null&&(n.title=String(a.title).trim()||n.title),a.points!=null&&(n.points=Number(a.points)||n.points),a.description!=null&&(n.description=String(a.description).trim()),a.category!=null&&(n.category=M(a.category)),a.tags!=null&&(n.tags=L(a.tags)),a.image!==void 0&&(n.image=J(a.image)),a.rating!=null&&(n.rating=Math.max(0,Math.min(5,Number(a.rating)||0))),n.sourcePinId){const s=c.pinnedTasks.find(r=>r.id===n.sourcePinId);s&&(s.title=n.title,s.points=n.points,s.description=n.description,s.category=n.category,a.tags!=null&&(s.tags=L(a.tags)),a.image!==void 0&&(s.image=J(a.image)))}S()}},habitStreak(t,e){const a=Je(t);if(!a)return 0;let i=e,n=0;this.habitRating(i,t)===0&&(i=Yt(i));let s=0;for(;n<400;){if(n+=1,!re(a,i)||!de(a.pin,i)){i=Yt(i);continue}if(this.habitRating(i,t)>0){s+=1,i=Yt(i);continue}break}return s},categoryBreakdown(t){const e=this.getDay(t),a=this.getHabits(t);return pt().map(i=>{const n=a.filter(w=>M(w.category)===i.id),s=e.tasks.filter(w=>M(w.category)===i.id),r=n.reduce((w,k)=>{const T=this.habitRating(t,k.id);return w+Math.round(ot(k,t)*T/5)},0),o=c.settings.showConscious!==!1,l=o?n.reduce((w,k)=>w+(this.habitRating(t,k.id)>0?K(k.consciousPoints):0),0):0,u=n.reduce((w,k)=>w+ot(k,t),0),g=o?n.reduce((w,k)=>w+K(k.consciousPoints),0):0,v=s.reduce((w,k)=>w+(k.done?k.points:0),0),h=s.reduce((w,k)=>w+k.points,0),p=n.map(w=>this.habitRating(t,w.id)),A=p.length?Math.round(p.reduce((w,k)=>w+k,0)/p.length*10)/10:0;return{...i,habits:n,tasks:s,earned:r+l+v,max:u+g+h,habitAvg:A,consciousEarned:l,consciousMax:g,completed:n.filter(w=>this.habitRating(t,w.id)>0).length+s.filter(w=>w.done).length,total:n.length+s.length}})},removeHabit(t){const e=c.habits.find(a=>a.id===t);e&&es(e),c.habits=c.habits.filter(a=>a.id!==t),S()},getArchivedHabits(){return(c.archivedHabits||[]).map(t=>({...t}))},deleteArchivedHabit(t){const e=(c.archivedHabits||[]).length;return c.archivedHabits=(c.archivedHabits||[]).filter(a=>a.id!==t),c.archivedHabits.length===e?{ok:!1,reason:"That habit is no longer archived"}:(S(),{ok:!0})},archiveTask(t,e){if(!X(t))return{ok:!1,reason:"Day is locked"};const a=I(t),i=a.tasks.find(s=>s.id===e);if(!i)return{ok:!1,reason:"Task not found"};c.archivedTasks||(c.archivedTasks=[]),c.archivedTasks.unshift(En(i,new Date().toISOString(),t)),c.archivedTasks.length>500&&(c.archivedTasks.length=500),a.tasks=a.tasks.filter(s=>s.id!==e);const n=i.sourcePinId?String(i.sourcePinId):"";return n&&(Array.isArray(a.skippedPins)||(a.skippedPins=[]),a.skippedPins.includes(n)||a.skippedPins.push(n)),S(),{ok:!0}},getArchivedTasks(){return(c.archivedTasks||[]).map(t=>({...t}))},restoreTask(t,e){const a=(c.archivedTasks||[]).findIndex(u=>u.id===t);if(a<0)return{ok:!1,reason:"That task is no longer archived"};const i=c.archivedTasks[a],n=e||R();Za(n);const s=I(n),r=String(i.title||"").trim().toLowerCase();if(s.tasks.some(u=>String(u.title||"").trim().toLowerCase()===r))return{ok:!1,reason:"That task is already on that day"};const l=/^\d{4}-\d{2}-\d{2}$/.test(String(i.originDate||""))?String(i.originDate):"";return s.tasks.push({id:it("t"),title:i.title,points:Number(i.points)||5,description:String(i.description||""),category:M(i.category),tags:L(i.tags),rating:0,done:!1,missed:!1,forwardedFrom:l&&l!==n?l:"",forwardedHabitId:"",forwardedTo:[],image:J(i.image),sourcePinId:String(i.sourcePinId||"")}),c.archivedTasks.splice(a,1),S(),{ok:!0,from:l,to:n}},deleteArchivedTask(t){const e=(c.archivedTasks||[]).length;return c.archivedTasks=(c.archivedTasks||[]).filter(a=>a.id!==t),c.archivedTasks.length===e?{ok:!1,reason:"That task is no longer archived"}:(S(),{ok:!0})},restoreHabit(t){const e=(c.archivedHabits||[]).findIndex(n=>n.id===t);if(e<0)return{ok:!1,reason:"That habit is no longer archived"};const a=c.archivedHabits[e];if(c.habits.some(n=>n.id===a.id))return c.archivedHabits.splice(e,1),S(),{ok:!0};const i={...a,description:String(a.description||"").slice(0,2e3),category:M(a.category),consciousPoints:K(a.consciousPoints),upgradeHistory:kt(a.upgradeHistory),pointsHistory:$t(a.pointsHistory),tags:L(a.tags),pin:U(a.pin),archivedAt:null};return c.habits.push(i),c.archivedHabits.splice(e,1),S(),{ok:!0,habit:{...i}}},pinHabit(t,e){const a=c.habits.find(i=>i.id===t);a&&(a.pin=U(e),S())},updatePinnedTaskDetails(t,e){const a=c.pinnedTasks.find(i=>i.id===t);if(a){if(e.title!=null&&(a.title=String(e.title).trim().slice(0,120)||a.title),e.points!=null){const i=Number(e.points);Number.isFinite(i)&&(a.points=Math.max(0,i))}e.description!=null&&(a.description=String(e.description).trim().slice(0,2e3)),e.category!=null&&(a.category=M(e.category)),e.tags!=null&&(a.tags=L(e.tags)),e.image!==void 0&&(a.image=J(e.image)),Qe(t),S()}},unpinHabit(t){const e=c.habits.find(a=>a.id===t);e&&(e.pin=null,S())},pinTask(t,e,a){if(!X(t))return;const n=I(t).tasks.find(o=>o.id===e);if(!n)return;const s=n.sourcePinId?c.pinnedTasks.find(o=>o.id===n.sourcePinId):null;if(s){s.pin=U(a),Qe(s.id),ye(),S();return}const r=it("p");c.pinnedTasks.push({id:r,title:n.title,points:n.points,description:n.description||"",category:M(n.category),tags:L(n.tags),pin:U(a),startFrom:t,image:J(n.image)}),n.sourcePinId=r,ye(),S()},unpinTaskTemplate(t){c.pinnedTasks=c.pinnedTasks.filter(a=>a.id!==t);const e=String(t);Object.entries(c.days).forEach(([a,i])=>{if(!Array.isArray(i.tasks)||!i.tasks.length||Ne(a))return;const n=i.tasks.length;i.tasks=i.tasks.filter(s=>String(s&&s.sourcePinId||"")!==e),i.tasks.length!==n&&(Array.isArray(i.skippedPins)||(i.skippedPins=[]),i.skippedPins=i.skippedPins.filter(s=>s!==e))}),S()},updatePinnedTask(t,e){const a=c.pinnedTasks.find(i=>i.id===t);a&&(a.pin=U(e),Qe(t),ye(),S())},findHabit(t){return c.habits.find(e=>e.id===t)||null},findTask(t,e){return I(t).tasks.find(a=>a.id===e)||null},findPinnedTask(t){return c.pinnedTasks.find(e=>e.id===t)||null},getInstalledAt(){return String(c.installedAt||new Date().toISOString())},getProfile(){const t=Zt(c.profile);return c.profile=t,JSON.parse(JSON.stringify(t))},setProfileField(t,e){return!Object.prototype.hasOwnProperty.call(oa,t)||c.profile.locked?!1:((!c.profile||typeof c.profile!="object")&&(c.profile=Zt({})),c.profile[t]=String(e||"").slice(0,oa[t]),S(),!0)},setProfileLocked(t){(!c.profile||typeof c.profile!="object")&&(c.profile=Zt({})),c.profile.locked=!!t,S()},isProfileLocked(){return!!(c.profile&&c.profile.locked)},profileGoalDurations(){return JSON.parse(JSON.stringify(Qt))},addWhoAmI(t){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=String(t||"").trim().slice(0,120);return e?(c.profile.whoAmI||[]).length>=50?{ok:!1,reason:"List is full (50)"}:(c.profile.whoAmI.push({id:Q("w"),text:e}),S(),{ok:!0}):{ok:!1,reason:"Type something first"}},updateWhoAmI(t,e){if(c.profile.locked)return;const a=(c.profile.whoAmI||[]).find(n=>n.id===t);if(!a)return;const i=String(e||"").trim().slice(0,120);i?a.text=i:c.profile.whoAmI=c.profile.whoAmI.filter(n=>n.id!==t),S()},moveWhoAmI(t,e){if(c.profile.locked)return;const a=c.profile.whoAmI||[],i=a.findIndex(r=>r.id===t),n=i+e;if(i<0||n<0||n>=a.length)return;const[s]=a.splice(i,1);a.splice(n,0,s),S()},removeWhoAmI(t){c.profile.locked||(c.profile.whoAmI=(c.profile.whoAmI||[]).filter(e=>e.id!==t),S())},addLifeArea(t){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=String(t||"").trim().slice(0,60);if(!e)return{ok:!1,reason:"Name the life area"};if((c.profile.lifeAreas||[]).length>=20)return{ok:!1,reason:"Max 20 areas"};const a={id:Q("a"),title:e,description:""};return c.profile.lifeAreas.push(a),S(),{ok:!0,id:a.id}},updateLifeArea(t,e={}){if(c.profile.locked)return;const a=(c.profile.lifeAreas||[]).find(i=>i.id===t);a&&(e.title!=null&&(a.title=String(e.title).trim().slice(0,60)||a.title),e.description!=null&&(a.description=String(e.description).slice(0,1e3)),S())},moveLifeArea(t,e){if(c.profile.locked)return;const a=c.profile.lifeAreas||[],i=a.findIndex(r=>r.id===t),n=i+e;if(i<0||n<0||n>=a.length)return;const[s]=a.splice(i,1);a.splice(n,0,s),S()},removeLifeArea(t){c.profile.locked||(c.profile.lifeAreas=(c.profile.lifeAreas||[]).filter(e=>e.id!==t),S())},addProfileGoal(t,e,a){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const i=String(t||"").trim().slice(0,200);if(!i)return{ok:!1,reason:"Write your goal first"};const n=ra.includes(e)?e:"short",s=Qt[n],r=s.includes(a)?a:s[0];if((c.profile.pGoals||[]).length>=100)return{ok:!1,reason:"Too many goals (100)"};const o={id:Q("g"),text:i,term:n,duration:r,createdAt:new Date().toISOString()};return c.profile.pGoals.push(o),S(),{ok:!0,id:o.id}},updateProfileGoal(t,e={}){if(c.profile.locked)return;const a=(c.profile.pGoals||[]).find(i=>i.id===t);if(a){if(e.text!=null&&(a.text=String(e.text).trim().slice(0,200)||a.text),e.term!=null&&ra.includes(e.term)){a.term=e.term;const i=Qt[a.term];i.includes(a.duration)||(a.duration=i[0])}e.duration!=null&&Qt[a.term].includes(e.duration)&&(a.duration=e.duration),S()}},removeProfileGoal(t){c.profile.locked||(c.profile.pGoals=(c.profile.pGoals||[]).filter(e=>e.id!==t),S())},addQuote(t,e){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const a=String(t||"").trim().slice(0,500);if(!a)return{ok:!1,reason:"Write the quote first"};if((c.profile.quotes||[]).length>=200)return{ok:!1,reason:"Too many quotes (200)"};const i={id:Q("q"),text:a,author:String(e||"").trim().slice(0,80),fav:!1,createdAt:new Date().toISOString()};return c.profile.quotes.push(i),S(),{ok:!0,id:i.id}},updateQuote(t,e={}){if(c.profile.locked)return;const a=(c.profile.quotes||[]).find(i=>i.id===t);a&&(e.text!=null&&(a.text=String(e.text).trim().slice(0,500)||a.text),e.author!=null&&(a.author=String(e.author).trim().slice(0,80)),S())},toggleQuoteFav(t){if(c.profile.locked)return;const e=(c.profile.quotes||[]).find(a=>a.id===t);e&&(e.fav=!e.fav,S())},removeQuote(t){c.profile.locked||(c.profile.quotes=(c.profile.quotes||[]).filter(e=>e.id!==t),S())},getCategories(){return pt().map(t=>({...t}))},getCustomCategories(){return Y.map(t=>({...t}))},addCategory(t){const e=String(t||"").trim().slice(0,30);if(!e)return{ok:!1,reason:"Type a category name"};if(pt().some(n=>n.label.toLowerCase()===e.toLowerCase()))return{ok:!1,reason:"That category already exists"};if(Y.length>=20)return{ok:!1,reason:"Too many categories (max 20 custom)"};let i=`c${Date.now().toString(36)}`;return pt().some(n=>n.id===i)&&(i=`c${Date.now().toString(36)}${Math.floor(Math.random()*99)}`),Y.push({id:i,label:e}),S(),{ok:!0,id:i}},renameCategory(t,e){const a=Y.find(s=>s.id===t);if(!a)return{ok:!1,reason:"Built-in categories can’t be renamed"};const i=String(e||"").trim().slice(0,30);return i?pt().some(s=>s.id!==t&&s.label.toLowerCase()===i.toLowerCase())?{ok:!1,reason:"That category already exists"}:(a.label=i,S(),{ok:!0}):{ok:!1,reason:"Type a category name"}},updateCategory(t,e={}){const a=Y.find(i=>i.id===t);if(!a){if(!se.find(s=>s.id===t))return{ok:!1,reason:"Category not found"};const n={...ut[t]||{}};return e.color!==void 0&&(n.color=String(e.color).slice(0,20)),e.goals!==void 0&&(n.goals=String(e.goals).slice(0,1e3)),ut[t]=n,c.categoryOverrides=ut,S(),{ok:!0}}return e.color!==void 0&&(a.color=String(e.color).slice(0,20)),e.goals!==void 0&&(a.goals=String(e.goals).slice(0,1e3)),S(),{ok:!0}},deleteCategory(t){const e=Y.findIndex(a=>a.id===t);return e<0?{ok:!1,reason:"Built-in categories can’t be deleted"}:(Y.splice(e,1),c.habits.forEach(a=>{a.category===t&&(a.category="mentally")}),(c.archivedHabits||[]).forEach(a=>{a.category===t&&(a.category="mentally")}),c.pinnedTasks.forEach(a=>{a.category===t&&(a.category="mentally")}),Object.values(c.days).forEach(a=>{(a.tasks||[]).forEach(i=>{i.category===t&&(i.category="mentally")})}),S(),{ok:!0})},getAllTags(){const t=new Map,e=a=>{L(a).forEach(i=>{t.set(i,(t.get(i)||0)+1)})};return c.habits.forEach(a=>e(a.tags)),(c.archivedHabits||[]).forEach(a=>e(a.tags)),c.pinnedTasks.forEach(a=>e(a.tags)),Object.values(c.days).forEach(a=>{(a.tasks||[]).forEach(i=>e(i.tags))}),[...t.entries()].map(([a,i])=>({tag:a,count:i})).sort((a,i)=>i.count-a.count||a.tag.localeCompare(i.tag))},renameTag(t,e){const a=String(t||"").trim(),i=L(e)[0]||"";if(!a||!i)return{ok:!1,reason:"Type a tag name"};if(a.toLowerCase()===i.toLowerCase()){const r=o=>L((o||[]).map(l=>String(l).toLowerCase()===a.toLowerCase()?i:l));return c.habits.forEach(o=>{o.tags=r(o.tags)}),(c.archivedHabits||[]).forEach(o=>{o.tags=r(o.tags)}),c.pinnedTasks.forEach(o=>{o.tags=r(o.tags)}),Object.values(c.days).forEach(o=>{(o.tasks||[]).forEach(l=>{l.tags=r(l.tags)})}),S(),{ok:!0}}const n=this.getAllTags().some(r=>r.tag.toLowerCase()===i.toLowerCase()),s=r=>{const o=(r||[]).map(l=>String(l).toLowerCase()===a.toLowerCase()?i:l);return L(o)};return c.habits.forEach(r=>{r.tags=s(r.tags)}),(c.archivedHabits||[]).forEach(r=>{r.tags=s(r.tags)}),c.pinnedTasks.forEach(r=>{r.tags=s(r.tags)}),Object.values(c.days).forEach(r=>{(r.tasks||[]).forEach(o=>{o.tags=s(o.tags)})}),S(),{ok:!0,merged:n}},deleteTag(t){const e=String(t||"").trim().toLowerCase();if(!e)return{ok:!1,reason:"Pick a tag first"};const a=i=>(i||[]).filter(n=>String(n).toLowerCase()!==e);return c.habits.forEach(i=>{i.tags=a(i.tags)}),(c.archivedHabits||[]).forEach(i=>{i.tags=a(i.tags)}),c.pinnedTasks.forEach(i=>{i.tags=a(i.tags)}),Object.values(c.days).forEach(i=>{(i.tasks||[]).forEach(n=>{n.tags=a(n.tags)})}),S(),{ok:!0}},addTagToHabit(t,e){const a=c.habits.find(n=>n.id===t);if(!a)return{ok:!1,reason:"Pick a habit first"};const i=L(e)[0]||"";return i?(a.tags=L([...a.tags||[],i]),S(),{ok:!0}):{ok:!1,reason:"Type a tag name"}},categoryChart(t,e){const a=["week","month","year"].includes(t)?t:"week",i=`${a}|${e}|${Hn}`;return Ye.key===i?Ye.value:bt(()=>this._buildCategoryChart(a,e,i))},_buildCategoryChart(t,e,a){const i=pt(),n=[];if(t==="year"){const g=String(e).slice(0,4);for(let v=0;v<12;v++){const h=String(v+1).padStart(2,"0"),p=new Date(Number(g),v+1,0).getDate();n.push({label:new Date(Number(g),v,1).toLocaleDateString(void 0,{month:"short"}),title:new Date(Number(g),v,1).toLocaleDateString(void 0,{month:"long",year:"numeric"}),keys:this.rangeKeys(`${g}-${h}-01`,`${g}-${h}-${String(p).padStart(2,"0")}`)})}}else{const[g,v]=this.resolveRange(t,e);this.rangeKeys(g,v).forEach(h=>{const p=new Date(`${h}T00:00:00`);n.push({label:t==="week"?p.toLocaleDateString(void 0,{weekday:"narrow"}):String(p.getDate()),title:h,keys:[h]})})}const s={},r={};i.forEach(g=>{s[g.id]=n.map(()=>0),r[g.id]=0}),n.forEach((g,v)=>{g.keys.forEach(h=>{this.categoryBreakdown(h).forEach(p=>{p.id in s||(s[p.id]=n.map(()=>0),r[p.id]=0),s[p.id][v]+=p.earned||0,r[p.id]+=p.earned||0})})});const o=n.map((g,v)=>i.reduce((h,p)=>h+(s[p.id]?s[p.id][v]:0),0)),l=Math.max(1,...o),u={kind:t,labels:n.map(g=>g.label),titles:n.map(g=>g.title),cats:i.map(g=>({...g})),perCat:s,totals:r,max:l,grandTotal:o.reduce((g,v)=>g+v,0)};return Ye={key:a,value:u},u},getGoals(){return c.goals},getBadges(){return[...c.badges].sort((t,e)=>{const a=Wa(e.tier)-Wa(t.tier);return a!==0?a:String(e.earnedAt).localeCompare(String(t.earnedAt))})},topBadges(t=3){return this.getBadges().slice(0,t)},addGoal(t={}){const e=sa({...t,id:it("g")});return c.goals.push(e),S(),this.checkGoals(R()),e},updateGoal(t,e={}){const a=c.goals.find(n=>n.id===t);if(!a)return;const i=sa({...a,...e,id:t});Object.assign(a,i),S(),this.checkGoals(R())},removeGoal(t){c.goals=c.goals.filter(e=>e.id!==t),S()},findGoal(t){return c.goals.find(e=>e.id===t)||null},taskListGoals(){return c.goals.filter(t=>t.kind==="task-list")},openTaskListGoals(){return c.goals.filter(t=>t.kind==="task-list"&&!t.locked)},undoneDayTasks(t=60){const e=[],a=new Set;return Object.keys(c.days).sort().reverse().forEach(i=>{(c.days[i]&&c.days[i].tasks||[]).forEach(s=>{if(!s||s.done)return;const r=String(s.title||"").trim();if(!r)return;const o=r.toLowerCase();a.has(o)||(a.add(o),e.push({title:r,category:s.category,points:Number(s.points)||0,date:i}))})}),e.slice(0,t)},addGoalItem(t,e){const a=c.goals.find(n=>n.id===t);if(!a||a.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(a.locked||a.terminated)return{ok:!1,reason:"This goal is locked — unlock it first"};const i=String(e||"").trim().slice(0,120);return i?a.tasks.length>=100?{ok:!1,reason:"Goal list is full (100 tasks)"}:(a.tasks.push({id:it("gt"),title:i,done:!1,doneAt:null}),S(),{ok:!0}):{ok:!1,reason:"Type a task first"}},addGoalItems(t,e){const a=c.goals.find(s=>s.id===t);if(!a||a.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(a.locked||a.terminated)return{ok:!1,reason:"This goal is locked — unlock it first"};const i=new Set(a.tasks.map(s=>s.title.toLowerCase())),n=[];return(Array.isArray(e)?e:[]).forEach(s=>{const r=String(s||"").trim().slice(0,120);if(!r)return;const o=r.toLowerCase();i.has(o)||a.tasks.length>=100||(i.add(o),a.tasks.push({id:it("gt"),title:r,done:!1,doneAt:null}),n.push(r))}),S(),{ok:!0,added:n.length}},removeGoalItem(t,e){const a=c.goals.find(i=>i.id===t);return!a||a.kind!=="task-list"||a.locked?{ok:!1,reason:"Unlock the goal to edit its tasks"}:(a.tasks=a.tasks.filter(i=>i.id!==e),S(),{ok:!0})},goalTaskSchedule(t){return In(t)},goalTaskDone(t){const e=this.goalTaskSchedule(t);if(!e)return!!(t&&t.done);const a=t&&Array.isArray(t.checked)?t.checked:[];return e.slots.every(i=>a.includes(i.key))},_goalDoneCount(t){return(t.tasks||[]).filter(e=>this.goalTaskDone(e)).length},setGoalItemDone(t,e,a){const i=c.goals.find(u=>u.id===t);if(!i||i.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(i.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const n=i.tasks.find(u=>u.id===e);if(!n)return{ok:!1,reason:"No such task in the goal"};const s=this.goalTaskSchedule(n);if(s){if(a){const u=Array.isArray(n.checked)?n.checked:[];return{ok:!1,reason:`Tick every pinned day first: ${s.slots.filter(v=>!u.includes(v.key)).map(v=>v.label).join(", ")}`}}n.checked=[],n.done=!1,n.doneAt=null}else n.done=!!a,n.doneAt=a?new Date().toISOString():null;const r=this._refreshTaskListGoal(i),{awarded:o,revoked:l}=this.checkGoalsDetailed();return S(),{ok:!0,autoLocked:r,awarded:o,revoked:l}},setGoalItemSlot(t,e,a,i){const n=c.goals.find(v=>v.id===t);if(!n||n.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(n.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const s=n.tasks.find(v=>v.id===e);if(!s)return{ok:!1,reason:"No such task in the goal"};const r=this.goalTaskSchedule(s);if(!r)return{ok:!1,reason:"This task has no repeat schedule"};if(!r.slots.some(v=>v.key===a))return{ok:!1,reason:"Not a day of this task"};const o=new Set(Array.isArray(s.checked)?s.checked:[]);i?o.add(a):o.delete(a),s.checked=[...o],s.done=r.slots.every(v=>s.checked.includes(v.key)),s.doneAt=s.done?s.doneAt||new Date().toISOString():null;const l=this._refreshTaskListGoal(n),{awarded:u,revoked:g}=this.checkGoalsDetailed();return S(),{ok:!0,autoLocked:l,done:s.done,awarded:u,revoked:g}},setGoalLocked(t,e){const a=c.goals.find(i=>i.id===t);return!a||a.kind!=="task-list"?{ok:!1,reason:"No such goal"}:(e?(a.locked=!0,a.tasks.length>0&&a.tasks.every(n=>this.goalTaskDone(n))||(a.terminated=!0)):a.locked=!1,S(),{ok:!0})},_refreshTaskListGoal(t){return t.tasks.length>0&&t.tasks.every(a=>this.goalTaskDone(a))&&!t.locked?(t.locked=!0,!0):!1},removeBadge(t){c.badges=c.badges.filter(e=>e.id!==t),S()},perfectDaysCount(){return bt(()=>Object.keys(c.days).filter(t=>{const e=this.scoreFor(t);return e.max>0&&e.percent===100}).length)},taskStreak(t,e){let a=e,i=0;(r=>{const o=c.days[r];return!o||!Array.isArray(o.tasks)?!1:o.tasks.some(l=>l.sourcePinId===t&&l.done)})(a)||(a=Yt(a));let s=0;for(;i<400;){i+=1;const r=c.days[a];if(!r||!Array.isArray(r.tasks))break;if(r.tasks.some(o=>o.sourcePinId===t&&o.done)){s+=1,a=Yt(a);continue}break}return s},goalProgress(t,e){const a=e||R();if(t.kind==="habit-streak"){const n=this.habitStreak(t.targetId,a);return{current:n,target:t.targetDays,done:n>=t.targetDays}}if(t.kind==="task-streak"){const n=this.taskStreak(t.targetId,a);return{current:n,target:t.targetDays,done:n>=t.targetDays}}if(t.kind==="task-list"){const n=t.tasks||[],s=this._goalDoneCount(t);return{current:s,target:Math.max(n.length,1),done:n.length>0&&s===n.length}}const i=this.perfectDaysCount();return{current:i,target:t.targetDays,done:i>=t.targetDays}},checkGoalsDetailed(t){const e=t||R(),a=[],i=[];return c.goals.forEach(n=>{const s=this.goalProgress(n,e),r=c.badges.find(o=>o.goalId===n.id);if(s.done){if(r)return;const o={id:it("b"),goalId:n.id,title:n.title,tier:n.tier,rewardTitle:n.rewardTitle,earnedAt:new Date().toISOString()};c.badges.push(o),a.push(o);return}r&&(c.badges=c.badges.filter(o=>o.goalId!==n.id),i.push(r))}),(a.length||i.length)&&S(),{awarded:a,revoked:i}},checkGoals(t){return this.checkGoalsDetailed(t).awarded},scoreFor(t){return bt(()=>this._scoreFor(t))},_scoreFor(t){const e=this.getDay(t),a=this.getHabits(t),i=this.isLocked(t),n=c.settings.showConscious!==!1,s=a.reduce((w,k)=>{const T=this.habitRating(t,k.id);return w+Math.round(ot(k,t)*T/5)},0),r=n?a.reduce((w,k)=>w+(this.habitRating(t,k.id)>0?K(k.consciousPoints):0),0):0,o=e.tasks.reduce((w,k)=>w+(k.done?k.points:0),0),l=a.reduce((w,k)=>w+ot(k,t),0),u=n?a.reduce((w,k)=>w+K(k.consciousPoints),0):0,g=e.tasks.reduce((w,k)=>w+k.points,0),v=s+r+o,h=l+u+g,p=a.filter(w=>e.habitMissed&&e.habitMissed[w.id]?!0:i&&this.habitRating(t,w.id)<=0).length,A=e.tasks.filter(w=>w.done?!1:w.missed===!0?!0:w.missed===!1?!1:i).length;return{earned:v,max:h,habitScore:s,consciousScore:r,maxConscious:u,taskScore:o,completedHabits:a.filter(w=>this.habitRating(t,w.id)>0).length,habitAvg:a.length?Math.round(a.reduce((w,k)=>w+this.habitRating(t,k.id),0)/a.length*10)/10:0,totalHabits:a.length,completedTasks:e.tasks.filter(w=>w.done).length,totalTasks:e.tasks.length,missedHabits:p,missedTasks:A,percent:h?Math.round(v/h*100):0,locked:i,submittedAt:e.submittedAt}},monthKeys(t){const e=String(t).slice(0,7);return Object.keys(c.days).filter(a=>a.startsWith(e)).sort()},rangeKeys(t,e){const a=[],i=new Date(`${t}T00:00:00`),n=new Date(`${e}T00:00:00`);let s=0;for(;i<=n&&s<732;)s+=1,a.push(R(i)),i.setDate(i.getDate()+1);return a},resolveRange(t,e){if(t==="day")return[e,e];if(t==="week"){const i=new Date(`${e}T00:00:00`),n=new Date(i);n.setDate(i.getDate()-(i.getDay()-this.getWeekStart()+7)%7);const s=new Date(n);return s.setDate(n.getDate()+6),[R(n),R(s)]}if(t==="month"){const[i,n]=e.split("-").map(Number),s=`${i}-${String(n).padStart(2,"0")}-01`,r=new Date(i,n,0).getDate(),o=`${i}-${String(n).padStart(2,"0")}-${String(r).padStart(2,"0")}`;return[s,o]}if(t==="year"){const i=e.slice(0,4);return[`${i}-01-01`,`${i}-12-31`]}const a=Object.keys(c.days).sort();return a.length?[a[0],a[a.length-1]>e?a[a.length-1]:e]:[e,e]},exportRows(t,e){return bt(()=>this._exportRows(t,e))},_exportRows(t,e){return this.rangeKeys(t,e).map(a=>{const i=this.getDay(a),n=this.getHabits(a),s=this.scoreFor(a),r=this.isLocked(a),o=(u,g)=>g>0?"done":r?"missed":"pending",l=u=>u.done?"done":r?"missed":"pending";return{date:a,earned:s.earned,max:s.max,percent:s.percent,habitScore:s.habitScore,consciousScore:s.consciousScore||0,taskScore:s.taskScore,locked:r,missedHabits:s.missedHabits||0,missedTasks:s.missedTasks||0,note:i.note||"",habits:n.map(u=>{const g=this.habitRating(a,u.id);return{name:u.name,description:String(u.description||""),category:mt(M(u.category)),tags:L(u.tags),points:ot(u,a),consciousPoints:this.consciousEnabled()?K(u.consciousPoints):0,upgrade:this.habitUpgrade(u.id,a),upgradeType:(this.habitUpgradeEntry(u.id,a)||{}).type||null,rating:g,earned:Math.round(ot(u,a)*g/5)+(g>0&&this.consciousEnabled()?K(u.consciousPoints):0),status:o(u.id,g)}}),tasks:i.tasks.map(u=>({title:u.title,category:mt(M(u.category)),tags:L(u.tags),points:u.points,rating:Math.max(0,Math.min(5,Number(u.rating)||0)),done:!!u.done,earned:u.done?u.points:0,status:u.forwardedFrom?`forwarded from ${u.forwardedFrom}`:l(u),forwardedFrom:u.forwardedFrom||"",forwardedTo:Array.isArray(u.forwardedTo)?u.forwardedTo:[],description:u.description||"",hasImage:!!u.image}))}})},history(t=14){return bt(()=>Object.keys(c.days).sort().reverse().slice(0,t).map(a=>({date:a,...this.scoreFor(a),note:c.days[a].note,locked:wt(a),submittedAt:c.days[a].submittedAt})))},week(t){return bt(()=>{const e=new Date(t);return e.setDate(e.getDate()-(e.getDay()-this.getWeekStart()+7)%7),e.setHours(0,0,0,0),Array.from({length:7},(a,i)=>{const n=new Date(e);n.setDate(e.getDate()+i);const s=R(n),r=c.days[s];return{date:s,label:n.toLocaleDateString(void 0,{weekday:"short"}),dayOfMonth:n.getDate(),hasRecord:!!r,note:String(r&&r.note||""),locked:wt(s),...this.scoreFor(s)}})})}};function jn(t){return t>=90?"Excellent":t>=75?"Great day":t>=50?"Keep going":t>0?"Started":"No score yet"}function B(t){return new Date(`${t}T00:00:00`).toLocaleDateString(void 0,{weekday:"long",month:"short",day:"numeric"})}function ss(t){return t?new Date(t).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):""}function He(t){return t>=5?"Excellent":t>=4?"Great":t>=3?"Good":t>=2?"Fair":t>=1?"Low":"Not rated"}const Xe=document.getElementById("app"),On="daily-report-2026-12-14T18-53-18-mxnmrteo",en=`v1.1 — Auto-update · Offline · Backup (${On.slice(-8)})`;let y=d.todayKey(),F="today",x=null,$=null,j=!1,xt=!1;const we=new Set;let Et=!1,Ie=!1,jt=null,yt=!1,Fe=!1,fa=null,vt="Idle.",at="week",st="all",lt=0,Re=null,V="month",je=null,_=[],ft=0,It=null;const St=new Set,Gt=new Map;let Kt=!1,Se="all",dt="short",_t="1 Week";const Xt=new Set;let Ae=null;const xe=new Set,te=new Set;let ga=null,Ft=null;window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),jt=t});window.addEventListener("appinstalled",()=>{jt=null,m("Second Mind installed"),b()});const os=[["default","Default"],["points","Points"],["category","Category"],["tags","Tags"],["custom","Custom"]];function an(t){const e=new Date(`${y}T00:00:00`);e.setDate(e.getDate()+t),y=d.todayKey(e)}let Ze=d.todayKey();function Ha(){const t=d.todayKey();if(t===Ze)return!1;const e=Ze;return Ze=t,y===e&&(y=t),Re=null,je=null,_=[],ft=0,lt=0,!0}function C(t){return{home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',profile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="9"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H8a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V8c.3.7.9 1.2 1.6 1.3H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1.7z"/></svg>',pin:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l-1 7 3 3v2H7v-2l3-3z" fill="currentColor" stroke="none"/><path d="M12 16v5"/></svg>',forward:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',swap:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/></svg>',undo:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/></svg>',habit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',archive:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18v4H3zM5 11v9h14v-9M9.5 15h5"/></svg>',trash:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',grip:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',cal:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',edit:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>',eye:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>'}[t]}function Bn(t,e,a){return`
    <div class="stars" data-habit="${t}">
      ${[1,2,3,4,5].map(i=>`
            <button type="button" class="star ${i<=e?"on":""}" data-action="rate-habit" data-id="${t}" data-rating="${i}" ${a?"disabled":""} aria-label="${i} star">★</button>
          `).join("")}
    </div>
  `}function Gn(t,e,a){return`
    <div class="stars stars-small" data-task="${t}">
      ${[1,2,3,4,5].map(i=>`
            <button type="button" class="star small ${i<=e?"on":""}" data-action="rate-task" data-id="${t}" data-rating="${i}" ${a?"disabled":""} aria-label="${i} star">★</button>
          `).join("")}
    </div>
  `}function _n(t){const e=Number(t)||0;return e?`<span class="conscious-badge">🧠 +${e}</span>`:'<span class="item-meta">No conscious pts</span>'}function Oe(t,e){const a=d.habitUpgradeEntry(t,e);return a?a.type==="degree"?`<span class="upgrade-badge">🎯 ${f(a.value)}</span>`:`<span class="upgrade-badge">🎯 ${a.value}/day</span>`:""}const rs=["mentally","psychology","physically","spiritually","socially"];function Lt(t){const a=d.getCategories().find(s=>s.id===t),i=a&&a.color?a.color:q(t);return`<span class="cat-badge ${rs.includes(t)?`cat-${t}`:"cat-custom"}" style="background:${i}22;color:${i};box-shadow:inset 0 0 0 1px ${i}55">${f(mt(t))}</span>`}function qn(t){const e=t||document,a=e.querySelector(".upgrade-points-preview");if(!a)return;const i=e.querySelector('input[name="points"]'),n=e.querySelector('input[name="upgradePointsDelta"]'),s=e.querySelector('input[name="upgradeDirection"]'),r=Math.max(1,Math.min(100,Number(i?i.value:0)||0)),o=Math.max(0,Math.min(100,Number(n?n.value:0)||0)),l=s&&s.value==="degrade",u=Math.max(1,Math.min(100,l?r-o:r+o));a.textContent=`Points from ${B(y)}: ${r} → ${u}`}document.addEventListener("input",t=>{t.target&&t.target.name==="upgradePointsDelta"&&qn(t.target.closest(".sheet")||document)});function ma(t){const e=String(t||"");if(!e)return"Deleted";const a=new Date(e);return Number.isNaN(a.getTime())?"Deleted":`Deleted ${a.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}`}const nn={mentally:"#5b8cff",psychology:"#a06bff",physically:"#22b07d",spiritually:"#e8a51c",socially:"#14b8a6"},sn=["#f472b6","#38bdf8","#fb923c","#a3e635","#facc15","#e879f9"];function q(t,e){const i=d.getCategories().find(n=>n.id===t);return i&&i.color?i.color:nn[t]?nn[t]:sn[(e??0)%sn.length]}function gt(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?`<div class="tag-row">${e.map(a=>`<span class="tag-chip">#${f(a)}</span>`).join("")}</div>`:""}function Wn(t){return!t||!t.image?"":`<button type="button" class="task-img-thumb" data-action="view-task-image" data-id="${t.id}" aria-label="View attached photo"><img src="${t.image}" alt="Task photo" loading="lazy" /></button>`}function Un(t){const e=String(t||"");if(!e.trim())return"";const a=e.split(`
`),i=/^\s*(?:•|-|[*])\s+(.*)$/,n=/^\s*\d+[.)]\s+(.*)$/;let s="",r=null;const o=()=>{r&&(s+=r==="ul"?"</ul>":"</ol>",r=null)};return a.forEach(l=>{const u=i.exec(l),g=!u&&n.exec(l);u?(r!=="ul"&&(o(),s+='<ul class="note-list">',r="ul"),s+=`<li>${f(u[1])||"&nbsp;"}</li>`):g?(r!=="ol"&&(o(),s+='<ol class="note-list">',r="ol"),s+=`<li>${f(g[1])||"&nbsp;"}</li>`):l.trim()?(o(),s+=`<p class="note-text">${f(l)}</p>`):(o(),s+='<p class="note-text">&nbsp;</p>')}),o(),s}function ds(t){const e=Un(t);return e?`<div class="note" style="margin-top:10px">${e}</div>`:""}function ne(t){return String(t||"").split(`
`).map(e=>e.replace(/^\s*(?:•|-|\*|\d+[.)])\s*/,"").trim()).filter(Boolean)}function ie(t){return t.map(e=>`• ${e}`).join(`
`)}function on(t,e){const a=String(t||"").split(`
`).map(i=>i.replace(/^\s*(?:•|-|\*)\s+/,"").trim()).filter(Boolean);return a.length?`<ul class="note-list idea-list">${a.map((i,n)=>`
        <li>
          <span>${f(i)}</span>
          ${e?"":`<button class="idea-remove" data-action="remove-idea" data-index="${n}" title="Remove idea" aria-label="Remove idea">✕</button>`}
        </li>`).join("")}</ul>`:""}function zn(t,e,a){if(!t||t.disabled)return;const i=t.value||"",n=i.split(`
`),s=i.slice(0,t.selectionStart).split(`
`).length-1,r=i.slice(0,t.selectionEnd).split(`
`).length-1,o=t.selectionStart!==t.selectionEnd,l=o?s:0,u=o?r:n.length-1;if(e==="bullets"){const g=n.slice(l,u+1).every(v=>/^\s*(?:•|-|[*])\s+/.test(v)||!v.trim());for(let v=l;v<=u;v++)n[v].trim()&&(g?n[v]=n[v].replace(/^\s*(?:•|-|[*])\s+/,""):/^\s*(?:•|-|[*])\s+/.test(n[v])||(n[v]=`• ${n[v].replace(/^\s*/,"")}`))}else{const g=n.slice(l,u+1).every(h=>/^\s*\d+[.)]\s+/.test(h)||!h.trim());let v=1;for(let h=l;h<=u;h++){if(!n[h].trim())continue;const p=n[h].replace(/^\s*(?:\d+[.)]|•|-|[*])\s+/,"").replace(/^\s*/,"");n[h]=g?p:`${v}. ${p}`,v+=1}}t.value=n.join(`
`),a&&a(t.value);try{t.focus()}catch{}}function rn(t){zn(document.getElementById("day-note"),t,e=>d.setNote(y,e))}function dn(t){zn(document.getElementById("profile-values"),t,e=>d.setProfileField("values",e))}function ls(t){return new Promise(e=>{if(!t||!String(t.type||"").startsWith("image/"))return e(null);const a=URL.createObjectURL(t),i=new Image,n=()=>{try{URL.revokeObjectURL(a)}catch{}},s=(r,o)=>new Promise(l=>{let u=i.naturalWidth||0,g=i.naturalHeight||0;if(!u||!g)return l(null);const v=Math.min(1,r/Math.max(u,g));u=Math.max(1,Math.round(u*v)),g=Math.max(1,Math.round(g*v));const h=document.createElement("canvas");h.width=u,h.height=g;try{h.getContext("2d").drawImage(i,0,0,u,g),l(h.toDataURL("image/jpeg",o))}catch{l(null)}});i.onload=async()=>{try{let r=await s(900,.72);r&&r.length>he&&(r=await s(600,.62)),r&&r.length>he&&(r=await s(400,.55)),n(),e(r&&r.length<=he?r:null)}catch{n(),e(null)}},i.onerror=()=>{n(),e(null)},i.src=a})}function ln(t,e){return`
    <select class="sort-select" data-sort-kind="${t}" aria-label="Sort ${t}">
      ${os.map(([a,i])=>`<option value="${a}" ${e===a?"selected":""}>${i}</option>`).join("")}
    </select>
  `}function cs(t){const e=d.getBadges(),a=d.topBadges(3),i=t.max>0&&t.percent===100,n=Ie?e:a;return`
    <section class="section rewards-section">
      <div class="section-head">
        <h2>Rewards</h2>
        ${e.length>3?`<button class="ghost-btn compact" data-action="toggle-badges">${Ie?"Show less":`More (${e.length}) ›`}</button>`:""}
      </div>
      ${i?`
        <div class="trophy-card">
          <div class="trophy-cup">🏆</div>
          <div>
            <div class="item-title">Gold Cup — Perfect day!</div>
            <div class="item-meta">100% of points on ${B(y)}</div>
          </div>
        </div>
      `:""}
      ${e.length?`
        <div class="rewards-grid">
          ${n.map(s=>`
            <article class="reward-card tier-${s.tier}">
              <div class="reward-medal">${Pe(s.tier)}</div>
              <div>
                <div class="item-title">${f(s.rewardTitle||s.title)}</div>
                <div class="item-meta">${f(s.title)} · ${Pn(s.tier)} · ${B((s.earnedAt||"").slice(0,10))}</div>
              </div>
            </article>
          `).join("")}
        </div>
      `:'<div class="empty">No rewards yet. Set a goal in Settings → Goals &amp; Rewards.</div>'}
    </section>
  `}function Be(t){return`<span class="streak-badge">${t} day streak</span>`}function Vn(t){return t?`<span class="forward-badge from">↩ Forwarded from ${f(t)}</span>`:""}function Ge(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?`<span class="forward-badge to">↪ Forwarded to ${f(e[e.length-1])}</span>`:""}function Yn(t){return t?`<span class="forward-badge replace from">⇄ Replaced from ${f(t)}</span>`:""}function us(t){const e=d.getAllHabits().map(a=>({habit:a,to:d.habitReplacedTo(y,a.id)})).filter(a=>a.to);return e.length?`
    <div class="replaced-away">
      ${e.map(({habit:a,to:i})=>`
        <button type="button" class="forward-badge replace undo" data-action="undo-replace-habit" data-id="${a.id}" data-from="${y}" data-to="${i}" ${t?"disabled":""} title="${t?"Unlock the day to undo this":`Put ${f(a.name)} back on ${f(y)}`}">
          ⇄ ${f(a.name)} → ${f(i)}
        </button>`).join("")}
    </div>
  `:""}function Jn(t,e){if(e)return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" disabled title="Unlock the day to replace it">${C("swap")}</button>`;const a=d.habitReplaceDays(y,t);if(!a.allowed){const i=d.findHabit(t),n=i&&i.pin&&i.pin.mode==="forever"?"Pinned forever — no replace option":"No replace days before its next due day";return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" disabled title="${n}">${C("swap")}</button>`}return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" title="Replace this day with one of the ${a.days.length} day${a.days.length===1?"":"s"} before ${a.next}">${C("swap")}</button>`}function ps(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()+1),d.todayKey(e)}function Qn(){return`<button type="button" class="ghost-btn compact edit-toggle-btn ${j?"on":""}" data-action="toggle-edit" title="${j?"Done editing":"Edit Mode"}" aria-label="${j?"Done editing":"Edit Mode"}" aria-pressed="${j?"true":"false"}">${C("edit")}</button>`}function fs(t){return t?'<span class="lock-badge">Locked</span>':'<span class="open-badge">Open</span>'}function gs(){d.checkGoals(y);const t=d.getDay(y),e=d.getSettings(),a=e.showConscious!==!1,i=d.getHabits(y),n=d.getTasks(y),s=d.scoreFor(y),r=jn(s.percent),o=y===d.todayKey(),l=d.isLocked(y),u=d.getSectionCollapsed("habit"),g=d.getSectionCollapsed("task"),v=new Date(`${y}T00:00:00`).toLocaleDateString(void 0,{weekday:"long"}),h=new Date(`${y}T00:00:00`).toLocaleDateString(void 0,{month:"short",day:"numeric"});return`
    <div class="topbar">
      <div>
        <p class="kicker">${o?"Today":"Daily report"} · <span class="day-pill">${v}</span></p>
        <h1>${h}</h1>
      </div>
      <div class="date-nav">
        <button class="icon-btn" data-action="prev-day" aria-label="Previous day">‹</button>
        <button class="icon-btn" data-action="open-day-cal" aria-label="Jump to a day" title="Jump to a day">${C("cal")}</button>
        <button class="icon-btn" data-action="next-day" aria-label="Next day">›</button>
      </div>
    </div>

    <section class="score-hero ${l?"is-locked":""}">
      <div class="score-row">
        <div>
          <div class="score-value">${s.earned}</div>
          <div class="score-unit">of ${s.max||0} points</div>
        </div>
        <div class="hero-side">
          ${fs(l)}
          <div class="grade-pill">${r}</div>
        </div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${s.percent}%"></div></div>
      <div class="stats-grid ${a?"stats-4":"stats-3"}">
        <div class="stat"><span class="muted">Habits</span><b>${s.completedHabits}/${s.totalHabits}</b></div>
        <div class="stat"><span class="muted">Tasks</span><b>${s.completedTasks}/${s.totalTasks}</b></div>
        ${a?`<div class="stat"><span class="muted">Conscious</span><b>+${s.consciousScore||0}</b></div>`:""}
        <div class="stat"><span class="muted">Score</span><b>${s.percent}%</b></div>
      </div>
      <p class="lock-hint">
        ${l?`Submitted${t.submittedAt?` at ${ss(t.submittedAt)}`:""}.${(s.missedHabits||0)+(s.missedTasks||0)>0?` ${(s.missedHabits||0)+(s.missedTasks||0)} missed (${s.missedHabits||0} habits, ${s.missedTasks||0} tasks) — unchecked items count as missed.`:" Nothing missed — all done."} Unlock in Settings to edit.`:`Auto-locks at ${e.lockTime}. Submit when the day is done. Unchecked items will count as missed once locked.`}
      </p>
      ${l?'<button class="ghost-btn full" data-action="goto-settings">Unlock in Settings</button>':'<button class="primary-btn full" data-action="submit-day">Submit and lock report</button>'}
      <div class="export-row">
        <span class="muted">Export:</span>
        <button class="ghost-btn compact" data-action="open-export">Excel / JSON / PDF</button>
      </div>
    </section>

    ${cs(s)}

    <div class="home-edit-row">${Qn()}</div>

    <section class="section ${u?"is-collapsed":""}">
      <div class="section-head">
        <div class="section-title">
          <button type="button" class="section-toggle" data-action="toggle-home-section" data-id="habit" aria-expanded="${u?"false":"true"}" title="${u?"Expand habits":"Collapse habits"}">${u?"▸":"▾"}</button>
          <h2>Habits</h2>
        </div>
        <div class="head-actions">
          ${ln("habit",e.habitSort||"default")}
          <button class="ghost-btn compact view-toggle" data-action="toggle-home-view" data-id="habit" title="Show titles only or full details for habits">${C("eye")} ${d.getHomeView("habit")==="full"?"Full":"Titles"}</button>
          <span class="points">+${s.habitScore}${a&&s.consciousScore?` +${s.consciousScore}🧠`:""} pts</span>
        </div>
      </div>
      ${u?"":`
      ${["default","custom"].includes(e.habitSort||"default")&&i.length>1?'<p class="muted tight">Hold the grip button on a card, then drag it to a new spot.</p>':""}
      <div class="list">
        ${i.length?i.map(p=>{const A=d.habitRating(y,p.id),w=A>0,k=!w&&l,T=d.habitStreak(p.id,y),N=a&&Number(p.consciousPoints)||0,W=d.getHomeView("habit"),ht=W==="full"||te.has(`habit:${p.id}`),ai=ht||j;return`
                    <article class="item-card ${w?"done":""} ${k?"missed":""} ${l?"is-locked":""} ${ht?"":"is-compact"}" style="border-left:3px solid ${q(p.category)}" data-sortable="habit" data-id="${p.id}">
                      <button class="check" data-action="toggle-habit" data-id="${p.id}" ${l?"disabled":""}>✓</button>
                      <div class="item-body">
                        ${W==="compact"?`<button type="button" class="item-title-btn" data-action="toggle-home-card" data-id="habit:${p.id}" aria-expanded="${ht?"true":"false"}" title="${ht?"Hide details":"Show details"}">
                                <span class="item-title">${f(p.name)} ${k?'<span class="missed-badge">Missed</span>':""}</span>
                                <span class="home-card-chev" aria-hidden="true">${ht?"▾":"▸"}</span>
                              </button>`:`<div class="item-title">${f(p.name)} ${k?'<span class="missed-badge">Missed</span>':""}</div>`}
                        ${ht?`
                          <div class="item-meta">${Lt(p.category)} ${p.pin?Bt(p.pin):"Not pinned"} · ${A?`${A}/5 ${He(A)}`:l?"Missed":"Not rated"} ${Oe(p,y)}</div>
                          ${p.description?`<p class="item-desc">${f(p.description)}</p>`:""}
                          ${a?`<div class="item-meta">${Be(T)} ${_n(N)}</div>`:`<div class="item-meta">${Be(T)}</div>`}
                          ${Ge(d.habitForwardedTo(y,p.id))}
                          ${Yn(d.habitReplacedFrom(y,p.id))}
                          ${gt(p.tags)}
                          ${Bn(p.id,A,l)}
                        `:`${Oe(p,y)}`}
                      </div>
                      <div class="item-side">
                        <div class="points">+${d.habitPoints(p,y)}${N?` +${N}🧠`:""}</div>
                      </div>
                      ${ai?`
                      <div class="item-actions">
                        <button class="drag-handle" aria-label="Hold and drag to reorder" title="Hold and drag to reorder" ${l?"disabled":""}>${C("grip")}</button>
                        <div class="mini-actions">
                          ${j?`<button class="mini-btn" data-action="open-upgrade-habit" data-id="${p.id}" ${l?"disabled":""} title="Upgrade or Degrade" aria-label="Upgrade or Degrade ${f(p.name)}">▲</button>`:""}
                          ${j?`<button class="mini-btn on" data-action="open-edit-habit" data-id="${p.id}" ${l?"disabled":""}>Edit</button>`:""}
                          ${Jn(p.id,l)}
                          <button class="mini-btn ${p.pin?"on":""}" data-action="open-pin-habit" data-id="${p.id}" ${l?"disabled":""} title="Pin habit">${C("pin")}</button>
                          <button class="mini-btn" data-action="archive-habit" data-id="${p.id}" ${l?"disabled":""} title="Archive habit" aria-label="Archive habit">${C("archive")}</button>
                        </div>
                      </div>
                        `:""}
                    </article>
                  `}).join(""):'<div class="empty">No habits for this day. Tap + to add one.</div>'}
      </div>
      ${us(l)}
      `}
    </section>

    <section class="section ${g?"is-collapsed":""}">
      <div class="section-head">
        <div class="section-title">
          <button type="button" class="section-toggle" data-action="toggle-home-section" data-id="task" aria-expanded="${g?"false":"true"}" title="${g?"Expand tasks":"Collapse tasks"}">${g?"▸":"▾"}</button>
          <h2>Tasks</h2>
        </div>
        <div class="head-actions">
          ${ln("task",e.taskSort||"default")}
          <button class="ghost-btn compact view-toggle" data-action="toggle-home-view" data-id="task" title="Show titles only or full details for tasks">${C("eye")} ${d.getHomeView("task")==="full"?"Full":"Titles"}</button>
          <span class="points">+${s.taskScore} pts</span>
        </div>
      </div>
      ${g?"":`
      ${["default","custom"].includes(e.taskSort||"default")&&n.length>1?'<p class="muted tight">Hold the grip button on a card, then drag it to a new spot.</p>':""}
      <div class="list">
        ${n.length?n.map(p=>{const A=!!p.sourcePinId,w=A?d.findPinnedTask(p.sourcePinId):null,k=Math.max(0,Math.min(5,Number(p.rating)||0)),T=!p.done&&l,N=d.getHomeView("task"),W=N==="full"||te.has(`task:${p.id}`),ht=W||j;return`
                    <article class="item-card ${p.done?"done":""} ${T?"missed":""} ${l?"is-locked":""} ${W?"":"is-compact"}" style="border-left:3px solid ${q(p.category)}" data-sortable="task" data-id="${p.id}">
                      <button class="check" data-action="toggle-task" data-id="${p.id}" ${l?"disabled":""}>✓</button>
                      <div class="item-body">
                        ${N==="compact"?`<button type="button" class="item-title-btn" data-action="toggle-home-card" data-id="task:${p.id}" aria-expanded="${W?"true":"false"}" title="${W?"Hide details":"Show details"}">
                                <span class="item-title">${f(p.title)} ${T?'<span class="missed-badge">Missed</span>':""}</span>
                                <span class="home-card-chev" aria-hidden="true">${W?"▾":"▸"}</span>
                              </button>`:`<div class="item-title">${f(p.title)} ${T?'<span class="missed-badge">Missed</span>':""}</div>`}
                        ${W?`
                          <div class="item-meta">${Lt(p.category)} ${w?Bt(w.pin):"One-time task"} · ${p.done?"Done":l?"Missed":"Pending"} · ${k?`${k}/5 ${He(k)}`:"No rating"}</div>
                          ${p.description?`<p class="item-desc">${f(p.description)}</p>`:""}
                          ${Vn(p.forwardedFrom)}
                          ${Ge(p.forwardedTo)}
                          ${gt(p.tags)}
                          ${p.image?'<span class="task-img-badge">📷 Photo attached</span>':""}
                          ${Wn(p)}
                          ${Gn(p.id,k,l)}
                        `:""}
                      </div>
                      <div class="item-side">
                        <div class="points">+${p.points}</div>
                      </div>
                      ${ht?`
                      <div class="item-actions">
                        <button class="drag-handle" aria-label="Hold and drag to reorder" title="Hold and drag to reorder" ${l?"disabled":""}>${C("grip")}</button>
                        <div class="mini-actions">
                          ${j?`<button class="mini-btn on" data-action="open-edit-task" data-id="${p.id}" ${l?"disabled":""}>Edit</button>`:""}
                          <button class="mini-btn" data-action="open-forward-task" data-id="${p.id}" ${l?"disabled":""} title="Forward task to another day">${C("forward")}</button>
                          <button class="mini-btn ${A?"on":""}" data-action="open-pin-task" data-id="${p.id}" ${l?"disabled":""} title="Pin task">${C("pin")}</button>
                          <button class="mini-btn" data-action="archive-task" data-id="${p.id}" ${l?"disabled":""} title="Archive task" aria-label="Archive task">${C("archive")}</button>
                          ${j?`<button class="mini-btn danger" data-action="remove-task" data-id="${p.id}" ${l?"disabled":""} title="Delete task" aria-label="Delete task">${C("trash")}</button>`:""}
                        </div>
                      </div>
                          `:""}
                    </article>
                  `}).join(""):'<div class="empty">No tasks yet. Tap + to add one.</div>'}
      </div>
      `}
    </section>

    <section class="section">
      <div class="section-head"><h2>Day note</h2></div>
      ${l?"":`
        <div class="note-toolbar">
          <button type="button" class="ghost-btn compact" data-action="note-bullets" title="Bullet list (select lines or whole note)">• Bullets</button>
          <button type="button" class="ghost-btn compact" data-action="note-numbered" title="Numbered list (select lines or whole note)">1. Numbered</button>
        </div>
      `}
      <textarea id="day-note" placeholder="How did today go? Tip: use • Bullets for lists." ${l?"disabled":""}>${f(t.note)}</textarea>
    </section>

    ${ms()}
  `}function ms(){const t=d.getArchivedHabits(),e=d.getArchivedTasks(),a=t.length+e.length,i=[...e.map(n=>`
      <article class="manage-card archived" style="border-left:4px solid ${q(n.category)}">
        <div class="section-head">
          <div>
            <div class="item-title">${f(n.title)} <span class="archive-kind">Task</span></div>
            <div class="item-meta">${Lt(n.category)} · +${n.points} pts${n.fromDate?` · from ${f(n.fromDate)}`:""}${n.originDate&&n.originDate!==n.fromDate?` · created ${f(n.originDate)}`:""} · ${ma(n.archivedAt)}</div>
            ${n.description?`<p class="item-desc">${f(n.description)}</p>`:""}
            ${gt(n.tags)}
          </div>
          <div class="mini-actions">
            <button class="mini-btn on" data-action="restore-task" data-id="${n.id}" title="Restore task to the selected day" aria-label="Restore task">${C("undo")}</button>
            ${j?`<button class="mini-btn danger" data-action="delete-archived-task" data-id="${n.id}" title="Delete permanently" aria-label="Delete permanently">${C("trash")}</button>`:""}
          </div>
        </div>
      </article>
    `),...t.map(n=>`
      <article class="manage-card archived" style="border-left:4px solid ${q(n.category)}">
        <div class="section-head">
          <div>
            <div class="item-title">${f(n.name)} <span class="archive-kind">Habit</span></div>
            <div class="item-meta">${Lt(n.category)} · +${d.habitPoints(n,(n.archivedAt||"").slice(0,10))} pts${n.pin?` · ${Bt(n.pin)}`:" · Pin ended"} · ${ma(n.archivedAt)}</div>
            ${n.description?`<p class="item-desc">${f(n.description)}</p>`:""}
            ${gt(n.tags)}
          </div>
          <div class="mini-actions">
            <button class="mini-btn on" data-action="restore-habit" data-id="${n.id}" title="Restore habit" aria-label="Restore habit">${C("undo")}</button>
            <button class="mini-btn danger" data-action="delete-archived-habit" data-id="${n.id}" title="Delete permanently" aria-label="Delete permanently">${C("trash")}</button>
          </div>
        </div>
      </article>
    `)];return`
    <section class="section archive-section">
      <button type="button" class="archive-head" data-action="toggle-archive" aria-expanded="${Et}">
        <span class="archive-title">${C("archive")} Archive</span>
        <span class="archive-count">${a}</span>
        <span class="archive-chevron" aria-hidden="true">${Et?"▾":"▸"}</span>
      </button>
      ${Et?`<div class="archive-list">${a?i.join(""):'<div class="empty">Nothing archived yet. Use the archive button on a habit or task to set it aside here.</div>'}</div>`:""}
    </section>
  `}function Te(t){return t==="short"?"#short":t==="medium"?"#medium":"#long"}function hs(){const t=d.getProfile(),e=!!t.locked,a=e?"disabled":"",i=Array.isArray(t.whoAmI)?t.whoAmI:[],n=Array.isArray(t.lifeAreas)?t.lifeAreas:[],s=Array.isArray(t.pGoals)?t.pGoals:[],r=Array.isArray(t.quotes)?t.quotes:[],o=d.profileGoalDurations();o[dt].includes(_t)||(_t=o[dt][0]);const l=k=>s.filter(T=>T.term===k).length,u=(Se==="all"?s:s.filter(k=>k.term===Se)).slice().sort((k,T)=>String(k.createdAt).localeCompare(String(T.createdAt))),g=r.slice().sort((k,T)=>!!k.fav!=!!T.fav?k.fav?-1:1:String(T.createdAt).localeCompare(String(k.createdAt))),v=g.slice(0,3),h=g.slice(3),p=String(t.name||"?").trim().slice(0,1).toUpperCase()||"?",w=String(t.ideas||"").split(`
`).map(k=>k.replace(/^\s*(?:•|-|\*)\s+/,"").trim()).filter(Boolean).length;return`
    <div class="topbar">
      <div>
        <p class="kicker">Profile</p>
        <h1>${f(t.name)||"My profile"}</h1>
      </div>
      <div class="date-nav">
        ${e?'<span class="lock-badge">🔒 Locked</span>':'<span class="open-badge">Open</span>'}
        <button class="ghost-btn compact" data-action="${e?"unlock-profile":"lock-profile"}">${e?"Unlock":"Lock"}</button>
      </div>
    </div>

    ${e?'<div class="profile-lock-banner">🔒 Profile is locked — read only. Tap <b>Unlock</b> to edit.</div>':'<p class="muted tight" style="margin-bottom:14px">Everything here saves automatically on this device and is included in backups. Tap <b>Lock</b> when your profile is final.</p>'}

    <section class="score-hero profile-hero">
      <div class="profile-hero-row">
        <div class="profile-avatar">${f(p)}</div>
        <div style="flex:1;min-width:0">
          <div class="item-title" style="font-size:18px">${f(t.name)||"Your name"}</div>
          <div class="item-meta">${i.length?`${i.length} identities`:"No identities yet"} · ${n.length} life areas · ${s.length} goals · ${r.length} quotes</div>
          ${t.wantToBe?`<p class="item-desc" style="margin-top:6px">“${f(t.wantToBe.slice(0,140))}${t.wantToBe.length>140?"…":""}”</p>`:""}
        </div>
      </div>
    </section>

    <section class="manage-card" style="margin-bottom:10px">
      <h2>Identity</h2>
      <p class="muted tight">Your display name and who you want to be.</p>
      <label>Name
        <input data-profile="name" maxlength="80" value="${f(t.name)}" placeholder="Your name…" ${a} />
      </label>
      <label>Want to be
        <textarea data-profile="wantToBe" maxlength="1000" placeholder="The person I want to be…" style="min-height:76px" ${a}>${f(t.wantToBe)}</textarea>
      </label>
    </section>

    <section class="manage-card" style="margin-bottom:10px">
      <div class="section-head">
        <div>
          <h2>Who I am</h2>
          <p class="muted tight">A list — reorder with ↑ ↓.</p>
        </div>
        <span class="item-meta">${i.length}/50</span>
      </div>
      ${e?"":`
        <div style="display:flex;gap:8px;margin-bottom:10px">
          <input id="new-whoami" maxlength="120" placeholder="e.g. A disciplined father…" style="flex:1;min-width:0" />
          <button class="primary-btn compact-btn" data-action="add-whoami">Add</button>
        </div>
      `}
      <div class="habit-manage">
        ${i.length?i.map((k,T)=>`
          <article class="manage-card whoami-row">
            <span class="whoami-num">${T+1}</span>
            <input class="whoami-input" data-whoami="${k.id}" maxlength="120" value="${f(k.text)}" ${a} aria-label="Who I am ${T+1}" />
            ${e?"":`
              <div class="mini-actions">
                <button class="mini-btn" data-action="move-whoami" data-id="${k.id}" data-dir="-1" ${T===0?"disabled":""} title="Move up">↑</button>
                <button class="mini-btn" data-action="move-whoami" data-id="${k.id}" data-dir="1" ${T===i.length-1?"disabled":""} title="Move down">↓</button>
                <button class="mini-btn" data-action="remove-whoami" data-id="${k.id}" title="Remove">✕</button>
              </div>
            `}
          </article>
        `).join(""):'<div class="empty">Empty — add the roles and identities that define you.</div>'}
      </div>
    </section>

    <section class="manage-card" style="margin-bottom:10px">
      <div class="section-head">
        <div>
          <h2>Life Areas</h2>
          <p class="muted tight">Cards — tap one to open and describe it. Reorder with ↑ ↓.</p>
        </div>
        <span class="item-meta">${n.length}/20</span>
      </div>
      ${e?"":`
        <div style="display:flex;gap:8px;margin-bottom:10px">
          <input id="new-lifearea" maxlength="60" placeholder="e.g. Health, Family, Career…" style="flex:1;min-width:0" />
          <button class="primary-btn compact-btn" data-action="add-lifearea">Add</button>
        </div>
      `}
      ${n.length?`
        <div class="life-grid">
          ${n.map((k,T)=>{const N=It===k.id;return`
              <article class="life-card ${N?"open":""}">
                <div class="life-head">
                  <button type="button" class="life-toggle" data-action="toggle-lifearea" data-id="${k.id}" aria-expanded="${N?"true":"false"}">
                    <b>${f(k.title)}</b>
                    <span>${N?"▾":"▸"}</span>
                  </button>
                  ${e?"":`
                    <div class="mini-actions">
                      <button class="mini-btn" data-action="move-lifearea" data-id="${k.id}" data-dir="-1" ${T===0?"disabled":""} title="Move up">↑</button>
                      <button class="mini-btn" data-action="move-lifearea" data-id="${k.id}" data-dir="1" ${T===n.length-1?"disabled":""} title="Move down">↓</button>
                    </div>
                  `}
                </div>
                ${N?`
                  <div class="life-body">
                    ${e?k.description?`<p class="item-desc">${f(k.description)}</p>`:'<p class="item-meta">No description yet.</p>':`
                      <label>Title
                        <input data-lifearea-title="${k.id}" maxlength="60" value="${f(k.title)}" />
                      </label>
                      <label>Description
                        <textarea data-lifearea-desc="${k.id}" maxlength="1000" placeholder="What does this area mean to you? What is going well?" style="min-height:70px">${f(k.description)}</textarea>
                      </label>
                      <button class="ghost-btn compact danger" data-action="remove-lifearea" data-id="${k.id}">Remove area</button>
                    `}
                  </div>
                `:k.description?`<p class="item-desc life-preview">${f(k.description.slice(0,90))}${k.description.length>90?"…":""}</p>`:""}
              </article>
            `}).join("")}
        </div>
      `:'<div class="empty">No life areas yet — add Health, Family, Career, Faith…</div>'}
    </section>

    <div class="profile-duo">
      <section class="manage-card">
        <h2>My Vision</h2>
        <p class="muted tight">The future you are working toward.</p>
        <textarea data-profile="vision" maxlength="1000" placeholder="Describe your vision…" style="min-height:110px" ${a}>${f(t.vision)}</textarea>
      </section>
      <section class="manage-card">
        <h2>Core &amp; Personal Values</h2>
        <p class="muted tight">The principles you live by — one per line.</p>
        ${e?t.values.trim()?`<div class="values-list">${Un(t.values)}</div>`:'<p class="item-meta">No values yet.</p>':`
            <div class="note-toolbar">
              <button type="button" class="ghost-btn compact" data-action="values-bullets" title="Bullet list (select lines or all values)">• Bullets</button>
              <button type="button" class="ghost-btn compact" data-action="values-numbered" title="Numbered list (select lines or all values)">1. Numbered</button>
            </div>
            <textarea id="profile-values" data-profile="values" maxlength="1000" placeholder="e.g.&#10;• Honesty&#10;• Discipline&#10;• Mercy" style="min-height:110px">${f(t.values)}</textarea>
          `}
      </section>
    </div>

    <section class="manage-card" style="margin-bottom:10px;margin-top:10px">
      <div class="section-head">
        <div>
          <h2>Personal Ideas</h2>
          <p class="muted tight">Write down ideas, one per line — they show as bullet points. Tap a bullet to delete it.</p>
        </div>
        <span class="item-meta">${w}</span>
      </div>
      ${e?w?on(t.ideas,!0):'<p class="item-meta">No ideas yet.</p>':`
          <div class="form" style="margin-bottom:10px">
            <label>New idea
              <input id="new-idea" maxlength="200" placeholder="e.g. Build a habit tracker app" />
            </label>
            <div style="display:flex;gap:8px">
              <button class="primary-btn compact-btn" data-action="add-idea">Add idea</button>
            </div>
          </div>
          ${w?`${on(t.ideas,!1)}
               <p class="item-meta">Edit the text below — it saves itself.</p>
               <textarea data-profile="ideas" maxlength="4000" placeholder="• Idea one&#10;• Idea two" style="min-height:110px">${f(t.ideas)}</textarea>`:'<p class="item-meta">Empty — add your first idea above.</p>'}
        `}
    </section>

    <section class="manage-card" style="margin-bottom:10px;margin-top:10px">
      <div class="section-head">
        <div>
          <h2>Goals</h2>
          <p class="muted tight">One goal, one hashtag: <b>#short</b> = weeks · <b>#medium</b> = 1–3 months · <b>#long</b> = a year or more.</p>
        </div>
      </div>
      ${e?"":`
        <div class="form" style="margin-bottom:10px">
          <label>Goal
            <input id="new-pgoal" maxlength="200" placeholder="e.g. Read 12 books…" />
          </label>
          <div>
            <p class="item-meta">Hashtag it</p>
            <div class="chip-row">
              ${["short","medium","long"].map(k=>`<button type="button" class="chip hashtag-${k} ${dt===k?"on":""}" data-action="set-pgoal-term" data-term="${k}">${Te(k)}</button>`).join("")}
            </div>
          </div>
          <div class="row-2">
            <label>Timeframe
              <select id="new-pgoal-duration">
                ${o[dt].map(k=>`<option value="${f(k)}" ${_t===k?"selected":""}>${f(k)}</option>`).join("")}
              </select>
            </label>
            <label style="justify-content:flex-end">&nbsp;
              <button class="primary-btn compact-btn" data-action="add-pgoal">Add goal</button>
            </label>
          </div>
          <p class="item-meta">${dt==="short"?"Short term → pick a week (1–4 weeks).":dt==="medium"?"Medium term → pick a month up to 3 months.":"Long term → a year or more."}</p>
        </div>
      `}
      <div class="chip-row" style="margin-bottom:10px">
        ${[["all",`All (${s.length})`],["short",`#short (${l("short")})`],["medium",`#medium (${l("medium")})`],["long",`#long (${l("long")})`]].map(([k,T])=>`<button type="button" class="chip ${Se===k?"on":""}" data-action="set-pgoal-filter" data-filter="${k}">${T}</button>`).join("")}
      </div>
      <div class="habit-manage">
        ${u.length?u.map(k=>`
          <article class="manage-card pgoal-card term-${k.term}">
            <div class="pgoal-top">
              <span class="hashtag hashtag-${k.term}">${Te(k.term)}</span>
              <span class="duration-pill">⏳ ${f(k.duration)}</span>
              ${e?"":`<button class="mini-btn" data-action="remove-pgoal" data-id="${k.id}" title="Remove goal">✕</button>`}
            </div>
            ${e?`<div class="item-title" style="margin-top:6px">${f(k.text)}</div>`:`
                <input data-pgoal-text="${k.id}" maxlength="200" value="${f(k.text)}" style="margin-top:8px" aria-label="Goal text" />
                <div class="row-2" style="margin-top:8px">
                  <select data-pgoal-term="${k.id}" aria-label="Goal term">
                    ${["short","medium","long"].map(T=>`<option value="${T}" ${k.term===T?"selected":""}>${Te(T)}</option>`).join("")}
                  </select>
                  <select data-pgoal-duration="${k.id}" aria-label="Goal duration">
                    ${o[k.term].map(T=>`<option value="${f(T)}" ${k.duration===T?"selected":""}>${f(T)}</option>`).join("")}
                  </select>
                </div>
              `}
          </article>
        `).join(""):'<div class="empty">No goals here yet — add your first one above.</div>'}
      </div>
    </section>

    <section class="manage-card" style="margin-bottom:10px">
      <div class="section-head">
        <div>
          <h2>Quotes</h2>
          <p class="muted tight">Star your best 3 favourites — tap below to see the rest.</p>
        </div>
        <span class="item-meta">★ ${r.filter(k=>k.fav).length} · ${r.length} total</span>
      </div>
      ${e?"":`
        <div class="form" style="margin-bottom:10px">
          <label>Quote
            <textarea id="new-quote" maxlength="500" placeholder="Write a quote you live by…" style="min-height:64px"></textarea>
          </label>
          <div style="display:flex;gap:8px">
            <input id="new-quote-author" maxlength="80" placeholder="Author (optional)" style="flex:1;min-width:0" />
            <button class="primary-btn compact-btn" data-action="add-quote">Add</button>
          </div>
        </div>
      `}
      ${g.length?`
        <div class="quote-fav-head"><span class="item-title">★ Top 3 favourites</span></div>
        <div class="habit-manage" style="margin-bottom:8px">
          ${v.map(k=>cn(k,e)).join("")}
        </div>
        ${h.length?`
          <button class="ghost-btn compact full" data-action="toggle-quotes">${Kt?"Show less ▴":`More (${h.length}) — see the rest ▾`}</button>
          ${Kt?`<div class="habit-manage" style="margin-top:8px">${h.map(k=>cn(k,e)).join("")}</div>`:""}
        `:Kt&&!h.length?'<p class="item-meta">No more quotes — that is all of them.</p>':""}
      `:'<div class="empty">No quotes yet — add the words that move you.</div>'}
    </section>
  `}function cn(t,e){return`
    <article class="manage-card quote-card ${t.fav?"is-fav":""}">
      <p class="quote-text">“${f(t.text)}”</p>
      ${t.author?`<p class="item-meta">— ${f(t.author)}</p>`:""}
      <div class="quote-foot">
        ${e?`<span class="item-meta">${t.fav?"★ Favourite":""}</span>`:`
            <button class="mini-btn ${t.fav?"on":""}" data-action="toggle-quote-fav" data-id="${t.id}" title="Toggle favourite">★</button>
            <button class="mini-btn" data-action="remove-quote" data-id="${t.id}" title="Remove quote">✕</button>
          `}
      </div>
    </article>
  `}function bs(){document.querySelectorAll("[data-profile]").forEach(t=>{t.addEventListener("input",()=>{d.setProfileField(t.dataset.profile,t.value)||b()})}),document.querySelectorAll("[data-lifearea-title]").forEach(t=>{t.addEventListener("change",()=>{d.updateLifeArea(t.dataset.lifeareaTitle,{title:t.value}),b()})}),document.querySelectorAll("[data-lifearea-desc]").forEach(t=>{t.addEventListener("input",()=>{d.updateLifeArea(t.dataset.lifeareaDesc,{description:t.value})})}),document.querySelectorAll("[data-pgoal-text]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalText,{text:t.value}),b()})}),document.querySelectorAll("[data-pgoal-term]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalTerm,{term:t.value}),b()})}),document.querySelectorAll("[data-pgoal-duration]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalDuration,{duration:t.value}),b()})})}function ys(){const t=Xn(y,lt*7),e=d.week(new Date(`${t}T00:00:00`)),a=e.reduce((s,r)=>s+r.earned,0),i=Math.round(a/7),n=lt===0?"This week":lt===-1?"1 week back":`${-lt} weeks back`;return`
    <section class="section">
      <div class="section-head">
        <h2>Weekly score</h2>
        <div class="date-nav">
          <button class="icon-btn" data-action="week-nav" data-dir="-1" aria-label="Previous week">‹</button>
          <button class="icon-btn" data-action="week-nav" data-dir="1" aria-label="Next week" ${lt>=0?"disabled":""}>›</button>
        </div>
      </div>
      <section class="score-hero">
        <div class="score-row">
          <div>
            <div class="score-value">${a}</div>
            <div class="score-unit">points · ${n}</div>
          </div>
          <div class="grade-pill">Avg ${i} pts</div>
        </div>
        <p class="lock-hint week-range">Week starting <b>${B(e[0].date)}</b> · ${e[0].label} – ${e[6].label}, ${B(e[6].date)}</p>
        <div class="week-days">
          ${e.map(s=>`
                <button class="day-cell ${s.date===y?"active":""} ${s.earned>0?"done":""}" data-action="pick-date" data-date="${s.date}" title="${f(s.date)}: ${s.earned} pts">
                  <span>${s.label.slice(0,2)}</span>
                  <b>${s.earned}</b>
                  ${s.locked?'<i class="dot-lock"></i>':""}
                </button>
              `).join("")}
        </div>
      </section>
    </section>
  `}function vs(){const t=Re||O(y),e=ce(t),a=d.todayKey();return`
    <section class="section">
      <div class="section-head">
        <h2>Reports calendar</h2>
        <div class="date-nav">
          <button class="icon-btn" data-action="history-cal-nav" data-dir="-1" aria-label="Previous month">‹</button>
          <button class="icon-btn" data-action="history-cal-nav" data-dir="1" aria-label="Next month">›</button>
        </div>
      </div>
      <div class="pin-cal">
        <div class="pin-cal-head"><b>${Mt(t)}</b></div>
        <div class="pin-cal-grid pin-cal-week">
          ${le().map(i=>`<span>${i.label.slice(0,1)}</span>`).join("")}
        </div>
        <div class="pin-cal-grid">
          ${e.map(i=>{if(!i)return"<span></span>";const n=d.scoreFor(i),s=i===y?"on-selected":n.percent>=100?"on-perfect":n.earned>0?"on":"",r=n.locked?'<i class="dot-lock"></i>':"";return`<button type="button" class="pin-cal-day hist-cal-day ${s} ${i===a?"is-today":""}" data-action="pick-date" data-date="${i}" title="${f(i)}: ${n.earned}/${n.max} pts (${n.percent}%)"><b>${Number(i.slice(8,10))}</b><span>${n.earned}</span>${r}</button>`}).join("")}
        </div>
      </div>
    </section>
  `}function ks(t){const e=new Map((t||[]).map(s=>[s.date,s])),a=je||O(y),i=ce(a),n=d.todayKey();return`
    <div class="pin-cal">
      <div class="pin-cal-head"><b>${Mt(a)}</b><span class="item-meta">${e.size} locked</span></div>
      <div class="pin-cal-grid pin-cal-week">
        ${le().map(s=>`<span>${s.label.slice(0,1)}</span>`).join("")}
      </div>
      <div class="pin-cal-grid">
        ${i.map(s=>{if(!s)return"<span></span>";const r=e.get(s),o=!!r,l=_.includes(s)?"on-selected":o?"on-locked":"on-open",u=d.scoreFor(s),g=r?r.earned:u.earned;return`<button type="button" class="pin-cal-day hist-cal-day ${l} ${s===n?"is-today":""}" data-action="toggle-locked-day" data-date="${s}" title="${f(s)}: ${o?"Locked":"Open"} — ${g} pts"><b>${Number(s.slice(8,10))}</b><span>${g}</span></button>`}).join("")}
      </div>
    </div>
  `}function $s(){const t=ga||O(y),e=ce(t),a=d.todayKey(),i=new Set(d.notedDays(t)),s=Ft&&Ft.startsWith(`${t}-`)&&i.has(Ft)?Ft:[...i].sort().pop()||null;Ft=s;const r=s?d.noteFor(s):"";return`
    <section class="section notes-cal">
      <div class="section-head">
        <div>
          <h2>Noted days</h2>
          <p class="item-meta">Tap a marked day to read its note.</p>
        </div>
        <div class="date-nav">
          <button class="icon-btn" data-action="notes-cal-nav" data-dir="-1" aria-label="Previous month">‹</button>
          <button class="icon-btn" data-action="notes-cal-nav" data-dir="1" aria-label="Next month">›</button>
        </div>
      </div>
      <div class="pin-cal">
        <div class="pin-cal-head"><b>${Mt(t)}</b><span class="item-meta">${i.size} noted</span></div>
        <div class="pin-cal-grid pin-cal-week">
          ${le().map(o=>`<span>${o.label.slice(0,1)}</span>`).join("")}
        </div>
        <div class="pin-cal-grid">
          ${e.map(o=>{if(!o)return"<span></span>";const l=i.has(o),u=o===s?"on-selected":l?"on-noted":"",g=l?`${o}: note`:`${o}: no note`;return`<button type="button" class="pin-cal-day notes-cal-day ${u} ${o===a?"is-today":""}" data-action="show-day-note" data-date="${o}" ${l?"":"disabled"} title="${f(g)}"><b>${Number(o.slice(8,10))}</b><span class="note-dot ${l?"":"off"}">●</span></button>`}).join("")}
        </div>
      </div>
      <div class="notes-cal-note">
        ${s?`
              <div class="notes-cal-note-head">
                <span class="item-title">${B(s)}</span>
                <span class="badge">Note</span>
              </div>
              <p class="notes-cal-note-body">${f(r)}</p>
            `:`<p class="item-meta">No notes in ${Mt(t)} yet — write one on a day’s report and it will appear here.</p>`}
      </div>
    </section>
  `}function ws(){return`
    <section class="manage-card export-card">
      <div class="section-head">
        <div>
          <div class="item-title">Select &amp; export</div>
          <div class="item-meta">Pick a day, week, month or year, then a format.</div>
        </div>
      </div>
      <div class="chip-row" style="margin-bottom:10px">
        ${["day","week","month","year"].map(t=>`<button type="button" class="chip ${V===t?"on":""}" data-action="set-histexp-range" data-range="${t}">${t[0].toUpperCase()}${t.slice(1)}</button>`).join("")}
      </div>
      ${V==="day"||V==="week"?`
        <label>Which ${V==="day"?"day":"week (pick any day in it)"}
          <input id="histexp-date" type="date" value="${y}" />
        </label>
      `:""}
      ${V==="month"?`
        <label>Which month
          <input id="histexp-month" type="month" value="${y.slice(0,7)}" />
        </label>
      `:""}
      ${V==="year"?`
        <label>Which year
          <input id="histexp-year" type="number" min="2000" max="2100" value="${y.slice(0,4)}" />
        </label>
      `:""}
      <div class="export-grid" style="margin-top:10px">
        <button class="choose-card" data-action="histexp-do" data-format="csv"><b>Excel (CSV)</b><span>Opens in Excel / Sheets</span></button>
        <button class="choose-card" data-action="histexp-do" data-format="json"><b>JSON</b><span>Raw data backup</span></button>
        <button class="choose-card" data-action="histexp-do" data-format="pdf"><b>PDF</b><span>Print / save as PDF</span></button>
      </div>
    </section>
  `}function Ss(){const t=d.week(new Date(`${y}T00:00:00`)),e=d.todayKey(),a=`${B(t[0].date)} – ${B(t[6].date)}`,i=t.reduce((r,o)=>r+(o.earned||0),0),n=t.reduce((r,o)=>r+(o.max||0),0),s=t.filter(r=>r.hasRecord).length;return`
    <div class="topbar">
      <div>
        <p class="kicker">Archive</p>
        <h1>Past reports</h1>
      </div>
      <button class="ghost-btn compact" data-action="open-export">Export</button>
    </div>
    ${vs()}
    ${ys()}
    ${ws()}
    <section class="section">
      <div class="section-head">
        <h2>Week</h2>
        <span class="item-meta">${a}</span>
      </div>
      <p class="item-meta">${s} of 7 days reported · ${i} of ${n} pts</p>
      <div class="history-list">
        ${t.map(r=>{const o=!r.hasRecord,l=(r.missedHabits||0)+(r.missedTasks||0),u=o?"No report":`${r.locked?"Locked":"Open"} · ${jn(r.percent)} · ${r.earned}/${r.max} pts (${r.percent}%)${r.locked&&l>0?` · ❌ ${l} missed`:""}`;return`
              <article class="history-card ${o?"is-empty":""} ${r.date===e?"is-today":""} ${r.date===y?"is-selected":""}">
                <div class="section-head">
                  <div>
                    <div class="item-title">${f(r.label)} ${B(r.date)}</div>
                    <div class="item-meta">${f(u)}</div>
                  </div>
                  <button class="ghost-btn compact" data-action="pick-date" data-date="${r.date}">${o?"Add":"Open"}</button>
                </div>
                <div class="bar"><span style="width:${r.percent}%"></span></div>
                ${r.note?ds(r.note):`<p class="item-meta">${o?"Nothing recorded this day.":"No note."}</p>`}
              </article>
            `}).join("")}
      </div>
    </section>
  `}function Xn(t,e){const a=new Date(`${t}T00:00:00`);return a.setDate(a.getDate()+e),d.todayKey(a)}function As(){return at==="month"?`${Rt(O(y),ft)}-15`:at==="year"?`${Number(y.slice(0,4))+ft}-06-15`:Xn(y,ft*7)}function xs(t){const[e,a]=d.resolveRange(at,t);return at==="week"?`${B(e)} – ${B(a)}`:at==="month"?Mt(e.slice(0,7)):e.slice(0,4)}function Ts(){var u;const t=As(),e=d.categoryChart(at,t);st!=="all"&&!e.cats.some(g=>g.id===st)&&(st="all");const a=st==="all"?e.cats:e.cats.filter(g=>g.id===st),i=Math.max(1,...e.labels.map((g,v)=>a.reduce((h,p)=>h+(e.perCat[p.id]?e.perCat[p.id][v]:0),0))),n=a.reduce((g,v)=>g+(e.totals[v.id]||0),0),s=st==="all"?"All categories":((u=e.cats.find(g=>g.id===st))==null?void 0:u.label)||"",r=ft===0?at==="week"?"This week":at==="month"?"This month":"This year":xs(t),o=e.labels.map((g,v)=>{const h=a.reduce((A,w)=>A+(e.perCat[w.id]?e.perCat[w.id][v]:0),0),p=a.map(A=>({cat:A,value:e.perCat[A.id]?e.perCat[A.id][v]:0})).filter(A=>A.value>0).map((A,w)=>`<span class="chart-seg" style="height:${Math.max(2,Math.round(A.value/i*100))}%;background:${q(A.cat.id,w)}" title="${f(A.cat.label)}: ${A.value} pts"></span>`).join("");return`
      <div class="chart-col" title="${f(e.titles[v])}: ${h} pts">
        <div class="chart-bar">${p||'<span class="chart-empty"></span>'}</div>
        <span class="chart-x">${f(g)}</span>
      </div>
    `}).join(""),l=a.map((g,v)=>`
      <span class="chart-legend-item"><i style="background:${q(g.id,v)}"></i>${f(g.label)} <b>${e.totals[g.id]||0}</b></span>
    `).join("");return`
    <section class="score-hero">
      <div class="section-head" style="margin-bottom:4px">
        <div>
          <div class="item-title">Progress chart</div>
          <div class="item-meta">${r} · ${n} pts total · ${f(s)}</div>
        </div>
      </div>
      <div class="chart-nav-row">
        <button type="button" class="mini-btn" data-action="chart-nav" data-dir="-1" aria-label="Previous ${at}">‹</button>
        <div class="chip-row">
          ${["week","month","year"].map(g=>`<button type="button" class="chip ${at===g?"on":""}" data-action="set-chart-range" data-range="${g}">${g[0].toUpperCase()}${g.slice(1)}</button>`).join("")}
        </div>
        <button type="button" class="mini-btn" data-action="chart-nav" data-dir="1" aria-label="Next ${at}">›</button>
      </div>
      <div class="chip-row chart-cat-row">
        <button type="button" class="chip chart-cat-chip ${st==="all"?"on":""}" data-action="set-chart-cat" data-cat="all">All categories</button>
        ${e.cats.map((g,v)=>`
            <button type="button" class="chip chart-cat-chip ${st===g.id?"on":""}" data-action="set-chart-cat" data-cat="${g.id}">
              <i style="background:${q(g.id,v)}"></i>${f(g.label)}
            </button>
          `).join("")}
      </div>
      <div class="chart-wrap${e.labels.length>12?" scroll-x":""}">${o}</div>
      <div class="chart-legend">${l}</div>
    </section>
  `}function Ds(t,e){const{locked:a,showC:i}=e,n=t.habits.map(r=>{const o=d.habitRating(y,r.id),l=!o&&a,u=d.habitStreak(r.id,y),g=i&&Number(r.consciousPoints)||0,v=o>0?g:0,h=d.habitPoints(r,y),p=Math.round(h*o/5)+v,A=h+g;return`
        <article class="item-card ${o?"done":""} ${l?"missed":""} ${a?"is-locked":""}" style="border-left:3px solid ${q(r.category)}">
          <button class="check" data-action="toggle-habit" data-id="${r.id}" ${a?"disabled":""}>✓</button>
          <div class="item-body">
            <div class="item-title">${f(r.name)} ${l?'<span class="missed-badge">Missed</span>':""}</div>
            <div class="item-meta">Habit · ${o?`${o}/5 ${He(o)}`:a?"Missed":"Not rated"} · ${Be(u)}${i?` ${_n(g)}`:""} ${Oe(r,y)}</div>
            ${r.description?`<p class="item-desc">${f(r.description)}</p>`:""}
            ${Ge(d.habitForwardedTo(y,r.id))}
            ${Yn(d.habitReplacedFrom(y,r.id))}
            ${gt(r.tags)}
            ${Bn(r.id,o,a)}
          </div>
          <div class="item-side">
            <div class="points">${p}/${A}</div>
            <div class="mini-actions">
              ${j?`<button class="mini-btn" data-action="open-upgrade-habit" data-id="${r.id}" ${a?"disabled":""} title="Upgrade or Degrade" aria-label="Upgrade or Degrade ${f(r.name)}">▲</button>`:""}
              ${j?`<button class="mini-btn on" data-action="open-edit-habit" data-id="${r.id}" ${a?"disabled":""}>Edit</button>`:""}
              ${Jn(r.id,a)}
            </div>
          </div>
        </article>
      `}).join(""),s=t.tasks.map(r=>{const o=Math.max(0,Math.min(5,Number(r.rating)||0)),l=!r.done&&a;return`
        <article class="item-card ${r.done?"done":""} ${l?"missed":""} ${a?"is-locked":""}" style="border-left:3px solid ${q(r.category)}">
          <button class="check" data-action="toggle-task" data-id="${r.id}" ${a?"disabled":""}>✓</button>
          <div class="item-body">
            <div class="item-title">${f(r.title)} ${l?'<span class="missed-badge">Missed</span>':""}</div>
            <div class="item-meta">Task · ${r.done?"Done":a?"Missed":"Pending"} · ${o?`${o}/5 ${He(o)}`:"No rating"}${r.description?` · ${f(r.description)}`:""}</div>
            ${Vn(r.forwardedFrom)}
            ${Ge(r.forwardedTo)}
            ${gt(r.tags)}
            ${r.image?'<span class="task-img-badge">📷 Photo attached</span>':""}
            ${Wn(r)}
            ${Gn(r.id,o,a)}
          </div>
          <div class="item-side">
            <div class="points">+${r.points}</div>
            <div class="mini-actions">
              ${j?`<button class="mini-btn on" data-action="open-edit-task" data-id="${r.id}" ${a?"disabled":""}>Edit</button>`:""}
              <button class="mini-btn" data-action="open-forward-task" data-id="${r.id}" ${a?"disabled":""} title="Forward task to another day">${C("forward")}</button>
            </div>
          </div>
        </article>
      `}).join("");return`${n}${s}`}function Cs(){d.getDay(y);const t=d.isLocked(y),e=d.consciousEnabled(),a=d.categoryBreakdown(y),i=a.reduce((s,r)=>s+r.earned,0),n=a.reduce((s,r)=>s+r.max,0);return`
    <div class="topbar">
      <div>
        <p class="kicker">Activities</p>
        <h1>By category</h1>
      </div>
      <div class="date-nav">
        ${Qn()}
        <button class="icon-btn" data-action="prev-day" aria-label="Previous day">‹</button>
        <button class="icon-btn" data-action="open-day-cal" aria-label="Jump to a day" title="Jump to a day">${C("cal")}</button>
        <button class="icon-btn" data-action="next-day" aria-label="Next day">›</button>
      </div>
    </div>
    <section class="score-hero">
      <div class="score-row">
        <div>
          <div class="score-value">${i}</div>
          <div class="score-unit">of ${n||0} category points</div>
        </div>
        <div class="grade-pill">${B(y)}</div>
      </div>
      <p class="lock-hint">Habits and tasks grouped by category.</p>
    </section>
    ${Ts()}
    ${$s()}
    ${a.map(s=>{const r=s.max?Math.round(s.earned/s.max*100):0,o=q(s.id),l=xe.has(s.id);return`
          <section class="section">
            <article class="manage-card cat-card cat-${s.id} ${l?"open":""}" style="border-left:4px solid ${o};background:linear-gradient(180deg, ${o}2e, ${o}14 55%, var(--card) 100%)">
              <button type="button" class="cat-activity-head" data-action="toggle-activity-cat" data-id="${s.id}" aria-expanded="${l?"true":"false"}">
                <span class="cat-activity-chev" aria-hidden="true">${l?"▾":"▸"}</span>
                <span class="cat-activity-titles">
                  <span class="item-title">${s.label}</span>
                  <span class="item-meta">${s.completed}/${s.total} done · rating ${s.habitAvg||0}/5</span>
                </span>
                <span class="points">${s.earned}/${s.max} pts</span>
              </button>
              ${l?`
                    <div class="cat-activity-body">
                      <div class="bar"><span style="width:${r}%;background:${o}"></span></div>
                    </div>`:""}
            </article>
            ${l?`
            <div class="list" style="margin-top:10px">
              ${s.habits.length||s.tasks.length?Ds(s,{locked:t,showC:e}):'<div class="empty">No activities in this category.</div>'}
            </div>
                `:""}
          </section>
        `}).join("")}
    <section class="section">
      <div class="section-head">
        <h2>🏅 Goals &amp; Rewards</h2>
        <span class="points">${d.getGoals().length} goals · ${d.getBadges().length} badges</span>
      </div>
      ${Ks()}
    </section>
  `}function _e(t){return`${t||"second-mind-backup"}-${d.todayKey()}.json`}function Ps(){const t=d.getInstalledAt(),e=String(t).slice(0,10),a=new Date(`${e}T00:00:00`),i=new Date(`${d.todayKey()}T00:00:00`),n=Number.isNaN(a.getTime())?1:Math.max(1,Math.round((i-a)/864e5)+1),s=String(Number(e.slice(8,10))).padStart(2,"0"),r=e.slice(5,7),o=e.slice(2,4),l=/^\d{4}-\d{2}-\d{2}$/.test(e)?`${s}/${r}/${o}`:e,u=Math.floor((n-1)/365)+1;return`Using Second Mind since ${l} · day ${n} · year ${u}`}function Es(){const t=d.autoSaveStatus(),e=d.folderStatus();return e==="boot"?"Checking how your data is saved…":t==="both"?"✅ Auto-save on (folder + device)":t==="device"?"✅ Auto-save on (this device)":t==="folder"?"✅ Auto-save on":e==="unsupported"?"⚠️ Browser storage only":"⚠️ Not connected"}function Ls(){const t=d.folderStatus(),e=d.autoSaveStatus(),a=d.lastDeviceSavedAt(),i=a?new Date(a).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"not yet";if(t==="boot")return"Checking for a connected data folder…";if(e==="device")return t==="unsupported"?`Saved automatically in this device's private storage — no permission needed, nothing to click · last saved ${i}. Use Export backup for a file you can keep.`:t==="prompt"||t==="denied"?`Auto-saving to this device's private storage (no permission needed) · last saved ${i}. Your folder is waiting for access — tap Allow to write <b>${d.folderFileName()}</b> there too.`:`Auto-saving to this device's private storage (no permission needed) · last saved ${i}.`;if(t==="unset")return"No data folder chosen yet — your data lives in this browser and in the device copy above.";if(t==="prompt")return"Tap Allow access so the app can keep saving to your folder.";if(t==="denied")return"Access was denied — choose the folder again.";if(t==="granted"){const n=d.lastFileSavedAt(),s=n?new Date(n).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"not yet",r=e==="both"?` · device copy ${i}`:"";return`Auto-saving to ${d.folderName()}/${d.folderFileName()} · last saved ${s}${r}`}return"Checking…"}function Ns(){const t=d.folderStatus();return!d.getFolderHandle()||t!=="prompt"&&t!=="denied"?"":`
      <div class="reconnect-banner" role="status">
        <span>📁 Your folder needs access again to keep saving <b>${f(d.folderFileName())}</b> there.</span>
        <button type="button" class="primary-btn compact" data-action="grant-folder">Allow</button>
      </div>
    `}function Ms(){const t=d.driveStatus();return t==="needs-client"?"Not set up":t==="needs-signin"?"Tap Connect":t==="off"?"Turned off":t==="syncing"?"Syncing…":t==="ok"||t==="ready"?"✅ On":"⚠️ Error"}function Hs(){const t=d.driveStatus();if(t==="needs-client")return"Sync is off. Paste a Google OAuth Client ID below (one-time setup, exact steps underneath) and it turns on.";if(t==="off")return"Sync is turned off. Your data is still saved on this device — turn it back on whenever you like.";if(t==="needs-signin")return"Ready — tap Connect once to sign in to Google. After that it syncs by itself.";if(t==="syncing")return"Syncing with Google Drive…";if(t==="ok"||t==="ready"){const e=d.driveLastPushAt();return`Two-way sync on — every save uploads second-mind.json to a private Drive folder, and opening the app takes whichever copy is newer — Drive, your data folder or this browser · last pushed ${e?new Date(e).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):"not yet"}`}return t==="error"?`Sync hit a problem (${d.driveError()||"network"}) — your data is safe locally and it will retry on the next save.`:"Checking…"}function Is(){const t=d.driveStatus(),e=d.driveConfigured(),a=t==="ok"||t==="ready";return`
      <p class="muted tight"><b>Automatic two-way sync.</b> Sign in once and every save is also uploaded to a hidden Google Drive folder; opening the app pulls whichever copy is newer — Drive, your data folder or this browser. Nothing to press afterwards, and it works across devices.</p>
      <p class="item-meta">${f(Hs())}</p>
      ${a?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
               <button class="ghost-btn compact" data-action="drive-sync-now">Sync now</button>
               <button class="ghost-btn compact" data-action="drive-disconnect">Turn off sync</button>
             </div>`:`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
               ${e&&t!=="off"?'<button class="primary-btn" data-action="drive-connect">Connect Google Drive</button>':""}
               ${t==="off"?`<button class="primary-btn" data-action="${e?"drive-connect":"drive-enable"}">${e?"Turn sync back on":"Set up sync"}</button>`:""}
               ${t==="error"?'<button class="ghost-btn compact" data-action="drive-connect">Retry</button>':""}
             </div>`}
      <div class="drive-setup">
        <label for="drive-client-id">OAuth Client ID <span class="item-meta">(from your Google Cloud project)</span></label>
        <input type="text" id="drive-client-id" value="${f(d.driveClientId())}" placeholder="1234567890-abcdefg.apps.googleusercontent.com" autocomplete="off" spellcheck="false" />
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          <button class="ghost-btn compact" data-action="drive-save-id">Save Client ID</button>
          ${e?'<button class="ghost-btn compact" data-action="drive-clear-id">Clear</button>':""}
        </div>
        <details class="drive-guide">
          <summary>How do I get a Client ID? (step by step)</summary>
          <ol>
            <li>Go to <b>console.cloud.google.com</b> and sign in with the same Google account you want to sync.</li>
            <li>At the top-left, open the project dropdown → <b>New Project</b> → name it <b>Second Mind</b> → <b>Create</b>, then make sure it is selected.</li>
            <li>In the left menu open <b>APIs &amp; Services → Library</b>, search for <b>Google Drive API</b>, open it and press <b>Enable</b>.</li>
            <li>Back in <b>APIs &amp; Services</b>, open <b>OAuth consent screen</b> → <b>External</b> → <b>Create</b>. Fill in the app name (e.g. Second Mind), your email, then save. You can skip the optional scopes/questions pages.</li>
            <li>Still under <b>APIs &amp; Services</b>, open <b>Credentials</b> → <b>Create Credentials → OAuth client ID</b>.</li>
            <li>Application type: <b>Web application</b>. Give it any name.</li>
            <li>Under <b>Authorized JavaScript origins</b> press <b>Add URI</b> and enter exactly the address this app runs on — for the installed app that is <b>${f(typeof location<"u"?location.origin:"http://localhost:5173")}</b>. No redirect URI is needed.</li>
            <li>Press <b>Create</b>, copy the <b>Client ID</b> it shows (it ends in <code>.apps.googleusercontent.com</code>), paste it above and press <b>Save Client ID</b>.</li>
            <li>Press <b>Connect Google Drive</b>, choose your account and allow access. Sync is now on for good.</li>
          </ol>
          <p class="item-meta">Your Client ID is only a public label for the app — it is not a password. The data file lives in Google's per-app <i>app data</i> folder, which never appears in My Drive and cannot collide with your own files.</p>
        </details>
      </div>
    `}async function Fs(){const t=await d.chooseDataFolder();if(t.status==="unsupported"){m("Folder access needs Chrome or Edge"),b();return}if(t.cancelled){b();return}if(t.status!=="granted"){m("Couldn't open that folder"),b();return}t.corrupt?m("Folder connected — the old file was unreadable, a copy was saved aside"):t.replaced?m("Folder connected — data loaded from the file"):m("Data folder set — auto-save on"),b(),zt()}async function Rs(){await d.forgetDataFolder(),m("Folder unlinked — data stays in the browser"),b(),zt()}async function js(){const t=await d.grantFolderAccess();if(t.status!=="granted"){m("Access denied"),b();return}t.corrupt?m("Access granted — the old file was unreadable, a copy was saved aside"):t.replaced?m("Access granted — data loaded from the file"):m("Folder access granted — auto-save on"),b(),zt()}async function Os(){const t=await d.connectDrive();if(t.status==="ok"||t.status==="syncing"){t.replaced?m("Google Drive data loaded — it was newer than this device"):t.corrupt?m("Connected — the Drive copy was unreadable, yours was uploaded instead"):t.seeded?m("Connected — your data was uploaded to Google Drive"):m("Google Drive connected — sync on"),t.replaced&&Wt(),b();return}if(t.status==="needs-client"){m("Save a Client ID first — the steps are in this section"),b();return}m(t.error==="popup_closed"?"Sign-in window was closed — try again":"Could not sign in to Google"),b()}async function Bs(){m("Syncing with Google Drive…");const t=await d.syncDriveNow();if(t.status==="ok"){t.replaced?(Wt(),m("Google Drive data loaded — it was newer"),b()):t.corrupt?m("The Drive copy was unreadable — yours was uploaded instead"):t.pushed?m("Uploading to Google Drive…"):m("Everything is in sync"),t.replaced||b();return}m("Sync failed — will retry on the next save"),b()}async function Gs(){const t=d.exportBackup(),e=_e();if(d.folderStatus()==="granted"&&d.getFolderHandle())try{if((await d.writeFolderFile(e,t)).ok){m("Backup saved to your folder"),zt();return}}catch{}Ut(e,t,"application/json"),m("Backup downloaded")}async function _s(){return d.listFolderBackups()}async function zt(){const t=document.getElementById("folder-backup-list");if(!t)return;if(d.folderStatus()!=="granted"||!d.getFolderHandle()){t.innerHTML='<button class="ghost-btn compact" data-action="trigger-import">Import from a file instead</button>';return}t.innerHTML='<p class="item-meta">Loading backups…</p>';const e=await _s();if(!document.getElementById("folder-backup-list"))return;e.length?t.innerHTML=e.map(i=>`
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
              <span class="item-meta" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(i.name)}</span>
              <button class="ghost-btn compact" data-action="restore-backup" data-name="${f(i.name)}">Restore</button>
            </div>
          `).join(""):t.innerHTML='<p class="item-meta">Folder has no backups yet — press Export backup now to create one. The live data file is saved here automatically.</p>';const a=document.createElement("div");a.innerHTML='<button class="ghost-btn compact" data-action="trigger-import">Import from a file instead</button>',t.appendChild(a)}async function qs(t){try{const e=await d.readFolderFile(t);if(e.missing||e.error||!e.raw){m("Couldn't read that backup");return}Zn(e.raw,t)}catch{m("Couldn't read that backup")}}function Zn(t,e){let a;try{a=JSON.parse(t)}catch{m("That file isn't valid JSON.");return}const i=d.backupKind(a);if(i==="ok"){if(!window.confirm(`Replace ALL app data with "${e}"?`))return;Ut(_e("second-mind-pre-import"),d.exportBackup(),"application/json"),d.importBackup(a),m("Backup imported"),b();return}if(i==="report-export"){const n=d.previewReport(a);if(!n.days){m("That report file has no day rows to import.");return}if(!window.confirm(`Import ${n.days} day(s) (${n.start} → ${n.end}) from "${e}" as locked history?

${n.newHabits} new habit(s) will be added to your list.
Days already in the app on those dates will be overwritten.`))return;Ut(_e("second-mind-pre-import"),d.exportBackup(),"application/json");const r=d.importReport(a);if(!r){m("That file doesn't look like a valid Second Mind backup.");return}m(`Imported ${r.days} day(s)${r.habits?` + ${r.habits} new habit(s)`:""}`),b();return}if(i==="wrong-app"){m("That backup belongs to another app (e.g. Iron Log) — it can’t be imported into Second Mind.");return}m("That file doesn't look like a valid Second Mind backup.")}async function Ws(){if(!jt){m("Use the browser menu: Install / Add to Home Screen");return}try{jt.prompt();const t=await jt.userChoice;t&&t.outcome==="accepted"&&m("Installing Second Mind…")}catch{}jt=null,b()}async function Us(){const t=`./version.json?v=${Date.now()}`,e=await fetch(t,{cache:"no-store"});if(!e.ok)throw new Error(`http ${e.status}`);const a=await e.json(),i=a&&(a.version||a.v)||null;if(!i)throw new Error("no version field");return String(i)}async function zs(){yt=!0,Fe=!1,vt="Checking for updates… (needs internet)",b();try{if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistration){const e=await navigator.serviceWorker.getRegistration().catch(()=>null);e&&e.update&&e.update().catch(()=>{})}}catch{}if(typeof fetch>"u"){yt=!1,vt="This browser can’t check — but the app itself works offline. Use Export backup to protect your data.",b();return}const t=setTimeout(()=>{yt&&(yt=!1,vt="Couldn't reach the server — offline? The app itself works offline; updating needs internet.",b())},15e3);try{const e=await Us();if(clearTimeout(t),yt=!1,fa=e,e&&e!==On){Fe=!0,vt="Update found — updating automatically…",b(),await Kn(!0);return}vt="You're on the latest version. The app works offline."}catch{clearTimeout(t),yt=!1,vt="Couldn't reach the server — offline, or this file wasn't opened from the installed/hosted app. The app itself works offline; updating needs internet."}b()}function un(t){return new Promise(e=>{if(!("serviceWorker"in navigator))return e();const a=()=>e(),i=setTimeout(()=>{try{navigator.serviceWorker.removeEventListener("controllerchange",a)}catch{}e()},t||4e3),n=()=>{clearTimeout(i);try{navigator.serviceWorker.removeEventListener("controllerchange",n)}catch{}e()};try{navigator.serviceWorker.addEventListener("controllerchange",n)}catch{e()}})}async function Kn(t){var a;try{Ut(_e("second-mind-pre-update"),d.exportBackup(),"application/json")}catch{}m("Backup saved — updating app…"),vt=`Backup saved — updating${fa?` to ${String(fa).slice(-8)}`:""}…`,b();const e=()=>{const i=window.location.href.includes("?")?"&":"?";try{window.location.replace(`${window.location.href.split("#")[0]}${i}v=${Date.now()}#updated`)}catch{window.location.reload()}setTimeout(()=>{try{window.location.reload()}catch{}},2500)};try{if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistration){const i=await navigator.serviceWorker.getRegistration().catch(()=>null);if(i){const n=i.waiting;if(n){try{n.postMessage("SKIP_WAITING")}catch{try{i.waiting.postMessage({type:"SKIP_WAITING"})}catch{}}await un(4e3),e();return}try{await i.update()}catch{}const s=await navigator.serviceWorker.getRegistration().catch(()=>i),r=(s||i).waiting||(s||i).installing;if(r){try{r.postMessage("SKIP_WAITING")}catch{}try{(a=(s||i).waiting)==null||a.postMessage("SKIP_WAITING")}catch{}await un(5e3),e();return}try{const o=navigator.serviceWorker.controller;o&&o.postMessage({type:"CLEAR_APP_CACHES"})}catch{}try{if(typeof caches<"u"){const o=await caches.keys().catch(()=>[]);await Promise.all(o.filter(l=>l.startsWith("daily-report-")).map(l=>caches.delete(l).catch(()=>!1)))}}catch{}try{await fetch(`./index.html?v=${Date.now()}`,{cache:"reload"})}catch{}try{await fetch(`./version.json?v=${Date.now()}`,{cache:"reload"})}catch{}try{await(s||i).unregister()}catch{}e();return}}}catch{}try{await fetch(`./index.html?v=${Date.now()}`,{cache:"reload"})}catch{}setTimeout(e,600)}const Vs=[{id:"start",icon:"🚀",title:"Getting started",summary:"How the app works in one minute",steps:[["📱","The app has five tabs at the bottom: <b>Today</b>, <b>Profile</b>, <b>History</b>, <b>Activities</b> and <b>Settings</b> — tap a tab to switch."],["⭐","Every habit and task has a <b>points value</b>. Checking it earns those points for that day."],["🧠","Some habits also award <b>conscious points</b> (🧠) on top of their normal points."],["📈","The big card on Today shows your day as points, percent and a <b>letter grade</b>."],["🔒","At your lock time the day locks itself — press <b>Submit and lock report</b> while the day is open."],["💾","Everything is saved on this device only and works fully offline."]]},{id:"today",icon:"✅",title:"Track your day (Today tab)",summary:"Habits, tasks, stars, photos and the FAB",steps:[["☑️","Tap the <b>circle check</b> on a habit or task to mark it done and earn its points."],["⭐","Tap the <b>stars</b> (1–5) to rate how well it went — a rating also counts it as done."],["🟢","Done items turn green. Unchecked items turn red as <b>Missed</b> once the day is locked."],["📷","Tasks can carry a photo — tap the thumbnail to view it full size."],["➕","Tap the big <b>+</b> button to add a habit or task for this day."],["↔️","Use the <b>‹ ›</b> arrows in the top bar to move between days."]]},{id:"edit",icon:"✏️",title:"Edit, sort & reorder",summary:"Edit Mode, drag order and archiving",steps:[["✏️","Tap <b>Edit Mode</b> in a section header to reveal the <b>Edit</b> and delete buttons."],["✋","Hold a card’s <b>grip button</b> for a moment, then drag it to a new spot in the list."],["🔃","The <b>Sort</b> selector orders the list by Points, Category, Tags or your custom drag order."],["🗂️","The <b>archive</b> button sets a habit or task aside — its history is kept and you can restore it any time from the <b>Archive</b> panel at the bottom of Today."]]},{id:"forward",icon:"🔁",title:"Forward, Replace & Pin",summary:"Moving habits and tasks between days",steps:[["↪️","<b>Forward</b> an unfinished task (➟ button) to another day — it moves there with a badge showing where it came from."],["⇄","<b>Replace</b> moves a habit’s rating to a free day before its next due date."],["📌","<b>Pin</b> a habit or task to a repeat schedule — weekly days, month dates or a custom date list — so it appears automatically. Pin it <b>forever</b> for daily essentials."],["↩️","Badges on the card (↩ Forwarded from / ⇄ Replaced from) show what moved and where — tap a badge to undo it."]]},{id:"notes",icon:"📝",title:"Day notes",summary:"Bullet and numbered lists that save themselves",steps:[["📝","The <b>Day note</b> box at the bottom of Today records how the day went."],["•","Select lines and press <b>• Bullets</b> (or <b>1. Numbered</b>) to make a list — press it again to remove the list markers."],["💾","The note saves automatically with the day and is included in exports and backups."]]},{id:"profile",icon:"👤",title:"Profile tab",summary:"Identity, life areas, goals, quotes & locking",steps:[["🪪","<b>Identity</b> — your display name and the person you want to be."],["🧬","<b>Who I am</b> — a numbered list of your roles; reorder with ↑ ↓."],["🗺️","<b>Life Areas</b> — tap a card to open it, describe it, and reorder with ↑ ↓."],["🌅","<b>My Vision</b> and <b>Core & Personal Values</b> — one value per line as a bullet list."],["💡","<b>Personal Ideas</b> — one idea per line, shown as bullets."],["🎯","<b>Goals</b> — hashtag each one: <b>#short</b> = weeks, <b>#medium</b> = 1–3 months, <b>#long</b> = a year or more."],["💬","<b>Quotes</b> — save quotes you live by and star your top 3 favourites."],["🔒","<b>Lock</b> makes the whole profile read-only; Unlock to edit again."]]},{id:"history",icon:"🕘",title:"History tab",summary:"Calendar of past days and exporting",steps:[["🗓️","History shows a month calendar colour-coded by each day’s score."],["👆","Tap any day to jump straight into that day’s report."],["📤","<b>Select & Export</b> picks a date range and exports it as <b>Excel / JSON / PDF</b> — a later import adds it back as locked history."],["☰","The list below shows recent reports with their grades."]]},{id:"activities",icon:"📊",title:"Activities tab",summary:"Charts over a week, month or year",steps:[["📊","The Activities tab charts your weekly score and progress per category."],["🗓️","Switch between <b>Week / Month / Year</b> and use <b>‹ ›</b> to step back in time."],["📝","Below the chart, <b>Noted days</b> is a month calendar of every day that carries a note — marked days have a gold dot. Press one and its date and note appear right under the calendar; use ‹ › to move between months."],["🎨","Each category keeps its chosen colour everywhere — charts, badges and cards."]]},{id:"rewards",icon:"🏆",title:"Goals & Rewards",summary:"Streak goals, tiers and badges",steps:[["➕","In the <b>Activities</b> tab → <b>Goals &amp; Rewards</b> tap <b>Add goal</b>."],["🎯","Pick the target: a <b>habit or pinned-task streak of N days</b>, <b>N perfect (100%) days</b>, or a <b>List of tasks goal</b> (a checklist — no target needed)."],["📝","<b>List of tasks goal</b>: no target needed — in the goal form the <b>Attach tasks</b> picker lists <b>Archived</b> and <b>Undone</b> tasks to tick onto the goal. More can be added later from the task form’s <b>Select Goal</b>, <b>Attach to Goal List</b> when editing a task, or the goal card. When every task is done the goal shows <b>Done</b> and locks itself."],["🔁","A goal task whose title matches one of your <b>pinned tasks</b> shows that task’s <b>repeat times</b> — e.g. <b>↻ Mon, Wed, Fri · 3×/week</b> — and its days as chips. Tick <b>every pinned day</b> before the task counts as done; the row’s ✓ only clears it again."],["⛔","Locking a list goal manually before its tasks are finished <b>terminates</b> it — locked goals take no new tasks until you unlock."],["🥇","Choose the tier — <b>Iron, Bronze, Silver or Gold</b> — and write the reward title you’ll earn."],["🎁","Progress bars track each goal; earned rewards become <b>badges</b> on Today’s Rewards strip. A badge only exists while its goal is still complete — un-tick a task or break a streak and it drops back to <b>Not earned yet</b>, and returns when you earn it again."],["🏆","Any day that reaches 100% wins the <b>Gold Cup</b> on the spot."]]},{id:"cats",icon:"🗂️",title:"Categories & tags",summary:"Custom categories, colours, goals and tags",steps:[["🌈","Settings → <b>Categories</b>: add your own, tap one to open it, and pick its colour."],["📝","Type the category’s <b>goals</b> as bullet points and press Save — they reach forms, Activities and exports."],["🏷️","Tags group habits and tasks. From Settings → <b>Tags</b> you can rename or delete a tag everywhere at once."],["➕","New tags are added inside any habit or task form, or from the Tags section itself."]]},{id:"backup",icon:"💾",title:"Backup, updates & install",summary:"Keeping your data safe and the app fresh",steps:[["📁","Settings → <b>Data backup</b>: choose a folder once (desktop Chrome/Edge) and <b>Export backup now</b> saves a JSON straight into it."],["📥","<b>Import backup</b> accepts full backups (<b>second-mind-backup-*.json</b>) or month/week exports, which are added as locked history."],["🔄","<b>Check for updates</b> installs the newest version in place — a backup is saved first. Only this check needs internet."],["📲","<b>Install app</b> puts Second Mind on your home screen as a fullscreen offline app."]]},{id:"locking",icon:"🔐",title:"Locking & unlocking days",summary:"Auto-lock, submit and batch unlock",steps:[["⏰","Set the <b>auto-lock time</b> in Settings → Report lock; after that time today locks itself."],["🚫","A locked day is read-only, and anything unchecked already counted as <b>Missed</b> at lock time."],["📅","Settings → <b>Locked reports</b>: red days are locked, green days are open."],["☝️","Tap days to select them, then <b>Lock</b> or <b>Unlock</b> them all in one go."]]}];function Ys(t){return`<div class="tut-steps">${t.map(e=>`
        <div class="tut-step">
          <span class="tut-step-ico" aria-hidden="true">${e[0]}</span>
          <p>${e[1]}</p>
        </div>`).join("")}</div>`}function Js(){return`
    <div class="tut-grid">
      ${Vs.map(t=>{const e=Ae===t.id;return`
          <article class="tut-card ${e?"open":""}">
            <button type="button" class="tut-head" data-action="open-tutorial" data-id="${t.id}" aria-expanded="${e?"true":"false"}">
              <span class="tut-ico" aria-hidden="true">${t.icon}</span>
              <span class="tut-titles">
                <span class="tut-title">${f(t.title)}</span>
                <span class="tut-summary">${f(t.summary)}</span>
              </span>
              <span class="tut-chev" aria-hidden="true">${e?"▾":"▸"}</span>
            </button>
            ${e?`<div class="tut-body">${Ys(t.steps)}</div>`:""}
          </article>
        `}).join("")}
    </div>
  `}function ti(t){if(!t||t.kind!=="task-list")return"";const e=t.tasks||[];return e.length>0&&e.every(i=>d.goalTaskDone(i))?`Done ✅${t.locked?" 🔒":""}`:t.terminated?`Terminated ⛔${t.locked?" 🔒":""}`:t.locked?`Locked${t.locked?" 🔒":""}`:"Open"}function Qs(t){const{pin:e,slots:a}=t,i=a.map(n=>n.label);return e.mode==="forever"?"↻ Every day · 1×/day":e.mode==="until"?`↻ ${i.join(", ")}`:e.mode==="weekly"?`↻ ${i.join(", ")} · ${a.length}×/week`:e.mode==="monthly"?`↻ ${i.join(", ")} · ${a.length}×/month`:e.mode==="yearly"?`↻ ${i.join(", ")} · ${a.length}×/year`:`↻ ${i.join(", ")} · ${a.length} date${a.length===1?"":"s"}`}function Xs(t,e,a){const i=d.goalTaskDone(e),n=d.goalTaskSchedule(e),s=Array.isArray(e.checked)?e.checked:[],r=a?'disabled title="Unlock the goal to edit its tasks"':"";return`
    <div class="goal-task-row ${i?"done":""}">
      <div class="goal-task-head">
        <button type="button" class="goal-task-check ${i?"on":""}" data-action="toggle-goal-item" data-id="${t.id}" data-item="${e.id}" data-done="${i?"true":"false"}" ${r} aria-label="${i?"Mark not done":"Mark done"}">${i?"✓":""}</button>
        <span class="goal-task-title">${f(e.title)}</span>
        ${a?"":`<button class="mini-btn" data-action="remove-goal-item" data-id="${t.id}" data-item="${e.id}" title="Remove from goal" aria-label="Remove from goal">✕</button>`}
      </div>
      ${n?`
            <div class="goal-task-repeat">
              <span class="repeat-line">${Qs(n)} — tick all ${n.slots.length} to finish</span>
              <div class="repeat-chips">
                ${n.slots.map(o=>{const l=s.includes(o.key);return`<button type="button" class="repeat-chip ${l?"on":""}" data-action="toggle-goal-slot" data-id="${t.id}" data-item="${e.id}" data-slot="${f(o.key)}" data-on="${l?"true":"false"}" aria-pressed="${l?"true":"false"}" ${r}>${l?"✓ ":""}${f(o.label)}</button>`}).join("")}
              </div>
            </div>
          `:""}
    </div>
  `}function Zs(t){const e=t.tasks||[],a=e.filter(v=>d.goalTaskDone(v)).length,i=e.length>0&&a===e.length,n=!!t.locked,s=!!t.terminated,r=!n&&!s,o=ti(t),l=e.length?Math.round(a/e.length*100):0,u=i?"gstatus-done":s?"gstatus-term":n?"gstatus-locked":"gstatus-open",g=d.getBadges().some(v=>v.goalId===t.id);return`
    <article class="manage-card task-list-goal ${i?"goal-earned":""}">
      <div class="section-head">
        <div>
          <div class="item-title">${Pe(t.tier)} ${f(t.title)} <span class="gstatus ${u}">${o}</span></div>
          <div class="item-meta">“${f(t.rewardTitle)}” · ${a}/${e.length} tasks · ${g?"Badge earned ✓":"Not earned yet"}${i?" · All done ✓":s?" · list closed":""}</div>
          <div class="bar"><span style="width:${l}%"></span></div>
        </div>
        <div class="mini-actions">
          ${n?"":`<button class="mini-btn on" data-action="open-edit-goal" data-id="${t.id}">Edit</button>`}
          ${n?`<button class="mini-btn" data-action="unlock-goal" data-id="${t.id}" title="Unlock to edit the goal${s?" (terminated goals still take no new tasks)":""}">🔓 Unlock</button>`:`<button class="mini-btn" data-action="lock-goal" data-id="${t.id}"${e.length&&!i?' title="Lock now — an unfinished goal stays terminated"':""}>🔒 Lock</button>`}
          <button class="mini-btn" data-action="remove-goal" data-id="${t.id}">✕</button>
        </div>
      </div>
      <div class="goal-task-list">
        ${e.length?e.map(v=>Xs(t,v,n)).join(""):'<p class="item-meta">No tasks yet — add the first one below, or attach tasks from the task form (Select Goal).</p>'}
      </div>
      ${r?`
            <div class="goal-task-add">
              <input id="goal-item-input-${t.id}" maxlength="120" placeholder="New task for this goal…" aria-label="New task for ${f(t.title)}" />
              <button class="primary-btn compact-btn" data-action="add-goal-item" data-id="${t.id}">Add</button>
            </div>
          `:s?'<p class="item-meta">⛔ Terminated before the list was finished — no more tasks can be added, even after unlocking.</p>':'<p class="item-meta">🔒 Goal is done — unlock it to add or edit tasks.</p>'}
    </article>
  `}function Z(t,{icon:e,title:a,hint:i},n){const s=Xt.has(t);return`
    <section class="settings-sec ${s?"open":""}">
      <button type="button" class="settings-sec-head" data-action="toggle-settings-section" data-id="${t}" aria-expanded="${s?"true":"false"}">
        <span class="settings-sec-ico" aria-hidden="true">${e}</span>
        <span class="settings-sec-titles">
          <span class="settings-sec-name">${a}</span>
          ${i?`<span class="settings-sec-hint">${i}</span>`:""}
        </span>
        <span class="settings-sec-chev" aria-hidden="true">${s?"▾":"▸"}</span>
      </button>
      ${s?`<div class="settings-sec-body">${n}</div>`:""}
    </section>
  `}function Ks(){return`      <div class="section-head goals-intro">
        <p class="muted tight" style="max-width:270px">Do a habit / pinned task N days in a row, or collect N perfect (100%) days — earn an Iron, Bronze, Silver or Gold badge with your own title.</p>
        <button class="ghost-btn compact" data-action="open-goal">Add goal</button>
      </div>
      <div class="habit-manage">
        ${d.getGoals().length?d.getGoals().map(t=>{var n,s;if(t.kind==="task-list")return Zs(t);const e=d.goalProgress(t,y),a=d.getBadges().some(r=>r.goalId===t.id),i=t.kind==="habit-streak"?((n=d.findHabit(t.targetId))==null?void 0:n.name)||"Deleted habit":t.kind==="task-streak"?((s=d.findPinnedTask(t.targetId))==null?void 0:s.title)||"Deleted task":"Any day at 100%";return`
                    <article class="manage-card goal-card ${a?"goal-earned":""}">
                      <div class="section-head">
                        <div>
                          <div class="item-title">${Pe(t.tier)} ${f(t.title)}</div>
                          <div class="item-meta">${Pn(t.tier)} · “${f(t.rewardTitle)}” · ${f(i)}</div>
                          <div class="item-meta">${e.current}/${e.target} days · ${a?"Earned ✓":"Not earned yet"}</div>
                          <div class="bar"><span style="width:${Math.min(100,Math.round(e.current/e.target*100))}%"></span></div>
                        </div>
                        <div class="mini-actions">
                          <button class="mini-btn on" data-action="open-edit-goal" data-id="${t.id}">Edit</button>
                          <button class="mini-btn" data-action="remove-goal" data-id="${t.id}">✕</button>
                        </div>
                      </div>
                    </article>
                  `}).join(""):'<div class="empty">No goals yet. Tap Add goal to create your first reward.</div>'}
      </div>
      ${d.getBadges().length?`
            <div class="section-head" style="margin-top:14px"><h2>Earned badges</h2></div>
            <div class="rewards-grid">
              ${d.getBadges().map(t=>`
                <article class="reward-card tier-${t.tier}">
                  <div class="reward-medal">${Pe(t.tier)}</div>
                  <div>
                    <div class="item-title">${f(t.rewardTitle||t.title)}</div>
                    <div class="item-meta">${f(t.title)} · ${B((t.earnedAt||"").slice(0,10))}</div>
                  </div>
                  <button class="mini-btn" data-action="remove-badge" data-id="${t.id}">✕</button>
                </article>
              `).join("")}
            </div>
          `:""}
`}function to(){const t=d.getSettings(),e=d.getAllHabits(),a=d.getPinnedHabits(),i=[...a,...e.filter(o=>!o.pin)],n=d.getArchivedHabits(),s=d.getPinnedTasks(),r=d.lockedReports();return`
    <div class="topbar">
      <div>
        <p class="kicker">Admin rules</p>
        <h1>Settings</h1>
      </div>
      <button class="ghost-btn compact ${xt?"on":""}" data-action="toggle-settings-edit" aria-pressed="${xt}">${xt?"Done":"Edit Mode"}</button>
    </div>
    <p class="muted tight settings-sec-lead">Sections are closed by default — tap a title to open and edit it.</p>

    ${Z("tutorials",{icon:"📚",title:"Tutorials",hint:"Illustrated guide to the app & its usage"},Js())}

    ${Z("report-lock",{icon:"🔒",title:"Report lock",hint:`Auto-lock at ${t.lockTime}`},`
      <p class="muted tight">When a past day is submitted and locked, it cannot be edited until you unlock it here.</p>
      <label>
        Auto lock time
        <input id="lock-time" type="time" value="${t.lockTime}" />
      </label>
      <label class="switch-row">
        <span>Auto-lock after that time</span>
        <input id="auto-lock" type="checkbox" ${t.autoLock?"checked":""} />
      </label>
      <p class="item-meta">Today still editable until ${t.lockTime}. After that, the day locks automatically.</p>
      <label class="switch-row" style="margin-top:12px">
        <span>Show conscious points 🧠</span>
        <input id="show-conscious" type="checkbox" ${t.showConscious!==!1?"checked":""} />
      </label>
      <p class="item-meta">Turn off to hide conscious points everywhere (scoring ignores them).</p>
      <label style="margin-top:12px">
        Week starts on
        <select id="week-start">
          ${[0,1,2,3,4,5,6].map(o=>{const l=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];return`<option value="${o}" ${d.getWeekStart()===o?"selected":""}>${l[o]}</option>`}).join("")}
        </select>
      </label>
      <p class="item-meta">Applies to the Week tab, week exports, and pin calendars.</p>
    `)}

    ${Z("appearance",{icon:"🎨",title:"Appearance",hint:d.getTheme()==="dark"?"🌙 Dark mode":"☀️ Light mode"},`
      <p class="muted tight">Pick Dark or Light mode. It applies everywhere, instantly.</p>
      <div class="chip-row">
        <button type="button" class="chip ${d.getTheme()==="dark"?"on":""}" data-action="set-theme" data-theme="dark">🌙 Dark</button>
        <button type="button" class="chip ${d.getTheme()==="light"?"on":""}" data-action="set-theme" data-theme="light">☀️ Light</button>
      </div>
    `)}

    ${Z("install",{icon:"📲",title:"Install app",hint:window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches?"Installed ✓":"Add to home screen"},`
      <p class="muted tight">Put Second Mind on your home screen for fullscreen offline use. Open it over http://localhost or https — it cannot install from a file:// page.</p>
      ${window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches?'<p class="item-meta">Installed — running as app ✓</p>':'<button class="primary-btn full" data-action="install-app">Install Second Mind</button>'}
    `)}

    ${Z("updates",{icon:"🔄",title:"App updates",hint:`${Fe?"Update ready":f(en)}`},`
      <p class="muted tight">The app works fully offline. Only checking for updates needs internet. Tapping Check for updates installs the newest version automatically (a JSON backup of your data is saved first). Your data stays on this device.</p>
      <p class="item-meta">Version: ${f(en)}</p>
      <p class="item-meta">📅 ${f(Ps())}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button class="primary-btn" data-action="check-updates" ${yt?"disabled":""}>${yt?"Checking…":"Check for updates"}</button>
        ${Fe?'<button class="primary-btn" data-action="apply-update">Restart with update</button>':""}
      </div>
      <p class="item-meta">${f(vt)}</p>
    `)}

    ${Z("backup",{icon:"💾",title:"Data backup",hint:Es()},`
      <p class="muted tight"><b>Auto-save:</b> pick a folder once (Chrome/Edge on desktop) and every change is written straight to <b>second-mind.json</b> inside it — your data lives on disk and no longer depends on browser storage. The browser keeps only a fast copy; if it is ever cleared, choose the same folder again and everything comes back. On phones no folder is available, so data stays in the browser — use Export backup there. Import accepts full backups (<b>second-mind-backup-*.json</b>) or month/week report exports, which are added as locked history.</p>
      <p class="item-meta">${f(Ls())}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        ${d.folderStatus()==="prompt"||d.folderStatus()==="denied"?'<button class="primary-btn" data-action="grant-folder">Allow access</button>':""}
        ${d.folderStatus()==="unsupported"?"":d.getFolderHandle()?'<button class="ghost-btn compact" data-action="choose-folder">Change folder</button><button class="ghost-btn compact" data-action="forget-folder">Unlink</button>':'<button class="primary-btn" data-action="choose-folder">Choose data folder</button>'}
        <button class="primary-btn" data-action="backup-now">Export backup now</button>
        <button class="ghost-btn compact" data-action="trigger-import">Import backup</button>
      </div>
      <input type="file" id="backup-file" accept="application/json,.json" hidden />
      <div id="folder-backup-list" style="margin-top:10px"></div>
    `)}

    ${Z("drive",{icon:"☁️",title:"Google Drive sync",hint:Ms()},Is())}

    ${Z("categories",{icon:"🗂️",title:"Categories",hint:`${d.getCategories().length}`},`
      <p class="muted tight">Add your own categories — they appear in forms, Activities and exports. Tap a category to open it, set its colour, then type its goals as bullet points and press Save.</p>
      <div class="cat-expand-row">
        <button class="mini-btn" data-action="expand-cats">Expand all</button>
        <button class="mini-btn" data-action="collapse-cats">Collapse all</button>
      </div>
      <div class="habit-manage">
        ${d.getCategories().map(o=>{const l=d.getCustomCategories().some(w=>w.id===o.id),u=o.color||q(o.id),g=o.goals||"",v=ne(g),h=Gt.has(o.id)?Gt.get(o.id):g,p=ie(ne(h))!==ie(v),A=St.has(o.id);return`
              <article class="manage-card cat-manage-card ${A?"open":""}">
                <div class="cat-manage-head">
                  <button type="button" class="cat-manage-toggle" data-action="toggle-cat" data-id="${o.id}" aria-expanded="${A?"true":"false"}" aria-controls="cat-editor-${o.id}">
                    <span class="cat-chevron" aria-hidden="true">${A?"▾":"▸"}</span>
                    <i class="cat-swatch" style="background:${f(u)}"></i>
                    <span class="cat-manage-name">${f(mt(o.id))}</span>
                    ${v.length?`<span class="cat-goal-flag">${v.length} goal${v.length===1?"":"s"}</span>`:""}
                  </button>
                  <div class="mini-actions">
                    ${l?`<button class="mini-btn on" data-action="rename-category" data-id="${o.id}">Rename</button>`:""}
                    ${l?`<button class="mini-btn" data-action="delete-category" data-id="${o.id}">✕</button>`:""}
                  </div>
                </div>
                ${A?`
                      <div class="cat-manage-body" id="cat-editor-${o.id}">
                        <div class="cat-manage-row">
                          <label>Colour
                            <input type="color" data-cat-color="${o.id}" value="${f(u)}" aria-label="Colour for ${f(o.label||mt(o.id))}" />
                          </label>
                          <div class="cat-goals-wrap">
                            <label>Goals — one per line
                              <textarea data-cat-goals="${o.id}" maxlength="1000" placeholder="• Goal one&#10;• Goal two&#10;• Goal three" style="min-height:90px">${f(h)}</textarea>
                            </label>
                            <div class="cat-save-row">
                              <button class="primary-btn compact-btn" data-action="save-cat-goals" data-id="${o.id}">${p?"Save goals":"Saved"}</button>
                              <button class="ghost-btn compact" data-action="reset-cat-goals" data-id="${o.id}" ${p?"":"hidden"}>Discard</button>
                            </div>
                            <p class="item-meta cat-goal-hint">${p?"Unsaved changes — press Save to keep them offline and in backups.":"Saved on this device and included in every backup."}</p>
                          </div>
                        </div>
                      </div>
                    `:v.length?`<ul class="note-list cat-goal-preview">${v.map(w=>`<li>${f(w)}</li>`).join("")}</ul>`:'<p class="item-meta">No goals yet — open this category to add some.</p>'}
              </article>
            `}).join("")}
      </div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <input id="new-category" maxlength="30" placeholder="New category name…" style="flex:1;min-width:0" />
        <button class="primary-btn compact-btn" data-action="add-category">Add</button>
      </div>
    `)}

    ${Z("tags",{icon:"🏷️",title:"Tags",hint:`${d.getAllTags().length}`},`
      <p class="muted tight">Rename a tag everywhere at once, or delete it from all habits and tasks. New tags are added inside any habit/task form.</p>
      <div class="habit-manage">
        ${(()=>{const o=d.getAllTags();return o.length?o.map(({tag:l,count:u})=>`
              <article class="manage-card">
                <div class="section-head">
                  <div>
                    <div class="item-title">#${f(l)}</div>
                    <div class="item-meta">Used ${u} time${u===1?"":"s"}</div>
                  </div>
                  <div class="mini-actions">
                    <button class="mini-btn on" data-action="rename-tag" data-tag="${f(l)}">Rename</button>
                    <button class="mini-btn" data-action="delete-tag" data-tag="${f(l)}">✕</button>
                  </div>
                </div>
              </article>
            `).join(""):'<div class="empty">No tags yet — add some in a habit or task form.</div>'})()}
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <select id="tag-habit-pick" style="flex:1;min-width:0">
          ${d.getAllHabits().map(o=>`<option value="${o.id}">${f(o.name)}</option>`).join("")}
        </select>
        <input id="new-tag" maxlength="20" placeholder="New tag…" style="flex:1;min-width:0" />
        <button class="primary-btn compact-btn" data-action="add-tag">Add</button>
      </div>
    `)}


    ${Z("locked-reports",{icon:"📅",title:"Locked reports",hint:`${r.length} locked`},`
      <div class="section-head">
        <p class="muted tight" style="max-width:260px">Red = locked, green = open. Tap days to select them, then lock or unlock all at once.</p>
        <div class="date-nav">
          <button class="icon-btn" data-action="locked-cal-nav" data-dir="-1" aria-label="Previous month">‹</button>
          <button class="icon-btn" data-action="locked-cal-nav" data-dir="1" aria-label="Next month">›</button>
        </div>
      </div>
      ${ks(r)}
      ${_.length?`
        <div class="chip-row" style="margin-top:10px">
          ${[..._].sort().map(o=>`<button type="button" class="chip on" data-action="toggle-locked-day" data-date="${o}" title="Tap to remove">${o} ✕</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="primary-btn" style="flex:1" data-action="lock-selected">🔒 Lock ${_.length} day${_.length===1?"":"s"}</button>
          <button class="ghost-btn" style="flex:1" data-action="unlock-selected">🔓 Unlock ${_.length} day${_.length===1?"":"s"}</button>
        </div>
      `:""}
    `)}

    ${Z("habits",{icon:"✅",title:"Habits",hint:`${i.length}`},`
      <div class="section-head">
        <p class="muted tight" style="max-width:280px">Tap a habit to see its activity. In Edit Mode, edit habits and reorder pinned habits.</p>
        <button class="ghost-btn compact" data-action="open-add-habit">Add</button>
      </div>
      <div class="habit-manage">
        ${i.length?i.map(o=>{const l=we.has(o.id),u=o.pin?a.findIndex(v=>v.id===o.id):-1,g=l?d.getHabitActivity(o.id,20):[];return`
                    <article class="manage-card setting-habit-card ${l?"open":""}" style="${o.pin?`border-left:4px solid ${q(o.category)}`:""}">
                      <div class="section-head">
                        <button type="button" class="setting-habit-toggle" data-action="toggle-setting-habit" data-id="${o.id}" aria-expanded="${l?"true":"false"}">
                          <span class="setting-habit-chevron" aria-hidden="true">${l?"▾":"▸"}</span>
                          <span class="setting-habit-heading">
                            <span class="item-title">${f(o.name)}</span>
                            <span class="item-meta">${Lt(o.category)} · ${o.pin?Bt(o.pin):"Not pinned"} · +${d.habitPoints(o,y)} pts ${t.showConscious!==!1?Number(o.consciousPoints)?`· 🧠 +${o.consciousPoints}`:"· No conscious pts":""} ${Oe(o,y)} · ${Be(d.habitStreak(o.id,y))}</span>
                          </span>
                        </button>
                        <div class="mini-actions">
                          ${xt?`
                            <button class="mini-btn on" data-action="open-edit-habit" data-id="${o.id}" aria-label="Edit ${f(o.name)}">Edit</button>
                            ${o.pin?`
                              <button class="mini-btn" data-action="move-pinned-habit" data-id="${o.id}" data-dir="-1" ${u===0?"disabled":""} aria-label="Move ${f(o.name)} up" title="Move up">↑</button>
                              <button class="mini-btn" data-action="move-pinned-habit" data-id="${o.id}" data-dir="1" ${u===a.length-1?"disabled":""} aria-label="Move ${f(o.name)} down" title="Move down">↓</button>
                            `:""}
                            <button class="mini-btn ${o.pin?"on":""}" data-action="open-pin-habit" data-id="${o.id}" aria-label="${o.pin?"Change pin schedule":"Pin habit"}">${C("pin")}</button>
                            <button class="mini-btn" data-action="remove-habit" data-id="${o.id}" aria-label="Remove ${f(o.name)}">✕</button>
                          `:""}
                        </div>
                      </div>
                      ${l?`
                        <div class="setting-habit-details">
                          ${o.description?`<p class="item-desc">${f(o.description)}</p>`:'<p class="item-meta">No description yet.</p>'}
                          ${gt(o.tags)}
                          <div class="setting-habit-activity">
                            <div class="item-title">Recent activity</div>
                            ${g.length?g.map(v=>`
                              <button type="button" class="setting-habit-activity-row" data-action="open-habit-activity-date" data-date="${v.date}">
                                <span>${B(v.date)}</span>
                                <span>${v.rating?`${v.rating}/5 · ${v.status}`:v.status}</span>
                                ${v.locked?'<span class="lock-badge">Locked</span>':""}
                              </button>
                            `).join(""):'<p class="item-meta">No recorded activity yet.</p>'}
                          </div>
                        </div>
                      `:""}
                    </article>
                  `}).join(""):'<div class="empty">No habits yet.</div>'}
      </div>
    `)}

    ${n.length?Z("deleted-habits",{icon:"🗑️",title:"Deleted habits",hint:`${n.length} — history kept`},`
      <p class="muted tight">Deleting a habit never erases history: days that already recorded it keep it and its points. Restore a habit to bring it back on future days.</p>
      <div class="habit-manage">
        ${n.map(o=>`
                    <article class="manage-card archived" style="border-left:4px solid ${q(o.category)}">
                      <div class="section-head">
                        <div>
                          <div class="item-title">${f(o.name)}</div>
                          <div class="item-meta">${Lt(o.category)} · +${d.habitPoints(o,(o.archivedAt||"").slice(0,10))} pts${o.pin?` · ${Bt(o.pin)}`:" · Pin ended"} · ${ma(o.archivedAt)}</div>
                          ${o.description?`<p class="item-desc">${f(o.description)}</p>`:""}
                          ${gt(o.tags)}
                        </div>
                        <div class="mini-actions">
                          <button class="mini-btn on" data-action="restore-habit" data-id="${o.id}">${C("undo")}</button>
                        </div>
                      </div>
                    </article>
                  `).join("")}
      </div>
    `):""}

    ${Z("pinned-tasks",{icon:"📌",title:"Pinned tasks",hint:`${s.length}`},`
      <p class="muted tight">Pinned tasks appear automatically on matching days.</p>
      <div class="habit-manage">
        ${s.length?s.map(o=>`
                    <article class="manage-card" style="border-left:4px solid ${q(o.category)}">
                      <div class="section-head">
                        <div>
                          <div class="item-title">${f(o.title)}</div>
                          <div class="item-meta">${Lt(o.category)} · ${Bt(o.pin)} · +${o.points} pts</div>
                          ${o.description?`<p class="item-desc">${f(o.description)}</p>`:""}
                          ${gt(o.tags)}
                        </div>
                        <div class="mini-actions">
                          ${xt?`
                            <button class="mini-btn on" data-action="open-edit-pinned-task" data-id="${o.id}" aria-label="Edit ${f(o.title)}">Edit</button>
                            <button class="mini-btn" data-action="move-pinned-task" data-id="${o.id}" data-dir="-1" ${s.indexOf(o)===0?"disabled":""} aria-label="Move ${f(o.title)} up" title="Move up">↑</button>
                            <button class="mini-btn" data-action="move-pinned-task" data-id="${o.id}" data-dir="1" ${s.indexOf(o)===s.length-1?"disabled":""} aria-label="Move ${f(o.title)} down" title="Move down">↓</button>
                            <button class="mini-btn on" data-action="open-pin-template" data-id="${o.id}" aria-label="Change repeat schedule">${C("pin")}</button>
                            <button class="mini-btn" data-action="unpin-template" data-id="${o.id}" aria-label="Unpin ${f(o.title)}">✕</button>
                          `:""}
                        </div>
                      </div>
                    </article>
                  `).join(""):'<div class="empty">Pin a task from Today to repeat it.</div>'}
      </div>
    `)}
  `}function O(t){if(/^\d{4}-\d{2}$/.test(String(t||"")))return String(t);if(/^\d{4}-\d{2}-\d{2}$/.test(String(t||"")))return String(t).slice(0,7);const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}`}function Rt(t,e){const[a,i]=String(t).split("-").map(Number),n=new Date(a,(i||1)-1+e,1);return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`}function Mt(t){const[e,a]=String(t).split("-").map(Number);return new Date(e,(a||1)-1,1).toLocaleDateString(void 0,{month:"long",year:"numeric"})}function le(){const t=d.getWeekStart(),e=Dt.findIndex(a=>a.value===t);return e<=0?Dt:[...Dt.slice(e),...Dt.slice(0,e)]}function ce(t){const[e,a]=String(t).split("-").map(Number),n=(new Date(e,a-1,1).getDay()-d.getWeekStart()+7)%7,s=new Date(e,a,0).getDate(),r=[];for(let o=0;o<n;o++)r.push(null);for(let o=1;o<=s;o++)r.push(`${e}-${String(a).padStart(2,"0")}-${String(o).padStart(2,"0")}`);return r}function pn(t,e,a){const i=new Set(a||[]),n=ce(e);return`
    <div class="pin-cal" data-cal="${t}">
      <div class="pin-cal-head">
        <button type="button" class="mini-btn" data-action="pin-cal-nav" data-target="${t}" data-dir="-1" aria-label="Previous month">‹</button>
        <b>${Mt(e)}</b>
        <button type="button" class="mini-btn" data-action="pin-cal-nav" data-target="${t}" data-dir="1" aria-label="Next month">›</button>
      </div>
      <div class="pin-cal-grid pin-cal-week">
        ${le().map(s=>`<span>${s.label.slice(0,1)}</span>`).join("")}
      </div>
      <div class="pin-cal-grid">
        ${n.map(s=>s?`<button type="button" class="pin-cal-day ${i.has(s)?"on":""}" data-action="toggle-pin-date" data-target="${t}" data-date="${s}">${Number(s.slice(8,10))}</button>`:"<span></span>").join("")}
      </div>
    </div>
  `}function eo(t,e){const a=(t==null?void 0:t.mode)||"forever",i=(t==null?void 0:t.until)||"",n=((t==null?void 0:t.weekdays)||[]).map(Number),s=((t==null?void 0:t.monthDays)||[]).map(Number),r=Array.isArray(t==null?void 0:t.yearDays)?[...t.yearDays].sort():[],o=Array.isArray(t==null?void 0:t.customDates)?[...t.customDates].sort():[],l=Array.isArray(t==null?void 0:t.exceptDates)?[...t.exceptDates].sort():Array.isArray(t==null?void 0:t.exceptions)?[...t.exceptions].sort():[],u=e&&e._exceptCal||O(y),g=e&&e._customCal||O(y),v=e&&e._yearMonth||"01";return`
    <div class="chip-row pin-modes">
      <button type="button" class="chip ${a==="forever"?"on":""}" data-action="pin-mode" data-mode="forever">Forever</button>
      <button type="button" class="chip ${a==="until"?"on":""}" data-action="pin-mode" data-mode="until">Until date</button>
      <button type="button" class="chip ${a==="weekly"?"on":""}" data-action="pin-mode" data-mode="weekly">Weekly</button>
      <button type="button" class="chip ${a==="monthly"?"on":""}" data-action="pin-mode" data-mode="monthly">Monthly</button>
      <button type="button" class="chip ${a==="yearly"?"on":""}" data-action="pin-mode" data-mode="yearly">Yearly</button>
      <button type="button" class="chip ${a==="custom"?"on":""}" data-action="pin-mode" data-mode="custom">Custom</button>
    </div>
    <input type="hidden" name="mode" value="${a}" />
    <label class="pin-until" style="${a==="until"?"":"display:none"}">
      Until
      <input name="until" type="date" value="${i}" />
    </label>
    <div class="pin-weekdays" style="${a==="weekly"?"":"display:none"}">
      <p class="item-meta">Repeat every</p>
      <div class="chip-row">
        ${Dt.map(h=>`
            <button type="button" class="chip weekday ${n.includes(h.value)?"on":""}" data-action="toggle-weekday" data-day="${h.value}">
              ${h.label}
            </button>
          `).join("")}
      </div>
    </div>
    <div class="pin-monthdays" style="${a==="monthly"?"":"display:none"}">
      <p class="item-meta">Repeat every month on day</p>
      <div class="chip-row">
        ${Array.from({length:31},(h,p)=>p+1).map(h=>`<button type="button" class="chip monthday ${s.includes(h)?"on":""}" data-action="toggle-monthday" data-day="${h}">${h}</button>`).join("")}
      </div>
    </div>
    <div class="pin-yeardays" style="${a==="yearly"?"":"display:none"}">
      <p class="item-meta">Repeat every year on (month + day)</p>
      <div class="row-2">
        <label>Month
          <select id="year-month-select">
            ${Array.from({length:12},(h,p)=>p+1).map(h=>`<option value="${String(h).padStart(2,"0")}" ${v===String(h).padStart(2,"0")?"selected":""}>${new Date(2e3,h-1,1).toLocaleDateString(void 0,{month:"long"})}</option>`).join("")}
          </select>
        </label>
        <label>Day
          <select id="year-day-select">
            ${Array.from({length:31},(h,p)=>p+1).map(h=>`<option value="${String(h).padStart(2,"0")}">${h}</option>`).join("")}
          </select>
        </label>
      </div>
      <button type="button" class="ghost-btn compact" data-action="add-year-day" style="margin-top:8px">Add yearly date</button>
      <div class="chip-row" style="margin-top:8px">
        ${r.length?r.map(h=>`<button type="button" class="chip on" data-action="remove-year-day" data-date="${h}" title="Tap to remove">${h} ✕</button>`).join(""):'<span class="item-meta">No yearly dates yet.</span>'}
      </div>
    </div>
    <div class="pin-customdays" style="margin-top:4px">
      <p class="item-meta"><b style="color:var(--text)">Extra custom dates</b> — also show on these days. Combines with Weekly / Monthly / Yearly; pick the <b style="color:var(--text)">Custom</b> mode to show <i>only</i> on these days. Tap days on the calendar.</p>
      ${pn("custom",g,o)}
      <div class="chip-row" style="margin-top:8px">
        ${o.length?o.map(h=>`<button type="button" class="chip on" data-action="toggle-pin-date" data-target="custom" data-date="${h}" title="Tap to remove">${h} ✕</button>`).join(""):'<span class="item-meta">No extra custom dates.</span>'}
      </div>
    </div>
    <div class="pin-exceptions" style="margin-top:4px">
      <p class="item-meta"><b style="color:var(--text)">Exceptions</b> — skip these days (tap days on the calendar). Applies to every repeat mode.</p>
      ${pn("except",u,l)}
      <div class="chip-row" style="margin-top:8px">
        ${l.length?l.map(h=>`<button type="button" class="chip on" data-action="toggle-pin-date" data-target="except" data-date="${h}" title="Tap to remove">${h} ✕</button>`).join(""):'<span class="item-meta">No exceptions.</span>'}
      </div>
    </div>
  `}function ao(){if(!x)return"";if(x==="day-cal"){const t=O(y),e=ce(t),a=d.todayKey();return`
      <div class="modal-backdrop open" data-action="close-modal">
        <div class="sheet day-cal">
          <div class="handle"></div>
          <h2>Jump to day</h2>
          <p class="item-meta">Tap a day to open its report.</p>
          <div class="pin-cal">
            <div class="pin-cal-head"><b>${Mt(t)}</b></div>
            <div class="pin-cal-grid pin-cal-week">
              ${le().map(i=>`<span>${i.label.slice(0,1)}</span>`).join("")}
            </div>
            <div class="pin-cal-grid">
              ${e.map(i=>i?`<button type="button" class="pin-cal-day ${[i===y?"on":"",i===a?"is-today":""].filter(Boolean).join(" ")}" data-action="pick-day-cal" data-date="${i}" title="Open the report for ${f(i)}"><b>${Number(i.slice(8,10))}</b></button>`:"<span></span>").join("")}
            </div>
          </div>
          <button class="ghost-btn full" data-action="close-modal">Cancel</button>
        </div>
      </div>
    `}if(x==="choose")return`
      <div class="modal-backdrop open" data-action="close-modal">
        <div class="sheet">
          <div class="handle"></div>
          <h2>Add to today</h2>
          <p class="muted tight">Choose what you want to record.</p>
          <div class="choose-grid">
            <button class="choose-card" data-action="open-add-task">
              <b>Task</b>
              <span>One-time work with category and optional description</span>
            </button>
            <button class="choose-card" data-action="open-add-habit">
              <b>Habit</b>
              <span>Repeats on pinned days and can be rated 1 to 5</span>
            </button>
          </div>
          <button class="ghost-btn full" type="button" data-action="close-modal">Cancel</button>
        </div>
      </div>
    `;if(x==="habit"||x==="task"||x==="edit-habit"||x==="edit-task"||x==="edit-pinned-task"){const t=x==="habit"||x==="edit-habit",e=x.startsWith("edit-"),a=$||{},i=a.category||(t?"physically":"mentally"),n=Math.max(0,Math.min(5,Number(a.rating)||0)),s=Array.isArray(a.tags)?a.tags.join(", "):a.tags||"",r=a.consciousPoints!=null?Number(a.consciousPoints):a.conscious!=null?Number(a.conscious):0,o=t?d.habitUpgradeEntry(a.id||"",y):null,l=a.upgradeType||(o?o.type:"count"),u=a.upgradeValue!==void 0&&a.upgradeValue!==""?a.upgradeValue:o?o.value:"",g=a._upgradeDirection||"upgrade",v=!!a._upgradePanel,h=Number(a.points)||(t?10:5);return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="${x}" data-id="${a.id||""}">
          <div class="handle"></div>
          <h2>${e?"Edit":"New"} ${t?"habit":"task"}</h2>
          <div class="form" style="margin-top:14px">
            <label>
              ${t?"Habit name":"Task name"}
              <input name="title" required maxlength="60" value="${f(a.title||a.name||"")}" placeholder="${t?"Meditate":"Finish report"}" />
            </label>
            ${(()=>{const p=x==="edit-task";if(t||!(x==="task"||p)||!d.taskListGoals().length)return"";const A=p?d.openTaskListGoals():d.taskListGoals(),w=p?"Attach to Goal List":"Select Goal",k=p?"Not attached to a goal":"No goal — add to today's task list",T=p?"Picking a goal adds this task to that goal’s list as well (open goals only).":"A goal attached here puts the task on that goal’s list instead of today’s list.";return`
                <div>
                  <p class="item-meta">${w}</p>
                  ${p&&!A.length?'<p class="item-meta">No open list-of-tasks goals — unlock a goal first to attach to it.</p>':`
                  <label style="margin-top:6px">
                    Attach this task to a list-of-tasks goal (optional)
                    <select name="goalTarget">
                      <option value="">${k}</option>
                      ${A.map(N=>{const W=!N.locked;return`<option value="${N.id}" ${W?"":"disabled"}>${f(N.title)} — ${ti(N)}</option>`}).join("")}
                    </select>
                  </label>`}
                  <p class="item-meta">${T}</p>
                </div>
              `})()}
            ${t?`
                  <label>
                    Description (optional)
                    <textarea name="description" maxlength="2000" placeholder="Why this habit matters, extra notes...">${f(a.description||"")}</textarea>
                  </label>
                `:`
                  <label>
                    Description (optional)
                    <textarea name="description" maxlength="240" placeholder="Why this matters, extra notes...">${f(a.description||"")}</textarea>
                  </label>
                  <div>
                    <p class="item-meta">Rating (optional, info only — does not change points)</p>
                    <div class="chip-row rating-row">
                      <button type="button" class="chip ${n===0?"on":""}" data-action="set-rating" data-rating="0">No rating</button>
                      ${[1,2,3,4,5].map(p=>`
                            <button type="button" class="chip ${n===p?"on":""}" data-action="set-rating" data-rating="${p}">${p}★</button>
                          `).join("")}
                    </div>
                    <input type="hidden" name="rating" value="${n}" />
                  </div>
                  <div>
                    <p class="item-meta">Photo (optional — stored on this device, exported with backups)</p>
                    <div style="display:flex;gap:8px;flex-wrap:wrap">
                      <button type="button" class="ghost-btn compact" data-action="pick-task-image">📷 ${(a._image!==void 0?a._image:a.image)?"Change photo":"Attach photo"}</button>
                      ${(a._image!==void 0?a._image:a.image)?'<button type="button" class="ghost-btn compact danger" data-action="remove-task-image">Remove</button>':""}
                    </div>
                    <input type="file" id="task-image-input" accept="image/*" hidden />
                    ${(a._image!==void 0?a._image:a.image)?`<div class="img-picker-preview"><img src="${a._image!==void 0?a._image:a.image}" alt="Attached photo preview" /><button type="button" class="mini-btn" data-action="remove-task-image" title="Remove photo">✕</button></div>`:""}
                  </div>
                `}
            <div>
              <p class="item-meta">Category</p>
              <div class="chip-row cat-row">
                ${d.getCategories().map(p=>`
                    <button type="button" class="chip ${i===p.id?"on":""}" data-action="set-category" data-category="${p.id}">${f(p.label)}</button>
                  `).join("")}
              </div>
              <input type="hidden" name="category" value="${i}" />
            </div>
            <label>
              Tags (optional, comma separated)
              <input name="tags" maxlength="120" value="${f(s)}" placeholder="morning, health" />
            </label>
            ${t?`
                  <div>
                    <p class="item-meta">Upgrade — what kind of target?</p>
                    <div class="chip-row upgrade-type-row">
                      <button type="button" class="chip ${l==="count"?"on":""}" data-action="set-upgrade-type" data-type="count">Level / Count (number)</button>
                      <button type="button" class="chip ${l==="degree"?"on":""}" data-action="set-upgrade-type" data-type="degree">Degree (text)</button>
                    </div>
                    <input type="hidden" name="upgradeType" value="${l}" />
                  </div>
                  <label>
                    ${l==="degree"?"Upgrade — degree (optional)":"Upgrade — level / count (optional)"}
                    ${l==="degree"?`<input name="upgrade" type="text" maxlength="40" value="${f(u??"")}" placeholder="e.g. Advanced" />`:`<input name="upgrade" type="number" min="1" max="9999" step="1" inputmode="numeric" value="${u??""}" placeholder="e.g. 20" />`}
                  </label>
                  <p class="item-meta">The level / count or degree you aim for each day. Changing it applies from ${f(B(y))} onward — earlier days keep their old target. Leave blank for no target.</p>
                  ${e?`
                        <button type="button" class="ghost-btn" data-action="toggle-upgrade-panel" aria-expanded="${v?"true":"false"}">↗ Upgrade or Degrade</button>
                        <div class="upgrade-panel" ${v?"":"hidden"}>
                          <p class="item-meta">Choose one, then add the updated value above. Afterwards you are asked about points: Upgrade adds, Degrade subtracts.</p>
                          <div class="chip-row upgrade-dir-row">
                            <button type="button" class="chip ${g==="upgrade"?"on":""}" data-action="set-upgrade-direction" data-direction="upgrade">↗ Upgrade</button>
                            <button type="button" class="chip ${g==="degrade"?"on":""}" data-action="set-upgrade-direction" data-direction="degrade">↘ Degrade</button>
                          </div>
                          <input type="hidden" name="upgradeDirection" value="${g}" />
                          <label style="margin-top:8px">
                            Change points? Type how many to ${g==="degrade"?"subtract":"add"} (blank = keep ${h} pts)
                            <input name="upgradePointsDelta" type="number" min="0" max="100" step="1" inputmode="numeric" placeholder="0" />
                          </label>
                          <p class="item-meta upgrade-points-preview">Points from ${f(B(y))}: ${h} → ${h}</p>
                        </div>
                      `:""}
                `:""}
            <label>
              Points${t&&e?" (use Upgrade or Degrade above to change from this day onward)":""}
              <input name="points" type="number" min="1" max="100" value="${a.points||(t?10:5)}" ${t&&e?"readonly":""} />
            </label>
            <div class="chip-row">
              ${(t?[5,10,15,20]:[5,10,15,25]).map(p=>`<button type="button" class="chip" data-action="set-points" data-points="${p}" ${t&&e?"disabled":""}>${p} pts</button>`).join("")}
            </div>
            ${t?`
                  <div>
                    <p class="item-meta">Conscious points (bonus when habit is done, 0 = Never)</p>
                    <div class="chip-row conscious-row">
                      ${[0,5,10,15,20].map(p=>`
                            <button type="button" class="chip ${r===p?"on":""}" data-action="set-conscious" data-conscious="${p}">${p===0?"Never":`+${p}🧠`}</button>
                          `).join("")}
                    </div>
                    <label style="margin-top:8px">
                      Custom conscious points
                      <input name="consciousPoints" type="number" min="0" max="100" value="${r||0}" />
                    </label>
                  </div>
                `:""}
            <button class="primary-btn" type="submit">Save ${t?"habit":"task"}</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(x==="export"){const t=$&&$.range||"day";return`
      <div class="modal-backdrop open" data-action="close-modal">
        <div class="sheet">
          <div class="handle"></div>
          <h2>Export report</h2>
          <p class="muted tight">Date: ${B(y)}. Pick a range, then a format.</p>
          <div class="form" style="margin-top:14px">
            <div class="chip-row">
              ${[["day","Day"],["week","Week"],["month","Month"],["year","Year"],["all","All"]].map(([e,a])=>`<button type="button" class="chip ${t===e?"on":""}" data-action="set-export-range" data-range="${e}">${a}</button>`).join("")}
            </div>
            <div class="export-grid">
              <button class="choose-card" data-action="do-export" data-format="csv"><b>Excel (CSV)</b><span>Opens in Excel / Sheets</span></button>
              <button class="choose-card" data-action="do-export" data-format="json"><b>JSON</b><span>Raw data backup</span></button>
              <button class="choose-card" data-action="do-export" data-format="pdf"><b>PDF</b><span>Print / save as PDF</span></button>
            </div>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </div>
      </div>
    `}if(x==="goal"||x==="edit-goal"){const t=x==="edit-goal",e=$||{},a=e.kind||"habit-streak",i=d.getAllHabits(),n=d.getPinnedTasks(),s=e.targetId||"",r=a==="task-list"?(e.tasks||[]).filter(u=>!d.goalTaskDone(u)).length:0,o=a==="task-list"?d.getArchivedTasks():[],l=a==="task-list"?d.undoneDayTasks():[];return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="${x}" data-id="${e.id||""}">
          <div class="handle"></div>
          <h2>${t?"Edit":"New"} goal</h2>
          <div class="form" style="margin-top:14px">
            <label>
              Goal title
              <input name="title" required maxlength="60" value="${f(e.title||"")}" placeholder="Exercise every day" />
            </label>
            <div>
              <p class="item-meta">Goal type</p>
              <div class="chip-row goal-kind-row">
                ${Cn.map(u=>`<button type="button" class="chip ${a===u.id?"on":""}" data-action="set-goal-kind" data-kind="${u.id}">${u.label}</button>`).join("")}
              </div>
              <input type="hidden" name="kind" value="${a}" />
              ${a==="task-list"?'<p class="item-meta">No target needed — pick the tasks to attach below. You can add more later from the task form (Select Goal) or inside Goals &amp; Rewards.</p>':""}
            </div>
            <div class="goal-attach" style="${a==="task-list"?"":"display:none"}">
              <p class="item-meta"><b style="color:var(--text)">Attach tasks</b> — tick the tasks that belong to this goal's list${r?` · already on the goal: ${r} unfinished`:""}.</p>
              ${(()=>{const u=(g,v,h)=>{const p=v.map(A=>{const w=String(A.title||"").trim();if(!w)return"";const k=A.category?`${A.category.charAt(0).toUpperCase()}${A.category.slice(1)}${A.date?` · ${A.date}`:""}`:A.date||"";return`
                        <label class="goal-attach-row">
                          <input type="checkbox" name="attachTask" value="${f(w)}" />
                          <span class="goal-attach-title">${f(w)}</span>
                          ${k?`<span class="goal-attach-meta">${f(k)}</span>`:""}
                        </label>
                      `}).filter(Boolean);return`
                    <div class="goal-attach-group">
                      <p class="goal-attach-heading">${g}</p>
                      ${p.length?p.join(""):`<p class="item-meta">${h}</p>`}
                    </div>
                  `};return`${u("Archived tasks",o,"No archived tasks yet.")}${u("Undone tasks",l,"No undone day tasks.")}`})()}
            </div>
            <label class="goal-target-habit" style="${a==="habit-streak"?"":"display:none"}">
              Habit
              <select name="habitTarget">
                ${i.map(u=>`<option value="${u.id}" ${s===u.id?"selected":""}>${f(u.name)}</option>`).join("")}
              </select>
            </label>
            <label class="goal-target-task" style="${a==="task-streak"?"":"display:none"}">
              Pinned task
              <select name="taskTarget">
                ${n.length?n.map(u=>`<option value="${u.id}" ${s===u.id?"selected":""}>${f(u.title)}</option>`).join(""):'<option value="">No pinned tasks yet</option>'}
              </select>
            </label>
            <label class="goal-target-days" style="${a==="task-list"?"display:none":""}">
              Number of days
              <input name="targetDays" type="number" min="1" max="365" value="${e.targetDays||7}" />
            </label>
            <div>
              <p class="item-meta">Badge</p>
              <div class="chip-row goal-tier-row">
                ${oe.map(u=>`<button type="button" class="chip ${(e.tier||"bronze")===u.id?"on":""}" data-action="set-goal-tier" data-tier="${u.id}">${u.medal} ${u.label}</button>`).join("")}
              </div>
              <input type="hidden" name="tier" value="${e.tier||"bronze"}" />
            </div>
            <label>
              Reward title (yours)
              <input name="rewardTitle" required maxlength="60" value="${f(e.rewardTitle||"")}" placeholder="Champion" />
            </label>
            <button class="primary-btn" type="submit">Save goal</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(x==="pin"){const{kind:t,id:e,title:a,pin:i}=$||{};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet sheet-wide" data-form="pin" data-kind="${t}" data-id="${e}">
          <div class="handle"></div>
          <h2>Pin ${t==="habit"?"habit":"task"}</h2>
          <p class="muted tight">${f(a||"")}</p>
          <div class="form" style="margin-top:14px">
            ${eo(i,$)}
            <button class="primary-btn" type="submit">Save pin</button>
            ${i?'<button class="ghost-btn danger" type="button" data-action="clear-pin">Unpin</button>':""}
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(x==="forward"){const{kind:t,id:e,title:a,from:i}=$||{};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="forward" data-kind="${t}" data-id="${e}">
          <div class="handle"></div>
          <h2>Forward task</h2>
          <p class="muted tight">${f(a||"")}</p>
          <p class="item-meta">From ${f(i||y)} — a copy will be created on the day you pick, marked “↩ Forwarded from ${f(i||y)}”.</p>
          <div class="form" style="margin-top:14px">
            <label>
              Forward to day
              <input name="targetDate" type="date" required value="${ps(i||y)}" />
            </label>
            <button class="primary-btn" type="submit">Forward task →</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(x==="replace"){const{id:t,title:e,from:a,info:i}=$||{},n=i&&i.days||[];return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="replace" data-id="${t}">
          <div class="handle"></div>
          <h2>Replace habit day</h2>
          <p class="muted tight">${f(e||"")}</p>
          <p class="item-meta">Currently due on <b>${f(a||y)}</b>. Its next direct day is <b>${f(i&&i.next||"")}</b>, so the day may only move to one of the ${n.length} day${n.length===1?"":"s"} in between — the allowable replace days.</p>
          <div class="form" style="margin-top:14px">
            <div class="replace-day-grid">
              ${n.map(s=>`<button type="button" class="chip replace-day-chip" data-action="pick-replace-day" data-date="${s}">${f(s)}</button>`).join("")}
            </div>
            <input type="hidden" name="targetDate" value="${n[0]||""}" />
            <button class="primary-btn" type="submit" ${n.length?"":"disabled"}>Replace day ⇄</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(x==="image"){const{image:t,title:e}=$||{};return t?`
      <div class="lightbox-backdrop" data-action="close-modal">
        <img src="${t}" alt="${f(e||"Task photo")}" />
        <button type="button" class="ghost-btn compact lightbox-close" data-action="close-modal">✕ Close</button>
      </div>
    `:""}return""}function b(){if(Xe){Ha();try{const t=d.isLocked(y);Xe.innerHTML=`
    <div class="app-shell">
      ${Ns()}
      <main class="screen active${F==="today"?" home-screen":""}">
        ${F==="today"?gs():""}
        ${F==="profile"?hs():""}
        ${F==="history"?Ss():""}
        ${F==="habits"?Cs():""}
        ${F==="settings"?to():""}
      </main>
      ${F==="today"&&!t?'<button class="fab" data-action="open-add" aria-label="Add">+</button>':""}
      ${F==="settings"?'<button class="fab" data-action="open-add-habit" aria-label="Add habit">+</button>':""}
      <nav class="tabbar tabs-5">
        <button class="tab ${F==="today"?"active":""}" data-screen="today">${C("home")}Today</button>
        <button class="tab ${F==="habits"?"active":""}" data-screen="habits">${C("habit")}Activities</button>
        <button class="tab ${F==="history"?"active":""}" data-screen="history">${C("history")}History</button>
        <button class="tab ${F==="profile"?"active":""}" data-screen="profile">${C("profile")}Profile</button>
        <button class="tab ${F==="settings"?"active":""}" data-screen="settings">${C("settings")}Settings</button>
      </nav>
    </div>
    ${ao()}
    <div class="toast" id="toast"></div>
  `,io(),bs(),lo(),ro(),zt(),no()}catch(t){const e=t&&t.stack?String(t.stack).slice(0,400):t&&t.message?t.message:"Unknown error";Xe.innerHTML=`<div class="app-shell"><section class="manage-card"><h2>Could not load (Error B)</h2><p class="muted tight">${f(e)}</p><button class="primary-btn full" data-action="reload-app">Reload</button></section></div>`}}}function no(){if(x!=="habit"&&x!=="task")return;const t=document.querySelector(".sheet");t&&(t.scrollTop=0);const e=document.querySelector('.sheet input[name="title"]');if(e)try{e.focus({preventScroll:!0})}catch{try{e.focus()}catch{}}}function io(){const t=document.getElementById("day-note");t&&t.addEventListener("input",()=>{d.isLocked(y)||d.setNote(y,t.value)})}const so=3e3,oo=180,fn=10,D={list:null,card:null,timer:null,startX:0,startY:0,dragging:!1,order0:"",swallowClick:!1,fromHandle:!1,bound:!1};function ha(){D.timer&&(clearTimeout(D.timer),D.timer=null),D.card=null,D.fromHandle=!1}function ei(t,e){return[...t.querySelectorAll(".item-card[data-sortable]")].filter(a=>a.dataset.sortable===e).map(a=>a.dataset.id)}function gn(t){const e=D.card,a=D.list;if(ha(),D.list=null,D.dragging=!1,!e||(e.classList.remove("is-dragging"),a&&a.classList.remove("is-reordering"),document.body.classList.remove("is-reordering-body"),!t))return;const i=e.dataset.sortable,n=ei(a,i);n.join("|")!==D.order0&&(D.swallowClick=!0,setTimeout(()=>{D.swallowClick=!1},400),i==="habit"?(d.setHabitOrder(n),d.setHabitSort("custom")):i==="task"&&(d.setTaskOrder(y,n),d.setTaskSort("custom")),b(),m("Order saved"))}function ro(){D.bound||(D.bound=!0,document.addEventListener("pointerdown",t=>{if(t.button!=null&&t.button!==0||t.target.closest("input, textarea, select, img, video, .stars, .mini-btn, .check, .fab, .tabbar"))return;const e=t.target.closest(".item-card[data-sortable]");if(!e)return;const a=e.closest(".list");if(!a||d.isLocked(y))return;const i=e.dataset.sortable,n=d.getSettings(),s=(i==="habit"?n.habitSort:n.taskSort)||"default";s!=="default"&&s!=="custom"&&(i==="habit"?d.setHabitSort("custom"):d.setTaskSort("custom"),m("Switched to Custom order so your drag sticks"));const r=t.target.closest(".drag-handle");r&&t.preventDefault(),ha(),D.list=a,D.card=e,D.fromHandle=!!r,D.startX=t.clientX,D.startY=t.clientY,D.order0=ei(a,i).join("|"),D.timer=setTimeout(()=>{D.timer=null,!(!D.card||!D.card.isConnected)&&(D.dragging=!0,navigator.vibrate&&navigator.vibrate(15),D.card.classList.add("is-dragging"),D.list.classList.add("is-reordering"),document.body.classList.add("is-reordering-body"),m("Drag to reorder, lift to drop"))},r?oo:so)},!0),document.addEventListener("pointermove",t=>{if(D.timer&&D.card&&!D.fromHandle&&(Math.abs(t.clientX-D.startX)>fn||Math.abs(t.clientY-D.startY)>fn)){ha(),D.list=null;return}if(!D.dragging||!D.card)return;t.preventDefault();const e=D.card,a=D.list;if(!a)return;const i=t.clientY,n=e.dataset.sortable,s=[...a.querySelectorAll(".item-card[data-sortable]")].filter(o=>o!==e&&o.dataset.sortable===n);let r=!1;for(const o of s){const l=o.getBoundingClientRect();if(i<l.top+l.height/2){a.insertBefore(e,o),r=!0;break}}r||a.appendChild(e)},{passive:!1}),document.addEventListener("pointerup",()=>gn(D.dragging)),document.addEventListener("pointercancel",()=>gn(!1)),document.addEventListener("contextmenu",t=>{(D.dragging||D.card)&&t.preventDefault()}),document.addEventListener("touchmove",t=>{D.dragging&&t.preventDefault()},{passive:!1}),document.addEventListener("click",t=>{D.swallowClick&&(t.stopPropagation(),t.preventDefault())},!0))}function lo(){const t=document.getElementById("lock-time"),e=document.getElementById("auto-lock");t&&t.addEventListener("change",()=>{d.setLockTime(t.value),m(`Lock time set to ${t.value}`),b()}),e&&e.addEventListener("change",()=>{d.setAutoLock(e.checked),m(e.checked?"Auto-lock on":"Auto-lock off"),b()}),document.querySelectorAll("[data-cat-color]").forEach(i=>{i.addEventListener("input",()=>{var s;d.updateCategory(i.dataset.catColor,{color:i.value});const n=(s=i.closest(".cat-manage-card"))==null?void 0:s.querySelector(".cat-swatch");n&&(n.style.background=i.value)})}),document.querySelectorAll("[data-cat-goals]").forEach(i=>{const n=()=>{const s=i.dataset.catGoals,r=i.closest(".cat-manage-card");if(!r)return;const o=ne((d.getCategories().find(h=>h.id===s)||{}).goals||""),l=ie(ne(i.value))!==ie(o),u=r.querySelector('[data-action="save-cat-goals"]');u&&(u.textContent=l?"Save goals":"Saved");const g=r.querySelector('[data-action="reset-cat-goals"]');g&&(g.hidden=!l);const v=r.querySelector(".cat-goal-hint");v&&(v.textContent=l?"Unsaved changes — press Save to keep them offline and in backups.":"Saved on this device and included in every backup.")};i.addEventListener("input",()=>{Gt.set(i.dataset.catGoals,i.value),n()}),i.addEventListener("change",n)});const a=document.getElementById("backup-file");a&&a.addEventListener("change",()=>{const i=a.files[0];if(!i)return;const n=new FileReader;n.onload=()=>{Zn(String(n.result||""),i.name),a.value=""},n.onerror=()=>{m("Couldn't read that file."),a.value=""},n.readAsText(i)})}function m(t){const e=document.getElementById("toast");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800))}function Wt(){const t=d.getTheme();document.documentElement.dataset.theme=t;const e=document.querySelector('meta[name="theme-color"]');e&&(e.content=t==="light"?"#f3f1ea":"#0e1116")}function f(t){return String(t||"").split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split('"').join("&quot;")}function G(){return d.isLocked(y)?(m("This report is locked. Unlock it in Settings."),!0):!1}function Ia(t){return{mode:(t==null?void 0:t.mode)||"forever",until:(t==null?void 0:t.until)||"",weekdays:Array.isArray(t==null?void 0:t.weekdays)?t.weekdays.map(Number):[],monthDays:Array.isArray(t==null?void 0:t.monthDays)?t.monthDays.map(Number):[],yearDays:Array.isArray(t==null?void 0:t.yearDays)?[...t.yearDays]:[],customDates:Array.isArray(t==null?void 0:t.customDates)?[...t.customDates]:[],exceptDates:Array.isArray(t==null?void 0:t.exceptDates)?[...t.exceptDates]:Array.isArray(t==null?void 0:t.exceptions)?[...t.exceptions]:[]}}function co(t){const e=d.findHabit(t);e&&(x="pin",$={kind:"habit",id:t,title:e.name,pin:e.pin?Ia(e.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:O(y),_customCal:O(y),_yearMonth:"01"})}function uo(t){const e=d.findTask(y,t);if(!e)return;const a=e.sourcePinId?d.findPinnedTask(e.sourcePinId):null;x="pin",$={kind:"task",id:t,title:e.title,pin:a!=null&&a.pin?Ia(a.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:O(y),_customCal:O(y),_yearMonth:"01"}}function po(t){const e=d.findPinnedTask(t);e&&(x="pin",$={kind:"template",id:t,title:e.title,pin:e.pin?Ia(e.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:O(y),_customCal:O(y),_yearMonth:"01"})}function fo(t){var u;const e=t.querySelector('input[name="mode"]').value,a=((u=t.querySelector('input[name="until"]'))==null?void 0:u.value)||"",i=[...t.querySelectorAll(".weekday.on")].map(g=>Number(g.dataset.day)),n=[...t.querySelectorAll(".monthday.on")].map(g=>Number(g.dataset.day)),s=$&&$.pin||{},r=Array.isArray(s.yearDays)?s.yearDays:[],o=Array.isArray(s.customDates)?s.customDates:[],l=Array.isArray(s.exceptDates)?s.exceptDates:[];return e==="until"&&!a?(m("Pick an until date"),null):e==="weekly"&&!i.length?(m("Pick at least one weekday"),null):e==="monthly"&&!n.length?(m("Pick at least one day of month"),null):e==="yearly"&&!r.length?(m("Add at least one yearly date"),null):e==="custom"&&!o.length?(m("Pick at least one custom date"),null):{mode:e,until:a,weekdays:i,monthDays:n,yearDays:r,customDates:o,exceptDates:l}}function Ut(t,e,a){const i=e instanceof Blob?e:new Blob([e],{type:a||"text/plain;charset=utf-8"}),n=URL.createObjectURL(i),s=document.createElement("a");s.href=n,s.download=t,document.body.appendChild(s),s.click(),setTimeout(()=>{document.body.removeChild(s),URL.revokeObjectURL(n)},500)}function Jt(t){const e=String(t??"");return/[",\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function Fa(t,e){const[a,i]=d.resolveRange(t,e||y);return{range:t,start:a,end:i,rows:d.exportRows(a,i)}}function mn(t,e){const a=t||$&&$.range||"day",{start:i,end:n,rows:s}=Fa(a,e),r=[];r.push(["Second Mind export",`${i} to ${n}`].map(Jt).join(",")),r.push(["Date","Type","Name","Category","Tags","Points","Rating","Earned","ConsciousPts","Status","Note/Description"].map(Jt).join(",")),s.forEach(o=>{o.habits.forEach(l=>{r.push([o.date,"Habit",l.name,l.category,(l.tags||[]).join("|"),l.points,l.rating,l.earned,l.consciousPoints,l.status||(l.rating>0?"done":o.locked?"missed":"pending"),l.description||""].map(Jt).join(","))}),o.tasks.forEach(l=>{r.push([o.date,"Task",l.hasImage?`${l.title} [photo]`:l.title,l.category,(l.tags||[]).join("|"),l.points,l.rating||"",l.earned,"",l.status||(l.done?"done":o.locked?"missed":"pending"),l.description||""].map(Jt).join(","))}),r.push([o.date,"Summary",`Earned ${o.earned}/${o.max} (${o.percent}%)`,"","","","","","",o.locked?"locked":"open",o.note||""].map(Jt).join(","))}),Ut(`second-mind-${a}-${i}-to-${n}.csv`,"\uFEFF"+r.join(`
`),"text/csv;charset=utf-8"),m("Excel (CSV) exported")}function hn(t,e){const a=t||$&&$.range||"day",{start:i,end:n,rows:s}=Fa(a,e),r={app:"Second Mind",exportedAt:new Date().toISOString(),range:a,start:i,end:n,days:s};Ut(`second-mind-${a}-${i}-to-${n}.json`,JSON.stringify(r,null,2),"application/json"),m("JSON exported")}function bn(t,e){const a=t||$&&$.range||"day",{start:i,end:n,rows:s}=Fa(a,e),r=s.map(l=>`
        <section style="margin-bottom:18px;border:1px solid #ddd;border-radius:12px;padding:12px">
          <h2 style="margin:0 0 4px;font-size:16px">${f(l.date)} — ${l.earned}/${l.max} pts (${l.percent}%)</h2>
          <p style="margin:0 0 8px;font-size:12px;color:#555">Habits ${l.habitScore} + Conscious ${l.consciousScore} + Tasks ${l.taskScore} · ${l.locked?"Locked":"Open"}${l.note?` · Note: ${f(l.note)}`:""}</p>
          <table style="width:100%;border-collapse:collapse;font-size:12px">
            <thead><tr><th align="left">Type</th><th align="left">Name</th><th align="left">Category</th><th>Points</th><th>Rating</th><th>Earned</th><th>Status</th></tr></thead>
            <tbody>
              ${l.habits.map(u=>`<tr><td>Habit</td><td>${f(u.name)}${u.description?` (${f(u.description)})`:""}</td><td>${f(u.category)}</td><td align="center">${u.points}${u.consciousPoints?`+${u.consciousPoints}🧠`:""}</td><td align="center">${u.rating||"-"}/5</td><td align="center">${u.earned}</td><td align="center">${u.status||(u.rating>0?"done":l.locked?"missed":"pending")}</td></tr>`).join("")}
              ${l.tasks.map(u=>`<tr><td>Task</td><td>${f(u.title)}${u.hasImage?" 📷":""}${u.description?` (${f(u.description)})`:""}</td><td>${f(u.category)}</td><td align="center">${u.points}</td><td align="center">${u.rating?`${u.rating}/5`:"-"}</td><td align="center">${u.earned}</td><td align="center">${u.status||(u.done?"done":l.locked?"missed":"pending")}</td></tr>`).join("")}
            </tbody>
          </table>
        </section>
      `).join(""),o=window.open("","_blank");if(!o){m("Popup blocked — allow popups to export PDF");return}o.document.write(`<!DOCTYPE html><html><head><title>Second Mind ${i} to ${n}</title></head><body style="font-family:sans-serif;padding:24px"><h1>Second Mind — ${i} to ${n}</h1>${r}<script>window.onload=function(){window.print()}<\/script></body></html>`),o.document.close(),m("PDF print view opened")}document.addEventListener("click",t=>{const e=t.target.closest("[data-screen]");if(e){F=e.dataset.screen,b();return}const a=t.target.closest("[data-action]");if(!a)return;const i=a.dataset.action;if(i==="close-modal"){if(x==="image"){x=null,$=null,b();return}(t.target.classList.contains("modal-backdrop")||a.classList.contains("ghost-btn"))&&(x=null,$=null,b());return}if(i==="note-bullets"){rn("bullets");return}if(i==="note-numbered"){rn("numbered");return}if(i==="values-bullets"){dn("bullets");return}if(i==="values-numbered"){dn("numbered");return}if(i==="pick-task-image"){const n=document.getElementById("task-image-input");n?n.click():m("Photo picking needs a browser file picker");return}if(i==="remove-task-image"){$&&($._image="",b(),m("Photo removed — save to apply"));return}if(i==="view-task-image"){const n=d.findTask(y,a.dataset.id),s=n&&n.image?n.image:$&&($._image||$.image)||"";if(!s){m("No photo on this task");return}x="image",$={image:s,title:n&&n.title||"Task photo"},b();return}if(i==="prev-day"&&an(-1),i==="next-day"&&an(1),i==="open-day-cal"&&(x="day-cal",$=null),i==="pick-day-cal"){x=null,$=null;const n=a.dataset.date;n&&/^\d{4}-\d{2}-\d{2}$/.test(String(n))&&(y=n)}if(i==="reload-app"){window.location.reload();return}if(i==="set-theme"){const n=a.dataset.theme==="light"?"light":"dark";d.setTheme(n),Wt(),m(n==="light"?"Light mode on":"Dark mode on")}if(i==="install-app"){Ws();return}if(i==="check-updates"){zs();return}if(i==="apply-update"){Kn();return}if(i==="backup-now"){Gs();return}if(i==="trigger-import"){const n=document.getElementById("backup-file");n&&n.click();return}if(i==="choose-folder"){Fs();return}if(i==="grant-folder"){js();return}if(i==="forget-folder"){Rs();return}if(i==="drive-save-id"){const n=document.getElementById("drive-client-id"),s=d.setDriveClientId(n?n.value:"");m(s?"Client ID saved — press Connect to turn sync on":"That does not look like a Client ID"),b();return}if(i==="drive-clear-id"){d.setDriveClientId(""),m("Client ID cleared — sync is off"),b();return}if(i==="drive-connect"){Os();return}if(i==="drive-disconnect"){d.disconnectDrive(),m("Drive sync turned off — your data stays where it is"),b();return}if(i==="drive-enable"){d.resumeDriveSetup(),b();return}if(i==="drive-sync-now"){Bs();return}if(i==="restore-backup"){qs(a.dataset.name);return}if(i==="goto-settings"&&(F="settings"),i==="open-add-habit"&&(x="habit",$=null),i==="open-add-task"){if(G())return;x="task",$={category:"mentally"}}if(i==="open-add"){if(G())return;x="choose",$={category:"mentally"}}if(i==="toggle-edit"&&(j=!j),i==="toggle-settings-edit"){xt=!xt,b();return}if(i==="toggle-setting-habit"){const n=a.dataset.id;we.has(n)?we.delete(n):we.add(n),b();return}if(i==="toggle-settings-section"){const n=a.dataset.id;Xt.has(n)?Xt.delete(n):Xt.add(n),n==="tutorials"&&!Xt.has("tutorials")&&(Ae=null),b();return}if(i==="open-tutorial"){Ae=Ae===a.dataset.id?null:a.dataset.id,b();return}if(i==="toggle-activity-cat"){const n=a.dataset.id;xe.has(n)?xe.delete(n):xe.add(n),b();return}if(i==="toggle-home-view"){const n=a.dataset.id==="task"?"task":"habit";d.setHomeView(n,d.getHomeView(n)==="full"?"compact":"full"),b();return}if(i==="toggle-home-section"){const n=a.dataset.id==="task"?"task":"habit";d.setSectionCollapsed(n,!d.getSectionCollapsed(n)),b();return}if(i==="toggle-home-card"){const n=a.dataset.id;te.has(n)?te.delete(n):te.add(n),b();return}if(i==="add-goal-item"){const n=a.dataset.id,s=document.getElementById(`goal-item-input-${n}`),r=d.addGoalItem(n,s?s.value:"");r.ok?m("Task added to goal"):m(r.reason||"Could not add a task"),b();return}if(i==="toggle-goal-item"){const{id:n,item:s,done:r}=a.dataset,o=d.setGoalItemDone(n,s,r!=="true");if(!o.ok){m(o.reason||"Could not update the task"),b();return}const l=o.awarded&&o.awarded.length?o.awarded:d.checkGoals(y);l.length?m(`🏅 Reward earned: ${l[0].rewardTitle}!`):o.revoked&&o.revoked.length?m("Badge returned — not earned yet"):o.autoLocked&&m("All tasks done — goal completed and locked 🔒"),b();return}if(i==="toggle-goal-slot"){const{id:n,item:s,slot:r,on:o}=a.dataset,l=d.setGoalItemSlot(n,s,r,o!=="true");if(!l.ok){m(l.reason||"Could not update the day"),b();return}const u=l.awarded||[];u.length?m(`🏅 Reward earned: ${u[0].rewardTitle}!`):l.autoLocked?m("All days ticked — goal completed and locked 🔒"):l.revoked&&l.revoked.length?m("Badge returned — not earned yet"):l.done&&m("Task complete ✓ — every pinned day ticked"),b();return}if(i==="remove-goal-item"){const n=d.removeGoalItem(a.dataset.id,a.dataset.item);m(n.ok?"Task removed from goal":n.reason||"Could not remove"),b();return}if(i==="lock-goal"){const n=d.findGoal(a.dataset.id),s=d.setGoalLocked(a.dataset.id,!0),r=n&&s.ok&&n.tasks.length>0&&!n.tasks.every(o=>d.goalTaskDone(o));s.ok?m(r?"Goal locked and terminated ⛔":"Goal locked 🔒"):m(s.reason||"Could not lock"),b();return}if(i==="unlock-goal"){const n=d.setGoalLocked(a.dataset.id,!1);m(n.ok?"Goal unlocked":n.reason||"Could not unlock"),b();return}if(i==="move-pinned-habit"){const n=d.getPinnedHabits(),s=n.findIndex(o=>o.id===a.dataset.id),r=s+(Number(a.dataset.dir)||0);if(s>=0&&r>=0&&r<n.length){const o=n[s];n[s]=n[r],n[r]=o,d.setPinnedHabitOrder(n.map(l=>l.id))}b();return}if(i==="move-pinned-task"){const n=d.getPinnedTasks(),s=n.findIndex(o=>o.id===a.dataset.id),r=s+(Number(a.dataset.dir)||0);if(s>=0&&r>=0&&r<n.length){const o=n[s];n[s]=n[r],n[r]=o,d.setPinnedTaskOrder(n.map(l=>l.id))}b();return}if(i==="open-habit-activity-date"){y=a.dataset.date,F="today",b();return}if(i==="open-edit-habit"){const n=d.findHabit(a.dataset.id);if(!n)return;x="edit-habit";const s=d.habitUpgradeEntry(n.id,y);$={id:n.id,name:n.name,description:n.description||"",points:d.habitPoints(n.id,y),category:n.category,tags:n.tags||[],consciousPoints:Number(n.consciousPoints)||0,upgradeType:s?s.type:"count",upgradeValue:s?s.value:"",_upgradeDirection:"upgrade",_upgradePanel:!1}}if(i==="open-upgrade-habit"){const n=d.findHabit(a.dataset.id);if(!n)return;x="edit-habit";const s=d.habitUpgradeEntry(n.id,y);$={id:n.id,name:n.name,description:n.description||"",points:d.habitPoints(n.id,y),category:n.category,tags:n.tags||[],consciousPoints:Number(n.consciousPoints)||0,upgradeType:s?s.type:"count",upgradeValue:s?s.value:"",_upgradeDirection:"upgrade",_upgradePanel:!0}}if(i==="open-edit-task"){if(G())return;const n=d.findTask(y,a.dataset.id);if(!n)return;x="edit-task",$={id:n.id,title:n.title,points:n.points,description:n.description,category:n.category,tags:n.tags||[],rating:Number(n.rating)||0,image:n.image||"",_image:void 0}}if(i==="open-edit-pinned-task"){const n=d.findPinnedTask(a.dataset.id);if(!n)return;x="edit-pinned-task",$={id:n.id,title:n.title,points:n.points,description:n.description||"",category:n.category,tags:n.tags||[],rating:0,image:n.image||"",_image:void 0}}if(i==="toggle-badges"&&(Ie=!Ie),i==="open-goal"&&(x="goal",$={kind:"habit-streak",targetDays:7,tier:"bronze"}),i==="open-edit-goal"){const n=d.getGoals().find(s=>s.id===a.dataset.id);if(!n)return;x="edit-goal",$={...n}}if(i==="remove-goal"&&(d.removeGoal(a.dataset.id),m("Goal removed")),i==="remove-badge"&&(d.removeBadge(a.dataset.id),m("Badge removed")),i==="rate-habit"){if(G())return;const s=d.habitRating(y,a.dataset.id)===Number(a.dataset.rating)?0:Number(a.dataset.rating);d.setHabitRating(y,a.dataset.id,s)}if(i==="rate-task"){if(G())return;const n=d.findTask(y,a.dataset.id);if(!n)return;const r=(Number(n.rating)||0)===Number(a.dataset.rating)?0:Number(a.dataset.rating);d.setTaskRating(y,a.dataset.id,r)}if(i==="open-export"&&(x="export",$={range:$&&$.range||"day"}),i==="set-export-range"){x="export",$={range:a.dataset.range||"day"},b();return}if(i==="do-export"){const n=a.dataset.format,s=$&&$.range||"day";n==="csv"&&mn(s,y),n==="json"&&hn(s,y),n==="pdf"&&bn(s,y),x=null,$=null}if(i==="set-histexp-range"){V=["day","week","month","year"].includes(a.dataset.range)?a.dataset.range:"day",b();return}if(i==="histexp-do"){const n=a.dataset.format;let s=y;if(V==="day"||V==="week"){const r=document.getElementById("histexp-date");r&&/^\d{4}-\d{2}-\d{2}$/.test(r.value)&&(s=r.value)}else if(V==="month"){const r=document.getElementById("histexp-month");r&&/^\d{4}-\d{2}$/.test(r.value)&&(s=`${r.value}-15`)}else if(V==="year"){const r=document.getElementById("histexp-year"),o=Number(r&&r.value);Number.isInteger(o)&&o>=2e3&&o<=2100&&(s=`${String(o)}-06-15`)}n==="csv"&&mn(V,s),n==="json"&&hn(V,s),n==="pdf"&&bn(V,s);return}if(i==="history-cal-nav"){const n=Re||O(y);Re=Rt(n,Number(a.dataset.dir)||0),b();return}if(i==="locked-cal-nav"){const n=je||O(y);je=Rt(n,Number(a.dataset.dir)||0),b();return}if(i==="notes-cal-nav"){const n=ga||O(y);ga=Rt(n,Number(a.dataset.dir)||0),b();return}if(i==="show-day-note"){const n=a.dataset.date;if(!d.noteFor(n))return;Ft=n,b();return}if(i==="toggle-locked-day"){const n=a.dataset.date,s=_.indexOf(n);s>=0?_.splice(s,1):_.push(n),b();return}if(i==="lock-selected"){const n=[..._].sort();if(!n.length)return;const s=d.lockDays(n);_=[],m(s===1?`Locked ${s} day`:`Locked ${s} days`),b();return}if(i==="unlock-selected"){const n=[..._].sort();if(!n.length)return;const s=d.unlockDays(n);_=[],m(s===1?`Unlocked ${s} day`:`Unlocked ${s} days`),b();return}if(i==="submit-day"&&(d.submitDay(y),m("Report submitted and locked")),i==="unlock-day"&&(d.unlockDay(a.dataset.date),m("Report unlocked")),i==="toggle-habit"){if(G())return;d.toggleHabit(y,a.dataset.id),b()}if(i==="toggle-task"){if(G())return;d.toggleTask(y,a.dataset.id),b()}if(i==="remove-task"){if(!j||G())return;d.removeTask(y,a.dataset.id),b()}if(i==="remove-habit"&&(d.removeHabit(a.dataset.id),b()),i==="restore-habit"){const n=d.restoreHabit(a.dataset.id);n.ok&&d.setSectionCollapsed("habit",!1),m(n.ok?"Habit restored":n.reason||"Could not restore that habit"),b()}if(i==="toggle-archive"){Et=!Et,b();return}if(i==="archive-habit"){d.removeHabit(a.dataset.id),Et=!0,m("Habit archived — restore it from the Archive"),b();return}if(i==="archive-task"){if(G())return;const n=d.archiveTask(y,a.dataset.id);if(!n.ok){m(n.reason||"Could not archive that task");return}Et=!0,m("Task archived — restore it from the Archive"),b();return}if(i==="restore-task"){const n=d.isLocked(y)?d.todayKey():y,s=d.restoreTask(a.dataset.id,n);s.ok?(d.setSectionCollapsed("task",!1),m(s.from&&s.from!==n?`Task restored to ${n} — forwarded from ${s.from}`:`Task restored to ${n}`)):m(s.reason||"Could not restore that task"),n!==y&&(y=n),b();return}if(i==="delete-archived-task"){if(!j||!window.confirm("Delete this archived task permanently? This cannot be undone."))return;const n=d.deleteArchivedTask(a.dataset.id);m(n.ok?"Task deleted permanently":n.reason||"Could not delete"),b();return}if(i==="delete-archived-habit"){if(!window.confirm("Delete this archived habit permanently? This cannot be undone."))return;const n=d.deleteArchivedHabit(a.dataset.id);m(n.ok?"Habit deleted permanently":n.reason||"Could not delete"),b();return}if(i==="open-pin-habit"&&co(a.dataset.id),i==="open-replace-habit"){if(G())return;const n=d.findHabit(a.dataset.id);if(!n)return;const s=d.habitReplaceDays(y,n.id);x="replace",$={id:n.id,title:n.name,from:y,info:s};return}if(i==="pick-replace-day"){const n=document.querySelector('.sheet input[name="targetDate"]');n&&(n.value=a.dataset.date),document.querySelectorAll(".replace-day-chip").forEach(s=>{s.classList.toggle("on",s.dataset.date===a.dataset.date)});return}if(i==="undo-replace-habit"){if(G())return;const n=d.undoReplaceHabit(a.dataset.id,a.dataset.from,a.dataset.to);m(n.ok?"Habit is due on this day again":n.reason||"Could not undo that"),b();return}if(i==="open-forward-task"){if(G())return;const n=d.findTask(y,a.dataset.id);if(!n)return;x="forward",$={kind:"task",id:n.id,title:n.title,from:y}}if(i==="open-pin-task"){if(G())return;uo(a.dataset.id)}if(i==="open-pin-template"&&po(a.dataset.id),i==="unpin-template"&&(d.unpinTaskTemplate(a.dataset.id),m("Task unpinned — removed from today and all upcoming days")),i==="pick-date"&&(y=a.dataset.date,lt=0,F="today"),i==="set-chart-range"){at=["week","month","year"].includes(a.dataset.range)?a.dataset.range:"week",ft=0,b();return}if(i==="set-chart-cat"){st=a.dataset.cat||"all",b();return}if(i==="week-nav"){lt+=Number(a.dataset.dir)||0,lt>0&&(lt=0),b();return}if(i==="chart-nav"){ft+=Number(a.dataset.dir)||0,ft>0&&(ft=0),b();return}if(i==="add-category"){const n=document.getElementById("new-category"),s=d.addCategory(n?n.value:"");m(s.ok?"Category added":s.reason||"Couldn't add category"),b();return}if(i==="rename-category"){const n=d.getCustomCategories().find(o=>o.id===a.dataset.id),s=window.prompt("Rename category",n?n.label:"");if(s==null)return;const r=d.renameCategory(a.dataset.id,s);m(r.ok?"Category renamed":r.reason||"Couldn't rename"),b();return}if(i==="delete-category"){if(!window.confirm("Delete this category? Its habits and tasks move to Mentally."))return;const n=d.deleteCategory(a.dataset.id);n.ok&&St.delete(a.dataset.id),m(n.ok?"Category deleted":n.reason||"Couldn't delete"),b();return}if(i==="rename-tag"){const n=window.prompt("Rename tag everywhere",a.dataset.tag||"");if(n==null)return;const s=d.renameTag(a.dataset.tag,n);m(s.ok?s.merged?"Tags merged":"Tag renamed everywhere":s.reason||"Couldn't rename"),b();return}if(i==="delete-tag"){if(!window.confirm(`Delete tag "#${a.dataset.tag}" from all habits and tasks?`))return;d.deleteTag(a.dataset.tag),m("Tag deleted everywhere"),b();return}if(i==="add-tag"){const n=document.getElementById("tag-habit-pick"),s=document.getElementById("new-tag"),r=d.addTagToHabit(n?n.value:"",s?s.value:"");m(r.ok?"Tag added to habit":r.reason||"Couldn't add tag"),b();return}if(i==="set-points"){const n=document.querySelector('input[name="points"]');n&&(n.value=a.dataset.points),document.querySelectorAll(".chip-row .chip[data-points]").forEach(s=>s.classList.remove("on")),a.classList.add("on");return}if(i==="set-category"){const n=a.closest("form")||a.closest(".sheet"),s=n.querySelector('input[name="category"]');s&&(s.value=a.dataset.category),n.querySelectorAll(".cat-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(i==="set-rating"){const n=a.closest(".sheet")||a.closest("form")||document,s=n.querySelector('input[name="rating"]');s&&(s.value=a.dataset.rating),n.querySelectorAll(".rating-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(i==="set-conscious"){const n=a.closest(".sheet")||a.closest("form")||document,s=n.querySelector('input[name="consciousPoints"]');s&&(s.value=a.dataset.conscious),n.querySelectorAll(".conscious-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(i==="set-upgrade-type"){const n=a.closest(".sheet")||a.closest("form")||document,s=a.dataset.type==="degree"?"degree":"count",r=n.querySelector('input[name="upgradeType"]');r&&(r.value=s),n.querySelectorAll(".upgrade-type-row .chip").forEach(l=>l.classList.remove("on")),a.classList.add("on");const o=n.querySelector('input[name="upgrade"]');o&&(o.type=s==="degree"?"text":"number",o.placeholder=s==="degree"?"e.g. Advanced":"e.g. 20",s==="degree"?(o.removeAttribute("min"),o.removeAttribute("max"),o.removeAttribute("step"),o.removeAttribute("inputmode"),o.maxLength=40):(o.min="1",o.max="9999",o.step="1",o.inputMode="numeric",o.removeAttribute("maxlength")));return}if(i==="toggle-upgrade-panel"){const s=(a.closest(".sheet")||a.closest("form")||document).querySelector(".upgrade-panel");s&&(s.hidden=!s.hidden,a.setAttribute("aria-expanded",s.hidden?"false":"true"));return}if(i==="set-upgrade-direction"){const n=a.closest(".sheet")||a.closest("form")||document,s=a.dataset.direction==="degrade"?"degrade":"upgrade",r=n.querySelector('input[name="upgradeDirection"]');r&&(r.value=s),n.querySelectorAll(".upgrade-dir-row .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on"),qn(n);return}if(i==="set-goal-kind"){const n=a.closest(".sheet")||document,s=n.querySelector('input[name="kind"]');s&&(s.value=a.dataset.kind),n.querySelectorAll(".goal-kind-row .chip").forEach(g=>g.classList.remove("on")),a.classList.add("on");const r=a.dataset.kind,o=n.querySelector(".goal-target-habit"),l=n.querySelectorAll(".goal-target-task, .goal-target-days"),u=n.querySelector(".goal-attach");o&&(o.style.display=r==="habit-streak"?"":"none"),l.forEach(g=>{g.style.display=r==="task-streak"||r==="perfect-days"?"":"none"}),u&&(u.style.display=r==="task-list"?"":"none"),$&&($.kind=r);return}if(i==="set-goal-tier"){const n=a.closest(".sheet")||document,s=n.querySelector('input[name="tier"]');s&&(s.value=a.dataset.tier),n.querySelectorAll(".goal-tier-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(i==="pin-mode"){const n=a.closest("form"),s=a.dataset.mode;n.querySelector('input[name="mode"]').value=s,n.querySelectorAll(".pin-modes .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on");const r=(o,l)=>{const u=n.querySelector(o);u&&(u.style.display=l?"":"none")};r(".pin-until",s==="until"),r(".pin-weekdays",s==="weekly"),r(".pin-monthdays",s==="monthly"),r(".pin-yeardays",s==="yearly"),$&&$.pin&&($.pin.mode=s);return}if(i==="toggle-weekday"){a.classList.toggle("on");return}if(i==="toggle-monthday"){a.classList.toggle("on");return}if(i==="pin-cal-nav"){if(!$)return;const n=a.dataset.target,s=Number(a.dataset.dir)||0;n==="except"?$._exceptCal=Rt($._exceptCal||O(y),s):$._customCal=Rt($._customCal||O(y),s),b();return}if(i==="toggle-pin-date"){if(!$||!$.pin)return;const n=a.dataset.target,s=a.dataset.date,r=n==="custom"?"customDates":"exceptDates",o=Array.isArray($.pin[r])?[...$.pin[r]]:[],l=o.indexOf(s);l>=0?o.splice(l,1):(o.push(s),o.length>365&&o.shift()),$.pin[r]=o.sort(),b();return}if(i==="add-year-day"){if(!$||!$.pin)return;const n=a.closest("form")||document,s=n.querySelector("#year-month-select"),r=n.querySelector("#year-day-select");s&&($._yearMonth=s.value);const o=`${s?s.value:"01"}-${r?r.value:"01"}`,l=Array.isArray($.pin.yearDays)?[...$.pin.yearDays]:[];l.includes(o)||l.push(o),$.pin.yearDays=l.sort(),b();return}if(i==="remove-year-day"){if(!$||!$.pin)return;const n=a.dataset.date;$.pin.yearDays=($.pin.yearDays||[]).filter(s=>s!==n),b();return}if(i==="clear-pin"){const n=a.closest("form"),s=n.dataset.kind,r=n.dataset.id;let o=!1;if(s==="habit"&&d.unpinHabit(r),s==="task"){const l=d.findTask(y,r);l!=null&&l.sourcePinId&&(d.unpinTaskTemplate(l.sourcePinId),o=!0)}s==="template"&&(d.unpinTaskTemplate(r),o=!0),x=null,$=null,m(o?"Task unpinned — removed from today and all upcoming days":"Unpinned"),b();return}if(i==="lock-profile"){d.setProfileLocked(!0),m("Profile locked — read only"),b();return}if(i==="unlock-profile"){d.setProfileLocked(!1),m("Profile unlocked"),b();return}if(i==="add-whoami"){const n=document.getElementById("new-whoami"),s=d.addWhoAmI(n?n.value:"");m(s.ok?"Added":s.reason||"Couldn't add"),b();return}if(i==="move-whoami"){d.moveWhoAmI(a.dataset.id,Number(a.dataset.dir)||0),b();return}if(i==="remove-whoami"){d.removeWhoAmI(a.dataset.id),m("Removed"),b();return}if(i==="add-lifearea"){const n=document.getElementById("new-lifearea"),s=d.addLifeArea(n?n.value:"");s.ok?(It=s.id,m("Life area added")):m(s.reason||"Couldn't add"),b();return}if(i==="toggle-lifearea"){const n=a.dataset.id;It=It===n?null:n,b();return}if(i==="move-lifearea"){d.moveLifeArea(a.dataset.id,Number(a.dataset.dir)||0),b();return}if(i==="toggle-cat"){const n=a.dataset.id;St.has(n)?St.delete(n):St.add(n),b();const s=document.querySelector(`[data-action="toggle-cat"][data-id="${CSS.escape(n)}"]`);s&&s.focus({preventScroll:!0});return}if(i==="expand-cats"){d.getCategories().forEach(n=>St.add(n.id)),b();return}if(i==="collapse-cats"){St.clear(),b();return}if(i==="save-cat-goals"){const n=a.dataset.id,s=document.querySelector(`[data-cat-goals="${CSS.escape(n)}"]`),r=s?s.value:Gt.get(n)||"",o=ne(r);d.updateCategory(n,{goals:ie(o)}),Gt.delete(n),m(o.length?`Saved ${o.length} goal${o.length===1?"":"s"} for ${mt(n)}`:`Cleared goals for ${mt(n)}`),b();return}if(i==="reset-cat-goals"){const n=a.dataset.id;Gt.delete(n),b();return}if(i==="remove-lifearea"){d.removeLifeArea(a.dataset.id),It===a.dataset.id&&(It=null),m("Life area removed"),b();return}if(i==="set-pgoal-term"){dt=["short","medium","long"].includes(a.dataset.term)?a.dataset.term:"short",_t=d.profileGoalDurations()[dt][0],b();return}if(i==="set-pgoal-filter"){Se=["all","short","medium","long"].includes(a.dataset.filter)?a.dataset.filter:"all",b();return}if(i==="add-pgoal"){const n=document.getElementById("new-pgoal"),s=document.getElementById("new-pgoal-duration"),r=d.addProfileGoal(n?n.value:"",dt,s?s.value:_t);m(r.ok?`Goal added ${Te(dt)}`:r.reason||"Couldn't add"),b();return}if(i==="remove-pgoal"){d.removeProfileGoal(a.dataset.id),m("Goal removed"),b();return}if(i==="add-idea"){const n=document.getElementById("new-idea"),s=String(n?n.value:"").trim().slice(0,200);if(!s){m("Write an idea first");return}if(d.isProfileLocked()){m("Profile is locked");return}const r=String(d.getProfile().ideas||"").split(`
`).map(o=>o.trim()).filter(Boolean);r.push(`• ${s}`),d.setProfileField("ideas",r.join(`
`)),m("Idea added"),b();return}if(i==="remove-idea"){if(d.isProfileLocked())return;const n=Number(a.dataset.index),s=String(d.getProfile().ideas||"").split(`
`).filter(r=>r.trim());if(!Number.isInteger(n)||n<0||n>=s.length)return;s.splice(n,1),d.setProfileField("ideas",s.join(`
`)),m("Idea removed"),b();return}if(i==="add-quote"){const n=document.getElementById("new-quote"),s=document.getElementById("new-quote-author"),r=d.addQuote(n?n.value:"",s?s.value:"");m(r.ok?"Quote added":r.reason||"Couldn't add"),b();return}if(i==="toggle-quote-fav"){d.toggleQuoteFav(a.dataset.id),b();return}if(i==="remove-quote"){d.removeQuote(a.dataset.id),m("Quote removed"),b();return}if(i==="toggle-quotes"){Kt=!Kt,b();return}b()});document.addEventListener("submit",t=>{const e=t.target.closest("[data-form]");if(!e)return;t.preventDefault();const a=e.dataset.form;if(a==="habit"||a==="task"||a==="edit-habit"||a==="edit-task"||a==="edit-pinned-task"){const i=new FormData(e),n=String(i.get("title")||""),s=Number(i.get("points")||0),r=String(i.get("category")||"mentally"),o=String(i.get("description")||""),l=String(i.get("tags")||""),u=Math.max(0,Math.min(5,Number(i.get("rating")||0))),g=Math.max(0,Math.min(100,Number(i.get("consciousPoints")||0))),v=i.get("upgradeType")==="degree"?"degree":"count",h=String(i.get("upgrade")||"").trim(),p=h===""?null:v==="degree"?{type:"degree",value:h.slice(0,40)}:{type:"count",value:Math.max(1,Math.min(9999,Math.round(Number(h)||0)))||null},A=i.get("upgradeDirection")==="degrade"?"degrade":"upgrade",w=Math.max(0,Math.min(100,Number(i.get("upgradePointsDelta")||0)||0));if(!n.trim())return;const k=$&&$._image!==void 0?J($._image):J($&&$.image);if(a==="habit")d.addHabit(n,s,{description:o,category:r,consciousPoints:g,upgrade:p,tags:l,startFrom:y}),d.setSectionCollapsed("habit",!1),m("Habit added");else if(a==="task"){const T=String(i.get("goalTarget")||"");if(T){const N=d.addGoalItem(T,n);if(!N.ok){m(N.reason||"Could not add the task to the goal");return}const W=d.findGoal(T);m(`Added to goal “${W?W.title:n}”`)}else{if(G())return;d.addTask(y,n,s,{description:o,category:r,rating:u,tags:l,image:k}),d.setSectionCollapsed("task",!1),m("Task added")}}else if(a==="edit-habit"){const T={name:n,description:o,category:r,consciousPoints:g,upgrade:p,tags:l};if(w>0){const N=d.habitPoints(e.dataset.id,y);T.points=Math.max(1,Math.min(100,A==="degrade"?N-w:N+w))}d.updateHabit(e.dataset.id,T,y),m(w>0?`Habit updated — points ${A==="degrade"?"decreased":"increased"} to ${T.points}`:"Habit updated")}else if(a==="edit-pinned-task")d.updatePinnedTaskDetails(e.dataset.id,{title:n,description:o,points:s,category:r,tags:l,image:k}),m("Pinned task updated");else{if(G())return;d.updateTask(y,e.dataset.id,{title:n,points:s,description:o,category:r,rating:u,tags:l,image:k}),m("Task updated");const T=String(i.get("goalTarget")||"");if(T){const N=d.addGoalItems(T,[n]);N.ok&&N.added?m(`Attached to goal “${(d.findGoal(T)||{}).title}”`):N.ok?m("Already on that goal’s list"):m(N.reason||"Could not attach to the goal")}}x=null,$=null,b();return}if(a==="pin"){const i=fo(e);if(!i)return;const n=e.dataset.kind,s=e.dataset.id;n==="habit"&&d.pinHabit(s,i),n==="task"&&d.pinTask(y,s,i),n==="template"&&d.updatePinnedTask(s,i),x=null,$=null,m("Pin saved"),b();return}if(a==="replace"){const i=new FormData(e),n=String(i.get("targetDate")||""),s=e.dataset.id,r=$&&$.from||y,o=d.replaceHabit(r,s,n);if(!o.ok){m(o.reason||"Could not replace that habit day");return}x=null,$=null,m(`Habit moved from ${o.from} to ${o.to}`),b();return}if(a==="goal"||a==="edit-goal"){const i=new FormData(e),n=String(i.get("title")||"").trim(),s=String(i.get("kind")||"habit-streak"),r=String(i.get("tier")||"bronze"),o=String(i.get("rewardTitle")||"").trim(),l=Math.max(1,Math.min(365,Number(i.get("targetDays")||7)));if(!n||!o){m("Goal title and reward title are required");return}let u="";if(s==="habit-streak"&&(u=String(i.get("habitTarget")||"")),s==="task-streak"&&(u=String(i.get("taskTarget")||"")),(s==="habit-streak"||s==="task-streak")&&!u){m(s==="habit-streak"?"Pick a habit":"Pin a task first, then pick it");return}if(a==="goal"){const v=d.addGoal({title:n,kind:s,targetId:u,targetDays:l,tier:r,rewardTitle:o});if(s==="task-list"){const h=Array.from(e.querySelectorAll('input[name="attachTask"]:checked')).map(A=>A.value),p=d.addGoalItems(v.id,h);m(p.added?`Goal added with ${p.added} task(s)`:"Goal added")}else m("Goal added")}else if(d.updateGoal(e.dataset.id,{title:n,kind:s,targetId:u,targetDays:l,tier:r,rewardTitle:o}),s==="task-list"){const v=Array.from(e.querySelectorAll('input[name="attachTask"]:checked')).map(p=>p.value),h=d.addGoalItems(e.dataset.id,v);m(h.added?`Goal updated — ${h.added} task(s) attached`:"Goal updated")}else m("Goal updated");const g=d.checkGoals(y);g.length&&m(`🏅 Reward earned: ${g[0].rewardTitle}!`),x=null,$=null,b()}});document.addEventListener("change",t=>{const e=t.target.closest(".sort-select");if(e){const a=e.dataset.sortKind;a==="habit"&&d.setHabitSort(e.value),a==="task"&&d.setTaskSort(e.value),b()}if(t.target&&t.target.id==="show-conscious"&&(d.setShowConscious(t.target.checked),m(t.target.checked?"Conscious points on":"Conscious points hidden"),b()),t.target&&t.target.id==="week-start"&&(d.setWeekStart(Number(t.target.value)),m("Week starts on "+t.target.selectedOptions[0].textContent),b()),t.target&&t.target.id==="new-pgoal-duration"){_t=t.target.value;return}if(t.target&&t.target.id==="year-month-select"&&$&&($._yearMonth=t.target.value),t.target&&t.target.id==="task-image-input"){const a=t.target.files&&t.target.files[0];if(!a)return;if(!String(a.type||"").startsWith("image/")){m("Please pick an image file"),t.target.value="";return}m("Processing photo…"),ls(a).then(i=>{if(t.target.value="",!i){m("Photo too large or unreadable — try a smaller one");return}$&&($._image=i,b(),m("Photo attached — save to apply"))})}});function go(){const t=window.visualViewport;if(!t)return;const e=document.documentElement,a=()=>{e.style.setProperty("--vvh",`${Math.max(0,Math.round(t.height))}px`);const i=window.innerHeight-t.height>120;e.classList.toggle("vk-open",i)};t.addEventListener("resize",a),t.addEventListener("scroll",a),a()}go();if("serviceWorker"in navigator){window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});let t=!1;try{const e=Number(sessionStorage.getItem("dr-reload-at")||0);Date.now()-e<8e3&&(t=!0)}catch{}navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!t){t=!0;try{sessionStorage.setItem("dr-reload-at",String(Date.now()))}catch{}window.location.reload()}})}function mo(){const t=document.getElementById("boot-error");t&&(t.style.display="none")}mo();Wt();b();d.initFolderSync().then(t=>{if(t)return t.replaced&&(Wt(),m(t.status==="granted"?"Data loaded from your data folder":"Data restored from this device")),t.corrupt&&m("The data file was unreadable — a copy was saved aside, the newest good copy is in use"),zt(),(F==="settings"||t.replaced||t.corrupt)&&b(),d.initDriveSync().then(e=>{e&&(e.replaced?(Wt(),m("Google Drive had newer data — it has been loaded"),b()):F==="settings"&&b())})}).catch(()=>{});window.addEventListener("pagehide",()=>{d.flushFolderWrite().catch(()=>{}),d.flushDriveWrite().catch(()=>{})});document.addEventListener("visibilitychange",()=>{document.hidden&&(d.flushFolderWrite().catch(()=>{}),d.flushDriveWrite().catch(()=>{}))});setInterval(()=>{!document.hidden&&Ha()&&b()},6e4);document.addEventListener("visibilitychange",()=>{!document.hidden&&Ha()&&b()});
