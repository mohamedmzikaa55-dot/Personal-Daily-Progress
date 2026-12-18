(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function a(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=a(i);fetch(i.href,s)}})();const gt="second-mind.json",ua="daily-report.json",ji="second-mind-corrupt",wn="daily-report-fs",jt="kv",Ea=["dataDir","backupDir"];function ne(){return typeof window<"u"&&typeof window.showDirectoryPicker=="function"&&typeof indexedDB<"u"}function Sn(){return window.showDirectoryPicker({id:"second-mind-data",mode:"readwrite"})}function xn(t){return!t||typeof t.queryPermission!="function"?Promise.resolve("granted"):t.queryPermission({mode:"readwrite"}).then(e=>["granted","denied","prompt"].includes(e)?e:"prompt",()=>"prompt")}function ii(t){return!t||typeof t.requestPermission!="function"?Promise.resolve("granted"):t.requestPermission({mode:"readwrite"}).then(e=>["granted","denied","prompt"].includes(e)?e:"prompt",()=>"prompt")}function Ma(){return new Promise((t,e)=>{if(typeof indexedDB>"u"){e(new Error("no-indexeddb"));return}const a=indexedDB.open(wn,1);a.onupgradeneeded=()=>{try{a.result.createObjectStore(jt)}catch{}},a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)})}function An(t){return Ma().then(e=>new Promise((a,n)=>{const i=e.transaction(jt,"readonly").objectStore(jt).get(t);i.onsuccess=()=>a(i.result),i.onerror=()=>n(i.error)}))}function Tn(t,e){return Ma().then(a=>new Promise((n,i)=>{const s=a.transaction(jt,"readwrite");s.objectStore(jt).put(e,t),s.oncomplete=()=>n(),s.onerror=()=>i(s.error),s.onabort=()=>i(s.error)}))}function Dn(t){return Ma().then(e=>new Promise((a,n)=>{const i=e.transaction(jt,"readwrite");i.objectStore(jt).delete(t),i.oncomplete=()=>a(),i.onerror=()=>n(i.error),i.onabort=()=>n(i.error)}))}async function Cn(){for(const t of Ea)try{const e=await An(t);if(e)return e}catch{}return null}async function Pn(t){await Tn(Ea[0],t)}async function En(){await Promise.all(Ea.map(t=>Dn(t).catch(()=>{})))}async function pa(t,e){if(!t)return{missing:!0,raw:"",modified:0,error:"no-folder"};try{const n=await(await t.getFileHandle(e)).getFile();return{missing:!1,raw:await n.text(),modified:Number(n.lastModified)||0,error:""}}catch(a){return a&&(a.name==="NotFoundError"||a.name==="TypeMismatchError")?{missing:!0,raw:"",modified:0,error:""}:{missing:!1,raw:"",modified:0,error:String(a&&a.message||a)}}}async function Mn(t){const e=await pa(t,gt);if(!e.missing)return{...e,name:gt};const a=await pa(t,ua);return!a.missing&&!a.error?{...a,name:ua}:{...e,name:gt}}async function La(t,e,a){if(!t)return{ok:!1,denied:!1,error:"no-folder"};try{const i=await(await t.getFileHandle(e,{create:!0})).createWritable();return await i.write(a),await i.close(),{ok:!0,denied:!1,error:""}}catch(n){return{ok:!1,denied:!!(n&&(n.name==="NotAllowedError"||n.name==="SecurityError")),error:String(n&&n.message||n)}}}function Ln(t,e){return La(t,`${ji}-${Date.now()}.json`,e)}async function Nn(t){const e=[];if(!t||typeof t.values!="function")return e;try{for await(const a of t.values())if(!(!a||a.kind!=="file"||!/\.json$/i.test(a.name)))try{const n=await a.getFile();e.push({name:a.name,modified:Number(n.lastModified)||0})}catch{}}catch{return e}return e}function Hn(t){const e=String(t||"");return!(!/\.json$/i.test(e)||e===gt||e===ua||e.startsWith(ji))}function In(){return typeof navigator<"u"&&navigator.storage&&typeof navigator.storage.getDirectory=="function"}let De=null,ni=!1;async function Na(){if(ni)return De;if(ni=!0,!In())return null;try{De=await navigator.storage.getDirectory()}catch{De=null}return De}async function Fn(t,e){const a=await Na();if(!a)return{ok:!1,error:"unsupported"};try{const i=await(await a.getFileHandle(t,{create:!0})).createWritable();return await i.write(e),await i.close(),{ok:!0,error:""}}catch(n){return{ok:!1,error:String(n&&n.message||n)}}}async function On(t){const e=await Na();if(!e)return{missing:!0,raw:"",modified:0,error:"unsupported"};try{const n=await(await e.getFileHandle(t)).getFile();return{missing:!1,raw:await n.text(),modified:Number(n.lastModified)||0,error:""}}catch(a){return a&&(a.name==="NotFoundError"||a.name==="TypeMismatchError")?{missing:!0,raw:"",modified:0,error:""}:{missing:!1,raw:"",modified:0,error:String(a&&a.message||a)}}}const Rn={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},jn="https://www.googleapis.com/auth/drive.appdata",Gi="https://www.googleapis.com/drive/v3/files",si="https://www.googleapis.com/upload/drive/v3/files",ga="second-mind-drive-client-id",Ha="second-mind-drive-token",fa="second-mind-drive-off",Gn="https://accounts.google.com/gsi/client",Bi=60*1e3;function Ia(t){try{return typeof localStorage>"u"?null:localStorage.getItem(t)}catch{return null}}function Fa(t,e){try{if(typeof localStorage>"u")return;localStorage.setItem(t,e)}catch{}}function Oa(t){try{if(typeof localStorage>"u")return;localStorage.removeItem(t)}catch{}}function ea(){const t=Ia(ga);if(t&&t.trim())return t.trim();try{const e=Rn&&void 0;e&&String(e).trim()}catch{}return""}function Bn(t){const e=String(t||"").trim();return e?Fa(ga,e):Oa(ga),Me=null,ea()}function Nt(){return!!ea()}function oi(){return Ia(fa)==="1"}function Ce(t){t?Fa(fa,"1"):Oa(fa)}function _i(){const t=Ia(Ha);if(!t)return null;try{const e=JSON.parse(t);return!e||typeof e.access_token!="string"?null:e}catch{return null}}function _n(t){const e=Number(t&&t.expires_in)||3600,a={access_token:String(t.access_token),expires_at:Date.now()+e*1e3};return Fa(Ha,JSON.stringify(a)),a}function ri(){const t=_i();return!!(t&&t.expires_at-Bi>Date.now())}function qi(){Oa(Ha)}let Pe=null;function qn(){if(typeof window>"u")return Promise.reject(new Error("no-window"));const t=window.google&&window.google.accounts&&window.google.accounts.oauth2;return t&&typeof t.initTokenClient=="function"?Promise.resolve(t):typeof document>"u"?Promise.reject(new Error("no-document")):Pe||(Pe=new Promise((e,a)=>{const n=document.createElement("script");n.src=Gn,n.async=!0,n.onload=()=>{const i=window.google&&window.google.accounts&&window.google.accounts.oauth2;i&&typeof i.initTokenClient=="function"?e(i):a(new Error("gis-unavailable"))},n.onerror=()=>a(new Error("gis-load-failed")),document.head.appendChild(n)}),Pe)}let Me=null,di="",Ht=null;function Un(){const t=ea();if(!t)return null;if(Me&&di===t)return Me;let e=null;try{e=window.google.accounts.oauth2.initTokenClient({client_id:t,scope:jn,callback:a=>{const n=Ht;Ht=null,n&&(a&&a.access_token?(_n(a),n.resolve(a)):n.reject(new Error(a&&a.error||"access_denied")))},error_callback:a=>{const n=Ht;Ht=null,n&&n.reject(new Error(a&&a.type||"popup-closed"))}})}catch{return null}return!e||typeof e.requestAccessToken!="function"?null:(Me=e,di=t,e)}function ma(t){return qn().then(()=>new Promise((e,a)=>{let n=null;try{n=Un()}catch(i){a(i);return}if(!n){a(new Error(Nt()?"gis-unavailable":"no-client-id"));return}if(Ht){a(new Error("busy"));return}Ht={resolve:e,reject:a};try{n.requestAccessToken({prompt:t||""})}catch(i){Ht=null,a(i)}}))}async function li(){const t=_i();return t&&t.expires_at-Bi>Date.now()?t.access_token:(await ma("")).access_token}async function Wn(){if(!Nt())throw new Error("no-client-id");try{await ma("")}catch(t){if(!Ui(t))throw t;await ma("consent")}return{ok:!0}}function Ui(t){const e=String(t&&t.message||t||"");return e.includes("no-client-id")||e.includes("interaction_required")||e.includes("popup_closed")||e.includes("popup-closed")||e.includes("access_denied")||e.includes("login_required")||e.includes("gis-unavailable")}async function qe(t,e){const a=await li(),n=await fetch(t,{...e,headers:{...e&&e.headers,Authorization:`Bearer ${a}`}});if(n.status===401){qi();const i=await li();return fetch(t,{...e,headers:{...e&&e.headers,Authorization:`Bearer ${i}`}})}return n}async function Wi(){const t=`name='${gt}' and 'appDataFolder' in parents`,e=`${Gi}?q=${encodeURIComponent(t)}&spaces=appDataFolder&pageSize=1&fields=files(id,name,modifiedTime)`,a=await qe(e,{method:"GET"});if(!a.ok)throw new Error(`drive-list-${a.status}`);const n=await a.json().catch(()=>({})),i=n&&Array.isArray(n.files)?n.files[0]:null;return i?{id:String(i.id),modified:Date.parse(i.modifiedTime)||0}:null}async function zn(){const t=await Wi();if(!t)return{missing:!0,raw:"",modified:0};const e=await qe(`${Gi}/${t.id}?alt=media`,{method:"GET"});if(!e.ok)throw new Error(`drive-read-${e.status}`);return{missing:!1,raw:await e.text(),modified:t.modified||Date.now()}}async function Vn(t){const e=await Wi();if(e){const o=await qe(`${si}/${e.id}?uploadType=media`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:String(t)});if(!o.ok)throw new Error(`drive-write-${o.status}`);const l=await o.json().catch(()=>({}));return{ok:!0,id:e.id,modified:Date.parse(l.modifiedTime)||Date.now()}}const a=`secondmind${Date.now().toString(36)}`,n=JSON.stringify({name:gt,parents:["appDataFolder"]}),i=[`--${a}`,"Content-Type: application/json; charset=UTF-8","",n,`--${a}`,"Content-Type: application/json; charset=UTF-8","",String(t),`--${a}--`,""].join(`\r
`),s=await qe(`${si}?uploadType=multipart`,{method:"POST",headers:{"Content-Type":`multipart/related; boundary=${a}`},body:i});if(!s.ok)throw new Error(`drive-create-${s.status}`);const r=await s.json().catch(()=>({}));return{ok:!0,id:String(r.id||""),modified:Date.parse(r.modifiedTime)||Date.now()}}const Ra=Ui,zi="daily-report-v2",Vi="daily-report-v2-meta",$e=[{id:"mentally",label:"Mentally"},{id:"psychology",label:"Psychology"},{id:"physically",label:"Physically"},{id:"spiritually",label:"Spiritually"},{id:"socially",label:"Socially"}];$e.map(t=>t.id);const Ji={lockTime:"21:00",autoLock:!0,showConscious:!0,habitSort:"default",taskSort:"default",theme:"dark",habitOrder:[],pinnedTaskOrder:[],habitView:"compact",taskView:"compact",habitSectionCollapsed:!1,taskSectionCollapsed:!1,weekStart:1,profileLayout:{order:[],hidden:[],collapsed:[]},profileCustomSections:[],manageGroups:[]};function ha(t){const e=Number(t);return Number.isInteger(e)&&e>=0&&e<=6?e:1}function Ue(t){return t==="full"?"full":"compact"}const we=[{id:"iron",label:"Iron",medal:"🥉",rank:1},{id:"bronze",label:"Bronze",medal:"🥉",rank:2},{id:"silver",label:"Silver",medal:"🥈",rank:3},{id:"gold",label:"Gold",medal:"🥇",rank:4}],Yi=[{id:"habit-streak",label:"Habit streak"},{id:"task-streak",label:"Pinned task streak"},{id:"perfect-days",label:"Perfect days (100%)"},{id:"task-list",label:"List of tasks goal"}];function ci(t){var e;return((e=we.find(a=>a.id===t))==null?void 0:e.rank)||0}function We(t){var e;return((e=we.find(a=>a.id===t))==null?void 0:e.medal)||"🏅"}function Qi(t){var e;return((e=we.find(a=>a.id===t))==null?void 0:e.label)||t||"Badge"}function N(t){const e=Array.isArray(t)?t:String(t||"").split(","),a=[];return e.forEach(n=>{const i=String(n||"").trim().slice(0,20);i&&!a.some(s=>s.toLowerCase()===i.toLowerCase())&&a.push(i),a.length>=10}),a.slice(0,10)}function na(t,e){const a=[...t];return e==="points"?a.sort((n,i)=>(Number(i.points)||0)-(Number(n.points)||0)):e==="category"?a.sort((n,i)=>kt(F(n.category)).localeCompare(kt(F(i.category)))):e==="tags"&&a.sort((n,i)=>(n.tags&&n.tags[0]||"~~~").localeCompare(i.tags&&i.tags[0]||"~~~")),a}const It=[{value:1,label:"Mon"},{value:2,label:"Tue"},{value:3,label:"Wed"},{value:4,label:"Thu"},{value:5,label:"Fri"},{value:6,label:"Sat"},{value:0,label:"Sun"}];function G(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),n=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${n}`}function ja(){return{habits:{},habitRatings:{},habitMissed:{},habitForwarded:{},tasks:[],note:"",locked:!1,lockOverride:null,submittedAt:null,lockedHabits:null,skippedPins:[]}}var Y=[],ft={};function Jn(t){const e=ft[t.id];return e?{...t,color:e.color||t.color,goals:e.goals!==void 0?e.goals:t.goals}:t}function ht(){return[...$e.map(Jn),...Y]}function F(t){return ht().map(a=>a.id).includes(t)?t:"mentally"}function kt(t){var e;return((e=ht().find(a=>a.id===t))==null?void 0:e.label)||"Mentally"}const Le=7e5;function Q(t){const e=String(t||"");return e.startsWith("data:image/")?e.length>Le?"":e:""}function ui(t){const e=Math.max(0,Math.min(5,Number(t.rating)||0)),a=i=>/^\d{4}-\d{2}-\d{2}$/.test(String(i||""))?String(i):"",n=i=>Array.isArray(i)?i.filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,50):[];return{...t,description:t.description||"",category:F(t.category),tags:N(t.tags),rating:e,done:!!t.done,missed:!!t.missed,forwardedFrom:a(t.forwardedFrom),forwardedHabitId:String(t.forwardedHabitId||""),forwardedTo:n(t.forwardedTo),image:Q(t.image)}}function Z(t){const e=Number(t);return!Number.isFinite(e)||e<0?0:Math.min(100,Math.round(e))}function Ga(t){return t==="degree"?"degree":"count"}function Ne(t,e){if(t==null||t==="")return null;if(Ga(e)==="degree")return String(t).trim().slice(0,40)||null;const a=Number(t);return!Number.isFinite(a)||a<=0?null:Math.min(9999,Math.round(a))}function Yn(t){if(!t||typeof t!="object")return null;const e=at(t.from);if(!e)return null;const a=Ga(t.type);return{from:e,type:a,value:Ne(t.value!=null?t.value:t.text,a)}}function Pt(t){if(!Array.isArray(t))return[];const e=new Map;return t.forEach(a=>{const n=Yn(a);n&&e.set(n.from,n)}),[...e.values()].sort((a,n)=>a.from<n.from?-1:1).slice(-1e3)}function Qn(t,e){const a=Pt(t&&t.upgradeHistory),n=at(e)||G();let i=null;for(const s of a){if(s.from>n)break;i=s.value==null?null:s}return i}function pi(t,e,a){const n=at(a)||G();let i;e&&typeof e=="object"?i={from:n,type:Ga(e.type),value:Ne(e.value!=null?e.value:e.text,e.type)}:typeof e=="string"&&e.trim()&&Number.isNaN(Number(e))?i={from:n,type:"degree",value:Ne(e,"degree")}:i={from:n,type:"count",value:Ne(e,"count")};const s=Pt(t&&t.upgradeHistory).filter(r=>r.from!==n);return s.push(i),Pt(s)}function Ba(t){const e=Number(t);return!Number.isFinite(e)||e<=0?null:Math.max(1,Math.min(100,Math.round(e)))}function Et(t){if(!Array.isArray(t))return[];const e=new Map;return t.forEach(a=>{if(!a||typeof a!="object")return;const n=at(a.from),i=Ba(a.value!=null?a.value:a.points);!n||i==null||e.set(n,{from:n,value:i})}),[...e.values()].sort((a,n)=>a.from<n.from?-1:1).slice(-1e3)}function lt(t,e){const a=Ba(t&&t.points)||10,n=Et(t&&t.pointsHistory);if(!n.length)return a;const i=at(e)||G();let s=null;for(const r of n){if(r.from>i)break;s=r.value}return s??a}function Xn(t,e,a){const n=at(a)||G(),i=Ba(e);if(i==null)return Et(t&&t.pointsHistory);const s=Et(t&&t.pointsHistory).filter(r=>r.from!==n);return s.length||s.push({from:at(t&&t.startFrom)||"1970-01-01",value:lt(t,n)}),s.push({from:n,value:i}),Et(s)}function at(t){const e=String(t??"").slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(e)?e:""}function Se(t,e){const a=at(t&&t.startFrom);return a?String(e)>=a:!0}function _a(t,e,a){return{id:String(t.id||""),name:String(t.name||"").slice(0,80),description:String(t.description||"").slice(0,2e3),points:a?lt(t,a):Number(t.points)||0,pointsHistory:Et(t.pointsHistory),icon:t.icon||"star",category:F(t.category),consciousPoints:Z(t.consciousPoints),upgradeHistory:Pt(t.upgradeHistory),tags:N(t.tags),pin:z(t.pin),startFrom:at(t.startFrom),archivedAt:e||t.archivedAt||null}}function Xi(t,e,a){const n=/^\d{4}-\d{2}-\d{2}$/.test(String(a||""))?String(a):"",i=/^\d{4}-\d{2}-\d{2}$/.test(String(t&&t.forwardedFrom||""))?String(t.forwardedFrom):n;return{id:String(t.id||""),title:String(t.title||"Task").slice(0,120),points:Number(t.points)||0,description:String(t.description||"").slice(0,500),category:F(t.category),tags:N(t.tags),image:Q(t.image),fromDate:n,originDate:i,archivedAt:e||t.archivedAt||null,sourcePinId:String(t.sourcePinId||"")}}function Zn(t){return Array.isArray(t)?t.filter(e=>e&&typeof e=="object"&&e.id).map(e=>Xi(e,e.archivedAt||null,e.fromDate)).filter(e=>e.id.length<=80).slice(0,500):[]}function z(t){if(!t||!t.mode)return null;const e=(i,s,r)=>Array.isArray(i)?i.map(Number).filter(o=>Number.isFinite(o)&&o>=s&&o<=r):[],a=i=>Array.isArray(i)?i.filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,365):[],n=i=>Array.isArray(i)?i.filter(s=>/^\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,366):[];return{mode:["forever","until","weekly","monthly","yearly","custom"].includes(t.mode)?t.mode:"forever",until:t.until||"",weekdays:e(t.weekdays,0,6),monthDays:e(t.monthDays,1,31),yearDays:n(t.yearDays),customDates:a(t.customDates),exceptDates:a(t.exceptDates||t.exceptions)}}function Kn(t,e){const a=`${t} ${e}`.toLowerCase();return a.includes("read")||a.includes("study")||a.includes("learn")?"mentally":a.includes("meditat")||a.includes("pray")||a.includes("journal")?"spiritually":a.includes("mood")||a.includes("calm")||a.includes("therapy")?"psychology":a.includes("friend")||a.includes("family")||a.includes("social")||a.includes("call")||a.includes("visit")?"socially":"physically"}function ts(t){if(!Array.isArray(t))return[];const e=[];return t.forEach(a=>{if(!a||typeof a!="object")return;const n=String(a.title||a.text||"").trim().slice(0,120);n&&e.push({id:String(a.id||rt("gt")),title:n,done:!!a.done,doneAt:a.doneAt||null,date:/^\d{4}-\d{2}-\d{2}$/.test(String(a.date||""))?String(a.date):"",checked:Array.isArray(a.checked)?[...new Set(a.checked.map(String).filter(i=>i.length<=24))].slice(0,64):[]})}),e.slice(0,100)}function ba(t){const e=Yi.some(i=>i.id===t.kind)?t.kind:"habit-streak",a=e==="task-list",n=a?ts(t.tasks):[];return{id:String(t.id||`g${Date.now()}`),title:String(t.title||"").trim().slice(0,60)||"My goal",kind:e,targetId:String(t.targetId||""),targetDays:Math.max(1,Math.min(365,Number(t.targetDays)||7)),tier:we.some(i=>i.id===t.tier)?t.tier:"bronze",rewardTitle:String(t.rewardTitle||"").trim().slice(0,60)||"Reward",createdAt:t.createdAt||new Date().toISOString(),tasks:n,locked:a?!!t.locked:!1,terminated:a?!!t.terminated:!1,sortMode:a&&["manual","title","date","open"].includes(t.sortMode)?t.sortMode:"manual"}}function es(t){if(!Array.isArray(t))return[];const e=new Set($e.map(n=>n.id)),a=[];return t.forEach(n=>{if(!n||typeof n!="object")return;const i=String(n.id||"").trim().slice(0,40),s=String(n.label||"").trim().slice(0,30);!i||!s||e.has(i.toLowerCase())||(e.add(i.toLowerCase()),a.push({id:i,label:s,color:String(n.color||"").slice(0,20),goals:String(n.goals||"").slice(0,1e3)}))}),a.slice(0,20)}function as(t){const e=t&&typeof t=="object"?t:{},a={};return $e.forEach(n=>{const i=e[n.id];if(!i||typeof i!="object")return;const s=String(i.color||"").trim().slice(0,20),r=i.goals===void 0?void 0:String(i.goals||"").slice(0,1e3);!s&&r===void 0||(a[n.id]={},s&&(a[n.id].color=s),r!==void 0&&(a[n.id].goals=r))}),a}const ya={name:80,wantToBe:1e3,vision:1e3,values:1e3,ideas:4e3},va=["short","medium","long"],re={short:["1 Week","2 Weeks","3 Weeks","4 Weeks"],medium:["1 Month","2 Months","3 Months"],long:["1 Year","2 Years","3 Years","5 Years","10+ Years"]};function I(t){return`${t||"id"}${Date.now().toString(36)}${Math.floor(Math.random()*9999)}`}function is(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string")return{id:I("w"),text:e.trim().slice(0,120)};if(!e||typeof e!="object")return null;const a=String(e.text||e.label||e.name||"").trim().slice(0,120);return a?{id:String(e.id||I("w")),text:a}:null}).filter(Boolean).slice(0,50):[]}function ns(t){return typeof t=="string"?t.split(`
`).map(e=>e.trim().replace(/^[-•*]\s+/,"")).filter(Boolean).slice(0,20).map(e=>({id:I("a"),title:e.slice(0,60),description:""})):Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const n=e.trim().slice(0,60);return n?{id:I("a"),title:n,description:""}:null}if(!e||typeof e!="object")return null;const a=String(e.title||e.name||"").trim().slice(0,60);return a?{id:String(e.id||I("a")),title:a,description:String(e.description||"").slice(0,1e3)}:null}).filter(Boolean).slice(0,20):[]}function ss(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const r=e.trim().slice(0,200);return r?{id:I("g"),text:r,term:"short",duration:"1 Week",createdAt:new Date().toISOString()}:null}if(!e||typeof e!="object")return null;const a=String(e.text||e.title||"").trim().slice(0,200);if(!a)return null;const n=va.includes(e.term)?e.term:"short",i=re[n],s=i.includes(e.duration)?e.duration:i[0];return{id:String(e.id||I("g")),text:a,term:n,duration:s,createdAt:e.createdAt||new Date().toISOString()}}).filter(Boolean).slice(0,100):[]}function os(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const n=e.trim().slice(0,500);return n?{id:I("q"),text:n,author:"",fav:!1,createdAt:new Date().toISOString()}:null}if(!e||typeof e!="object")return null;const a=String(e.text||e.quote||"").trim().slice(0,500);return a?{id:String(e.id||I("q")),text:a,author:String(e.author||"").trim().slice(0,80),fav:!!(e.fav||e.favorite),createdAt:e.createdAt||new Date().toISOString()}:null}).filter(Boolean).slice(0,200):[]}function bt(t,e){return Array.isArray(t)?[...new Set(t.map(a=>String(a||"").trim()).filter(Boolean))].slice(0,e||100):[]}function de(t){const e=t&&typeof t=="object"?t:{};return{order:bt(e.order,60),hidden:bt(e.hidden,60),collapsed:bt(e.collapsed,60)}}const Zi=["text","list","cards"];function Ki(t){return Array.isArray(t)?t.map(e=>{if(!e||typeof e!="object")return null;const a=String(e.title||e.name||"").trim().slice(0,60);if(!a)return null;const n=Zi.includes(e.type)?e.type:"text",i=Array.isArray(e.entries)?e.entries.map(r=>{if(typeof r=="string")return{id:I("ce"),text:r.trim().slice(0,120)};if(!r||typeof r!="object")return null;const o=String(r.text||"").trim().slice(0,120);return o?{id:String(r.id||I("ce")),text:o}:null}).filter(Boolean).slice(0,50):[],s=Array.isArray(e.cards)?e.cards.map(r=>!r||typeof r!="object"?null:{id:String(r.id||I("cc")),title:String(r.title||"").trim().slice(0,60),description:String(r.description||"").slice(0,1e3)}).filter(r=>r&&(r.title||r.description)).slice(0,50):[];return{id:String(e.id||I("ps")),title:a,type:n,text:String(e.text||e.body||"").slice(0,2e3),entries:i,cards:s}}).filter(Boolean).slice(0,20):[]}function tn(t){return Array.isArray(t)?t.map(e=>{if(!e||typeof e!="object")return null;const a=String(e.name||e.title||"").trim().slice(0,40);return a?{id:String(e.id||I("mg")),kind:e.kind==="pinnedTask"?"pinnedTask":"habit",name:a,ids:bt(e.ids,300)}:null}).filter(Boolean).slice(0,50):[]}function ce(t){const e=t&&typeof t=="object"?t:{},a={};Object.entries(ya).forEach(([i,s])=>{i==="wantToBe"&&!e.wantToBe&&e.about?a[i]=String(e.about||"").slice(0,s):a[i]=String(e[i]||"").slice(0,s)}),a.locked=!!e.locked,a.whoAmI=is(e.whoAmI||e.whoIAm||[]),a.lifeAreas=ns(Array.isArray(e.lifeAreas)||typeof e.lifeAreas=="string"?e.lifeAreas:[]);let n=ss(e.pGoals||e.goalsList||e.profileGoals||[]);return n.length||[["goalsShort","short","1 Week"],["goalsMid","medium","1 Month"],["goalsLong","long","1 Year"]].forEach(([s,r,o])=>{const l=String(e[s]||"");l.trim()&&l.split(`
`).map(u=>u.trim().replace(/^[-•*]\s+/,"")).filter(Boolean).forEach(u=>{n.length>=100||n.push({id:I("g"),text:u.slice(0,200),term:r,duration:o,createdAt:new Date().toISOString()})})}),a.pGoals=n,a.quotes=os(e.quotes||e.favQuotes||[]),a}function rs(t,e){const a=String(t&&t.installedAt||"");if(/^\d{4}-\d{2}-\d{2}/.test(a))return a;const n=Object.keys(e||{}).sort();return n.length?`${n[0]}T00:00:00.000`:new Date().toISOString()}function ds(t,e){if(!t)return!1;if(ia(t,e)>0)return!0;const a=t.habitForwarded&&t.habitForwarded[e];return Array.isArray(a)&&a.length>0?!0:Array.isArray(t.tasks)&&t.tasks.some(n=>String(n&&n.forwardedHabitId||"")===String(e))}function ls(t,e){return!t||!Array.isArray(t.lockedHabits)?!1:t.lockedHabits.some(a=>String(a&&a.id||"")===String(e))}function cs(t,e,a){const n=String(t||"");for(const i of e){const s=a[i];if(ds(s,n)||ls(s,n))return i}return""}function us(t,e){const a=Object.keys(e).sort(),n=a[0]||"";return t.map(i=>{const s=at(i&&i.startFrom);return s?{...i,startFrom:s}:{...i,startFrom:cs(i&&i.id,a,e)||n}})}function ps(t,e){const a=Object.keys(e).sort(),n=a[0]||"",i={};return a.forEach(s=>{const r=e[s]&&e[s].tasks;Array.isArray(r)&&r.forEach(o=>{const l=String(o&&o.sourcePinId||"");!l||i[l]||(i[l]=s)})}),t.map(s=>{const r=at(s&&s.startFrom);if(r)return{...s,startFrom:r};const o=String(s&&s.id||"");return{...s,startFrom:i[o]||n}})}function en(t){const e=new Set,a=new Set,n=new Set;return t.filter(i=>{if(!i||typeof i!="object")return!1;const s=String(i.id||"");if(s&&e.has(s))return!1;s&&e.add(s);const r=String(i.sourcePinId||"");if(r){if(a.has(r))return!1;a.add(r)}const o=`${String(i.title||"").trim().toLowerCase()}|${Number(i.points)||0}|${String(i.category||"")}`;return n.has(o)?!1:(n.add(o),!0)})}function aa(t){Y=es(t.customCategories||[]),ft=as(t.categoryOverrides);const e={};Object.entries(t.days||{}).forEach(([o,l])=>{e[o]={...ja(),habits:l.habits||{},habitRatings:l.habitRatings||{},habitMissed:l.habitMissed||{},habitForwarded:l.habitForwarded&&typeof l.habitForwarded=="object"?l.habitForwarded:{},tasks:en(Array.isArray(l.tasks)?l.tasks.map(ui):[]),note:l.note||"",locked:!!l.locked,lockOverride:l.lockOverride||(l.locked?"locked":null),submittedAt:l.submittedAt||null,lockedHabits:Array.isArray(l.lockedHabits)?l.lockedHabits:null,skippedPins:Array.isArray(l.skippedPins)?l.skippedPins.map(String).filter(u=>u.length<=60).slice(0,100):[]}});const a=us(Array.isArray(t.habits)?t.habits:[],e).map(o=>({...o,description:String(o.description||"").slice(0,2e3),category:F(o.category||Kn(o.id,o.name)),consciousPoints:Z(o.consciousPoints),upgradeHistory:Pt(o.upgradeHistory),pointsHistory:Et(o.pointsHistory),tags:N(o.tags),pin:z(o.pin)})),n=(Array.isArray(t.archivedHabits)?t.archivedHabits:[]).filter(o=>o&&typeof o=="object"&&o.id).map(o=>_a(o,o.archivedAt||null)).filter(o=>o.id.length<=60).slice(0,500),i=ps(Array.isArray(t.pinnedTasks)?t.pinnedTasks.map(o=>({...ui(o),pin:z(o.pin)})):[],e),s=new Map(i.map(o=>[String(o.id),o])),r=new Map;return Object.entries(e).sort(([o],[l])=>o.localeCompare(l)).forEach(([o,l])=>{l.tasks.forEach(u=>{const g=z(u.pin);if(!g)return;const v=String(u.sourcePinId||""),m=v?s.get(v):null;if(m){m.pin||(m.pin=g);return}const y=[String(u.title||"").trim().toLowerCase(),Number(u.points)||0,String(u.category||""),String(u.description||""),JSON.stringify(N(u.tags)),Q(u.image),JSON.stringify(g)].join("|"),A=r.get(v||y);if(A){u.sourcePinId=A.id;return}const w=v||`legacy-pin-${String(u.id||"task").slice(0,48)}`,D={id:w,title:String(u.title||"Task").slice(0,120),points:Number(u.points)||0,description:String(u.description||"").slice(0,500),category:F(u.category),tags:N(u.tags),pin:g,startFrom:o,image:Q(u.image)};i.push(D),s.set(w,D),r.set(v||y,D),u.sourcePinId=w})}),{habits:a,archivedHabits:n,archivedTasks:Zn(t.archivedTasks),customCategories:Y,categoryOverrides:ft,installedAt:rs(t,e),profile:ce(t.profile),pinnedTasks:i,days:e,goals:Array.isArray(t.goals)?t.goals.map(ba):[],badges:Array.isArray(t.badges)?t.badges.filter(o=>o&&o.id&&o.goalId).map(o=>({id:String(o.id),goalId:String(o.goalId),title:String(o.title||""),tier:o.tier||"bronze",rewardTitle:String(o.rewardTitle||""),earnedAt:o.earnedAt||new Date().toISOString()})):[],settings:{lockTime:t.settings&&t.settings.lockTime||Ji.lockTime,autoLock:!t.settings||t.settings.autoLock!==!1,showConscious:!t.settings||t.settings.showConscious!==!1,habitSort:["default","points","category","tags","custom"].includes(t.settings&&t.settings.habitSort)?t.settings.habitSort:"default",taskSort:["default","points","category","tags","custom"].includes(t.settings&&t.settings.taskSort)?t.settings.taskSort:"default",theme:["light","dark"].includes(t.settings&&t.settings.theme)?t.settings.theme:"dark",habitView:Ue(t.settings&&t.settings.habitView||t.settings&&t.settings.homeView),taskView:Ue(t.settings&&t.settings.taskView||t.settings&&t.settings.homeView),habitSectionCollapsed:!!(t.settings&&t.settings.habitSectionCollapsed===!0),taskSectionCollapsed:!!(t.settings&&t.settings.taskSectionCollapsed===!0),weekStart:ha(t.settings&&t.settings.weekStart),habitOrder:Array.isArray(t.settings&&t.settings.habitOrder)?t.settings.habitOrder.map(String).filter(Boolean).slice(0,300):[],pinnedTaskOrder:Array.isArray(t.settings&&t.settings.pinnedTaskOrder)?t.settings.pinnedTaskOrder.map(String).filter(Boolean).slice(0,300):[],profileLayout:de(t.settings&&t.settings.profileLayout),profileCustomSections:Ki(t.settings&&t.settings.profileCustomSections),manageGroups:tn(t.settings&&t.settings.manageGroups)}}}function gi(){return{habits:[],archivedHabits:[],archivedTasks:[],customCategories:[],categoryOverrides:{},installedAt:new Date().toISOString(),profile:ce({}),pinnedTasks:[],days:{},goals:[],badges:[],settings:{...Ji}}}function gs(){try{const t=localStorage.getItem(zi)||localStorage.getItem("daily-report-v1");return t?aa(JSON.parse(t)):gi()}catch{return gi()}}let c=gs();Y=c.customCategories||[];c.customCategories=Y;ft=c.categoryOverrides||{};c.categoryOverrides=ft;function He(){c.goals.forEach(t=>{t.kind!=="task-list"||!Array.isArray(t.tasks)||t.tasks.forEach(e=>{if(!e||!e.done||Array.isArray(e.checked)&&e.checked.length)return;const a=on(e);a&&(e.checked=a.slots.map(n=>n.key))})})}He();let R=null,L="boot",Xt=fs(),qa=0,ct=!1,Ua=0,ge=!1,K=!1,M="off",nt="",an=0,nn=0,V=null,Ie=0,fi=Promise.resolve(),Fe=0,fe=0,Ft=null,Oe=0,mi=Promise.resolve();function fs(){try{const t=JSON.parse(localStorage.getItem(Vi)||"null"),e=t&&Number(t.savedAt);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Wa(t){c=t,Y=c.customCategories||[],c.customCategories=Y,ft=c.categoryOverrides||{},c.categoryOverrides=ft}function Ot(){return!!R&&L==="granted"}function ms(){if(!Ot()&&!ct)return;const t=Date.now();Oe||(Oe=t);const e=t-Oe,a=e>=3e3?0:Math.max(400,Math.min(900,900-e));Ft&&clearTimeout(Ft),Ft=setTimeout(()=>{Ft=null,ze().catch(()=>{})},a)}function ze(){Ft&&(clearTimeout(Ft),Ft=null),Oe=0;const t=Ot(),e=ct;if(!t&&!e||!ge)return Promise.resolve(!1);const a=fe;let n="";try{n=JSON.stringify(c)}catch{return Promise.resolve(!1)}const i=R,s=mi.then(async()=>{let r=!0;if(t)try{const o=await La(i,gt,n);o.ok?qa=Date.now():(r=!1,o.denied&&(L="prompt"))}catch{r=!1}return e&&((await Fn(gt,n)).ok?Ua=Date.now():r=!1),r&&fe===a&&(ge=!1),r});return mi=s.then(()=>{},()=>{}),s}function hs(){return Math.max(Xt,qa,Ua)}function ka(t){if(!K)return;if(typeof t=="number"){V&&clearTimeout(V),V=setTimeout(()=>{V=null,Jt().catch(()=>{})},Math.max(0,t));return}const e=Date.now();Ie||(Ie=e);const a=e-Ie,n=a>=15e3?0:Math.max(1500,Math.min(6e3,6e3-a));V&&clearTimeout(V),V=setTimeout(()=>{V=null,Jt().catch(()=>{})},n)}function Jt(){if(!K)return Promise.resolve(!1);V&&(clearTimeout(V),V=null),Ie=0;let t="";try{t=JSON.stringify(c)}catch{return Promise.resolve(!1)}const e=fe,a=fi.then(async()=>{M="syncing";try{const n=await Vn(t);return an=Date.now(),M="ok",nt="",Fe=0,fe!==e&&ka(),!!(n&&n.ok)}catch(n){return nt=String(n&&n.message||n),Ra(n)?(K=!1,M="needs-signin"):(M="error",Fe+=1,ka(Math.min(6e4,5e3*Fe))),!1}});return fi=a.then(()=>{},()=>{}),a}async function sa(){if(!K)return{status:M};M="syncing";try{const t=await zn();if(nn=Date.now(),t.missing)return M="ok",nt="",{status:"ok",seeded:!0,pushed:await Jt()};M="ok",nt="";const e=hs();if(e&&t.modified<=e+2e3)return{status:"ok",pushed:!0,uploaded:await Jt()};let a=null;try{a=JSON.parse(t.raw)}catch{a=null}if(!a||d.backupKind(a)!=="ok")return{status:"ok",corrupt:!0,uploaded:await Jt()};const n=a.data&&typeof a.data=="object"&&!Array.isArray(a.data)?a.data:a;return Wa(aa(n)),k(),{status:"ok",replaced:!0}}catch(t){return nt=String(t&&t.message||t),Ra(t)?(K=!1,M="needs-signin"):M="error",{status:M,error:nt}}}async function qt(){const t=Ot();if(!t&&!ct)return{status:L};const e=[];let a=!1;if(t){const s=await Mn(R);if(s.error)return{status:"granted",error:s.error};if(!s.missing){let r=null;try{r=JSON.parse(s.raw)}catch{r=null}!r||d.backupKind(r)!=="ok"?(await Ln(R,s.raw),a=!0):e.push({raw:s.raw,parsed:r,modified:Number(s.modified)||0})}}if(ct){const s=await On(gt);if(!s.missing&&!s.error&&s.raw){let r=null;try{r=JSON.parse(s.raw)}catch{r=null}r&&d.backupKind(r)==="ok"&&e.push({raw:s.raw,parsed:r,modified:Number(s.modified)||0})}}const n=t?"granted":L;if(!e.length)return ge=!0,await ze(),{status:n,seeded:!0,corrupt:a};e.sort((s,r)=>s.modified-r.modified);const i=e[e.length-1];if(!Xt||i.modified>Xt+2e3){const s=i.parsed.data&&typeof i.parsed.data=="object"&&!Array.isArray(i.parsed.data)?i.parsed.data:i.parsed;return Wa(aa(s)),k(),{status:n,replaced:!0,corrupt:a}}return ge=!0,await ze(),{status:n,pushed:!0,corrupt:a}}let sn=0,oa={key:null,value:null},$a=0;function za(){return $a>0}function xt(t){$a+=1;try{return t()}finally{$a-=1}}function k(){sn+=1,fe+=1,ge=!0;try{localStorage.setItem(zi,JSON.stringify(c)),Xt=Date.now(),localStorage.setItem(Vi,JSON.stringify({savedAt:Xt}))}catch{}ms(),ka()}let hi=0;function rt(t){return hi+=1,`${t||"id"}${Date.now().toString(36)}${hi.toString(36)}${Math.floor(Math.random()*1296).toString(36)}`}function bs(t){return new Date(`${t}T00:00:00`).getDay()}function Ve(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()+1),G(e)}function se(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()-1),G(e)}function xe(t,e){if(!t)return!0;if(Array.isArray(t.exceptDates)&&t.exceptDates.includes(e)||Array.isArray(t.exceptions)&&t.exceptions.includes(e))return!1;if((Array.isArray(t.customDates)?t.customDates:[]).includes(e)||t.mode==="forever")return!0;if(t.mode==="until")return!!t.until&&e<=t.until;if(t.mode==="weekly")return Array.isArray(t.weekdays)&&t.weekdays.includes(bs(e));if(t.mode==="monthly"){const n=Array.isArray(t.monthDays)?t.monthDays.map(Number):[];return n.length?n.includes(Number(String(e).slice(8,10))):!0}if(t.mode==="yearly"){const n=Array.isArray(t.yearDays)?t.yearDays:[];return n.length?n.includes(String(e).slice(5,10)):!0}return t.mode!=="custom"}function st(t){if(!t)return"Not pinned";const e=(t.exceptDates||t.exceptions||[]).length,a=e?` · ⛔ ${e} exception${e>1?"s":""}`:"",n=t.mode==="custom"?0:Array.isArray(t.customDates)?t.customDates.length:0,i=n?` +${n} custom`:"";if(t.mode==="forever")return`Pinned forever${i}${a}`;if(t.mode==="until")return`${t.until?`Pinned until ${t.until}`:"Pinned until a date"}${i}${a}`;if(t.mode==="weekly"){const s=Array.isArray(t.weekdays)?t.weekdays:[],r=It.filter(o=>s.includes(o.value)).map(o=>o.label);return`${r.length?`Weekly: ${r.join(", ")}`:"Weekly (no days)"}${i}${a}`}if(t.mode==="monthly"){const s=Array.isArray(t.monthDays)?t.monthDays:[];return`${s.length?`Monthly: day${s.length>1?"s":""} ${[...s].sort((r,o)=>r-o).join(", ")}`:"Monthly"}${i}${a}`}if(t.mode==="yearly"){const s=Array.isArray(t.yearDays)?t.yearDays:[];return`${s.length?`Yearly: ${[...s].sort().join(", ")}`:"Yearly"}${i}${a}`}if(t.mode==="custom"){const s=Array.isArray(t.customDates)?t.customDates:[];return`${s.length?`Custom: ${s.length} date${s.length>1?"s":""}`:"Custom dates"}${a}`}return"Pinned"}function ys(t){if(!t)return[];const e=[],a=(i,s)=>{e.some(r=>r.key===i)||e.push({key:i,label:s})},n=i=>(It.find(s=>s.value===i)||{label:`Day ${i}`}).label;return t.mode==="forever"?a("daily","Every day"):t.mode==="until"?a("daily",t.until?`Daily until ${t.until}`:"Daily"):t.mode==="weekly"?[...t.weekdays||[]].sort((i,s)=>(i+6)%7-(s+6)%7).forEach(i=>a(`w${i}`,n(i))):t.mode==="monthly"?[...t.monthDays||[]].sort((i,s)=>i-s).forEach(i=>a(`m${i}`,`Day ${i}`)):t.mode==="yearly"&&[...t.yearDays||[]].sort().forEach(i=>a(`y${i}`,i)),(t.customDates||[]).forEach(i=>a(`d${i}`,String(i).slice(5))),e}function on(t){if(!t||typeof t!="object")return null;const e=String(t.title||"").trim().toLowerCase();if(!e)return null;const a=c.pinnedTasks.find(i=>String(i&&i.title||"").trim().toLowerCase()===e);if(!a)return null;const n=ys(a.pin);return n.length?{pin:a.pin,title:a.title,slots:n}:null}function wa(t){const[e,a]=(c.settings.lockTime||"21:00").split(":").map(Number),n=new Date(`${t}T00:00:00`);return n.setHours(e||0,a||0,0,0),n}function Je(t){const e=c.days[t];return e?e.lockOverride==="locked"||e.locked===!0:!1}function ia(t,e){return t?t.habitRatings&&t.habitRatings[e]!=null?Number(t.habitRatings[e])||0:t.habits&&t.habits[e]?5:0:0}function Sa(t,e){return ia(c.days[t],e)}function vs(t,e){if(!t)return!1;if(ia(t,e)>0||t.habitMissed&&t.habitMissed[e])return!0;const n=t.habitForwarded&&t.habitForwarded[e];return Array.isArray(n)&&n.length>0?!0:Array.isArray(t.tasks)&&t.tasks.some(i=>String(i&&i.forwardedHabitId||"")===String(e))}function rn(t){if(!t)return[...c.habits];const e=c.habits.filter(n=>Se(n,t)&&xe(n.pin,t)),a=c.days[t];if(a){const n=new Set(e.map(s=>s.id)),i=s=>{!s||n.has(s.id)||vs(a,s.id)&&(n.add(s.id),e.push(s))};c.habits.forEach(i),Je(t)&&c.archivedHabits&&c.archivedHabits.length&&c.archivedHabits.forEach(i)}return e}function Ee(t,e){if(!Array.isArray(e)||!e.length)return t;const a=new Map(e.map((n,i)=>[String(n),i]));return t.some(n=>a.has(String(n&&n.id)))?t.map((n,i)=>({item:n,i})).sort((n,i)=>{const s=a.has(String(n.item&&n.item.id))?a.get(String(n.item.id)):Number.MAX_SAFE_INTEGER,r=a.has(String(i.item&&i.item.id))?a.get(String(i.item.id)):Number.MAX_SAFE_INTEGER;return s===r?n.i-i.i:s-r}).map(n=>n.item):t}function ra(t){const e=c.habits.find(a=>a.id===t);return e||(c.archivedHabits||[]).find(a=>a.id===t)||null}function ks(t){c.archivedHabits||(c.archivedHabits=[]),!c.archivedHabits.some(e=>e.id===t.id)&&(c.archivedHabits.push(_a(t,new Date().toISOString())),c.archivedHabits.length>500&&c.archivedHabits.splice(0,c.archivedHabits.length-500))}function xa(t){const e=j(t),a=rn(t);e.lockedHabits=a.map(n=>_a(n,null,t)),e.habitMissed={},a.forEach(n=>{Sa(t,n.id)<=0&&(e.habitMissed[n.id]=!0)}),e.tasks.forEach(n=>{n.missed=!n.done})}function Mt(t){const e=c.days[t];return!e||e.lockOverride==="unlocked"?!1:e.lockOverride==="locked"||e.locked===!0?!0:c.settings.autoLock?Date.now()>=wa(t).getTime():!1}function bi(t){if(za())return Mt(t);const e=j(t);return e.lockOverride==="unlocked"?!1:e.lockOverride==="locked"||e.locked?((!Array.isArray(e.lockedHabits)||!e.habitMissed)&&xa(t),!0):c.settings.autoLock&&Date.now()>=wa(t).getTime()?(e.locked=!0,e.lockOverride="locked",e.submittedAt=e.submittedAt||wa(t).toISOString(),xa(t),k(),!0):!1}function j(t){if(!c.days[t]){const e=ja();if(za())return e;c.days[t]=e}return c.days[t]}function da(t){const e=String(t);Object.values(c.days).forEach(a=>{!Array.isArray(a.skippedPins)||!a.skippedPins.includes(e)||(a.skippedPins=a.skippedPins.filter(n=>n!==e))})}function yi(t){const e=j(t);if(Je(t)||za())return e;let a=!1;const n=new Set(Array.isArray(e.skippedPins)?e.skippedPins.map(String):[]);if(e.tasks.length>1){const i=en(e.tasks);i.length!==e.tasks.length&&(e.tasks=i,a=!0)}return c.pinnedTasks.forEach(i=>{Se(i,t)&&xe(i.pin,t)&&(n.has(String(i.id))||e.tasks.some(s=>s.sourcePinId===i.id)||(e.tasks.push({id:`ptask-${i.id}-${t}`,title:i.title,points:i.points,description:i.description||"",category:F(i.category),tags:N(i.tags),rating:0,done:!1,missed:!1,sourcePinId:i.id,image:Q(i.image)}),a=!0))}),a&&k(),e}function dn(t){return!(!t||t.pin&&t.pin.mode==="forever")}function $s(t,e){let a=Ve(e),n=0;for(;n<800;){if(n+=1,Se(t,a)&&xe(t.pin,a))return a;a=Ve(a)}return""}function Ye(t,e,a=[],n=[]){if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(String(e||"")))return{allowed:!1,next:"",days:[]};let i=t;if(a.length||n.length){const u=a.map(String),g=n.map(String),v=z(t.pin);v.exceptDates=(v.exceptDates||[]).filter(m=>!u.includes(m)),v.customDates=(v.customDates||[]).filter(m=>!g.includes(m)),i={...t,pin:v}}if(!dn(i))return{allowed:!1,next:"",days:[]};if(!Se(i,e)||!xe(i.pin,e))return{allowed:!1,next:"",days:[]};const s=$s(i,e);if(!s)return{allowed:!1,next:"",days:[]};const r=[];let o=Ve(e),l=0;for(;o<s&&l<400;)l+=1,r.push(o),o=Ve(o);return r.length?{allowed:!0,next:s,days:r}:{allowed:!1,next:s,days:[]}}function ws(t,e){const a=t.pin||{},n=Array.isArray(a.exceptDates)?a.exceptDates:[];return n.includes(e)&&(Array.isArray(a.customDates)?a.customDates:[]).filter(s=>s>e).filter(s=>!n.includes(s)).sort().find(s=>Ye(t,e,[e],[s]).days.includes(s))||""}function Ss(t,e){const a=t.pin||{};if(!(Array.isArray(a.customDates)?a.customDates:[]).includes(e))return"";const i=Array.isArray(a.exceptDates)?a.exceptDates:[];let s="";return i.forEach(r=>{r>=e||Ye(t,r,[r],[e]).days.includes(e)&&(!s||r>s)&&(s=r)}),s}function X(t){return!d.isLocked(t)}function vi(t){const e=ht().find(a=>a.label.toLowerCase()===String(t||"").trim().toLowerCase());return e?e.id:"mentally"}function ki(t){return!t||typeof t!="object"||Array.isArray(t)?[]:Array.isArray(t.days)?t.days.filter(e=>e&&/^\d{4}-\d{2}-\d{2}$/.test(String(e.date||""))):[]}const d={todayKey:G,exportBackup(){return JSON.stringify({app:"Second Mind",kind:"full-backup",version:1,exportedAt:new Date().toISOString(),data:c},null,2)},backupKind(t){if(!t||typeof t!="object"||Array.isArray(t))return"invalid";const e=t.data&&typeof t.data=="object"&&!Array.isArray(t.data)?t.data:t;return Array.isArray(e.days)?"report-export":Array.isArray(e.categories)||Array.isArray(e.plans)||Array.isArray(e.schedule)?"wrong-app":typeof e!="object"||e===null||e.habits!==void 0&&!Array.isArray(e.habits)||e.days!==void 0&&(typeof e.days!="object"||e.days===null||Array.isArray(e.days))||e.settings!==void 0&&(typeof e.settings!="object"||e.settings===null||Array.isArray(e.settings))||!["habits","pinnedTasks","days","goals","badges","settings"].some(n=>e[n]!==void 0)?"invalid":"ok"},importBackup(t){if(this.backupKind(t)!=="ok")return!1;const e=t.data&&typeof t.data=="object"&&!Array.isArray(t.data)?t.data:t;return Wa(aa(e)),k(),!0},folderStatus(){return L},folderName(){return R&&R.name?String(R.name):""},folderFileName(){return gt},lastFileSavedAt(){return qa},lastCacheSavedAt(){return Xt},deviceSaveReady(){return ct},lastDeviceSavedAt(){return Ua},autoSaveStatus(){const t=Ot(),e=ct;return t&&e?"both":t?"folder":e?"device":"none"},driveStatus(){return M!=="off"?M:Nt()?oi()?"off":ri()?K?"ok":"ready":"needs-signin":"needs-client"},driveError(){return nt},driveLastPushAt(){return an},driveLastPullAt(){return nn},driveConfigured(){return Nt()},driveClientId(){return ea()},setDriveClientId(t){const e=Bn(t);return e&&Ce(!1),!e&&K?(K=!1,M="off"):e&&(M==="needs-client"||M==="off")&&(M="needs-signin"),e},async connectDrive(){if(!Nt())return M="needs-client",{status:"needs-client"};Ce(!1),M="syncing";try{await Wn()}catch(e){return nt=String(e&&e.message||e),M=Ra(e)?"needs-signin":"error",{status:M,error:nt}}K=!0,nt="",Fe=0;const t=await sa();return{status:M,...t}},disconnectDrive(){return qi(),Ce(!0),V&&(clearTimeout(V),V=null),K=!1,M="off",nt="",{status:"off"}},resumeDriveSetup(){return Ce(!1),M=Nt()?"needs-signin":"needs-client",{status:M}},async initDriveSync(){if(oi())return M="off",{status:"off"};if(!Nt())return M="needs-client",{status:"needs-client"};if(!ri())return M="needs-signin",{status:"needs-signin"};K=!0;const t=await sa();return{status:M,...t}},async syncDriveNow(){if(!K){const t=await this.connectDrive();if(t.status!=="ok"&&t.status!=="syncing")return t}return sa()},flushDriveWrite(){return K?Jt().catch(()=>!1):Promise.resolve(!1)},getFolderHandle(){return R},async initFolderSync(){try{const e=typeof navigator<"u"&&navigator.storage&&navigator.storage.persist?navigator.storage.persist():null;e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}try{ct=!!await Na()}catch{ct=!1}if(!ne())return L="unsupported",ct?qt():{status:"unsupported"};const t=await this.refreshFolder();if(t==="granted")return qt();if(t==="prompt"||t==="denied"){try{L=await ii(R)}catch{L="prompt"}if(L==="granted")return qt()}return ct?qt():{status:L}},async refreshFolder(){if(!ne())return L="unsupported",L;if(!R)try{R=await Cn()}catch{R=null}return R?(L=await xn(R),L):(L="unset",L)},async chooseDataFolder(){if(!ne())return L="unsupported",{status:"unsupported"};let t=null;try{t=await Sn()}catch(a){return a&&a.name==="AbortError"?{status:L,cancelled:!0}:{status:L,error:String(a&&a.message||a)}}if(!t)return{status:L,error:"no-folder"};try{await Pn(t)}catch{}return R=t,L="granted",{...await qt(),name:String(t.name||"")}},async grantFolderAccess(){if(!ne())return L="unsupported",{status:"unsupported"};if(!R){const e=await this.refreshFolder();if(e!=="granted")return{status:e}}return L=await ii(R),L!=="granted"?{status:L}:{...await qt(),name:this.folderName()}},async forgetDataFolder(){try{await En()}catch{}return R=null,L=ne()?"unset":"unsupported",{status:L}},async writeFolderFile(t,e){if(!Ot())return{ok:!1,denied:!1,error:"no-folder"};const a=await La(R,t,e);return a.denied&&(L="prompt"),a},async readFolderFile(t){return Ot()?pa(R,t):{missing:!0,raw:"",modified:0,error:"no-folder"}},async listFolderBackups(){return Ot()?(await Nn(R)).filter(e=>Hn(e.name)).sort((e,a)=>a.modified-e.modified).map(e=>({name:e.name,modified:e.modified})):[]},flushFolderWrite(){return ze()},previewReport(t){const e=ki(t);if(!e.length)return{days:0,start:"",end:"",newHabits:0};const a=new Set(c.habits.map(s=>String(s.name||"").trim().toLowerCase())),n=new Set;e.forEach(s=>{(Array.isArray(s.habits)?s.habits:[]).forEach(r=>{const o=String(r&&r.name||"").trim().toLowerCase();o&&!a.has(o)&&n.add(o)})});const i=e.map(s=>String(s.date)).sort();return{days:e.length,start:i[0],end:i[i.length-1],newHabits:n.size}},importReport(t){const e=ki(t);if(!e.length)return!1;const a=e.map(o=>String(o.date)).sort(),n=a[a.length-1],i={};c.habits.forEach(o=>{i[String(o.name||"").trim().toLowerCase()]=o});let s=0;const r=Date.now();return e.forEach((o,l)=>{const u=String(o.date);(Array.isArray(o.habits)?o.habits:[]).forEach(m=>{const y=String(m&&m.name||"").trim().slice(0,80);if(!y)return;const A=y.toLowerCase();if(!i[A]){const w={id:`h${r}_${s}`,name:y,description:String(m&&m.description||"").slice(0,2e3),points:Number(m&&m.points||10)||10,icon:"star",category:vi(m&&m.category),consciousPoints:Z(m&&m.consciousPoints),tags:N(m&&m.tags),pin:{mode:"until",until:n,weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},startFrom:a[0]};c.habits.push(w),i[A]=w,s+=1}});const g=ja();g.note=String(o.note||""),g.locked=!0,g.lockOverride="locked",g.submittedAt=null;const v=[];(Array.isArray(o.habits)?o.habits:[]).forEach(m=>{const y=i[String(m&&m.name||"").trim().toLowerCase()];if(!y)return;const A=Math.max(0,Math.min(5,Number(m&&m.rating||0)));g.habitRatings[y.id]=A,g.habits[y.id]=A>0,A<=0&&(g.habitMissed[y.id]=!0),y.startFrom&&u<y.startFrom&&(y.startFrom=u),v.push({id:y.id,name:y.name,description:y.description,points:lt(y,u),pointsHistory:Et(y.pointsHistory),icon:y.icon||"star",category:F(y.category),consciousPoints:Z(y.consciousPoints),upgradeHistory:Pt(y.upgradeHistory),tags:N(y.tags),pin:z(y.pin)})}),g.lockedHabits=v,g.tasks=(Array.isArray(o.tasks)?o.tasks:[]).map((m,y)=>({id:`t${r}_${l}_${y}`,title:String(m&&m.title||"Task").slice(0,120),points:Number(m&&m.points||5)||5,description:String(m&&m.description||""),category:vi(m&&m.category),tags:N(m&&m.tags),rating:Math.max(0,Math.min(5,Number(m&&m.rating||0))),done:!!(m&&m.done),missed:!(m&&m.done),image:"",forwardedFrom:/^\d{4}-\d{2}-\d{2}$/.test(String(m&&m.forwardedFrom||""))?String(m.forwardedFrom):"",forwardedHabitId:"",forwardedTo:Array.isArray(m&&m.forwardedTo)?m.forwardedTo.filter(A=>/^\d{4}-\d{2}-\d{2}$/.test(String(A))).map(String).slice(0,50):[]})),c.days[u]=g}),k(),{days:e.length,habits:s}},getSettings(){return c.settings},setLockTime(t){c.settings.lockTime=t||"21:00",k()},setAutoLock(t){c.settings.autoLock=!!t,k()},setShowConscious(t){c.settings.showConscious=!!t,k()},consciousEnabled(){return c.settings.showConscious!==!1},setHabitSort(t){c.settings.habitSort=["default","points","category","tags","custom"].includes(t)?t:"default",k()},setTaskSort(t){c.settings.taskSort=["default","points","category","tags","custom"].includes(t)?t:"default",k()},getHomeView(t){return Ue(c.settings[t==="task"?"taskView":"habitView"])},setHomeView(t,e){c.settings[t==="task"?"taskView":"habitView"]=Ue(e),k()},getSectionCollapsed(t){return c.settings[t==="task"?"taskSectionCollapsed":"habitSectionCollapsed"]===!0},setSectionCollapsed(t,e){const a=t==="task"?"taskSectionCollapsed":"habitSectionCollapsed";c.settings[a]!==(e===!0)&&(c.settings[a]=e===!0,k())},getWeekStart(){return ha(c.settings.weekStart)},setWeekStart(t){c.settings.weekStart=ha(t),k()},getTheme(){return c.settings.theme==="light"?"light":"dark"},setTheme(t){c.settings.theme=t==="light"?"light":"dark",k()},getProfileLayout(){return c.settings.profileLayout||(c.settings.profileLayout=de({})),JSON.parse(JSON.stringify(c.settings.profileLayout))},setProfileSectionOrder(t){c.profile&&c.profile.locked||(c.settings.profileLayout.order=bt(t,60),k())},toggleProfileSectionHidden(t){if(c.profile&&c.profile.locked)return;const e=c.settings.profileLayout||(c.settings.profileLayout=de({})),a=String(t),n=e.hidden.indexOf(a);n>=0?e.hidden.splice(n,1):e.hidden.push(a),k()},toggleProfileSectionCollapsed(t){if(c.profile&&c.profile.locked)return;const e=c.settings.profileLayout||(c.settings.profileLayout=de({})),a=String(t),n=e.collapsed.indexOf(a);n>=0?e.collapsed.splice(n,1):e.collapsed.push(a),k()},resetProfileLayout(){c.profile&&c.profile.locked||(c.settings.profileLayout=de({}),k())},getProfileCustomSections(){return Array.isArray(c.settings.profileCustomSections)||(c.settings.profileCustomSections=Ki([])),JSON.parse(JSON.stringify(c.settings.profileCustomSections))},addProfileCustomSection(t,e){if(c.profile&&c.profile.locked)return{ok:!1,reason:"Profile is locked"};const a=String(t||"").trim().slice(0,60);if(!a)return{ok:!1,reason:"Name the section first"};const n=this.getProfileCustomSections();if(n.length>=20)return{ok:!1,reason:"Max 20 custom sections"};const i={id:I("ps"),title:a,type:Zi.includes(e)?e:"text",text:"",entries:[],cards:[]};return n.push(i),c.settings.profileCustomSections=n,k(),{ok:!0,id:i.id}},updateProfileCustomSection(t,e={}){if(c.profile&&c.profile.locked)return;const a=this.getProfileCustomSections(),n=a.find(i=>i.id===t);n&&(e.title!=null&&(n.title=String(e.title).trim().slice(0,60)||n.title),e.text!=null&&(n.text=String(e.text).slice(0,2e3)),c.settings.profileCustomSections=a,k())},removeProfileCustomSection(t){if(c.profile&&c.profile.locked)return;c.settings.profileCustomSections=this.getProfileCustomSections().filter(a=>a.id!==t);const e=c.settings.profileLayout;e&&(e.order=e.order.filter(a=>a!==t),e.hidden=e.hidden.filter(a=>a!==t),e.collapsed=e.collapsed.filter(a=>a!==t)),k()},addCustomSectionEntry(t,e){if(c.profile&&c.profile.locked)return{ok:!1,reason:"Profile is locked"};const a=String(e||"").trim().slice(0,120);if(!a)return{ok:!1,reason:"Type an entry first"};const n=this.getProfileCustomSections(),i=n.find(s=>s.id===t);return i?i.entries.length>=50?{ok:!1,reason:"List is full (50)"}:(i.entries.push({id:I("ce"),text:a}),c.settings.profileCustomSections=n,k(),{ok:!0}):{ok:!1,reason:"Section not found"}},updateCustomSectionEntry(t,e,a){if(c.profile&&c.profile.locked)return;const n=this.getProfileCustomSections(),i=n.find(r=>r.id===t);if(!i)return;const s=String(a||"").trim().slice(0,120);if(!s)i.entries=i.entries.filter(r=>r.id!==e);else{const r=i.entries.find(o=>o.id===e);r&&(r.text=s)}c.settings.profileCustomSections=n,k()},removeCustomSectionEntry(t,e){if(c.profile&&c.profile.locked)return;const a=this.getProfileCustomSections(),n=a.find(i=>i.id===t);n&&(n.entries=n.entries.filter(i=>i.id!==e),c.settings.profileCustomSections=a,k())},addCustomSectionCard(t){if(c.profile&&c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=this.getProfileCustomSections(),a=e.find(n=>n.id===t);return a?a.cards.length>=50?{ok:!1,reason:"Too many cards (50)"}:(a.cards.push({id:I("cc"),title:"",description:""}),c.settings.profileCustomSections=e,k(),{ok:!0}):{ok:!1,reason:"Section not found"}},updateCustomSectionCard(t,e,a={}){if(c.profile&&c.profile.locked)return;const n=this.getProfileCustomSections(),i=n.find(r=>r.id===t);if(!i)return;const s=i.cards.find(r=>r.id===e);s&&(a.title!=null&&(s.title=String(a.title).slice(0,60)),a.description!=null&&(s.description=String(a.description).slice(0,1e3)),i.cards=i.cards.filter(r=>r.title.trim()||r.description.trim()||r.id===e),c.settings.profileCustomSections=n,k())},removeCustomSectionCard(t,e){if(c.profile&&c.profile.locked)return;const a=this.getProfileCustomSections(),n=a.find(i=>i.id===t);n&&(n.cards=n.cards.filter(i=>i.id!==e),c.settings.profileCustomSections=a,k())},getManageGroups(){return Array.isArray(c.settings.manageGroups)||(c.settings.manageGroups=tn([])),JSON.parse(JSON.stringify(c.settings.manageGroups))},createManageGroup(t,e,a){const n=String(t||"").trim().slice(0,40);if(!n)return{ok:!1,reason:"Name the group first"};const i=e==="pinnedTask"?"pinnedTask":"habit",s=bt(Array.isArray(a)?a:[],300);if(!s.length)return{ok:!1,reason:"Select at least one item first"};const r=this.getManageGroups(),o=r.find(u=>u.kind===i&&u.name.toLowerCase()===n.toLowerCase());if(o)return o.ids=bt([...o.ids,...s],300),c.settings.manageGroups=r,k(),{ok:!0,id:o.id,merged:!0};if(r.length>=50)return{ok:!1,reason:"Too many groups (50)"};const l={id:I("mg"),kind:i,name:n,ids:s};return r.push(l),c.settings.manageGroups=r,k(),{ok:!0,id:l.id}},addToManageGroup(t,e){const a=bt(Array.isArray(e)?e:[],300);if(!a.length)return{ok:!1,reason:"Select at least one item first"};const n=this.getManageGroups(),i=n.find(s=>s.id===t);return i?(i.ids=bt([...i.ids,...a],300),c.settings.manageGroups=n,k(),{ok:!0}):{ok:!1,reason:"Group not found"}},removeFromManageGroup(t,e){const a=this.getManageGroups(),n=a.find(i=>i.id===t);n&&(n.ids=n.ids.filter(i=>i!==String(e)),c.settings.manageGroups=a,k())},deleteManageGroup(t){c.settings.manageGroups=this.getManageGroups().filter(e=>e.id!==t),k()},getHabits(t,e){if(t&&Je(t)){const s=c.days[t];if(s&&Array.isArray(s.lockedHabits)){const r=e||c.settings.habitSort||"default",o=[...s.lockedHabits];return r==="default"||r==="custom"?Ee(o,c.settings.habitOrder):na(o,r)}}const a=e||c.settings.habitSort||"default",n=rn(t),i=a==="default"||a==="custom"?Ee(n,c.settings.habitOrder):na(n,a);return a==="default"||a==="custom"?i.slice().sort((s,r)=>+!!r.pin-+!!s.pin):i},getTasks(t,e){const a=this.getDay(t),n=e||c.settings.taskSort||"default";return n==="default"||n==="custom"?a.tasks:na(a.tasks,n)},getAllHabits(){return c.habits},getPinnedHabits(){return Ee(c.habits.filter(t=>!!t.pin),c.settings.habitOrder)},setPinnedHabitOrder(t){const e=new Set(c.habits.filter(s=>s.pin).map(s=>String(s.id))),a=(Array.isArray(t)?t:[]).map(String).filter(s=>e.has(s)),n=new Set(a);e.forEach(s=>{n.has(s)||a.push(s)});const i=c.settings.habitOrder.filter(s=>!e.has(s));c.settings.habitOrder=[...a,...i].slice(0,300),k()},getHabitActivity(t,e=30){const a=String(t||"");return a?Object.keys(c.days).sort().reverse().flatMap(n=>{const i=c.days[n],s=i.habitForwarded&&i.habitForwarded[a],r=!!(i.habits&&i.habits[a])||!!(i.habitMissed&&i.habitMissed[a])||[i.habitRatings,i.habitMissed].some(u=>u&&Object.prototype.hasOwnProperty.call(u,a))||Array.isArray(s)&&s.length>0,o=Array.isArray(i.lockedHabits)&&i.lockedHabits.some(u=>String(u.id)===a);if(!r&&!o)return[];const l=ia(i,a);return[{date:n,rating:l,status:l?"Completed":i.habitMissed[a]||o&&Mt(n)?"Missed":"Not rated",locked:Mt(n)}]}).slice(0,Math.max(1,Math.min(365,Number(e)||30))):[]},getPinnedTasks(){return Ee(c.pinnedTasks,c.settings.pinnedTaskOrder)},setPinnedTaskOrder(t){const e=new Set(c.pinnedTasks.map(i=>String(i.id))),a=(Array.isArray(t)?t:[]).map(String).filter(i=>e.has(i)),n=new Set(a);c.pinnedTasks.forEach(i=>{const s=String(i.id);n.has(s)||a.push(s)}),c.settings.pinnedTaskOrder=a.slice(0,300),k()},getDay(t){return bi(t),yi(t)},isLocked(t){return bi(t)},submitDay(t){const e=j(t);e.locked=!0,e.lockOverride="locked",e.submittedAt=new Date().toISOString(),xa(t),k(),this.checkGoals(t)},unlockDay(t){const e=j(t);e.locked=!1,e.lockOverride="unlocked",e.habitMissed={},e.lockedHabits=null,e.tasks.forEach(a=>{a.missed=!1}),k()},isHabitMissed(t,e){const a=c.days[t];return!a||!(a.locked||a.lockOverride==="locked")||!this.getHabits(t).some(n=>n.id===e)||Sa(t,e)>0?!1:(a.habitMissed&&a.habitMissed[e],!0)},isTaskMissed(t,e){const a=c.days[t];if(!a)return!1;const n=(a.tasks||[]).find(i=>i.id===e);return n?n.missed===!0?!0:n.missed===!1?!1:!!(a.locked||a.lockOverride==="locked")&&!n.done:!1},missedCounts(t){return xt(()=>{const e=this.getDay(t),a=this.getHabits(t),n=Mt(t);return{habits:a.filter(i=>e.habitMissed&&e.habitMissed[i.id]?!0:n&&Sa(t,i.id)<=0).length,tasks:e.tasks.filter(i=>i.done?!1:i.missed===!0?!0:i.missed===!1?!1:n).length}})},lockDay(t){this.submitDay(t)},lockDays(t){let e=0;return t.forEach(a=>{this.isLocked(a)||(this.submitDay(a),e+=1)}),e},unlockDays(t){let e=0;return t.forEach(a=>{this.isLocked(a)&&(this.unlockDay(a),e+=1)}),e},lockedReports(){return xt(()=>Object.keys(c.days).sort().reverse().filter(t=>Mt(t)).map(t=>({date:t,submittedAt:c.days[t].submittedAt,...this.scoreFor(t)})))},habitRating(t,e){const a=c.days[t];return a?a.habitRatings&&a.habitRatings[e]!=null?Number(a.habitRatings[e])||0:a.habits&&a.habits[e]?5:0:0},setHabitRating(t,e,a){if(!X(t))return;const n=j(t),i=Math.max(0,Math.min(5,Number(a)||0));n.habitRatings[e]=i,n.habits[e]=i>0,k(),this.checkGoals(t)},toggleHabit(t,e){if(!X(t))return;const a=this.habitRating(t,e)>0?0:5;this.setHabitRating(t,e,a)},addTask(t,e,a,n={}){if(!X(t))return;j(t).tasks.push({id:rt("t"),title:e.trim(),points:Number(a)||5,description:String(n.description||"").trim(),category:F(n.category),tags:N(n.tags),rating:Math.max(0,Math.min(5,Number(n.rating)||0)),done:!1,missed:!1,forwardedFrom:/^\d{4}-\d{2}-\d{2}$/.test(String(n.forwardedFrom||""))?String(n.forwardedFrom):"",forwardedHabitId:String(n.forwardedHabitId||""),forwardedTo:[],image:Q(n.image)}),k(),this.checkGoals(t)},setTaskRating(t,e,a){if(!X(t))return;const i=j(t).tasks.find(r=>r.id===e);if(!i)return;const s=Math.max(0,Math.min(5,Number(a)||0));i.rating=s,k()},setTaskOrder(t,e){if(!X(t))return;const a=j(t),n=(Array.isArray(e)?e:[]).map(String).filter(Boolean);if(!n.length)return;const i=new Map(n.map((r,o)=>[r,o])),s=a.tasks.slice().sort((r,o)=>{const l=i.has(r.id)?i.get(r.id):Number.MAX_SAFE_INTEGER,u=i.has(o.id)?i.get(o.id):Number.MAX_SAFE_INTEGER;return l-u});a.tasks=s,k()},setHabitOrder(t){const e=(Array.isArray(t)?t:[]).map(String).filter(Boolean);e.length&&(c.settings.habitOrder=e.slice(0,300),k())},toggleTask(t,e){if(!X(t))return;const n=j(t).tasks.find(i=>i.id===e);n&&(n.done=!n.done,k(),this.checkGoals(t))},removeTask(t,e){if(!X(t))return;const a=j(t),n=a.tasks.find(s=>s.id===e);a.tasks=a.tasks.filter(s=>s.id!==e);const i=n&&n.sourcePinId?String(n.sourcePinId):"";i&&(Array.isArray(a.skippedPins)||(a.skippedPins=[]),a.skippedPins.includes(i)||a.skippedPins.push(i),a.skippedPins.length>100&&a.skippedPins.splice(0,a.skippedPins.length-100)),k()},forwardTask(t,e,a){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a||"")))return{ok:!1,reason:"Pick a valid date"};if(t===a)return{ok:!1,reason:"Already on that day"};if(!X(t))return{ok:!1,reason:"Source day is locked"};if(this.isLocked(a))return{ok:!1,reason:"Target day is locked"};const i=j(t).tasks.find(l=>l.id===e);if(!i)return{ok:!1,reason:"Task not found"};const s=j(a),r=String(i.title||"").trim().toLowerCase();if(s.tasks.some(l=>String(l.title||"").trim().toLowerCase()===r))return{ok:!1,reason:"That task is already on that day"};s.tasks.push({id:rt("t"),title:i.title,points:Number(i.points)||5,description:String(i.description||""),category:F(i.category),tags:N(i.tags),rating:0,done:!1,missed:!1,forwardedFrom:t,forwardedHabitId:String(i.forwardedHabitId||""),forwardedTo:[],image:Q(i.image)});const o=Array.isArray(i.forwardedTo)?i.forwardedTo:[];return o.includes(a)||o.push(a),i.forwardedTo=o.slice(0,50),k(),this.checkGoals(a),{ok:!0}},habitForwardedTo(t,e){const a=c.days[t];if(!a||!a.habitForwarded)return[];const n=a.habitForwarded[e];return Array.isArray(n)?n:[]},habitReplaceDays(t,e){const a=c.habits.find(i=>i.id===e),n=Ye(a,t);return{allowed:n.allowed,next:n.next,days:n.days.slice()}},replaceHabit(t,e,a){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a||"")))return{ok:!1,reason:"Pick a valid date"};if(String(a)===String(t))return{ok:!1,reason:"Already on that day"};const n=c.habits.find(r=>r.id===e);if(!n)return{ok:!1,reason:"Habit not found"};if(!dn(n))return{ok:!1,reason:"This habit is pinned forever — every day is already its day"};if(!X(t))return{ok:!1,reason:"That day is locked"};if(this.isLocked(a))return{ok:!1,reason:"That day is locked"};const i=Ye(n,t);if(!i.allowed)return{ok:!1,reason:"No replace days available for this habit"};if(!i.days.includes(a))return{ok:!1,reason:`Pick a day before ${i.next}`};const s=z(n.pin);return s.exceptDates.includes(t)||(s.exceptDates=[...s.exceptDates,t].sort()),s.customDates.includes(a)||(s.customDates=[...s.customDates,a].sort()),n.pin=s,k(),this.checkGoals(a),{ok:!0,from:t,to:a}},undoReplaceHabit(t,e,a){const n=c.habits.find(s=>s.id===t);if(!n)return{ok:!1,reason:"Habit not found"};const i=z(n.pin);return i.exceptDates=(i.exceptDates||[]).filter(s=>s!==e),i.customDates=(i.customDates||[]).filter(s=>s!==a),n.pin=i,k(),{ok:!0}},habitReplacedTo(t,e){const a=c.habits.find(n=>n.id===e);return a?ws(a,t):""},habitReplacedFrom(t,e){const a=c.habits.find(n=>n.id===e);return a?Ss(a,t):""},setNote(t,e){X(t)&&(j(t).note=e,k())},noteFor(t){const e=c.days[String(t||"")];return e?String(e.note||""):""},notedDays(t){const e=t?`${t}-`:"";return Object.keys(c.days).filter(a=>a.startsWith(e)&&String(c.days[a].note||"").trim()).sort()},addHabit(t,e,a={}){c.habits.push({id:rt("h"),name:t.trim(),description:String(a.description||"").trim().slice(0,2e3),points:Number(e)||10,icon:"star",category:F(a.category||"physically"),consciousPoints:Z(a.consciousPoints),upgradeHistory:a.upgrade!==void 0&&a.upgrade!==null&&a.upgrade!==""?pi({},a.upgrade,at(a.startFrom)||G()):Pt(a.upgradeHistory),pointsHistory:[],tags:N(a.tags),pin:z({mode:"forever"}),startFrom:at(a.startFrom)||G()}),k()},updateHabit(t,e,a){const n=c.habits.find(i=>i.id===t);n&&(e.name!=null&&(n.name=String(e.name).trim()||n.name),e.description!=null&&(n.description=String(e.description).trim().slice(0,2e3)),e.points!=null&&(n.pointsHistory=Xn(n,e.points,a)),e.category!=null&&(n.category=F(e.category)),e.consciousPoints!=null&&(n.consciousPoints=Z(e.consciousPoints)),e.upgrade!==void 0&&(n.upgradeHistory=pi(n,e.upgrade,a)),e.tags!=null&&(n.tags=N(e.tags)),k())},habitUpgradeEntry(t,e){const a=t&&typeof t=="object"?t:ra(t);return a?Qn(a,e):null},habitUpgrade(t,e){const a=this.habitUpgradeEntry(t,e);return a?a.value:null},habitPoints(t,e){const a=t&&typeof t=="object"?t:ra(t);return a?lt(a,e):0},updateTask(t,e,a){if(!X(t))return;const i=j(t).tasks.find(s=>s.id===e);if(i){if(a.title!=null&&(i.title=String(a.title).trim()||i.title),a.points!=null&&(i.points=Number(a.points)||i.points),a.description!=null&&(i.description=String(a.description).trim()),a.category!=null&&(i.category=F(a.category)),a.tags!=null&&(i.tags=N(a.tags)),a.image!==void 0&&(i.image=Q(a.image)),a.rating!=null&&(i.rating=Math.max(0,Math.min(5,Number(a.rating)||0))),i.sourcePinId){const s=c.pinnedTasks.find(r=>r.id===i.sourcePinId);s&&(s.title=i.title,s.points=i.points,s.description=i.description,s.category=i.category,a.tags!=null&&(s.tags=N(a.tags)),a.image!==void 0&&(s.image=Q(a.image)))}k()}},habitStreak(t,e){const a=ra(t);if(!a)return 0;let n=e,i=0;this.habitRating(n,t)===0&&(n=se(n));let s=0;for(;i<400;){if(i+=1,!Se(a,n)||!xe(a.pin,n)){n=se(n);continue}if(this.habitRating(n,t)>0){s+=1,n=se(n);continue}break}return s},categoryBreakdown(t){const e=this.getDay(t),a=this.getHabits(t);return ht().map(n=>{const i=a.filter(w=>F(w.category)===n.id),s=e.tasks.filter(w=>F(w.category)===n.id),r=i.reduce((w,D)=>{const S=this.habitRating(t,D.id);return w+Math.round(lt(D,t)*S/5)},0),o=c.settings.showConscious!==!1,l=o?i.reduce((w,D)=>w+(this.habitRating(t,D.id)>0?Z(D.consciousPoints):0),0):0,u=i.reduce((w,D)=>w+lt(D,t),0),g=o?i.reduce((w,D)=>w+Z(D.consciousPoints),0):0,v=s.reduce((w,D)=>w+(D.done?D.points:0),0),m=s.reduce((w,D)=>w+D.points,0),y=i.map(w=>this.habitRating(t,w.id)),A=y.length?Math.round(y.reduce((w,D)=>w+D,0)/y.length*10)/10:0;return{...n,habits:i,tasks:s,earned:r+l+v,max:u+g+m,habitAvg:A,consciousEarned:l,consciousMax:g,completed:i.filter(w=>this.habitRating(t,w.id)>0).length+s.filter(w=>w.done).length,total:i.length+s.length}})},removeHabit(t){const e=c.habits.find(a=>a.id===t);e&&ks(e),c.habits=c.habits.filter(a=>a.id!==t),k()},getArchivedHabits(){return(c.archivedHabits||[]).map(t=>({...t}))},deleteArchivedHabit(t){const e=(c.archivedHabits||[]).length;return c.archivedHabits=(c.archivedHabits||[]).filter(a=>a.id!==t),c.archivedHabits.length===e?{ok:!1,reason:"That habit is no longer archived"}:(k(),{ok:!0})},archiveTask(t,e){if(!X(t))return{ok:!1,reason:"Day is locked"};const a=j(t),n=a.tasks.find(s=>s.id===e);if(!n)return{ok:!1,reason:"Task not found"};c.archivedTasks||(c.archivedTasks=[]),c.archivedTasks.unshift(Xi(n,new Date().toISOString(),t)),c.archivedTasks.length>500&&(c.archivedTasks.length=500),a.tasks=a.tasks.filter(s=>s.id!==e);const i=n.sourcePinId?String(n.sourcePinId):"";return i&&(Array.isArray(a.skippedPins)||(a.skippedPins=[]),a.skippedPins.includes(i)||a.skippedPins.push(i)),k(),{ok:!0}},getArchivedTasks(){return(c.archivedTasks||[]).map(t=>({...t}))},restoreTask(t,e){const a=(c.archivedTasks||[]).findIndex(u=>u.id===t);if(a<0)return{ok:!1,reason:"That task is no longer archived"};const n=c.archivedTasks[a],i=e||G();yi(i);const s=j(i),r=String(n.title||"").trim().toLowerCase();if(s.tasks.some(u=>String(u.title||"").trim().toLowerCase()===r))return{ok:!1,reason:"That task is already on that day"};const l=/^\d{4}-\d{2}-\d{2}$/.test(String(n.originDate||""))?String(n.originDate):"";return s.tasks.push({id:rt("t"),title:n.title,points:Number(n.points)||5,description:String(n.description||""),category:F(n.category),tags:N(n.tags),rating:0,done:!1,missed:!1,forwardedFrom:l&&l!==i?l:"",forwardedHabitId:"",forwardedTo:[],image:Q(n.image),sourcePinId:String(n.sourcePinId||"")}),c.archivedTasks.splice(a,1),k(),{ok:!0,from:l,to:i}},deleteArchivedTask(t){const e=(c.archivedTasks||[]).length;return c.archivedTasks=(c.archivedTasks||[]).filter(a=>a.id!==t),c.archivedTasks.length===e?{ok:!1,reason:"That task is no longer archived"}:(k(),{ok:!0})},restoreHabit(t){const e=(c.archivedHabits||[]).findIndex(i=>i.id===t);if(e<0)return{ok:!1,reason:"That habit is no longer archived"};const a=c.archivedHabits[e];if(c.habits.some(i=>i.id===a.id))return c.archivedHabits.splice(e,1),k(),{ok:!0};const n={...a,description:String(a.description||"").slice(0,2e3),category:F(a.category),consciousPoints:Z(a.consciousPoints),upgradeHistory:Pt(a.upgradeHistory),pointsHistory:Et(a.pointsHistory),tags:N(a.tags),pin:z(a.pin),archivedAt:null};return c.habits.push(n),c.archivedHabits.splice(e,1),k(),{ok:!0,habit:{...n}}},pinHabit(t,e){const a=c.habits.find(n=>n.id===t);a&&(a.pin=z(e),k())},updatePinnedTaskDetails(t,e){const a=c.pinnedTasks.find(n=>n.id===t);if(a){if(e.title!=null&&(a.title=String(e.title).trim().slice(0,120)||a.title),e.points!=null){const n=Number(e.points);Number.isFinite(n)&&(a.points=Math.max(0,n))}e.description!=null&&(a.description=String(e.description).trim().slice(0,2e3)),e.category!=null&&(a.category=F(e.category)),e.tags!=null&&(a.tags=N(e.tags)),e.image!==void 0&&(a.image=Q(e.image)),da(t),k()}},unpinHabit(t){const e=c.habits.find(a=>a.id===t);e&&(e.pin=null,k())},pinTask(t,e,a){if(!X(t))return;const i=j(t).tasks.find(o=>o.id===e);if(!i)return;const s=i.sourcePinId?c.pinnedTasks.find(o=>o.id===i.sourcePinId):null;if(s){s.pin=z(a),da(s.id),He(),k();return}const r=rt("p");c.pinnedTasks.push({id:r,title:i.title,points:i.points,description:i.description||"",category:F(i.category),tags:N(i.tags),pin:z(a),startFrom:t,image:Q(i.image)}),i.sourcePinId=r,He(),k()},unpinTaskTemplate(t){c.pinnedTasks=c.pinnedTasks.filter(a=>a.id!==t);const e=String(t);Object.entries(c.days).forEach(([a,n])=>{if(!Array.isArray(n.tasks)||!n.tasks.length||Je(a))return;const i=n.tasks.length;n.tasks=n.tasks.filter(s=>String(s&&s.sourcePinId||"")!==e),n.tasks.length!==i&&(Array.isArray(n.skippedPins)||(n.skippedPins=[]),n.skippedPins=n.skippedPins.filter(s=>s!==e))}),k()},updatePinnedTask(t,e){const a=c.pinnedTasks.find(n=>n.id===t);a&&(a.pin=z(e),da(t),He(),k())},findHabit(t){return c.habits.find(e=>e.id===t)||null},findTask(t,e){return j(t).tasks.find(a=>a.id===e)||null},findPinnedTask(t){return c.pinnedTasks.find(e=>e.id===t)||null},getInstalledAt(){return String(c.installedAt||new Date().toISOString())},getProfile(){const t=ce(c.profile);return c.profile=t,JSON.parse(JSON.stringify(t))},setProfileField(t,e){return!Object.prototype.hasOwnProperty.call(ya,t)||c.profile.locked?!1:((!c.profile||typeof c.profile!="object")&&(c.profile=ce({})),c.profile[t]=String(e||"").slice(0,ya[t]),k(),!0)},setProfileLocked(t){(!c.profile||typeof c.profile!="object")&&(c.profile=ce({})),c.profile.locked=!!t,k()},isProfileLocked(){return!!(c.profile&&c.profile.locked)},profileGoalDurations(){return JSON.parse(JSON.stringify(re))},addWhoAmI(t){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=String(t||"").trim().slice(0,120);return e?(c.profile.whoAmI||[]).length>=50?{ok:!1,reason:"List is full (50)"}:(c.profile.whoAmI.push({id:I("w"),text:e}),k(),{ok:!0}):{ok:!1,reason:"Type something first"}},updateWhoAmI(t,e){if(c.profile.locked)return;const a=(c.profile.whoAmI||[]).find(i=>i.id===t);if(!a)return;const n=String(e||"").trim().slice(0,120);n?a.text=n:c.profile.whoAmI=c.profile.whoAmI.filter(i=>i.id!==t),k()},moveWhoAmI(t,e){if(c.profile.locked)return;const a=c.profile.whoAmI||[],n=a.findIndex(r=>r.id===t),i=n+e;if(n<0||i<0||i>=a.length)return;const[s]=a.splice(n,1);a.splice(i,0,s),k()},removeWhoAmI(t){c.profile.locked||(c.profile.whoAmI=(c.profile.whoAmI||[]).filter(e=>e.id!==t),k())},addLifeArea(t){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=String(t||"").trim().slice(0,60);if(!e)return{ok:!1,reason:"Name the life area"};if((c.profile.lifeAreas||[]).length>=20)return{ok:!1,reason:"Max 20 areas"};const a={id:I("a"),title:e,description:""};return c.profile.lifeAreas.push(a),k(),{ok:!0,id:a.id}},updateLifeArea(t,e={}){if(c.profile.locked)return;const a=(c.profile.lifeAreas||[]).find(n=>n.id===t);a&&(e.title!=null&&(a.title=String(e.title).trim().slice(0,60)||a.title),e.description!=null&&(a.description=String(e.description).slice(0,1e3)),k())},moveLifeArea(t,e){if(c.profile.locked)return;const a=c.profile.lifeAreas||[],n=a.findIndex(r=>r.id===t),i=n+e;if(n<0||i<0||i>=a.length)return;const[s]=a.splice(n,1);a.splice(i,0,s),k()},removeLifeArea(t){c.profile.locked||(c.profile.lifeAreas=(c.profile.lifeAreas||[]).filter(e=>e.id!==t),k())},addProfileGoal(t,e,a){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const n=String(t||"").trim().slice(0,200);if(!n)return{ok:!1,reason:"Write your goal first"};const i=va.includes(e)?e:"short",s=re[i],r=s.includes(a)?a:s[0];if((c.profile.pGoals||[]).length>=100)return{ok:!1,reason:"Too many goals (100)"};const o={id:I("g"),text:n,term:i,duration:r,createdAt:new Date().toISOString()};return c.profile.pGoals.push(o),k(),{ok:!0,id:o.id}},updateProfileGoal(t,e={}){if(c.profile.locked)return;const a=(c.profile.pGoals||[]).find(n=>n.id===t);if(a){if(e.text!=null&&(a.text=String(e.text).trim().slice(0,200)||a.text),e.term!=null&&va.includes(e.term)){a.term=e.term;const n=re[a.term];n.includes(a.duration)||(a.duration=n[0])}e.duration!=null&&re[a.term].includes(e.duration)&&(a.duration=e.duration),k()}},removeProfileGoal(t){c.profile.locked||(c.profile.pGoals=(c.profile.pGoals||[]).filter(e=>e.id!==t),k())},addQuote(t,e){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const a=String(t||"").trim().slice(0,500);if(!a)return{ok:!1,reason:"Write the quote first"};if((c.profile.quotes||[]).length>=200)return{ok:!1,reason:"Too many quotes (200)"};const n={id:I("q"),text:a,author:String(e||"").trim().slice(0,80),fav:!1,createdAt:new Date().toISOString()};return c.profile.quotes.push(n),k(),{ok:!0,id:n.id}},updateQuote(t,e={}){if(c.profile.locked)return;const a=(c.profile.quotes||[]).find(n=>n.id===t);a&&(e.text!=null&&(a.text=String(e.text).trim().slice(0,500)||a.text),e.author!=null&&(a.author=String(e.author).trim().slice(0,80)),k())},toggleQuoteFav(t){if(c.profile.locked)return;const e=(c.profile.quotes||[]).find(a=>a.id===t);e&&(e.fav=!e.fav,k())},removeQuote(t){c.profile.locked||(c.profile.quotes=(c.profile.quotes||[]).filter(e=>e.id!==t),k())},getCategories(){return ht().map(t=>({...t}))},getCustomCategories(){return Y.map(t=>({...t}))},addCategory(t){const e=String(t||"").trim().slice(0,30);if(!e)return{ok:!1,reason:"Type a category name"};if(ht().some(i=>i.label.toLowerCase()===e.toLowerCase()))return{ok:!1,reason:"That category already exists"};if(Y.length>=20)return{ok:!1,reason:"Too many categories (max 20 custom)"};let n=`c${Date.now().toString(36)}`;return ht().some(i=>i.id===n)&&(n=`c${Date.now().toString(36)}${Math.floor(Math.random()*99)}`),Y.push({id:n,label:e}),k(),{ok:!0,id:n}},renameCategory(t,e){const a=Y.find(s=>s.id===t);if(!a)return{ok:!1,reason:"Built-in categories can’t be renamed"};const n=String(e||"").trim().slice(0,30);return n?ht().some(s=>s.id!==t&&s.label.toLowerCase()===n.toLowerCase())?{ok:!1,reason:"That category already exists"}:(a.label=n,k(),{ok:!0}):{ok:!1,reason:"Type a category name"}},updateCategory(t,e={}){const a=Y.find(n=>n.id===t);if(!a){if(!$e.find(s=>s.id===t))return{ok:!1,reason:"Category not found"};const i={...ft[t]||{}};return e.color!==void 0&&(i.color=String(e.color).slice(0,20)),e.goals!==void 0&&(i.goals=String(e.goals).slice(0,1e3)),ft[t]=i,c.categoryOverrides=ft,k(),{ok:!0}}return e.color!==void 0&&(a.color=String(e.color).slice(0,20)),e.goals!==void 0&&(a.goals=String(e.goals).slice(0,1e3)),k(),{ok:!0}},deleteCategory(t){const e=Y.findIndex(a=>a.id===t);return e<0?{ok:!1,reason:"Built-in categories can’t be deleted"}:(Y.splice(e,1),c.habits.forEach(a=>{a.category===t&&(a.category="mentally")}),(c.archivedHabits||[]).forEach(a=>{a.category===t&&(a.category="mentally")}),c.pinnedTasks.forEach(a=>{a.category===t&&(a.category="mentally")}),Object.values(c.days).forEach(a=>{(a.tasks||[]).forEach(n=>{n.category===t&&(n.category="mentally")})}),k(),{ok:!0})},getAllTags(){const t=new Map,e=a=>{N(a).forEach(n=>{t.set(n,(t.get(n)||0)+1)})};return c.habits.forEach(a=>e(a.tags)),(c.archivedHabits||[]).forEach(a=>e(a.tags)),c.pinnedTasks.forEach(a=>e(a.tags)),Object.values(c.days).forEach(a=>{(a.tasks||[]).forEach(n=>e(n.tags))}),[...t.entries()].map(([a,n])=>({tag:a,count:n})).sort((a,n)=>n.count-a.count||a.tag.localeCompare(n.tag))},renameTag(t,e){const a=String(t||"").trim(),n=N(e)[0]||"";if(!a||!n)return{ok:!1,reason:"Type a tag name"};if(a.toLowerCase()===n.toLowerCase()){const r=o=>N((o||[]).map(l=>String(l).toLowerCase()===a.toLowerCase()?n:l));return c.habits.forEach(o=>{o.tags=r(o.tags)}),(c.archivedHabits||[]).forEach(o=>{o.tags=r(o.tags)}),c.pinnedTasks.forEach(o=>{o.tags=r(o.tags)}),Object.values(c.days).forEach(o=>{(o.tasks||[]).forEach(l=>{l.tags=r(l.tags)})}),k(),{ok:!0}}const i=this.getAllTags().some(r=>r.tag.toLowerCase()===n.toLowerCase()),s=r=>{const o=(r||[]).map(l=>String(l).toLowerCase()===a.toLowerCase()?n:l);return N(o)};return c.habits.forEach(r=>{r.tags=s(r.tags)}),(c.archivedHabits||[]).forEach(r=>{r.tags=s(r.tags)}),c.pinnedTasks.forEach(r=>{r.tags=s(r.tags)}),Object.values(c.days).forEach(r=>{(r.tasks||[]).forEach(o=>{o.tags=s(o.tags)})}),k(),{ok:!0,merged:i}},deleteTag(t){const e=String(t||"").trim().toLowerCase();if(!e)return{ok:!1,reason:"Pick a tag first"};const a=n=>(n||[]).filter(i=>String(i).toLowerCase()!==e);return c.habits.forEach(n=>{n.tags=a(n.tags)}),(c.archivedHabits||[]).forEach(n=>{n.tags=a(n.tags)}),c.pinnedTasks.forEach(n=>{n.tags=a(n.tags)}),Object.values(c.days).forEach(n=>{(n.tasks||[]).forEach(i=>{i.tags=a(i.tags)})}),k(),{ok:!0}},addTagToHabit(t,e){const a=c.habits.find(i=>i.id===t);if(!a)return{ok:!1,reason:"Pick a habit first"};const n=N(e)[0]||"";return n?(a.tags=N([...a.tags||[],n]),k(),{ok:!0}):{ok:!1,reason:"Type a tag name"}},categoryChart(t,e){const a=["week","month","year"].includes(t)?t:"week",n=`${a}|${e}|${sn}`;return oa.key===n?oa.value:xt(()=>this._buildCategoryChart(a,e,n))},_buildCategoryChart(t,e,a){const n=ht(),i=[];if(t==="year"){const g=String(e).slice(0,4);for(let v=0;v<12;v++){const m=String(v+1).padStart(2,"0"),y=new Date(Number(g),v+1,0).getDate();i.push({label:new Date(Number(g),v,1).toLocaleDateString(void 0,{month:"short"}),title:new Date(Number(g),v,1).toLocaleDateString(void 0,{month:"long",year:"numeric"}),keys:this.rangeKeys(`${g}-${m}-01`,`${g}-${m}-${String(y).padStart(2,"0")}`)})}}else{const[g,v]=this.resolveRange(t,e);this.rangeKeys(g,v).forEach(m=>{const y=new Date(`${m}T00:00:00`);i.push({label:t==="week"?y.toLocaleDateString(void 0,{weekday:"narrow"}):String(y.getDate()),title:m,keys:[m]})})}const s={},r={};n.forEach(g=>{s[g.id]=i.map(()=>0),r[g.id]=0}),i.forEach((g,v)=>{g.keys.forEach(m=>{this.categoryBreakdown(m).forEach(y=>{y.id in s||(s[y.id]=i.map(()=>0),r[y.id]=0),s[y.id][v]+=y.earned||0,r[y.id]+=y.earned||0})})});const o=i.map((g,v)=>n.reduce((m,y)=>m+(s[y.id]?s[y.id][v]:0),0)),l=Math.max(1,...o),u={kind:t,labels:i.map(g=>g.label),titles:i.map(g=>g.title),cats:n.map(g=>({...g})),perCat:s,totals:r,max:l,grandTotal:o.reduce((g,v)=>g+v,0)};return oa={key:a,value:u},u},getGoals(){return c.goals},getBadges(){return[...c.badges].sort((t,e)=>{const a=ci(e.tier)-ci(t.tier);return a!==0?a:String(e.earnedAt).localeCompare(String(t.earnedAt))})},topBadges(t=3){return this.getBadges().slice(0,t)},addGoal(t={}){const e=ba({...t,id:rt("g")});return c.goals.push(e),k(),this.checkGoals(G()),e},updateGoal(t,e={}){const a=c.goals.find(i=>i.id===t);if(!a)return;const n=ba({...a,...e,id:t});Object.assign(a,n),k(),this.checkGoals(G())},removeGoal(t){c.goals=c.goals.filter(e=>e.id!==t),k()},findGoal(t){return c.goals.find(e=>e.id===t)||null},taskListGoals(){return c.goals.filter(t=>t.kind==="task-list")},openTaskListGoals(){return c.goals.filter(t=>t.kind==="task-list"&&!t.locked)},undoneDayTasks(t=60){const e=[],a=new Set;return Object.keys(c.days).sort().reverse().forEach(n=>{(c.days[n]&&c.days[n].tasks||[]).forEach(s=>{if(!s||s.done)return;const r=String(s.title||"").trim();if(!r)return;const o=r.toLowerCase();if(a.has(o))return;a.add(o);const l=s.sourcePinId?c.pinnedTasks.find(u=>u.id===s.sourcePinId):null;e.push({title:r,category:s.category,points:Number(s.points)||0,date:n,pinned:!!l,pinMode:l&&l.pin?l.pin.mode:null})})}),e.slice(0,t)},goalAttachCandidates(){const t=new Set,e=s=>{const r=String(s&&s.title||"").trim();if(!r)return null;const o=r.toLowerCase();return t.has(o)?null:(t.add(o),s)},a=(c.archivedTasks||[]).map(s=>e({title:s.title,category:s.category,date:s.originDate||""})).filter(Boolean),n=this.undoneDayTasks(200).filter(s=>!s.pinned).map(s=>e(s)).filter(Boolean),i=(c.pinnedTasks||[]).filter(s=>s.pin&&(s.pin.mode==="until"||s.pin.mode==="custom")).map(s=>e({title:s.title,category:"",date:`${st(s.pin)} · +${Number(s.points)||0} pts`})).filter(Boolean);return{archived:a,unpinned:n,pinned:i}},addGoalItem(t,e,a){const n=c.goals.find(s=>s.id===t);if(!n||n.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(n.locked||n.terminated)return{ok:!1,reason:"This goal is locked — unlock it first"};const i=String(e||"").trim().slice(0,120);return i?n.tasks.length>=100?{ok:!1,reason:"Goal list is full (100 tasks)"}:(n.tasks.push({id:rt("gt"),title:i,done:!1,doneAt:null,date:/^\d{4}-\d{2}-\d{2}$/.test(String(a||""))?String(a):"",checked:[]}),k(),{ok:!0}):{ok:!1,reason:"Type a task first"}},setGoalItemDate(t,e,a){const n=c.goals.find(s=>s.id===t);if(!n||n.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(n.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const i=n.tasks.find(s=>s.id===e);return i?(i.date=/^\d{4}-\d{2}-\d{2}$/.test(String(a||""))?String(a):"",k(),{ok:!0,date:i.date}):{ok:!1,reason:"No such task in the goal"}},setGoalSortMode(t,e){const a=c.goals.find(n=>n.id===t);!a||a.kind!=="task-list"||(a.sortMode=["manual","title","date","open"].includes(e)?e:"manual",k())},addGoalItems(t,e){const a=c.goals.find(s=>s.id===t);if(!a||a.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(a.locked||a.terminated)return{ok:!1,reason:"This goal is locked — unlock it first"};const n=new Set(a.tasks.map(s=>s.title.toLowerCase())),i=[];return(Array.isArray(e)?e:[]).forEach(s=>{const r=String(s||"").trim().slice(0,120);if(!r)return;const o=r.toLowerCase();n.has(o)||a.tasks.length>=100||(n.add(o),a.tasks.push({id:rt("gt"),title:r,done:!1,doneAt:null}),i.push(r))}),k(),{ok:!0,added:i.length}},removeGoalItem(t,e){const a=c.goals.find(n=>n.id===t);return!a||a.kind!=="task-list"||a.locked?{ok:!1,reason:"Unlock the goal to edit its tasks"}:(a.tasks=a.tasks.filter(n=>n.id!==e),k(),{ok:!0})},goalTaskSchedule(t){return on(t)},goalTaskDone(t){const e=this.goalTaskSchedule(t);if(!e)return!!(t&&t.done);const a=t&&Array.isArray(t.checked)?t.checked:[];return e.slots.every(n=>a.includes(n.key))},_goalDoneCount(t){return(t.tasks||[]).filter(e=>this.goalTaskDone(e)).length},setGoalItemDone(t,e,a){const n=c.goals.find(u=>u.id===t);if(!n||n.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(n.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const i=n.tasks.find(u=>u.id===e);if(!i)return{ok:!1,reason:"No such task in the goal"};const s=this.goalTaskSchedule(i);if(s){if(a){const u=Array.isArray(i.checked)?i.checked:[];return{ok:!1,reason:`Tick every pinned day first: ${s.slots.filter(v=>!u.includes(v.key)).map(v=>v.label).join(", ")}`}}i.checked=[],i.done=!1,i.doneAt=null}else i.done=!!a,i.doneAt=a?new Date().toISOString():null;const r=this._refreshTaskListGoal(n),{awarded:o,revoked:l}=this.checkGoalsDetailed();return k(),{ok:!0,autoLocked:r,awarded:o,revoked:l}},setGoalItemSlot(t,e,a,n){const i=c.goals.find(v=>v.id===t);if(!i||i.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(i.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const s=i.tasks.find(v=>v.id===e);if(!s)return{ok:!1,reason:"No such task in the goal"};const r=this.goalTaskSchedule(s);if(!r)return{ok:!1,reason:"This task has no repeat schedule"};if(!r.slots.some(v=>v.key===a))return{ok:!1,reason:"Not a day of this task"};const o=new Set(Array.isArray(s.checked)?s.checked:[]);n?o.add(a):o.delete(a),s.checked=[...o],s.done=r.slots.every(v=>s.checked.includes(v.key)),s.doneAt=s.done?s.doneAt||new Date().toISOString():null;const l=this._refreshTaskListGoal(i),{awarded:u,revoked:g}=this.checkGoalsDetailed();return k(),{ok:!0,autoLocked:l,done:s.done,awarded:u,revoked:g}},setGoalLocked(t,e){const a=c.goals.find(n=>n.id===t);return!a||a.kind!=="task-list"?{ok:!1,reason:"No such goal"}:(e?(a.locked=!0,a.tasks.length>0&&a.tasks.every(i=>this.goalTaskDone(i))||(a.terminated=!0)):a.locked=!1,k(),{ok:!0})},_refreshTaskListGoal(t){return t.tasks.length>0&&t.tasks.every(a=>this.goalTaskDone(a))&&!t.locked?(t.locked=!0,!0):!1},removeBadge(t){c.badges=c.badges.filter(e=>e.id!==t),k()},perfectDaysCount(){return xt(()=>Object.keys(c.days).filter(t=>{const e=this.scoreFor(t);return e.max>0&&e.percent===100}).length)},taskStreak(t,e){let a=e,n=0;(r=>{const o=c.days[r];return!o||!Array.isArray(o.tasks)?!1:o.tasks.some(l=>l.sourcePinId===t&&l.done)})(a)||(a=se(a));let s=0;for(;n<400;){n+=1;const r=c.days[a];if(!r||!Array.isArray(r.tasks))break;if(r.tasks.some(o=>o.sourcePinId===t&&o.done)){s+=1,a=se(a);continue}break}return s},goalProgress(t,e){const a=e||G();if(t.kind==="habit-streak"){const i=this.habitStreak(t.targetId,a);return{current:i,target:t.targetDays,done:i>=t.targetDays}}if(t.kind==="task-streak"){const i=this.taskStreak(t.targetId,a);return{current:i,target:t.targetDays,done:i>=t.targetDays}}if(t.kind==="task-list"){const i=t.tasks||[],s=this._goalDoneCount(t);return{current:s,target:Math.max(i.length,1),done:i.length>0&&s===i.length}}const n=this.perfectDaysCount();return{current:n,target:t.targetDays,done:n>=t.targetDays}},checkGoalsDetailed(t){const e=t||G(),a=[],n=[];return c.goals.forEach(i=>{const s=this.goalProgress(i,e),r=c.badges.find(o=>o.goalId===i.id);if(s.done){if(r)return;const o={id:rt("b"),goalId:i.id,title:i.title,tier:i.tier,rewardTitle:i.rewardTitle,earnedAt:new Date().toISOString()};c.badges.push(o),a.push(o);return}r&&(c.badges=c.badges.filter(o=>o.goalId!==i.id),n.push(r))}),(a.length||n.length)&&k(),{awarded:a,revoked:n}},checkGoals(t){return this.checkGoalsDetailed(t).awarded},scoreFor(t){return xt(()=>this._scoreFor(t))},_scoreFor(t){const e=this.getDay(t),a=this.getHabits(t),n=this.isLocked(t),i=c.settings.showConscious!==!1,s=a.reduce((w,D)=>{const S=this.habitRating(t,D.id);return w+Math.round(lt(D,t)*S/5)},0),r=i?a.reduce((w,D)=>w+(this.habitRating(t,D.id)>0?Z(D.consciousPoints):0),0):0,o=e.tasks.reduce((w,D)=>w+(D.done?D.points:0),0),l=a.reduce((w,D)=>w+lt(D,t),0),u=i?a.reduce((w,D)=>w+Z(D.consciousPoints),0):0,g=e.tasks.reduce((w,D)=>w+D.points,0),v=s+r+o,m=l+u+g,y=a.filter(w=>e.habitMissed&&e.habitMissed[w.id]?!0:n&&this.habitRating(t,w.id)<=0).length,A=e.tasks.filter(w=>w.done?!1:w.missed===!0?!0:w.missed===!1?!1:n).length;return{earned:v,max:m,habitScore:s,consciousScore:r,maxConscious:u,taskScore:o,completedHabits:a.filter(w=>this.habitRating(t,w.id)>0).length,habitAvg:a.length?Math.round(a.reduce((w,D)=>w+this.habitRating(t,D.id),0)/a.length*10)/10:0,totalHabits:a.length,completedTasks:e.tasks.filter(w=>w.done).length,totalTasks:e.tasks.length,missedHabits:y,missedTasks:A,percent:m?Math.round(v/m*100):0,locked:n,submittedAt:e.submittedAt}},monthKeys(t){const e=String(t).slice(0,7);return Object.keys(c.days).filter(a=>a.startsWith(e)).sort()},rangeKeys(t,e){const a=[],n=new Date(`${t}T00:00:00`),i=new Date(`${e}T00:00:00`);let s=0;for(;n<=i&&s<732;)s+=1,a.push(G(n)),n.setDate(n.getDate()+1);return a},resolveRange(t,e){if(t==="day")return[e,e];if(t==="week"){const n=new Date(`${e}T00:00:00`),i=new Date(n);i.setDate(n.getDate()-(n.getDay()-this.getWeekStart()+7)%7);const s=new Date(i);return s.setDate(i.getDate()+6),[G(i),G(s)]}if(t==="month"){const[n,i]=e.split("-").map(Number),s=`${n}-${String(i).padStart(2,"0")}-01`,r=new Date(n,i,0).getDate(),o=`${n}-${String(i).padStart(2,"0")}-${String(r).padStart(2,"0")}`;return[s,o]}if(t==="year"){const n=e.slice(0,4);return[`${n}-01-01`,`${n}-12-31`]}const a=Object.keys(c.days).sort();return a.length?[a[0],a[a.length-1]>e?a[a.length-1]:e]:[e,e]},exportRows(t,e){return xt(()=>this._exportRows(t,e))},_exportRows(t,e){return this.rangeKeys(t,e).map(a=>{const n=this.getDay(a),i=this.getHabits(a),s=this.scoreFor(a),r=this.isLocked(a),o=(u,g)=>g>0?"done":r?"missed":"pending",l=u=>u.done?"done":r?"missed":"pending";return{date:a,earned:s.earned,max:s.max,percent:s.percent,habitScore:s.habitScore,consciousScore:s.consciousScore||0,taskScore:s.taskScore,locked:r,missedHabits:s.missedHabits||0,missedTasks:s.missedTasks||0,note:n.note||"",habits:i.map(u=>{const g=this.habitRating(a,u.id);return{name:u.name,description:String(u.description||""),category:kt(F(u.category)),tags:N(u.tags),points:lt(u,a),consciousPoints:this.consciousEnabled()?Z(u.consciousPoints):0,upgrade:this.habitUpgrade(u.id,a),upgradeType:(this.habitUpgradeEntry(u.id,a)||{}).type||null,rating:g,earned:Math.round(lt(u,a)*g/5)+(g>0&&this.consciousEnabled()?Z(u.consciousPoints):0),status:o(u.id,g)}}),tasks:n.tasks.map(u=>({title:u.title,category:kt(F(u.category)),tags:N(u.tags),points:u.points,rating:Math.max(0,Math.min(5,Number(u.rating)||0)),done:!!u.done,earned:u.done?u.points:0,status:u.forwardedFrom?`forwarded from ${u.forwardedFrom}`:l(u),forwardedFrom:u.forwardedFrom||"",forwardedTo:Array.isArray(u.forwardedTo)?u.forwardedTo:[],description:u.description||"",hasImage:!!u.image}))}})},history(t=14){return xt(()=>Object.keys(c.days).sort().reverse().slice(0,t).map(a=>({date:a,...this.scoreFor(a),note:c.days[a].note,locked:Mt(a),submittedAt:c.days[a].submittedAt})))},week(t){return xt(()=>{const e=new Date(t);return e.setDate(e.getDate()-(e.getDay()-this.getWeekStart()+7)%7),e.setHours(0,0,0,0),Array.from({length:7},(a,n)=>{const i=new Date(e);i.setDate(e.getDate()+n);const s=G(i),r=c.days[s];return{date:s,label:i.toLocaleDateString(void 0,{weekday:"short"}),dayOfMonth:i.getDate(),hasRecord:!!r,note:String(r&&r.note||""),locked:Mt(s),...this.scoreFor(s)}})})}};function ln(t){return t>=90?"Excellent":t>=75?"Great day":t>=50?"Keep going":t>0?"Started":"No score yet"}function _(t){return new Date(`${t}T00:00:00`).toLocaleDateString(void 0,{weekday:"long",month:"short",day:"numeric"})}function xs(t){return t?new Date(t).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):""}function Zt(t){return t>=5?"Excellent":t>=4?"Great":t>=3?"Good":t>=2?"Fair":t>=1?"Low":"Not rated"}const la=document.getElementById("app"),cn="daily-report-2026-12-18T09-38-26-mxsspnzj",$i=`v1.1 — Auto-update · Offline · Backup (${cn.slice(-8)})`;let b=d.todayKey(),H="today",T=null,$=null,O=!1,pt=!1;const Re=new Set,me=new Set,he=new Set,Dt=new Set,Ct=new Set,As=[{id:"identity",title:"Identity"},{id:"whoami",title:"Who I am"},{id:"lifeareas",title:"Life Areas"},{id:"visionvalues",title:"Vision & Values"},{id:"ideas",title:"Personal Ideas"},{id:"goals",title:"Goals"},{id:"quotes",title:"Quotes"}];let Rt=!1,Qe=!1,Vt=null,At=!1,Xe=!1,Aa=null,Tt="Idle.",it="week",dt="all",tt=0,Ze=null,J="month",Ke=null,W=[],yt=0,Ut=null;const Lt=new Set,Yt=new Map;let ue=!1,je="all",ut="short",Qt="1 Week";const le=new Set;let Ge=null;const Be=new Set,pe=new Set;let Ta=null,Wt=null;window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),Vt=t});window.addEventListener("appinstalled",()=>{Vt=null,h("Second Mind installed"),f()});const Ts=[["default","Default"],["points","Points"],["category","Category"],["tags","Tags"],["custom","Custom"]];function wi(t){const e=new Date(`${b}T00:00:00`);e.setDate(e.getDate()+t),b=d.todayKey(e)}let ca=d.todayKey();function Va(){const t=d.todayKey();if(t===ca)return!1;const e=ca;return ca=t,b===e&&(b=t),Ze=null,Ke=null,W=[],yt=0,tt=0,!0}function C(t){return{home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',profile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="9"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H8a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V8c.3.7.9 1.2 1.6 1.3H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1.7z"/></svg>',pin:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l-1 7 3 3v2H7v-2l3-3z" fill="currentColor" stroke="none"/><path d="M12 16v5"/></svg>',forward:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',swap:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/></svg>',undo:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/></svg>',habit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',archive:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18v4H3zM5 11v9h14v-9M9.5 15h5"/></svg>',trash:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',grip:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',cal:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',edit:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>',eye:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',manage:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h10M18 8h2M4 16h4M12 16h8"/><circle cx="16" cy="8" r="2"/><circle cx="10" cy="16" r="2"/></svg>',folder:'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg>',eyeoff:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a16.7 16.7 0 0 1-2.8 3.5M6.7 6.9A16.6 16.6 0 0 0 2 12s3.5 7 10 7a9.9 9.9 0 0 0 5.3-1.5"/></svg>'}[t]}function Ja(t,e,a){return`
    <div class="stars" data-habit="${t}">
      ${[1,2,3,4,5].map(n=>`
            <button type="button" class="star ${n<=e?"on":""}" data-action="rate-habit" data-id="${t}" data-rating="${n}" ${a?"disabled":""} aria-label="${n} star">★</button>
          `).join("")}
    </div>
  `}function Ya(t,e,a){return`
    <div class="stars stars-small" data-task="${t}">
      ${[1,2,3,4,5].map(n=>`
            <button type="button" class="star small ${n<=e?"on":""}" data-action="rate-task" data-id="${t}" data-rating="${n}" ${a?"disabled":""} aria-label="${n} star">★</button>
          `).join("")}
    </div>
  `}function Qa(t){const e=Number(t)||0;return e?`<span class="conscious-badge">🧠 +${e}</span>`:'<span class="item-meta">No conscious pts</span>'}function be(t,e){const a=d.habitUpgradeEntry(t,e);return a?a.type==="degree"?`<span class="upgrade-badge">🎯 ${p(a.value)}</span>`:`<span class="upgrade-badge">🎯 ${a.value}/day</span>`:""}const Ds=["mentally","psychology","physically","spiritually","socially"];function vt(t){const a=d.getCategories().find(s=>s.id===t),n=a&&a.color?a.color:q(t);return`<span class="cat-badge ${Ds.includes(t)?`cat-${t}`:"cat-custom"}" style="background:${n}22;color:${n};box-shadow:inset 0 0 0 1px ${n}55">${p(kt(t))}</span>`}function un(t){const e=t||document,a=e.querySelector(".upgrade-points-preview");if(!a)return;const n=e.querySelector('input[name="points"]'),i=e.querySelector('input[name="upgradePointsDelta"]'),s=e.querySelector('input[name="upgradeDirection"]'),r=Math.max(1,Math.min(100,Number(n?n.value:0)||0)),o=Math.max(0,Math.min(100,Number(i?i.value:0)||0)),l=s&&s.value==="degrade",u=Math.max(1,Math.min(100,l?r-o:r+o));a.textContent=`Points from ${_(b)}: ${r} → ${u}`}document.addEventListener("input",t=>{t.target&&t.target.name==="upgradePointsDelta"&&un(t.target.closest(".sheet")||document)});function Da(t){const e=String(t||"");if(!e)return"Deleted";const a=new Date(e);return Number.isNaN(a.getTime())?"Deleted":`Deleted ${a.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}`}const Si={mentally:"#5b8cff",psychology:"#a06bff",physically:"#22b07d",spiritually:"#e8a51c",socially:"#14b8a6"},xi=["#f472b6","#38bdf8","#fb923c","#a3e635","#facc15","#e879f9"];function q(t,e){const n=d.getCategories().find(i=>i.id===t);return n&&n.color?n.color:Si[t]?Si[t]:xi[(e??0)%xi.length]}function ot(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?`<div class="tag-row">${e.map(a=>`<span class="tag-chip">#${p(a)}</span>`).join("")}</div>`:""}function Xa(t){return!t||!t.image?"":`<button type="button" class="task-img-thumb" data-action="view-task-image" data-id="${t.id}" aria-label="View attached photo"><img src="${t.image}" alt="Task photo" loading="lazy" /></button>`}function pn(t){const e=String(t||"");if(!e.trim())return"";const a=e.split(`
`),n=/^\s*(?:•|-|[*])\s+(.*)$/,i=/^\s*\d+[.)]\s+(.*)$/;let s="",r=null;const o=()=>{r&&(s+=r==="ul"?"</ul>":"</ol>",r=null)};return a.forEach(l=>{const u=n.exec(l),g=!u&&i.exec(l);u?(r!=="ul"&&(o(),s+='<ul class="note-list">',r="ul"),s+=`<li>${p(u[1])||"&nbsp;"}</li>`):g?(r!=="ol"&&(o(),s+='<ol class="note-list">',r="ol"),s+=`<li>${p(g[1])||"&nbsp;"}</li>`):l.trim()?(o(),s+=`<p class="note-text">${p(l)}</p>`):(o(),s+='<p class="note-text">&nbsp;</p>')}),o(),s}function Cs(t){const e=pn(t);return e?`<div class="note" style="margin-top:10px">${e}</div>`:""}function ye(t){return String(t||"").split(`
`).map(e=>e.replace(/^\s*(?:•|-|\*|\d+[.)])\s*/,"").trim()).filter(Boolean)}function ve(t){return t.map(e=>`• ${e}`).join(`
`)}function Ai(t,e){const a=String(t||"").split(`
`).map(n=>n.replace(/^\s*(?:•|-|\*)\s+/,"").trim()).filter(Boolean);return a.length?`<ul class="note-list idea-list">${a.map((n,i)=>`
        <li>
          <span>${p(n)}</span>
          ${e?"":`<button class="idea-remove" data-action="remove-idea" data-index="${i}" title="Remove idea" aria-label="Remove idea">✕</button>`}
        </li>`).join("")}</ul>`:""}function gn(t,e,a){if(!t||t.disabled)return;const n=t.value||"",i=n.split(`
`),s=n.slice(0,t.selectionStart).split(`
`).length-1,r=n.slice(0,t.selectionEnd).split(`
`).length-1,o=t.selectionStart!==t.selectionEnd,l=o?s:0,u=o?r:i.length-1;if(e==="bullets"){const g=i.slice(l,u+1).every(v=>/^\s*(?:•|-|[*])\s+/.test(v)||!v.trim());for(let v=l;v<=u;v++)i[v].trim()&&(g?i[v]=i[v].replace(/^\s*(?:•|-|[*])\s+/,""):/^\s*(?:•|-|[*])\s+/.test(i[v])||(i[v]=`• ${i[v].replace(/^\s*/,"")}`))}else{const g=i.slice(l,u+1).every(m=>/^\s*\d+[.)]\s+/.test(m)||!m.trim());let v=1;for(let m=l;m<=u;m++){if(!i[m].trim())continue;const y=i[m].replace(/^\s*(?:\d+[.)]|•|-|[*])\s+/,"").replace(/^\s*/,"");i[m]=g?y:`${v}. ${y}`,v+=1}}t.value=i.join(`
`),a&&a(t.value);try{t.focus()}catch{}}function Ti(t){gn(document.getElementById("day-note"),t,e=>d.setNote(b,e))}function Di(t){gn(document.getElementById("profile-values"),t,e=>d.setProfileField("values",e))}function Ps(t){return new Promise(e=>{if(!t||!String(t.type||"").startsWith("image/"))return e(null);const a=URL.createObjectURL(t),n=new Image,i=()=>{try{URL.revokeObjectURL(a)}catch{}},s=(r,o)=>new Promise(l=>{let u=n.naturalWidth||0,g=n.naturalHeight||0;if(!u||!g)return l(null);const v=Math.min(1,r/Math.max(u,g));u=Math.max(1,Math.round(u*v)),g=Math.max(1,Math.round(g*v));const m=document.createElement("canvas");m.width=u,m.height=g;try{m.getContext("2d").drawImage(n,0,0,u,g),l(m.toDataURL("image/jpeg",o))}catch{l(null)}});n.onload=async()=>{try{let r=await s(900,.72);r&&r.length>Le&&(r=await s(600,.62)),r&&r.length>Le&&(r=await s(400,.55)),i(),e(r&&r.length<=Le?r:null)}catch{i(),e(null)}},n.onerror=()=>{i(),e(null)},n.src=a})}function Ci(t,e){return`
    <select class="sort-select" data-sort-kind="${t}" aria-label="Sort ${t}">
      ${Ts.map(([a,n])=>`<option value="${a}" ${e===a?"selected":""}>${n}</option>`).join("")}
    </select>
  `}function Es(t){const e=d.getBadges(),a=d.topBadges(3),n=t.max>0&&t.percent===100,i=Qe?e:a;return`
    <section class="section rewards-section">
      <div class="section-head">
        <h2>Rewards</h2>
        ${e.length>3?`<button class="ghost-btn compact" data-action="toggle-badges">${Qe?"Show less":`More (${e.length}) ›`}</button>`:""}
      </div>
      ${n?`
        <div class="trophy-card">
          <div class="trophy-cup">🏆</div>
          <div>
            <div class="item-title">Gold Cup — Perfect day!</div>
            <div class="item-meta">100% of points on ${_(b)}</div>
          </div>
        </div>
      `:""}
      ${e.length?`
        <div class="rewards-grid">
          ${i.map(s=>`
            <article class="reward-card tier-${s.tier}">
              <div class="reward-medal">${We(s.tier)}</div>
              <div>
                <div class="item-title">${p(s.rewardTitle||s.title)}</div>
                <div class="item-meta">${p(s.title)} · ${Qi(s.tier)} · ${_((s.earnedAt||"").slice(0,10))}</div>
              </div>
            </article>
          `).join("")}
        </div>
      `:'<div class="empty">No rewards yet. Set a goal in Settings → Goals &amp; Rewards.</div>'}
    </section>
  `}function ke(t){return`<span class="streak-badge">${t} day streak</span>`}function Za(t){return t?`<span class="forward-badge from">↩ Forwarded from ${p(t)}</span>`:""}function Kt(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?`<span class="forward-badge to">↪ Forwarded to ${p(e[e.length-1])}</span>`:""}function Ka(t){return t?`<span class="forward-badge replace from">⇄ Replaced from ${p(t)}</span>`:""}function Ms(t){const e=d.getAllHabits().map(a=>({habit:a,to:d.habitReplacedTo(b,a.id)})).filter(a=>a.to);return e.length?`
    <div class="replaced-away">
      ${e.map(({habit:a,to:n})=>`
        <button type="button" class="forward-badge replace undo" data-action="undo-replace-habit" data-id="${a.id}" data-from="${b}" data-to="${n}" ${t?"disabled":""} title="${t?"Unlock the day to undo this":`Put ${p(a.name)} back on ${p(b)}`}">
          ⇄ ${p(a.name)} → ${p(n)}
        </button>`).join("")}
    </div>
  `:""}function ti(t,e){if(e)return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" disabled title="Unlock the day to replace it">${C("swap")}</button>`;const a=d.habitReplaceDays(b,t);if(!a.allowed){const n=d.findHabit(t),i=n&&n.pin&&n.pin.mode==="forever"?"Pinned forever — no replace option":"No replace days before its next due day";return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" disabled title="${i}">${C("swap")}</button>`}return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" title="Replace this day with one of the ${a.days.length} day${a.days.length===1?"":"s"} before ${a.next}">${C("swap")}</button>`}function Ls(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()+1),d.todayKey(e)}function fn(){return`<button type="button" class="ghost-btn compact edit-toggle-btn ${O?"on":""}" data-action="toggle-edit" title="${O?"Done editing":"Edit Mode"}" aria-label="${O?"Done editing":"Edit Mode"}" aria-pressed="${O?"true":"false"}">${C("edit")}</button>`}function Ns(t){return t?'<span class="lock-badge">Locked</span>':'<span class="open-badge">Open</span>'}function Hs(){d.checkGoals(b);const t=d.getDay(b),e=d.getSettings(),a=e.showConscious!==!1,n=d.getHabits(b),i=d.getTasks(b),s=d.scoreFor(b),r=ln(s.percent),o=b===d.todayKey(),l=d.isLocked(b),u=d.getSectionCollapsed("habit"),g=d.getSectionCollapsed("task"),v=d.getManageGroups().filter(x=>x.kind==="habit"),m=d.getManageGroups().filter(x=>x.kind==="pinnedTask"),y=new Set(v.flatMap(x=>x.ids)),A=n.filter(x=>!y.has(x.id)),w=new Set(m.flatMap(x=>x.ids)),D=i.filter(x=>!x.sourcePinId||!w.has(x.sourcePinId)),S=new Date(`${b}T00:00:00`).toLocaleDateString(void 0,{weekday:"long"}),P=new Date(`${b}T00:00:00`).toLocaleDateString(void 0,{month:"short",day:"numeric"});return`
    <div class="topbar">
      <div>
        <p class="kicker">${o?"Today":"Daily report"} · <span class="day-pill">${S}</span></p>
        <h1>${P}</h1>
      </div>
      <div class="date-nav">
        <button class="icon-btn" data-action="prev-day" aria-label="Previous day">‹</button>
        <button class="icon-btn" data-action="open-day-cal" aria-label="Jump to a day" title="Jump to a day">${C("cal")}</button>
        <button class="icon-btn" data-action="next-day" aria-label="Next day">›</button>
      </div>
    </div>

    ${o?"":`<div class="go-today-row"><button type="button" class="ghost-btn compact" data-action="go-today">Go to today</button><button type="button" class="ghost-btn compact" data-action="open-day-cal">Go to day ${C("cal")}</button></div>`}
    <section class="score-hero ${l?"is-locked":""}">
      <div class="score-row">
        <div>
          <div class="score-value">${s.earned}</div>
          <div class="score-unit">of ${s.max||0} points</div>
        </div>
        <div class="hero-side">
          ${Ns(l)}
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
        ${l?`Submitted${t.submittedAt?` at ${xs(t.submittedAt)}`:""}.${(s.missedHabits||0)+(s.missedTasks||0)>0?` ${(s.missedHabits||0)+(s.missedTasks||0)} missed (${s.missedHabits||0} habits, ${s.missedTasks||0} tasks) — unchecked items count as missed.`:" Nothing missed — all done."} Unlock in Settings to edit.`:`Auto-locks at ${e.lockTime}. Submit when the day is done. Unchecked items will count as missed once locked.`}
      </p>
      ${l?'<button class="ghost-btn full" data-action="goto-settings">Unlock in Settings</button>':'<button class="primary-btn full" data-action="submit-day">Submit and lock report</button>'}
      <div class="export-row">
        <span class="muted">Export:</span>
        <button class="ghost-btn compact" data-action="open-export">Excel / JSON / PDF</button>
      </div>
    </section>

    ${Es(s)}

    <div class="home-edit-row">${fn()}</div>

    <section class="section ${u?"is-collapsed":""}">
      <div class="section-head">
        <div class="section-title">
          <button type="button" class="section-toggle" data-action="toggle-home-section" data-id="habit" aria-expanded="${u?"false":"true"}" title="${u?"Expand habits":"Collapse habits"}">${u?"▸":"▾"}</button>
          <h2>Habits</h2>
        </div>
        <div class="head-actions">
          ${Ci("habit",e.habitSort||"default")}
          <button class="ghost-btn compact view-toggle" data-action="toggle-home-view" data-id="habit" title="Show titles only or full details for habits">${C("eye")} ${d.getHomeView("habit")==="full"?"Full":"Titles"}</button>
          <span class="points">+${s.habitScore}${a&&s.consciousScore?` +${s.consciousScore}🧠`:""} pts</span>
        </div>
      </div>
      ${u?"":`
      ${["default","custom"].includes(e.habitSort||"default")&&n.length>1?'<p class="muted tight">Hold the grip button on a card, then drag it to a new spot.</p>':""}
      <div class="list">
        ${n.length?A.map(x=>{const $t=d.habitRating(b,x.id),ie=$t>0,wt=!ie&&l,Bt=d.habitStreak(x.id,b),_t=a&&Number(x.consciousPoints)||0,mt=d.getHomeView("habit"),St=mt==="full"||pe.has(`habit:${x.id}`),$n=St||O;return`
                    <article class="item-card ${ie?"done":""} ${wt?"missed":""} ${l?"is-locked":""} ${St?"":"is-compact"}" style="border-left:3px solid ${q(x.category)}" data-sortable="habit" data-id="${x.id}">
                      <button class="check" data-action="toggle-habit" data-id="${x.id}" ${l?"disabled":""}>✓</button>
                      <div class="item-body">
                        ${mt==="compact"?`<button type="button" class="item-title-btn" data-action="toggle-home-card" data-id="habit:${x.id}" aria-expanded="${St?"true":"false"}" title="${St?"Hide details":"Show details"}">
                                <span class="item-title">${p(x.name)} ${wt?'<span class="missed-badge">Missed</span>':""}</span>
                                <span class="home-card-chev" aria-hidden="true">${St?"▾":"▸"}</span>
                              </button>`:`<div class="item-title">${p(x.name)} ${wt?'<span class="missed-badge">Missed</span>':""}</div>`}
                        ${St?`
                          <div class="item-meta">${vt(x.category)} ${x.pin?st(x.pin):"Not pinned"} · ${$t?`${$t}/5 ${Zt($t)}`:l?"Missed":"Not rated"} ${be(x,b)}</div>
                          ${x.description?`<p class="item-desc">${p(x.description)}</p>`:""}
                          ${a?`<div class="item-meta">${ke(Bt)} ${Qa(_t)}</div>`:`<div class="item-meta">${ke(Bt)}</div>`}
                          ${Kt(d.habitForwardedTo(b,x.id))}
                          ${Ka(d.habitReplacedFrom(b,x.id))}
                          ${ot(x.tags)}
                          ${Ja(x.id,$t,l)}
                        `:`${be(x,b)}`}
                      </div>
                      <div class="item-side">
                        <div class="points">+${d.habitPoints(x,b)}${_t?` +${_t}🧠`:""}</div>
                      </div>
                      ${$n?`
                      <div class="item-actions">
                        <button class="drag-handle" aria-label="Hold and drag to reorder" title="Hold and drag to reorder" ${l?"disabled":""}>${C("grip")}</button>
                        <div class="mini-actions">
                          ${O?`<button class="mini-btn" data-action="open-upgrade-habit" data-id="${x.id}" ${l?"disabled":""} title="Upgrade or Degrade" aria-label="Upgrade or Degrade ${p(x.name)}">▲</button>`:""}
                          ${O?`<button class="mini-btn on" data-action="open-edit-habit" data-id="${x.id}" ${l?"disabled":""}>Edit</button>`:""}
                          ${ti(x.id,l)}
                          <button class="mini-btn ${x.pin?"on":""}" data-action="open-pin-habit" data-id="${x.id}" ${l?"disabled":""} title="Pin habit">${C("pin")}</button>
                          <button class="mini-btn" data-action="archive-habit" data-id="${x.id}" ${l?"disabled":""} title="Archive habit" aria-label="Archive habit">${C("archive")}</button>
                        </div>
                      </div>
                        `:""}
                    </article>
                  `}).join("")+Pi(v):'<div class="empty">No habits for this day. Tap + to add one.</div>'}
      </div>
      ${Ms(l)}
      `}
    </section>

    <section class="section ${g?"is-collapsed":""}">
      <div class="section-head">
        <div class="section-title">
          <button type="button" class="section-toggle" data-action="toggle-home-section" data-id="task" aria-expanded="${g?"false":"true"}" title="${g?"Expand tasks":"Collapse tasks"}">${g?"▸":"▾"}</button>
          <h2>Tasks</h2>
        </div>
        <div class="head-actions">
          ${Ci("task",e.taskSort||"default")}
          <button class="ghost-btn compact view-toggle" data-action="toggle-home-view" data-id="task" title="Show titles only or full details for tasks">${C("eye")} ${d.getHomeView("task")==="full"?"Full":"Titles"}</button>
          <span class="points">+${s.taskScore} pts</span>
        </div>
      </div>
      ${g?"":`
      ${["default","custom"].includes(e.taskSort||"default")&&i.length>1?'<p class="muted tight">Hold the grip button on a card, then drag it to a new spot.</p>':""}
      <div class="list">
        ${i.length?D.map(x=>{const $t=!!x.sourcePinId,ie=$t?d.findPinnedTask(x.sourcePinId):null,wt=Math.max(0,Math.min(5,Number(x.rating)||0)),Bt=!x.done&&l,_t=d.getHomeView("task"),mt=_t==="full"||pe.has(`task:${x.id}`),St=mt||O;return`
                    <article class="item-card ${x.done?"done":""} ${Bt?"missed":""} ${l?"is-locked":""} ${mt?"":"is-compact"}" style="border-left:3px solid ${q(x.category)}" data-sortable="task" data-id="${x.id}">
                      <button class="check" data-action="toggle-task" data-id="${x.id}" ${l?"disabled":""}>✓</button>
                      <div class="item-body">
                        ${_t==="compact"?`<button type="button" class="item-title-btn" data-action="toggle-home-card" data-id="task:${x.id}" aria-expanded="${mt?"true":"false"}" title="${mt?"Hide details":"Show details"}">
                                <span class="item-title">${p(x.title)} ${Bt?'<span class="missed-badge">Missed</span>':""}</span>
                                <span class="home-card-chev" aria-hidden="true">${mt?"▾":"▸"}</span>
                              </button>`:`<div class="item-title">${p(x.title)} ${Bt?'<span class="missed-badge">Missed</span>':""}</div>`}
                        ${mt?`
                          <div class="item-meta">${vt(x.category)} ${ie?st(ie.pin):"One-time task"} · ${x.done?"Done":l?"Missed":"Pending"} · ${wt?`${wt}/5 ${Zt(wt)}`:"No rating"}</div>
                          ${x.description?`<p class="item-desc">${p(x.description)}</p>`:""}
                          ${Za(x.forwardedFrom)}
                          ${Kt(x.forwardedTo)}
                          ${ot(x.tags)}
                          ${x.image?'<span class="task-img-badge">📷 Photo attached</span>':""}
                          ${Xa(x)}
                          ${Ya(x.id,wt,l)}
                        `:""}
                      </div>
                      <div class="item-side">
                        <div class="points">+${x.points}</div>
                      </div>
                      ${St?`
                      <div class="item-actions">
                        <button class="drag-handle" aria-label="Hold and drag to reorder" title="Hold and drag to reorder" ${l?"disabled":""}>${C("grip")}</button>
                        <div class="mini-actions">
                          ${O?`<button class="mini-btn on" data-action="open-edit-task" data-id="${x.id}" ${l?"disabled":""}>Edit</button>`:""}
                          <button class="mini-btn" data-action="open-forward-task" data-id="${x.id}" ${l?"disabled":""} title="Forward task to another day">${C("forward")}</button>
                          <button class="mini-btn ${$t?"on":""}" data-action="open-pin-task" data-id="${x.id}" ${l?"disabled":""} title="Pin task">${C("pin")}</button>
                          <button class="mini-btn" data-action="archive-task" data-id="${x.id}" ${l?"disabled":""} title="Archive task" aria-label="Archive task">${C("archive")}</button>
                          ${O?`<button class="mini-btn danger" data-action="remove-task" data-id="${x.id}" ${l?"disabled":""} title="Delete task" aria-label="Delete task">${C("trash")}</button>`:""}
                        </div>
                      </div>
                          `:""}
                    </article>
                  `}).join("")+Pi(m):'<div class="empty">No tasks yet. Tap + to add one.</div>'}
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
      <textarea id="day-note" placeholder="How did today go? Tip: use • Bullets for lists." ${l?"disabled":""}>${p(t.note)}</textarea>
    </section>

    ${Is()}
  `}function Is(){const t=d.getArchivedHabits(),e=d.getArchivedTasks(),a=t.length+e.length,n=[...e.map(i=>`
      <article class="manage-card archived" style="border-left:4px solid ${q(i.category)}">
        <div class="section-head">
          <div>
            <div class="item-title">${p(i.title)} <span class="archive-kind">Task</span></div>
            <div class="item-meta">${vt(i.category)} · +${i.points} pts${i.fromDate?` · from ${p(i.fromDate)}`:""}${i.originDate&&i.originDate!==i.fromDate?` · created ${p(i.originDate)}`:""} · ${Da(i.archivedAt)}</div>
            ${i.description?`<p class="item-desc">${p(i.description)}</p>`:""}
            ${ot(i.tags)}
          </div>
          <div class="mini-actions">
            <button class="mini-btn on" data-action="restore-task" data-id="${i.id}" title="Restore task to the selected day" aria-label="Restore task">${C("undo")}</button>
            ${O?`<button class="mini-btn danger" data-action="delete-archived-task" data-id="${i.id}" title="Delete permanently" aria-label="Delete permanently">${C("trash")}</button>`:""}
          </div>
        </div>
      </article>
    `),...t.map(i=>`
      <article class="manage-card archived" style="border-left:4px solid ${q(i.category)}">
        <div class="section-head">
          <div>
            <div class="item-title">${p(i.name)} <span class="archive-kind">Habit</span></div>
            <div class="item-meta">${vt(i.category)} · +${d.habitPoints(i,(i.archivedAt||"").slice(0,10))} pts${i.pin?` · ${st(i.pin)}`:" · Pin ended"} · ${Da(i.archivedAt)}</div>
            ${i.description?`<p class="item-desc">${p(i.description)}</p>`:""}
            ${ot(i.tags)}
          </div>
          <div class="mini-actions">
            <button class="mini-btn on" data-action="restore-habit" data-id="${i.id}" title="Restore habit" aria-label="Restore habit">${C("undo")}</button>
            <button class="mini-btn danger" data-action="delete-archived-habit" data-id="${i.id}" title="Delete permanently" aria-label="Delete permanently">${C("trash")}</button>
          </div>
        </div>
      </article>
    `)];return`
    <section class="section archive-section">
      <button type="button" class="archive-head" data-action="toggle-archive" aria-expanded="${Rt}">
        <span class="archive-title">${C("archive")} Archive</span>
        <span class="archive-count">${a}</span>
        <span class="archive-chevron" aria-hidden="true">${Rt?"▾":"▸"}</span>
      </button>
      ${Rt?`<div class="archive-list">${a?n.join(""):'<div class="empty">Nothing archived yet. Use the archive button on a habit or task to set it aside here.</div>'}</div>`:""}
    </section>
  `}function _e(t){return t==="short"?"#short":t==="medium"?"#medium":"#long"}function mn(){return[...d.getProfileLayout().order,...As.map(a=>a.id),...d.getProfileCustomSections().map(a=>a.id)].filter((a,n,i)=>i.indexOf(a)===n)}function Fs(t){const e=d.isProfileLocked(),a=e?"disabled":"",n=`<div class="section-head"><div><h2>${p(t.title)}</h2></div><div class="mini-actions">${e?"":`<button type="button" class="mini-btn danger" data-action="remove-profile-section" data-id="${t.id}" title="Remove section" aria-label="Remove section">×</button>`}</div></div>`;return t.type==="list"?`<section class="manage-card custom-profile-sec" data-profile-sec="${t.id}">${n}
      <div class="habit-manage">
        ${(t.entries||[]).length?t.entries.map(i=>`<div class="custom-entry-row"><input data-custom-entry="${t.id}:${i.id}" maxlength="120" value="${p(i.text)}" ${a} aria-label="Entry" />${e?"":`<button type="button" class="mini-btn danger" data-action="remove-custom-entry" data-sec="${t.id}" data-id="${i.id}" aria-label="Remove entry">×</button>`}</div>`).join(""):'<div class="empty">No entries yet.</div>'}
      </div>
      ${e?"":`<div class="custom-entry-row"><input id="custom-entry-${t.id}" maxlength="120" placeholder="New entry..." aria-label="New entry" /><button type="button" class="primary-btn compact-btn" data-action="add-custom-entry" data-sec="${t.id}">Add</button></div>`}
    </section>`:t.type==="cards"?`<section class="manage-card custom-profile-sec" data-profile-sec="${t.id}">${n}
      <div class="habit-manage">
        ${(t.cards||[]).length?t.cards.map(i=>`<article class="manage-card custom-card-row-card"><div class="section-head"><span class="item-title">Card</span><div class="mini-actions">${e?"":`<button type="button" class="mini-btn danger" data-action="remove-custom-card" data-sec="${t.id}" data-id="${i.id}" aria-label="Remove card">×</button>`}</div></div><label>Title<input data-custom-card-title="${t.id}:${i.id}" maxlength="60" value="${p(i.title)}" ${a} /></label><label>Description<textarea data-custom-card-desc="${t.id}:${i.id}" maxlength="1000" ${a} placeholder="What is this about?">${p(i.description)}</textarea></label></article>`).join(""):'<div class="empty">No cards yet.</div>'}
      </div>
      ${e?"":`<button type="button" class="ghost-btn compact" style="margin-top:10px" data-action="add-custom-card" data-sec="${t.id}">Add card</button>`}
    </section>`:`<section class="manage-card custom-profile-sec" data-profile-sec="${t.id}">${n}
    <label>Text<textarea data-custom-sec-text="${t.id}" maxlength="2000" ${a} placeholder="Write here...">${p(t.text||"")}</textarea></label>
  </section>`}function Os(t,e,a){return d.isProfileLocked()?"":`<section class="manage-card profile-customize-panel">
    <div class="section-head"><div><h2>Customize sections</h2><p class="item-meta">Reorder, hide or collapse profile sections — saved on this device.</p></div><button type="button" class="ghost-btn compact" data-action="reset-profile-layout">Reset</button></div>
    ${t.map((i,s)=>{const r=e.get(i);if(!r)return"";const o=a.hidden.includes(i),l=a.collapsed.includes(i);return`<div class="profile-sec-row">
      <span class="item-title">${p(r.title)}${o?' <span class="gstatus gstatus-term">Hidden</span>':""}${l?' <span class="gstatus gstatus-locked">Collapsed</span>':""}</span>
      <span class="mini-actions">
        <button type="button" class="mini-btn" data-action="profile-sec-move" data-id="${i}" data-dir="-1" ${s===0?"disabled":""} title="Move up" aria-label="Move ${p(r.title)} up">↑</button>
        <button type="button" class="mini-btn" data-action="profile-sec-move" data-id="${i}" data-dir="1" ${s===t.length-1?"disabled":""} title="Move down" aria-label="Move ${p(r.title)} down">↓</button>
        <button type="button" class="mini-btn ${o?"on":""}" data-action="profile-sec-toggle-hidden" data-id="${i}">${o?"Show":"Hide"}</button>
        <button type="button" class="mini-btn ${l?"on":""}" data-action="profile-sec-toggle-collapsed" data-id="${i}">${l?"Expand":"Collapse"}</button>
      </span>
    </div>`}).join("")}
    <div class="profile-sec-add">
      <input id="new-profile-section-title" maxlength="60" placeholder="New section title..." aria-label="New section title" />
      <select id="new-profile-section-type" aria-label="Section type">
        <option value="text">Text</option>
        <option value="list">List</option>
        <option value="cards">Cards</option>
      </select>
      <button type="button" class="primary-btn compact-btn" data-action="add-profile-section">Add section</button>
    </div>
  </section>`}function Rs(t){const e=d.getProfileLayout(),a=new Map(t.map(r=>[r.id,r]));d.getProfileCustomSections().forEach(r=>{a.set(r.id,{id:r.id,title:r.title,html:Fs(r)})});const n=mn().filter(r=>a.has(r)),i=d.isProfileLocked(),s=n.filter(r=>!e.hidden.includes(r)).map(r=>{const o=a.get(r);return e.collapsed.includes(r)?`<section class="manage-card profile-sec-collapsed" data-profile-sec="${r}"><div class="section-head"><div><h2>${p(o.title)}</h2><p class="item-meta">Collapsed</p></div>${i?"":`<button type="button" class="ghost-btn compact" data-action="profile-sec-toggle-collapsed" data-id="${r}">Expand</button>`}</div></section>`:o.html}).join("");return Os(n,a,e)+s}function Ca(t,e){let a=0,n=0;if(t.kind==="habit"){const i=new Set(d.getHabits(e).map(s=>s.id));t.ids.filter(s=>i.has(s)).forEach(s=>{a+=1,d.habitRating(e,s)>0&&(n+=1)})}else{const i=new Set(t.ids),s=d.getTasks(e).filter(r=>r.sourcePinId&&i.has(r.sourcePinId));a=s.length,n=s.filter(r=>r.done).length}return{done:n,total:a,percent:a?Math.round(n/a*100):0}}function Pi(t){if(!t.length)return"";const e=d.isLocked(b),a=d.getSettings().showConscious!==!1,n=new Set(d.getHabits(b).map(o=>o.id)),i=d.getTasks(b),s=o=>{const l=d.habitRating(b,o.id),u=l>0,g=!u&&e,v=d.habitStreak(o.id,b),m=a&&Number(o.consciousPoints)||0,y=u?m:0;return`<article class="item-card ${u?"done":""} ${g?"missed":""} ${e?"is-locked":""}" style="border-left:3px solid ${q(o.category)}">
      <button type="button" class="check" data-action="toggle-habit" data-id="${o.id}" ${e?"disabled":""} aria-label="Toggle ${p(o.name)}">✓</button>
      <div class="item-body">
        <div class="item-title">${p(o.name)} ${g?'<span class="missed-badge">Missed</span>':""}</div>
        <div class="item-meta">${vt(o.category)} ${o.pin?st(o.pin):"Not pinned"} · ${l?`${l}/5 ${Zt(l)}`:e?"Missed":"Not rated"} ${be(o,b)}</div>
        ${o.description?`<p class="item-desc">${p(o.description)}</p>`:""}
        <div class="item-meta">${ke(v)}${a?` ${Qa(m)}`:""}</div>
        ${Kt(d.habitForwardedTo(b,o.id))}
        ${Ka(d.habitReplacedFrom(b,o.id))}
        ${ot(o.tags)}
        ${Ja(o.id,l,e)}
      </div>
      <div class="item-side">
        <div class="points">+${d.habitPoints(o,b)}${m?` +${m}🧠`:""}</div>
        <div class="item-meta">${Math.round(d.habitPoints(o,b)*l/5)+y} earned</div>
      </div>
      <div class="item-actions">
        <div class="mini-actions">
          ${O?`<button type="button" class="mini-btn" data-action="open-upgrade-habit" data-id="${o.id}" ${e?"disabled":""} title="Upgrade or Degrade" aria-label="Upgrade or Degrade ${p(o.name)}">▲</button>`:""}
          ${O?`<button type="button" class="mini-btn on" data-action="open-edit-habit" data-id="${o.id}" ${e?"disabled":""}>Edit</button>`:""}
          ${ti(o.id,e)}
          <button type="button" class="mini-btn ${o.pin?"on":""}" data-action="open-pin-habit" data-id="${o.id}" ${e?"disabled":""} title="Pin habit">${C("pin")}</button>
          <button type="button" class="mini-btn" data-action="archive-habit" data-id="${o.id}" ${e?"disabled":""} title="Archive habit" aria-label="Archive habit">${C("archive")}</button>
        </div>
      </div>
    </article>`},r=o=>{const l=!!o.sourcePinId,u=l?d.findPinnedTask(o.sourcePinId):null,g=Math.max(0,Math.min(5,Number(o.rating)||0)),v=!o.done&&e;return`<article class="item-card ${o.done?"done":""} ${v?"missed":""} ${e?"is-locked":""}" style="border-left:3px solid ${q(o.category)}">
      <button type="button" class="check" data-action="toggle-task" data-id="${o.id}" ${e?"disabled":""} aria-label="Toggle ${p(o.title)}">✓</button>
      <div class="item-body">
        <div class="item-title">${p(o.title)} ${v?'<span class="missed-badge">Missed</span>':""}</div>
        <div class="item-meta">${vt(o.category)} ${u?st(u.pin):"One-time task"} · ${o.done?"Done":e?"Missed":"Pending"} · ${g?`${g}/5 ${Zt(g)}`:"No rating"}</div>
        ${o.description?`<p class="item-desc">${p(o.description)}</p>`:""}
        ${Za(o.forwardedFrom)}
        ${Kt(o.forwardedTo)}
        ${ot(o.tags)}
        ${o.image?'<span class="task-img-badge">📎 Photo attached</span>':""}
        ${Xa(o)}
        ${Ya(o.id,g,e)}
      </div>
      <div class="item-side">
        <div class="points">+${o.points}</div>
      </div>
      <div class="item-actions">
        <div class="mini-actions">
          ${O?`<button type="button" class="mini-btn on" data-action="open-edit-task" data-id="${o.id}" ${e?"disabled":""}>Edit</button>`:""}
          <button type="button" class="mini-btn" data-action="open-forward-task" data-id="${o.id}" ${e?"disabled":""} title="Forward task to another day">${C("forward")}</button>
          <button type="button" class="mini-btn ${l?"on":""}" data-action="open-pin-task" data-id="${o.id}" ${e?"disabled":""} title="Pin task">${C("pin")}</button>
          <button type="button" class="mini-btn" data-action="archive-task" data-id="${o.id}" ${e?"disabled":""} title="Archive task" aria-label="Archive task">${C("archive")}</button>
          ${O?`<button type="button" class="mini-btn danger" data-action="remove-task" data-id="${o.id}" ${e?"disabled":""} title="Delete task" aria-label="Delete task">${C("trash")}</button>`:""}
        </div>
      </div>
    </article>`};return t.map(o=>{const l=Ca(o,b);if(!l.total)return"";const u=Dt.has(o.id),g=Ct.has(o.id),v=!u&&!g,m=o.ids.map(y=>{if(o.kind==="habit"){const w=d.findHabit(y);return w&&n.has(y)?s(w):""}const A=i.find(w=>w.sourcePinId===y);return A?r(A):""}).join("");return`<article class="item-card group-card">
      <button type="button" class="group-arrow" data-action="toggle-group-collapse" data-id="${o.id}" aria-expanded="${u?"false":"true"}" title="${u?"Expand group":"Collapse group"}" aria-label="${u?"Expand":"Collapse"} group ${p(o.name)}">${u?"▶":"▼"}</button>
      <div class="item-body">
        <div class="item-title"><span class="group-card-icon" aria-hidden="true">${C("folder")}</span> ${p(o.name)} <span class="gstatus ${l.percent===100&&l.total?"gstatus-done":"gstatus-open"}">${o.kind==="habit"?"Habits":"Pinned tasks"}</span></div>
        <div class="item-meta">${l.done}/${l.total} done today · toggle the arrow to ${u?"expand":"collapse"}</div>
        <div class="bar"><span style="width:${l.percent}%"></span></div>
      </div>
      <div class="item-side">
        <div class="points">${l.percent}%</div>
        <button type="button" class="mini-btn layer-eye ${g?"off":""}" data-action="toggle-group-visible" data-id="${o.id}" title="Toggle group visibility" aria-label="Toggle visibility of group ${p(o.name)}" aria-pressed="${g?"false":"true"}">${C(g?"eyeoff":"eye")}</button>
      </div>
      ${v&&m?`<div class="group-card-items">${m}</div>`:""}
    </article>`}).join("")}function Ei(t){const e=t==="habit",a=e?me:he,n=d.getManageGroups().filter(r=>r.kind===t),i=r=>{if(e){const l=d.findHabit(r);return l?l.name:"(deleted habit)"}const o=d.findPinnedTask(r);return o?o.title:"(deleted task)"},s=r=>{if(e){const l=d.findHabit(r);return l?`+${d.habitPoints(l,b)} pts · ${l.pin?st(l.pin):"Not pinned"}`:""}const o=d.findPinnedTask(r);return o?`+${o.points} pts · ${st(o.pin)}`:""};return`<div class="manage-group-bar">
    <div class="item-meta">Selected: <b data-manage-count="${t}">${a.size}</b> — tick ${e?"habits":"pinned tasks"} below, then name and create a group.</div>
    <div class="manage-group-row">
      <input id="manage-group-name-${t}" maxlength="40" placeholder="Group name (e.g. Morning)" aria-label="Group name" />
      <button type="button" class="primary-btn compact-btn" data-action="create-manage-group" data-kind="${t}">Create group</button>
    </div>
    ${n.length?`<div class="manage-group-row"><select id="manage-group-target-${t}" aria-label="Add selected to existing group">${n.map(r=>`<option value="${r.id}">${p(r.name)}</option>`).join("")}</select><button type="button" class="ghost-btn compact" data-action="add-to-manage-group" data-kind="${t}">Add selected</button></div>`:""}
    ${n.length?`<div class="habit-manage" style="margin-top:8px">${n.map(r=>`<article class="manage-card manage-group-card layer-group"><div class="section-head layer-group-head"><button type="button" class="layer-toggle" data-action="toggle-group-collapse" data-id="${r.id}" title="${Dt.has(r.id)?"Expand group":"Collapse group"}" aria-expanded="${Dt.has(r.id)?"false":"true"}">${Dt.has(r.id)?"▶":"▼"}</button><span class="layer-folder" aria-hidden="true">${C("folder")}</span><div><div class="item-title">${p(r.name)}</div><div class="item-meta">${r.ids.length} subtask${r.ids.length===1?"":"s"} · ${Ca(r,b).percent}% done today</div></div><div class="mini-actions"><button type="button" class="mini-btn layer-eye ${Ct.has(r.id)?"off":""}" data-action="toggle-group-visible" data-id="${r.id}" title="Toggle group visibility" aria-label="Toggle visibility of group ${p(r.name)}" aria-pressed="${Ct.has(r.id)?"false":"true"}">${Ct.has(r.id)?C("eyeoff"):C("eye")}</button><button type="button" class="mini-btn danger" data-action="delete-manage-group" data-id="${r.id}" title="Delete group" aria-label="Delete group ${p(r.name)}">×</button></div></div><div class="bar"><span style="width:${Ca(r,b).percent}%"></span></div><div class="group-sublist layer-group-items" ${Dt.has(r.id)||Ct.has(r.id)?"hidden":""}>${r.ids.length?r.ids.map(o=>`<div class="group-subitem"><button type="button" class="group-subitem-main" data-action="${e?"open-edit-habit":"open-edit-pinned-task"}" data-id="${o}" title="Edit ${p(i(o))}"><span class="layer-item-icon" aria-hidden="true">${C(e?"habit":"pin")}</span><span class="group-subitem-name">${p(i(o))}</span>${s(o)?`<span class="item-meta">${p(s(o))}</span>`:""}</button><button type="button" class="mini-btn danger" data-action="remove-from-manage-group" data-group="${r.id}" data-item="${o}" aria-label="Remove from group" title="Remove from group">×</button></div>`).join(""):'<p class="item-meta">No subtasks in this group yet.</p>'}</div></article>`).join("")}</div>`:""}
  </div>`}function js(){const t=d.getProfile(),e=!!t.locked,a=e?"disabled":"",n=Array.isArray(t.whoAmI)?t.whoAmI:[],i=Array.isArray(t.lifeAreas)?t.lifeAreas:[],s=Array.isArray(t.pGoals)?t.pGoals:[],r=Array.isArray(t.quotes)?t.quotes:[],o=d.profileGoalDurations();o[ut].includes(Qt)||(Qt=o[ut][0]);const l=S=>s.filter(P=>P.term===S).length,u=(je==="all"?s:s.filter(S=>S.term===je)).slice().sort((S,P)=>String(S.createdAt).localeCompare(String(P.createdAt))),g=r.slice().sort((S,P)=>!!S.fav!=!!P.fav?S.fav?-1:1:String(P.createdAt).localeCompare(String(S.createdAt))),v=g.slice(0,3),m=g.slice(3),y=String(t.name||"?").trim().slice(0,1).toUpperCase()||"?",w=String(t.ideas||"").split(`
`).map(S=>S.replace(/^\s*(?:•|-|\*)\s+/,"").trim()).filter(Boolean).length,D=[{id:"identity",title:"Identity",html:`<section class="manage-card" style="margin-bottom:10px">
      <h2>Identity</h2>
      <p class="muted tight">Your display name and who you want to be.</p>
      <label>Name
        <input data-profile="name" maxlength="80" value="${p(t.name)}" placeholder="Your name…" ${a} />
      </label>
      <label>Want to be
        <textarea data-profile="wantToBe" maxlength="1000" placeholder="The person I want to be…" style="min-height:76px" ${a}>${p(t.wantToBe)}</textarea>
      </label>
    </section>`},{id:"whoami",title:"Who I am",html:`<section class="manage-card" style="margin-bottom:10px">
      <div class="section-head">
        <div>
          <h2>Who I am</h2>
          <p class="muted tight">A list — reorder with ↑ ↓.</p>
        </div>
        <span class="item-meta">${n.length}/50</span>
      </div>
      ${e?"":`
        <div style="display:flex;gap:8px;margin-bottom:10px">
          <input id="new-whoami" maxlength="120" placeholder="e.g. A disciplined father…" style="flex:1;min-width:0" />
          <button class="primary-btn compact-btn" data-action="add-whoami">Add</button>
        </div>
      `}
      <div class="habit-manage">
        ${n.length?n.map((S,P)=>`
          <article class="manage-card whoami-row">
            <span class="whoami-num">${P+1}</span>
            <input class="whoami-input" data-whoami="${S.id}" maxlength="120" value="${p(S.text)}" ${a} aria-label="Who I am ${P+1}" />
            ${e?"":`
              <div class="mini-actions">
                <button class="mini-btn" data-action="move-whoami" data-id="${S.id}" data-dir="-1" ${P===0?"disabled":""} title="Move up">↑</button>
                <button class="mini-btn" data-action="move-whoami" data-id="${S.id}" data-dir="1" ${P===n.length-1?"disabled":""} title="Move down">↓</button>
                <button class="mini-btn" data-action="remove-whoami" data-id="${S.id}" title="Remove">✕</button>
              </div>
            `}
          </article>
        `).join(""):'<div class="empty">Empty — add the roles and identities that define you.</div>'}
      </div>
    </section>`},{id:"lifeareas",title:"Life Areas",html:`<section class="manage-card" style="margin-bottom:10px">
      <div class="section-head">
        <div>
          <h2>Life Areas</h2>
          <p class="muted tight">Cards — tap one to open and describe it. Reorder with ↑ ↓.</p>
        </div>
        <span class="item-meta">${i.length}/20</span>
      </div>
      ${e?"":`
        <div style="display:flex;gap:8px;margin-bottom:10px">
          <input id="new-lifearea" maxlength="60" placeholder="e.g. Health, Family, Career…" style="flex:1;min-width:0" />
          <button class="primary-btn compact-btn" data-action="add-lifearea">Add</button>
        </div>
      `}
      ${i.length?`
        <div class="life-grid">
          ${i.map((S,P)=>{const x=Ut===S.id;return`
              <article class="life-card ${x?"open":""}">
                <div class="life-head">
                  <button type="button" class="life-toggle" data-action="toggle-lifearea" data-id="${S.id}" aria-expanded="${x?"true":"false"}">
                    <b>${p(S.title)}</b>
                    <span>${x?"▾":"▸"}</span>
                  </button>
                  ${e?"":`
                    <div class="mini-actions">
                      <button class="mini-btn" data-action="move-lifearea" data-id="${S.id}" data-dir="-1" ${P===0?"disabled":""} title="Move up">↑</button>
                      <button class="mini-btn" data-action="move-lifearea" data-id="${S.id}" data-dir="1" ${P===i.length-1?"disabled":""} title="Move down">↓</button>
                    </div>
                  `}
                </div>
                ${x?`
                  <div class="life-body">
                    ${e?S.description?`<p class="item-desc">${p(S.description)}</p>`:'<p class="item-meta">No description yet.</p>':`
                      <label>Title
                        <input data-lifearea-title="${S.id}" maxlength="60" value="${p(S.title)}" />
                      </label>
                      <label>Description
                        <textarea data-lifearea-desc="${S.id}" maxlength="1000" placeholder="What does this area mean to you? What is going well?" style="min-height:70px">${p(S.description)}</textarea>
                      </label>
                      <button class="ghost-btn compact danger" data-action="remove-lifearea" data-id="${S.id}">Remove area</button>
                    `}
                  </div>
                `:S.description?`<p class="item-desc life-preview">${p(S.description.slice(0,90))}${S.description.length>90?"…":""}</p>`:""}
              </article>
            `}).join("")}
        </div>
      `:'<div class="empty">No life areas yet — add Health, Family, Career, Faith…</div>'}
    </section>`},{id:"visionvalues",title:"Vision & Values",html:`<div class="profile-duo">
      <section class="manage-card">
        <h2>My Vision</h2>
        <p class="muted tight">The future you are working toward.</p>
        <textarea data-profile="vision" maxlength="1000" placeholder="Describe your vision…" style="min-height:110px" ${a}>${p(t.vision)}</textarea>
      </section>
      <section class="manage-card">
        <h2>Core &amp; Personal Values</h2>
        <p class="muted tight">The principles you live by — one per line.</p>
        ${e?t.values.trim()?`<div class="values-list">${pn(t.values)}</div>`:'<p class="item-meta">No values yet.</p>':`
            <div class="note-toolbar">
              <button type="button" class="ghost-btn compact" data-action="values-bullets" title="Bullet list (select lines or all values)">• Bullets</button>
              <button type="button" class="ghost-btn compact" data-action="values-numbered" title="Numbered list (select lines or all values)">1. Numbered</button>
            </div>
            <textarea id="profile-values" data-profile="values" maxlength="1000" placeholder="e.g.&#10;• Honesty&#10;• Discipline&#10;• Mercy" style="min-height:110px">${p(t.values)}</textarea>
          `}
      </section>
    </div>`},{id:"ideas",title:"Personal Ideas",html:`<section class="manage-card" style="margin-bottom:10px;margin-top:10px">
      <div class="section-head">
        <div>
          <h2>Personal Ideas</h2>
          <p class="muted tight">Write down ideas, one per line — they show as bullet points. Tap a bullet to delete it.</p>
        </div>
        <span class="item-meta">${w}</span>
      </div>
      ${e?w?Ai(t.ideas,!0):'<p class="item-meta">No ideas yet.</p>':`
          <div class="form" style="margin-bottom:10px">
            <label>New idea
              <input id="new-idea" maxlength="200" placeholder="e.g. Build a habit tracker app" />
            </label>
            <div style="display:flex;gap:8px">
              <button class="primary-btn compact-btn" data-action="add-idea">Add idea</button>
            </div>
          </div>
          ${w?`${Ai(t.ideas,!1)}
               <p class="item-meta">Edit the text below — it saves itself.</p>
               <textarea data-profile="ideas" maxlength="4000" placeholder="• Idea one&#10;• Idea two" style="min-height:110px">${p(t.ideas)}</textarea>`:'<p class="item-meta">Empty — add your first idea above.</p>'}
        `}
    </section>`},{id:"goals",title:"Goals",html:`<section class="manage-card" style="margin-bottom:10px;margin-top:10px">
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
              ${["short","medium","long"].map(S=>`<button type="button" class="chip hashtag-${S} ${ut===S?"on":""}" data-action="set-pgoal-term" data-term="${S}">${_e(S)}</button>`).join("")}
            </div>
          </div>
          <div class="row-2">
            <label>Timeframe
              <select id="new-pgoal-duration">
                ${o[ut].map(S=>`<option value="${p(S)}" ${Qt===S?"selected":""}>${p(S)}</option>`).join("")}
              </select>
            </label>
            <label style="justify-content:flex-end">&nbsp;
              <button class="primary-btn compact-btn" data-action="add-pgoal">Add goal</button>
            </label>
          </div>
          <p class="item-meta">${ut==="short"?"Short term → pick a week (1–4 weeks).":ut==="medium"?"Medium term → pick a month up to 3 months.":"Long term → a year or more."}</p>
        </div>
      `}
      <div class="chip-row" style="margin-bottom:10px">
        ${[["all",`All (${s.length})`],["short",`#short (${l("short")})`],["medium",`#medium (${l("medium")})`],["long",`#long (${l("long")})`]].map(([S,P])=>`<button type="button" class="chip ${je===S?"on":""}" data-action="set-pgoal-filter" data-filter="${S}">${P}</button>`).join("")}
      </div>
      <div class="habit-manage">
        ${u.length?u.map(S=>`
          <article class="manage-card pgoal-card term-${S.term}">
            <div class="pgoal-top">
              <span class="hashtag hashtag-${S.term}">${_e(S.term)}</span>
              <span class="duration-pill">⏳ ${p(S.duration)}</span>
              ${e?"":`<button class="mini-btn" data-action="remove-pgoal" data-id="${S.id}" title="Remove goal">✕</button>`}
            </div>
            ${e?`<div class="item-title" style="margin-top:6px">${p(S.text)}</div>`:`
                <input data-pgoal-text="${S.id}" maxlength="200" value="${p(S.text)}" style="margin-top:8px" aria-label="Goal text" />
                <div class="row-2" style="margin-top:8px">
                  <select data-pgoal-term="${S.id}" aria-label="Goal term">
                    ${["short","medium","long"].map(P=>`<option value="${P}" ${S.term===P?"selected":""}>${_e(P)}</option>`).join("")}
                  </select>
                  <select data-pgoal-duration="${S.id}" aria-label="Goal duration">
                    ${o[S.term].map(P=>`<option value="${p(P)}" ${S.duration===P?"selected":""}>${p(P)}</option>`).join("")}
                  </select>
                </div>
              `}
          </article>
        `).join(""):'<div class="empty">No goals here yet — add your first one above.</div>'}
      </div>
    </section>`},{id:"quotes",title:"Quotes",html:`<section class="manage-card" style="margin-bottom:10px">
      <div class="section-head">
        <div>
          <h2>Quotes</h2>
          <p class="muted tight">Star your best 3 favourites — tap below to see the rest.</p>
        </div>
        <span class="item-meta">★ ${r.filter(S=>S.fav).length} · ${r.length} total</span>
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
          ${v.map(S=>Mi(S,e)).join("")}
        </div>
        ${m.length?`
          <button class="ghost-btn compact full" data-action="toggle-quotes">${ue?"Show less ▴":`More (${m.length}) — see the rest ▾`}</button>
          ${ue?`<div class="habit-manage" style="margin-top:8px">${m.map(S=>Mi(S,e)).join("")}</div>`:""}
        `:ue&&!m.length?'<p class="item-meta">No more quotes — that is all of them.</p>':""}
      `:'<div class="empty">No quotes yet — add the words that move you.</div>'}
    </section>`}];return`
    <div class="topbar">
      <div>
        <p class="kicker">Profile</p>
        <h1>${p(t.name)||"My profile"}</h1>
      </div>
      <div class="date-nav">
        ${e?'<span class="lock-badge">🔒 Locked</span>':'<span class="open-badge">Open</span>'}
        <button class="ghost-btn compact" data-action="${e?"unlock-profile":"lock-profile"}">${e?"Unlock":"Lock"}</button>
      </div>
    </div>

    ${e?'<div class="profile-lock-banner">🔒 Profile is locked — read only. Tap <b>Unlock</b> to edit.</div>':'<p class="muted tight" style="margin-bottom:14px">Everything here saves automatically on this device and is included in backups. Tap <b>Lock</b> when your profile is final.</p>'}

    <section class="score-hero profile-hero">
      <div class="profile-hero-row">
        <div class="profile-avatar">${p(y)}</div>
        <div style="flex:1;min-width:0">
          <div class="item-title" style="font-size:18px">${p(t.name)||"Your name"}</div>
          <div class="item-meta">${n.length?`${n.length} identities`:"No identities yet"} · ${i.length} life areas · ${s.length} goals · ${r.length} quotes</div>
          ${t.wantToBe?`<p class="item-desc" style="margin-top:6px">“${p(t.wantToBe.slice(0,140))}${t.wantToBe.length>140?"…":""}”</p>`:""}
        </div>
      </div>
    </section>

    ${Rs(D)}

  `}function Mi(t,e){return`
    <article class="manage-card quote-card ${t.fav?"is-fav":""}">
      <p class="quote-text">“${p(t.text)}”</p>
      ${t.author?`<p class="item-meta">— ${p(t.author)}</p>`:""}
      <div class="quote-foot">
        ${e?`<span class="item-meta">${t.fav?"★ Favourite":""}</span>`:`
            <button class="mini-btn ${t.fav?"on":""}" data-action="toggle-quote-fav" data-id="${t.id}" title="Toggle favourite">★</button>
            <button class="mini-btn" data-action="remove-quote" data-id="${t.id}" title="Remove quote">✕</button>
          `}
      </div>
    </article>
  `}function Gs(){document.querySelectorAll("[data-profile]").forEach(t=>{t.addEventListener("input",()=>{d.setProfileField(t.dataset.profile,t.value)||f()})}),document.querySelectorAll("[data-lifearea-title]").forEach(t=>{t.addEventListener("change",()=>{d.updateLifeArea(t.dataset.lifeareaTitle,{title:t.value}),f()})}),document.querySelectorAll("[data-lifearea-desc]").forEach(t=>{t.addEventListener("input",()=>{d.updateLifeArea(t.dataset.lifeareaDesc,{description:t.value})})}),document.querySelectorAll("[data-pgoal-text]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalText,{text:t.value}),f()})}),document.querySelectorAll("[data-pgoal-term]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalTerm,{term:t.value}),f()})}),document.querySelectorAll("[data-pgoal-duration]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalDuration,{duration:t.value}),f()})}),document.querySelectorAll("[data-custom-sec-text]").forEach(t=>{t.addEventListener("input",()=>{d.updateProfileCustomSection(t.dataset.customSecText,{text:t.value})})}),document.querySelectorAll("[data-custom-sec-title]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileCustomSection(t.dataset.customSecTitle,{title:t.value}),f()})}),document.querySelectorAll("[data-custom-entry]").forEach(t=>{t.addEventListener("input",()=>{const e=String(t.dataset.customEntry||"").split(":");d.updateCustomSectionEntry(e[0],e[1],t.value)})}),document.querySelectorAll("[data-custom-card-title]").forEach(t=>{t.addEventListener("input",()=>{const e=String(t.dataset.customCardTitle||"").split(":");d.updateCustomSectionCard(e[0],e[1],{title:t.value})})}),document.querySelectorAll("[data-custom-card-desc]").forEach(t=>{t.addEventListener("input",()=>{const e=String(t.dataset.customCardDesc||"").split(":");d.updateCustomSectionCard(e[0],e[1],{description:t.value})})})}function Bs(){const t=hn(b,tt*7),e=d.week(new Date(`${t}T00:00:00`)),a=e.reduce((s,r)=>s+r.earned,0),n=Math.round(a/7),i=tt===0?"This week":tt===-1?"1 week back":`${-tt} weeks back`;return`
    <section class="section weekly-score-section">
      <div class="section-head">
        <h2>Weekly score</h2>
        <div class="date-nav">
          <button class="icon-btn" data-action="week-nav" data-dir="-1" aria-label="Previous week">‹</button>
          <button class="icon-btn" data-action="week-nav" data-dir="1" aria-label="Next week" ${tt>=0?"disabled":""}>›</button>
        </div>
      </div>
      <section class="score-hero">
        <div class="score-row">
          <div>
            <div class="score-value">${a}</div>
            <div class="score-unit">points · ${i}</div>
          </div>
          <div class="grade-pill">Avg ${n} pts</div>
        </div>
        <p class="lock-hint week-range">Week starting <b>${_(e[0].date)}</b> · ${e[0].label} – ${e[6].label}, ${_(e[6].date)}</p>
        <div class="week-days">
          ${e.map(s=>`
                <button class="day-cell ${s.date===b?"active":""} ${s.earned>0?"done":""}" data-action="pick-date" data-date="${s.date}" title="${p(s.date)}: ${s.earned} pts">
                  <span>${s.label.slice(0,2)}</span>
                  <b>${s.earned}</b>
                  ${s.locked?'<i class="dot-lock"></i>':""}
                </button>
              `).join("")}
        </div>
      </section>
    </section>
  `}function _s(){const t=Ze||B(b),e=Te(t),a=d.todayKey();return`
    <section class="section">
      <div class="section-head">
        <h2>Reports calendar</h2>
        <div class="date-nav">
          <button class="icon-btn" data-action="history-cal-nav" data-dir="-1" aria-label="Previous month">‹</button>
          <button class="icon-btn" data-action="history-cal-nav" data-dir="1" aria-label="Next month">›</button>
        </div>
      </div>
      <div class="pin-cal">
        <div class="pin-cal-head"><b>${Gt(t)}</b></div>
        <div class="pin-cal-grid pin-cal-week">
          ${Ae().map(n=>`<span>${n.label.slice(0,1)}</span>`).join("")}
        </div>
        <div class="pin-cal-grid">
          ${e.map(n=>{if(!n)return"<span></span>";const i=d.scoreFor(n),s=n===b?"on-selected":i.percent>=100?"on-perfect":i.earned>0?"on":"",r=i.locked?'<i class="dot-lock"></i>':"";return`<button type="button" class="pin-cal-day hist-cal-day ${s} ${n===a?"is-today":""}" data-action="select-history-date" data-date="${n}" title="${p(n)}: ${i.earned}/${i.max} pts (${i.percent}%) — tap Go to open"><b>${Number(n.slice(8,10))}</b><span>${i.earned}</span>${r}</button>`}).join("")}
        </div>
      </div>
      <div class="hist-go-row"><span class="item-meta">${_(b)}</span><button type="button" class="primary-btn compact-btn" data-action="go-history-date">Go</button></div>
    </section>
  `}function qs(t){const e=new Map((t||[]).map(s=>[s.date,s])),a=Ke||B(b),n=Te(a),i=d.todayKey();return`
    <div class="pin-cal">
      <div class="pin-cal-head"><b>${Gt(a)}</b><span class="item-meta">${e.size} locked</span></div>
      <div class="pin-cal-grid pin-cal-week">
        ${Ae().map(s=>`<span>${s.label.slice(0,1)}</span>`).join("")}
      </div>
      <div class="pin-cal-grid">
        ${n.map(s=>{if(!s)return"<span></span>";const r=e.get(s),o=!!r,l=W.includes(s)?"on-selected":o?"on-locked":"on-open",u=d.scoreFor(s),g=r?r.earned:u.earned;return`<button type="button" class="pin-cal-day hist-cal-day ${l} ${s===i?"is-today":""}" data-action="toggle-locked-day" data-date="${s}" title="${p(s)}: ${o?"Locked":"Open"} — ${g} pts"><b>${Number(s.slice(8,10))}</b><span>${g}</span></button>`}).join("")}
      </div>
    </div>
  `}function Us(){const t=Ta||B(b),e=Te(t),a=d.todayKey(),n=new Set(d.notedDays(t)),s=Wt&&Wt.startsWith(`${t}-`)&&n.has(Wt)?Wt:[...n].sort().pop()||null;Wt=s;const r=s?d.noteFor(s):"";return`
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
        <div class="pin-cal-head"><b>${Gt(t)}</b><span class="item-meta">${n.size} noted</span></div>
        <div class="pin-cal-grid pin-cal-week">
          ${Ae().map(o=>`<span>${o.label.slice(0,1)}</span>`).join("")}
        </div>
        <div class="pin-cal-grid">
          ${e.map(o=>{if(!o)return"<span></span>";const l=n.has(o),u=o===s?"on-selected":l?"on-noted":"",g=l?`${o}: note`:`${o}: no note`;return`<button type="button" class="pin-cal-day notes-cal-day ${u} ${o===a?"is-today":""}" data-action="show-day-note" data-date="${o}" ${l?"":"disabled"} title="${p(g)}"><b>${Number(o.slice(8,10))}</b><span class="note-dot ${l?"":"off"}">●</span></button>`}).join("")}
        </div>
      </div>
      <div class="notes-cal-note">
        ${s?`
              <div class="notes-cal-note-head">
                <span class="item-title">${_(s)}</span>
                <span class="badge">Note</span>
              </div>
              <p class="notes-cal-note-body">${p(r)}</p>
            `:`<p class="item-meta">No notes in ${Gt(t)} yet — write one on a day’s report and it will appear here.</p>`}
      </div>
    </section>
  `}function Ws(){return`
    <section class="manage-card export-card">
      <div class="section-head">
        <div>
          <div class="item-title">Select &amp; export</div>
          <div class="item-meta">Pick a day, week, month or year, then a format.</div>
        </div>
      </div>
      <div class="chip-row" style="margin-bottom:10px">
        ${["day","week","month","year"].map(t=>`<button type="button" class="chip ${J===t?"on":""}" data-action="set-histexp-range" data-range="${t}">${t[0].toUpperCase()}${t.slice(1)}</button>`).join("")}
      </div>
      ${J==="day"||J==="week"?`
        <label>Which ${J==="day"?"day":"week (pick any day in it)"}
          <input id="histexp-date" type="date" value="${b}" />
        </label>
      `:""}
      ${J==="month"?`
        <label>Which month
          <input id="histexp-month" type="month" value="${b.slice(0,7)}" />
        </label>
      `:""}
      ${J==="year"?`
        <label>Which year
          <input id="histexp-year" type="number" min="2000" max="2100" value="${b.slice(0,4)}" />
        </label>
      `:""}
      <div class="export-grid" style="margin-top:10px">
        <button class="choose-card" data-action="histexp-do" data-format="csv"><b>Excel (CSV)</b><span>Opens in Excel / Sheets</span></button>
        <button class="choose-card" data-action="histexp-do" data-format="json"><b>JSON</b><span>Raw data backup</span></button>
        <button class="choose-card" data-action="histexp-do" data-format="pdf"><b>PDF</b><span>Print / save as PDF</span></button>
      </div>
    </section>
  `}function zs(){const t=d.week(new Date(`${b}T00:00:00`)),e=d.todayKey(),a=`${_(t[0].date)} – ${_(t[6].date)}`,n=t.reduce((r,o)=>r+(o.earned||0),0),i=t.reduce((r,o)=>r+(o.max||0),0),s=t.filter(r=>r.hasRecord).length;return`
    <div class="topbar">
      <div>
        <p class="kicker">Archive</p>
        <h1>Past reports</h1>
      </div>
      <button class="ghost-btn compact" data-action="open-export">Export</button>
    </div>
    ${_s()}
    ${Bs()}
    <section class="section">
      <div class="section-head">
        <h2>Week</h2>
        <span class="item-meta">${a}</span>
      </div>
      <p class="item-meta">${s} of 7 days reported · ${n} of ${i} pts</p>
      <div class="history-list">
        ${t.map(r=>{const o=!r.hasRecord,l=(r.missedHabits||0)+(r.missedTasks||0),u=o?"No report":`${r.locked?"Locked":"Open"} · ${ln(r.percent)} · ${r.earned}/${r.max} pts (${r.percent}%)${r.locked&&l>0?` · ❌ ${l} missed`:""}`;return`
              <article class="history-card ${o?"is-empty":""} ${r.date===e?"is-today":""} ${r.date===b?"is-selected":""}">
                <div class="section-head">
                  <div>
                    <div class="item-title">${p(r.label)} ${_(r.date)}</div>
                    <div class="item-meta">${p(u)}</div>
                  </div>
                  <button class="ghost-btn compact" data-action="pick-date" data-date="${r.date}">${o?"Add":"Open"}</button>
                </div>
                <div class="bar"><span style="width:${r.percent}%"></span></div>
                ${r.note?Cs(r.note):`<p class="item-meta">${o?"Nothing recorded this day.":"No note."}</p>`}
              </article>
            `}).join("")}
      </div>
    </section>
  `}function hn(t,e){const a=new Date(`${t}T00:00:00`);return a.setDate(a.getDate()+e),d.todayKey(a)}function Vs(){return it==="month"?`${zt(B(b),yt)}-15`:it==="year"?`${Number(b.slice(0,4))+yt}-06-15`:hn(b,yt*7)}function Js(t){const[e,a]=d.resolveRange(it,t);return it==="week"?`${_(e)} – ${_(a)}`:it==="month"?Gt(e.slice(0,7)):e.slice(0,4)}function Ys(){var u;const t=Vs(),e=d.categoryChart(it,t);dt!=="all"&&!e.cats.some(g=>g.id===dt)&&(dt="all");const a=dt==="all"?e.cats:e.cats.filter(g=>g.id===dt),n=Math.max(1,...e.labels.map((g,v)=>a.reduce((m,y)=>m+(e.perCat[y.id]?e.perCat[y.id][v]:0),0))),i=a.reduce((g,v)=>g+(e.totals[v.id]||0),0),s=dt==="all"?"All categories":((u=e.cats.find(g=>g.id===dt))==null?void 0:u.label)||"",r=yt===0?it==="week"?"This week":it==="month"?"This month":"This year":Js(t),o=e.labels.map((g,v)=>{const m=a.reduce((A,w)=>A+(e.perCat[w.id]?e.perCat[w.id][v]:0),0),y=a.map(A=>({cat:A,value:e.perCat[A.id]?e.perCat[A.id][v]:0})).filter(A=>A.value>0).map((A,w)=>`<span class="chart-seg" style="height:${Math.max(2,Math.round(A.value/n*100))}%;background:${q(A.cat.id,w)}" title="${p(A.cat.label)}: ${A.value} pts"></span>`).join("");return`
      <div class="chart-col" title="${p(e.titles[v])}: ${m} pts">
        <div class="chart-bar">${y||'<span class="chart-empty"></span>'}</div>
        <span class="chart-x">${p(g)}</span>
      </div>
    `}).join(""),l=a.map((g,v)=>`
      <span class="chart-legend-item"><i style="background:${q(g.id,v)}"></i>${p(g.label)} <b>${e.totals[g.id]||0}</b></span>
    `).join("");return`
    <section class="score-hero">
      <div class="section-head" style="margin-bottom:4px">
        <div>
          <div class="item-title">Progress chart</div>
          <div class="item-meta">${r} · ${i} pts total · ${p(s)}</div>
        </div>
      </div>
      <div class="chart-nav-row">
        <button type="button" class="mini-btn" data-action="chart-nav" data-dir="-1" aria-label="Previous ${it}">‹</button>
        <div class="chip-row">
          ${["week","month","year"].map(g=>`<button type="button" class="chip ${it===g?"on":""}" data-action="set-chart-range" data-range="${g}">${g[0].toUpperCase()}${g.slice(1)}</button>`).join("")}
        </div>
        <button type="button" class="mini-btn" data-action="chart-nav" data-dir="1" aria-label="Next ${it}">›</button>
      </div>
      <div class="chip-row chart-cat-row">
        <button type="button" class="chip chart-cat-chip ${dt==="all"?"on":""}" data-action="set-chart-cat" data-cat="all">All categories</button>
        ${e.cats.map((g,v)=>`
            <button type="button" class="chip chart-cat-chip ${dt===g.id?"on":""}" data-action="set-chart-cat" data-cat="${g.id}">
              <i style="background:${q(g.id,v)}"></i>${p(g.label)}
            </button>
          `).join("")}
      </div>
      <div class="chart-wrap${e.labels.length>12?" scroll-x":""}">${o}</div>
      <div class="chart-legend">${l}</div>
    </section>
  `}function Qs(t,e){const{locked:a,showC:n}=e,i=t.habits.map(r=>{const o=d.habitRating(b,r.id),l=!o&&a,u=d.habitStreak(r.id,b),g=n&&Number(r.consciousPoints)||0,v=o>0?g:0,m=d.habitPoints(r,b),y=Math.round(m*o/5)+v,A=m+g;return`
        <article class="item-card ${o?"done":""} ${l?"missed":""} ${a?"is-locked":""}" style="border-left:3px solid ${q(r.category)}">
          <button class="check" data-action="toggle-habit" data-id="${r.id}" ${a?"disabled":""}>✓</button>
          <div class="item-body">
            <div class="item-title">${p(r.name)} ${l?'<span class="missed-badge">Missed</span>':""}</div>
            <div class="item-meta">Habit · ${o?`${o}/5 ${Zt(o)}`:a?"Missed":"Not rated"} · ${ke(u)}${n?` ${Qa(g)}`:""} ${be(r,b)}</div>
            ${r.description?`<p class="item-desc">${p(r.description)}</p>`:""}
            ${Kt(d.habitForwardedTo(b,r.id))}
            ${Ka(d.habitReplacedFrom(b,r.id))}
            ${ot(r.tags)}
            ${Ja(r.id,o,a)}
          </div>
          <div class="item-side">
            <div class="points">${y}/${A}</div>
            <div class="mini-actions">
              ${O?`<button class="mini-btn" data-action="open-upgrade-habit" data-id="${r.id}" ${a?"disabled":""} title="Upgrade or Degrade" aria-label="Upgrade or Degrade ${p(r.name)}">▲</button>`:""}
              ${O?`<button class="mini-btn on" data-action="open-edit-habit" data-id="${r.id}" ${a?"disabled":""}>Edit</button>`:""}
              ${ti(r.id,a)}
            </div>
          </div>
        </article>
      `}).join(""),s=t.tasks.map(r=>{const o=Math.max(0,Math.min(5,Number(r.rating)||0)),l=!r.done&&a;return`
        <article class="item-card ${r.done?"done":""} ${l?"missed":""} ${a?"is-locked":""}" style="border-left:3px solid ${q(r.category)}">
          <button class="check" data-action="toggle-task" data-id="${r.id}" ${a?"disabled":""}>✓</button>
          <div class="item-body">
            <div class="item-title">${p(r.title)} ${l?'<span class="missed-badge">Missed</span>':""}</div>
            <div class="item-meta">Task · ${r.done?"Done":a?"Missed":"Pending"} · ${o?`${o}/5 ${Zt(o)}`:"No rating"}${r.description?` · ${p(r.description)}`:""}</div>
            ${Za(r.forwardedFrom)}
            ${Kt(r.forwardedTo)}
            ${ot(r.tags)}
            ${r.image?'<span class="task-img-badge">📷 Photo attached</span>':""}
            ${Xa(r)}
            ${Ya(r.id,o,a)}
          </div>
          <div class="item-side">
            <div class="points">+${r.points}</div>
            <div class="mini-actions">
              ${O?`<button class="mini-btn on" data-action="open-edit-task" data-id="${r.id}" ${a?"disabled":""}>Edit</button>`:""}
              <button class="mini-btn" data-action="open-forward-task" data-id="${r.id}" ${a?"disabled":""} title="Forward task to another day">${C("forward")}</button>
            </div>
          </div>
        </article>
      `}).join("");return`${i}${s}`}function Xs(){d.getDay(b);const t=d.isLocked(b),e=d.consciousEnabled(),a=d.categoryBreakdown(b),n=a.reduce((s,r)=>s+r.earned,0),i=a.reduce((s,r)=>s+r.max,0);return`
    <div class="topbar">
      <div>
        <p class="kicker">Activities</p>
        <h1>By category</h1>
      </div>
      <div class="date-nav">
        ${fn()}
        <button class="icon-btn" data-action="prev-day" aria-label="Previous day">‹</button>
        <button class="icon-btn" data-action="open-day-cal" aria-label="Jump to a day" title="Jump to a day">${C("cal")}</button>
        <button class="icon-btn" data-action="next-day" aria-label="Next day">›</button>
      </div>
    </div>
    <section class="score-hero">
      <div class="score-row">
        <div>
          <div class="score-value">${n}</div>
          <div class="score-unit">of ${i||0} category points</div>
        </div>
        <div class="grade-pill">${_(b)}</div>
      </div>
      <p class="lock-hint">Habits and tasks grouped by category.</p>
    </section>
    ${Ys()}
    ${Us()}
    ${a.map(s=>{const r=s.max?Math.round(s.earned/s.max*100):0,o=q(s.id),l=Be.has(s.id);return`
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
              ${s.habits.length||s.tasks.length?Qs(s,{locked:t,showC:e}):'<div class="empty">No activities in this category.</div>'}
            </div>
                `:""}
          </section>
        `}).join("")}
    <section class="section">
      <div class="section-head">
        <h2>🏅 Goals &amp; Rewards</h2>
        <span class="points">${d.getGoals().length} goals · ${d.getBadges().length} badges</span>
      </div>
      ${So()}
    </section>
  `}function ta(t){return`${t||"second-mind-backup"}-${d.todayKey()}.json`}function Zs(){const t=d.getInstalledAt(),e=String(t).slice(0,10),a=new Date(`${e}T00:00:00`),n=new Date(`${d.todayKey()}T00:00:00`),i=Number.isNaN(a.getTime())?1:Math.max(1,Math.round((n-a)/864e5)+1),s=String(Number(e.slice(8,10))).padStart(2,"0"),r=e.slice(5,7),o=e.slice(2,4),l=/^\d{4}-\d{2}-\d{2}$/.test(e)?`${s}/${r}/${o}`:e,u=Math.floor((i-1)/365)+1;return`Using Second Mind since ${l} · day ${i} · year ${u}`}function Ks(){const t=d.autoSaveStatus(),e=d.folderStatus();return e==="boot"?"Checking how your data is saved…":t==="both"?"✅ Auto-save on (folder + device)":t==="device"?"✅ Auto-save on (this device)":t==="folder"?"✅ Auto-save on":e==="unsupported"?"⚠️ Browser storage only":"⚠️ Not connected"}function to(){const t=d.folderStatus(),e=d.autoSaveStatus(),a=d.lastDeviceSavedAt(),n=a?new Date(a).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"not yet";if(t==="boot")return"Checking for a connected data folder…";if(e==="device")return t==="unsupported"?`Saved automatically in this device's private storage — no permission needed, nothing to click · last saved ${n}. Use Export backup for a file you can keep.`:t==="prompt"||t==="denied"?`Auto-saving to this device's private storage (no permission needed) · last saved ${n}. Your folder is waiting for access — tap Allow to write <b>${d.folderFileName()}</b> there too.`:`Auto-saving to this device's private storage (no permission needed) · last saved ${n}.`;if(t==="unset")return"No data folder chosen yet — your data lives in this browser and in the device copy above.";if(t==="prompt")return"Tap Allow access so the app can keep saving to your folder.";if(t==="denied")return"Access was denied — choose the folder again.";if(t==="granted"){const i=d.lastFileSavedAt(),s=i?new Date(i).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"not yet",r=e==="both"?` · device copy ${n}`:"";return`Auto-saving to ${d.folderName()}/${d.folderFileName()} · last saved ${s}${r}`}return"Checking…"}function eo(){const t=d.folderStatus();return!d.getFolderHandle()||t!=="prompt"&&t!=="denied"?"":`
      <div class="reconnect-banner" role="status">
        <span>📁 Your folder needs access again to keep saving <b>${p(d.folderFileName())}</b> there.</span>
        <button type="button" class="primary-btn compact" data-action="grant-folder">Allow</button>
      </div>
    `}function ao(){const t=d.driveStatus();return t==="needs-client"?"Not set up":t==="needs-signin"?"Tap Connect":t==="off"?"Turned off":t==="syncing"?"Syncing…":t==="ok"||t==="ready"?"✅ On":"⚠️ Error"}function io(){const t=d.driveStatus();if(t==="needs-client")return"Sync is off. Paste a Google OAuth Client ID below (one-time setup, exact steps underneath) and it turns on.";if(t==="off")return"Sync is turned off. Your data is still saved on this device — turn it back on whenever you like.";if(t==="needs-signin")return"Ready — tap Connect once to sign in to Google. After that it syncs by itself.";if(t==="syncing")return"Syncing with Google Drive…";if(t==="ok"||t==="ready"){const e=d.driveLastPushAt();return`Two-way sync on — every save uploads second-mind.json to a private Drive folder, and opening the app takes whichever copy is newer — Drive, your data folder or this browser · last pushed ${e?new Date(e).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):"not yet"}`}return t==="error"?`Sync hit a problem (${d.driveError()||"network"}) — your data is safe locally and it will retry on the next save.`:"Checking…"}function no(){const t=d.driveStatus(),e=d.driveConfigured(),a=t==="ok"||t==="ready";return`
      <p class="muted tight"><b>Automatic two-way sync.</b> Sign in once and every save is also uploaded to a hidden Google Drive folder; opening the app pulls whichever copy is newer — Drive, your data folder or this browser. Nothing to press afterwards, and it works across devices.</p>
      <p class="item-meta">${p(io())}</p>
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
        <input type="text" id="drive-client-id" value="${p(d.driveClientId())}" placeholder="1234567890-abcdefg.apps.googleusercontent.com" autocomplete="off" spellcheck="false" />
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
            <li>Under <b>Authorized JavaScript origins</b> press <b>Add URI</b> and enter exactly the address this app runs on — for the installed app that is <b>${p(typeof location<"u"?location.origin:"http://localhost:5173")}</b>. No redirect URI is needed.</li>
            <li>Press <b>Create</b>, copy the <b>Client ID</b> it shows (it ends in <code>.apps.googleusercontent.com</code>), paste it above and press <b>Save Client ID</b>.</li>
            <li>Press <b>Connect Google Drive</b>, choose your account and allow access. Sync is now on for good.</li>
          </ol>
          <p class="item-meta">Your Client ID is only a public label for the app — it is not a password. The data file lives in Google's per-app <i>app data</i> folder, which never appears in My Drive and cannot collide with your own files.</p>
        </details>
      </div>
    `}async function so(){const t=await d.chooseDataFolder();if(t.status==="unsupported"){h("Folder access needs Chrome or Edge"),f();return}if(t.cancelled){f();return}if(t.status!=="granted"){h("Couldn't open that folder"),f();return}t.corrupt?h("Folder connected — the old file was unreadable, a copy was saved aside"):t.replaced?h("Folder connected — data loaded from the file"):h("Data folder set — auto-save on"),f(),ae()}async function oo(){await d.forgetDataFolder(),h("Folder unlinked — data stays in the browser"),f(),ae()}async function ro(){const t=await d.grantFolderAccess();if(t.status!=="granted"){h("Access denied"),f();return}t.corrupt?h("Access granted — the old file was unreadable, a copy was saved aside"):t.replaced?h("Access granted — data loaded from the file"):h("Folder access granted — auto-save on"),f(),ae()}async function lo(){const t=await d.connectDrive();if(t.status==="ok"||t.status==="syncing"){t.replaced?h("Google Drive data loaded — it was newer than this device"):t.corrupt?h("Connected — the Drive copy was unreadable, yours was uploaded instead"):t.seeded?h("Connected — your data was uploaded to Google Drive"):h("Google Drive connected — sync on"),t.replaced&&te(),f();return}if(t.status==="needs-client"){h("Save a Client ID first — the steps are in this section"),f();return}h(t.error==="popup_closed"?"Sign-in window was closed — try again":"Could not sign in to Google"),f()}async function co(){h("Syncing with Google Drive…");const t=await d.syncDriveNow();if(t.status==="ok"){t.replaced?(te(),h("Google Drive data loaded — it was newer"),f()):t.corrupt?h("The Drive copy was unreadable — yours was uploaded instead"):t.pushed?h("Uploading to Google Drive…"):h("Everything is in sync"),t.replaced||f();return}h("Sync failed — will retry on the next save"),f()}async function uo(){const t=d.exportBackup(),e=ta();if(d.folderStatus()==="granted"&&d.getFolderHandle())try{if((await d.writeFolderFile(e,t)).ok){h("Backup saved to your folder"),ae();return}}catch{}ee(e,t,"application/json"),h("Backup downloaded")}async function po(){return d.listFolderBackups()}async function ae(){const t=document.getElementById("folder-backup-list");if(!t)return;if(d.folderStatus()!=="granted"||!d.getFolderHandle()){t.innerHTML='<button class="ghost-btn compact" data-action="trigger-import">Import from a file instead</button>';return}t.innerHTML='<p class="item-meta">Loading backups…</p>';const e=await po();if(!document.getElementById("folder-backup-list"))return;e.length?t.innerHTML=e.map(n=>`
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
              <span class="item-meta" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p(n.name)}</span>
              <button class="ghost-btn compact" data-action="restore-backup" data-name="${p(n.name)}">Restore</button>
            </div>
          `).join(""):t.innerHTML='<p class="item-meta">Folder has no backups yet — press Export backup now to create one. The live data file is saved here automatically.</p>';const a=document.createElement("div");a.innerHTML='<button class="ghost-btn compact" data-action="trigger-import">Import from a file instead</button>',t.appendChild(a)}async function go(t){try{const e=await d.readFolderFile(t);if(e.missing||e.error||!e.raw){h("Couldn't read that backup");return}bn(e.raw,t)}catch{h("Couldn't read that backup")}}function bn(t,e){let a;try{a=JSON.parse(t)}catch{h("That file isn't valid JSON.");return}const n=d.backupKind(a);if(n==="ok"){if(!window.confirm(`Replace ALL app data with "${e}"?`))return;ee(ta("second-mind-pre-import"),d.exportBackup(),"application/json"),d.importBackup(a),h("Backup imported"),f();return}if(n==="report-export"){const i=d.previewReport(a);if(!i.days){h("That report file has no day rows to import.");return}if(!window.confirm(`Import ${i.days} day(s) (${i.start} → ${i.end}) from "${e}" as locked history?

${i.newHabits} new habit(s) will be added to your list.
Days already in the app on those dates will be overwritten.`))return;ee(ta("second-mind-pre-import"),d.exportBackup(),"application/json");const r=d.importReport(a);if(!r){h("That file doesn't look like a valid Second Mind backup.");return}h(`Imported ${r.days} day(s)${r.habits?` + ${r.habits} new habit(s)`:""}`),f();return}if(n==="wrong-app"){h("That backup belongs to another app (e.g. Iron Log) — it can’t be imported into Second Mind.");return}h("That file doesn't look like a valid Second Mind backup.")}async function fo(){if(!Vt){h("Use the browser menu: Install / Add to Home Screen");return}try{Vt.prompt();const t=await Vt.userChoice;t&&t.outcome==="accepted"&&h("Installing Second Mind…")}catch{}Vt=null,f()}async function mo(){const t=`./version.json?v=${Date.now()}`,e=await fetch(t,{cache:"no-store"});if(!e.ok)throw new Error(`http ${e.status}`);const a=await e.json(),n=a&&(a.version||a.v)||null;if(!n)throw new Error("no version field");return String(n)}async function ho(){At=!0,Xe=!1,Tt="Checking for updates… (needs internet)",f();try{if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistration){const e=await navigator.serviceWorker.getRegistration().catch(()=>null);e&&e.update&&e.update().catch(()=>{})}}catch{}if(typeof fetch>"u"){At=!1,Tt="This browser can’t check — but the app itself works offline. Use Export backup to protect your data.",f();return}const t=setTimeout(()=>{At&&(At=!1,Tt="Couldn't reach the server — offline? The app itself works offline; updating needs internet.",f())},15e3);try{const e=await mo();if(clearTimeout(t),At=!1,Aa=e,e&&e!==cn){Xe=!0,Tt="Update found — updating automatically…",f(),await yn(!0);return}Tt="You're on the latest version. The app works offline."}catch{clearTimeout(t),At=!1,Tt="Couldn't reach the server — offline, or this file wasn't opened from the installed/hosted app. The app itself works offline; updating needs internet."}f()}function Li(t){return new Promise(e=>{if(!("serviceWorker"in navigator))return e();const a=()=>e(),n=setTimeout(()=>{try{navigator.serviceWorker.removeEventListener("controllerchange",a)}catch{}e()},t||4e3),i=()=>{clearTimeout(n);try{navigator.serviceWorker.removeEventListener("controllerchange",i)}catch{}e()};try{navigator.serviceWorker.addEventListener("controllerchange",i)}catch{e()}})}async function yn(t){var a;try{ee(ta("second-mind-pre-update"),d.exportBackup(),"application/json")}catch{}h("Backup saved — updating app…"),Tt=`Backup saved — updating${Aa?` to ${String(Aa).slice(-8)}`:""}…`,f();const e=()=>{const n=window.location.href.includes("?")?"&":"?";try{window.location.replace(`${window.location.href.split("#")[0]}${n}v=${Date.now()}#updated`)}catch{window.location.reload()}setTimeout(()=>{try{window.location.reload()}catch{}},2500)};try{if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistration){const n=await navigator.serviceWorker.getRegistration().catch(()=>null);if(n){const i=n.waiting;if(i){try{i.postMessage("SKIP_WAITING")}catch{try{n.waiting.postMessage({type:"SKIP_WAITING"})}catch{}}await Li(4e3),e();return}try{await n.update()}catch{}const s=await navigator.serviceWorker.getRegistration().catch(()=>n),r=(s||n).waiting||(s||n).installing;if(r){try{r.postMessage("SKIP_WAITING")}catch{}try{(a=(s||n).waiting)==null||a.postMessage("SKIP_WAITING")}catch{}await Li(5e3),e();return}try{const o=navigator.serviceWorker.controller;o&&o.postMessage({type:"CLEAR_APP_CACHES"})}catch{}try{if(typeof caches<"u"){const o=await caches.keys().catch(()=>[]);await Promise.all(o.filter(l=>l.startsWith("daily-report-")).map(l=>caches.delete(l).catch(()=>!1)))}}catch{}try{await fetch(`./index.html?v=${Date.now()}`,{cache:"reload"})}catch{}try{await fetch(`./version.json?v=${Date.now()}`,{cache:"reload"})}catch{}try{await(s||n).unregister()}catch{}e();return}}}catch{}try{await fetch(`./index.html?v=${Date.now()}`,{cache:"reload"})}catch{}setTimeout(e,600)}const bo=[{id:"start",icon:"🚀",title:"Getting started",summary:"How the app works in one minute",steps:[["📱","The app has five tabs at the bottom: <b>Today</b>, <b>Profile</b>, <b>History</b>, <b>Activities</b> and <b>Settings</b> — tap a tab to switch."],["⭐","Every habit and task has a <b>points value</b>. Checking it earns those points for that day."],["🧠","Some habits also award <b>conscious points</b> (🧠) on top of their normal points."],["📈","The big card on Today shows your day as points, percent and a <b>letter grade</b>."],["🔒","At your lock time the day locks itself — press <b>Submit and lock report</b> while the day is open."],["💾","Everything is saved on this device only and works fully offline."]]},{id:"today",icon:"✅",title:"Track your day (Today tab)",summary:"Habits, tasks, stars, photos and the FAB",steps:[["☑️","Tap the <b>circle check</b> on a habit or task to mark it done and earn its points."],["⭐","Tap the <b>stars</b> (1–5) to rate how well it went — a rating also counts it as done."],["🟢","Done items turn green. Unchecked items turn red as <b>Missed</b> once the day is locked."],["📷","Tasks can carry a photo — tap the thumbnail to view it full size."],["➕","Tap the big <b>+</b> button to add a habit or task for this day."],["↔️","Use the <b>‹ ›</b> arrows in the top bar to move between days."]]},{id:"edit",icon:"✏️",title:"Edit, sort & reorder",summary:"Edit Mode, drag order and archiving",steps:[["✏️","Tap <b>Edit Mode</b> in a section header to reveal the <b>Edit</b> and delete buttons."],["✋","Hold a card’s <b>grip button</b> for a moment, then drag it to a new spot in the list."],["🔃","The <b>Sort</b> selector orders the list by Points, Category, Tags or your custom drag order."],["🗂️","The <b>archive</b> button sets a habit or task aside — its history is kept and you can restore it any time from the <b>Archive</b> panel at the bottom of Today."]]},{id:"forward",icon:"🔁",title:"Forward, Replace & Pin",summary:"Moving habits and tasks between days",steps:[["↪️","<b>Forward</b> an unfinished task (➟ button) to another day — it moves there with a badge showing where it came from."],["⇄","<b>Replace</b> moves a habit’s rating to a free day before its next due date."],["📌","<b>Pin</b> a habit or task to a repeat schedule — weekly days, month dates or a custom date list — so it appears automatically. Pin it <b>forever</b> for daily essentials."],["↩️","Badges on the card (↩ Forwarded from / ⇄ Replaced from) show what moved and where — tap a badge to undo it."]]},{id:"notes",icon:"📝",title:"Day notes",summary:"Bullet and numbered lists that save themselves",steps:[["📝","The <b>Day note</b> box at the bottom of Today records how the day went."],["•","Select lines and press <b>• Bullets</b> (or <b>1. Numbered</b>) to make a list — press it again to remove the list markers."],["💾","The note saves automatically with the day and is included in exports and backups."]]},{id:"profile",icon:"👤",title:"Profile tab",summary:"Identity, life areas, goals, quotes & locking",steps:[["🪪","<b>Identity</b> — your display name and the person you want to be."],["🧬","<b>Who I am</b> — a numbered list of your roles; reorder with ↑ ↓."],["🗺️","<b>Life Areas</b> — tap a card to open it, describe it, and reorder with ↑ ↓."],["🌅","<b>My Vision</b> and <b>Core & Personal Values</b> — one value per line as a bullet list."],["💡","<b>Personal Ideas</b> — one idea per line, shown as bullets."],["🎯","<b>Goals</b> — hashtag each one: <b>#short</b> = weeks, <b>#medium</b> = 1–3 months, <b>#long</b> = a year or more."],["💬","<b>Quotes</b> — save quotes you live by and star your top 3 favourites."],["🔒","<b>Lock</b> makes the whole profile read-only; Unlock to edit again."]]},{id:"history",icon:"🕘",title:"History tab",summary:"Calendar of past days and exporting",steps:[["🗓️","History shows a month calendar colour-coded by each day’s score."],["👆","Tap any day to jump straight into that day’s report."],["📤","<b>Select & Export</b> picks a date range and exports it as <b>Excel / JSON / PDF</b> — a later import adds it back as locked history."],["☰","The list below shows recent reports with their grades."]]},{id:"activities",icon:"📊",title:"Activities tab",summary:"Charts over a week, month or year",steps:[["📊","The Activities tab charts your weekly score and progress per category."],["🗓️","Switch between <b>Week / Month / Year</b> and use <b>‹ ›</b> to step back in time."],["📝","Below the chart, <b>Noted days</b> is a month calendar of every day that carries a note — marked days have a gold dot. Press one and its date and note appear right under the calendar; use ‹ › to move between months."],["🎨","Each category keeps its chosen colour everywhere — charts, badges and cards."]]},{id:"rewards",icon:"🏆",title:"Goals & Rewards",summary:"Streak goals, tiers and badges",steps:[["➕","In the <b>Activities</b> tab → <b>Goals &amp; Rewards</b> tap <b>Add goal</b>."],["🎯","Pick the target: a <b>habit or pinned-task streak of N days</b>, <b>N perfect (100%) days</b>, or a <b>List of tasks goal</b> (a checklist — no target needed)."],["📝","<b>List of tasks goal</b>: no target needed — in the goal form the <b>Attach tasks</b> picker lists <b>Archived</b> and <b>Undone</b> tasks to tick onto the goal. More can be added later from the task form’s <b>Select Goal</b>, <b>Attach to Goal List</b> when editing a task, or the goal card. When every task is done the goal shows <b>Done</b> and locks itself."],["🔁","A goal task whose title matches one of your <b>pinned tasks</b> shows that task’s <b>repeat times</b> — e.g. <b>↻ Mon, Wed, Fri · 3×/week</b> — and its days as chips. Tick <b>every pinned day</b> before the task counts as done; the row’s ✓ only clears it again."],["⛔","Locking a list goal manually before its tasks are finished <b>terminates</b> it — locked goals take no new tasks until you unlock."],["🥇","Choose the tier — <b>Iron, Bronze, Silver or Gold</b> — and write the reward title you’ll earn."],["🎁","Progress bars track each goal; earned rewards become <b>badges</b> on Today’s Rewards strip. A badge only exists while its goal is still complete — un-tick a task or break a streak and it drops back to <b>Not earned yet</b>, and returns when you earn it again."],["🏆","Any day that reaches 100% wins the <b>Gold Cup</b> on the spot."]]},{id:"cats",icon:"🗂️",title:"Categories & tags",summary:"Custom categories, colours, goals and tags",steps:[["🌈","Settings → <b>Categories</b>: add your own, tap one to open it, and pick its colour."],["📝","Type the category’s <b>goals</b> as bullet points and press Save — they reach forms, Activities and exports."],["🏷️","Tags group habits and tasks. From Settings → <b>Tags</b> you can rename or delete a tag everywhere at once."],["➕","New tags are added inside any habit or task form, or from the Tags section itself."]]},{id:"backup",icon:"💾",title:"Backup, updates & install",summary:"Keeping your data safe and the app fresh",steps:[["📁","Settings → <b>Data backup</b>: choose a folder once (desktop Chrome/Edge) and <b>Export backup now</b> saves a JSON straight into it."],["📥","<b>Import backup</b> accepts full backups (<b>second-mind-backup-*.json</b>) or month/week exports, which are added as locked history."],["🔄","<b>Check for updates</b> installs the newest version in place — a backup is saved first. Only this check needs internet."],["📲","<b>Install app</b> puts Second Mind on your home screen as a fullscreen offline app."]]},{id:"locking",icon:"🔐",title:"Locking & unlocking days",summary:"Auto-lock, submit and batch unlock",steps:[["⏰","Set the <b>auto-lock time</b> in Settings → Report lock; after that time today locks itself."],["🚫","A locked day is read-only, and anything unchecked already counted as <b>Missed</b> at lock time."],["📅","Settings → <b>Locked reports</b>: red days are locked, green days are open."],["☝️","Tap days to select them, then <b>Lock</b> or <b>Unlock</b> them all in one go."]]}];function yo(t){return`<div class="tut-steps">${t.map(e=>`
        <div class="tut-step">
          <span class="tut-step-ico" aria-hidden="true">${e[0]}</span>
          <p>${e[1]}</p>
        </div>`).join("")}</div>`}function vo(){return`
    <div class="tut-grid">
      ${bo.map(t=>{const e=Ge===t.id;return`
          <article class="tut-card ${e?"open":""}">
            <button type="button" class="tut-head" data-action="open-tutorial" data-id="${t.id}" aria-expanded="${e?"true":"false"}">
              <span class="tut-ico" aria-hidden="true">${t.icon}</span>
              <span class="tut-titles">
                <span class="tut-title">${p(t.title)}</span>
                <span class="tut-summary">${p(t.summary)}</span>
              </span>
              <span class="tut-chev" aria-hidden="true">${e?"▾":"▸"}</span>
            </button>
            ${e?`<div class="tut-body">${yo(t.steps)}</div>`:""}
          </article>
        `}).join("")}
    </div>
  `}function vn(t){if(!t||t.kind!=="task-list")return"";const e=t.tasks||[];return e.length>0&&e.every(n=>d.goalTaskDone(n))?`Done ✅${t.locked?" 🔒":""}`:t.terminated?`Terminated ⛔${t.locked?" 🔒":""}`:t.locked?`Locked${t.locked?" 🔒":""}`:"Open"}function ko(t){const{pin:e,slots:a}=t,n=a.map(i=>i.label);return e.mode==="forever"?"↻ Every day · 1×/day":e.mode==="until"?`↻ ${n.join(", ")}`:e.mode==="weekly"?`↻ ${n.join(", ")} · ${a.length}×/week`:e.mode==="monthly"?`↻ ${n.join(", ")} · ${a.length}×/month`:e.mode==="yearly"?`↻ ${n.join(", ")} · ${a.length}×/year`:`↻ ${n.join(", ")} · ${a.length} date${a.length===1?"":"s"}`}function $o(t,e,a){const n=d.goalTaskDone(e),i=d.goalTaskSchedule(e),s=Array.isArray(e.checked)?e.checked:[],r=a?'disabled title="Unlock the goal to edit its tasks"':"";return`
    <div class="goal-task-row ${n?"done":""}">
      <div class="goal-task-head">
        <button type="button" class="goal-task-check ${n?"on":""}" data-action="toggle-goal-item" data-id="${t.id}" data-item="${e.id}" data-done="${n?"true":"false"}" ${r} aria-label="${n?"Mark not done":"Mark done"}">${n?"✓":""}</button>
        <span class="goal-task-title">${p(e.title)}</span>
        ${e.date?`<button type="button" class="goal-date-pill" data-action="pick-date" data-date="${p(e.date)}" title="Open ${p(e.date)}">${p(e.date)}</button>`:""}
        ${a?"":`<input type="date" class="goal-task-date" data-goal-date="${t.id}:${e.id}" value="${p(e.date||"")}" aria-label="Assigned day for ${p(e.title)}" title="Assign a day" />`}
        ${a?"":`<button class="mini-btn" data-action="remove-goal-item" data-id="${t.id}" data-item="${e.id}" title="Remove from goal" aria-label="Remove from goal">✕</button>`}
      </div>
      ${i?`
            <div class="goal-task-repeat">
              <span class="repeat-line">${ko(i)} — tick all ${i.slots.length} to finish</span>
              <div class="repeat-chips">
                ${i.slots.map(o=>{const l=s.includes(o.key);return`<button type="button" class="repeat-chip ${l?"on":""}" data-action="toggle-goal-slot" data-id="${t.id}" data-item="${e.id}" data-slot="${p(o.key)}" data-on="${l?"true":"false"}" aria-pressed="${l?"true":"false"}" ${r}>${l?"✓ ":""}${p(o.label)}</button>`}).join("")}
              </div>
            </div>
          `:""}
    </div>
  `}function wo(t){const e=t.tasks||[],a=e.filter(y=>d.goalTaskDone(y)).length,n=e.length>0&&a===e.length,i=!!t.locked,s=!!t.terminated,r=!i&&!s,o=vn(t),l=e.length?Math.round(a/e.length*100):0,u=n?"gstatus-done":s?"gstatus-term":i?"gstatus-locked":"gstatus-open",g=d.getBadges().some(y=>y.goalId===t.id),v=["manual","title","date","open"].includes(t.sortMode)?t.sortMode:"manual",m=[...e];return v==="title"?m.sort((y,A)=>y.title.localeCompare(A.title)):v==="date"?m.sort((y,A)=>(y.date||"9999").localeCompare(A.date||"9999")||y.title.localeCompare(A.title)):v==="open"&&m.sort((y,A)=>(d.goalTaskDone(y)?1:0)-(d.goalTaskDone(A)?1:0)||y.title.localeCompare(A.title)),`
    <article class="manage-card task-list-goal ${n?"goal-earned":""}">
      <div class="section-head">
        <div>
          <div class="item-title">${We(t.tier)} ${p(t.title)} <span class="gstatus ${u}">${o}</span></div>
          <div class="item-meta">“${p(t.rewardTitle)}” · ${a}/${e.length} tasks · ${g?"Badge earned ✓":"Not earned yet"}${n?" · All done ✓":s?" · list closed":""}</div>
          <div class="bar"><span style="width:${l}%"></span></div>
        </div>
        <div class="mini-actions">
          ${i?"":`<button class="mini-btn on" data-action="open-edit-goal" data-id="${t.id}">Edit</button>`}
          ${i?`<button class="mini-btn" data-action="unlock-goal" data-id="${t.id}" title="Unlock to edit the goal${s?" (terminated goals still take no new tasks)":""}">🔓 Unlock</button>`:`<button class="mini-btn" data-action="lock-goal" data-id="${t.id}"${e.length&&!n?' title="Lock now — an unfinished goal stays terminated"':""}>🔒 Lock</button>`}
          <button class="mini-btn" data-action="remove-goal" data-id="${t.id}">✕</button>
        </div>
      </div>
      <div class="goal-sort-row">
        <span class="item-meta">Sort tasks</span>
        <select class="goal-sort-select" data-goal-sort="${t.id}" aria-label="Sort tasks in ${p(t.title)}">
          ${[["manual","Manual"],["title","Title A-Z"],["date","By assigned day"],["open","Not done first"]].map(([y,A])=>`<option value="${y}" ${v===y?"selected":""}>${A}</option>`).join("")}
        </select>
      </div>
      <div class="goal-task-list">
        ${e.length?m.map(y=>$o(t,y,i)).join(""):'<p class="item-meta">No tasks yet — add the first one below, or attach tasks from the task form (Select Goal).</p>'}
      </div>
      ${r?`
            <div class="goal-task-add">
              <input id="goal-item-input-${t.id}" maxlength="120" placeholder="New task for this goal…" aria-label="New task for ${p(t.title)}" />
              <input type="date" id="goal-item-date-${t.id}" class="goal-item-date" aria-label="Assigned day (optional)" title="Assign a day (optional)" />
              <button class="primary-btn compact-btn" data-action="add-goal-item" data-id="${t.id}">Add</button>
            </div>
          `:s?'<p class="item-meta">⛔ Terminated before the list was finished — no more tasks can be added, even after unlocking.</p>':'<p class="item-meta">🔒 Goal is done — unlock it to add or edit tasks.</p>'}
    </article>
  `}function et(t,{icon:e,title:a,hint:n},i){const s=le.has(t);return`
    <section class="settings-sec ${s?"open":""}">
      <button type="button" class="settings-sec-head" data-action="toggle-settings-section" data-id="${t}" aria-expanded="${s?"true":"false"}">
        <span class="settings-sec-ico" aria-hidden="true">${e}</span>
        <span class="settings-sec-titles">
          <span class="settings-sec-name">${a}</span>
          ${n?`<span class="settings-sec-hint">${n}</span>`:""}
        </span>
        <span class="settings-sec-chev" aria-hidden="true">${s?"▾":"▸"}</span>
      </button>
      ${s?`<div class="settings-sec-body">${i}</div>`:""}
    </section>
  `}function So(){return`      <div class="section-head goals-intro">
        <p class="muted tight" style="max-width:270px">Do a habit / pinned task N days in a row, or collect N perfect (100%) days — earn an Iron, Bronze, Silver or Gold badge with your own title.</p>
        <button class="ghost-btn compact" data-action="open-goal">Add goal</button>
      </div>
      <div class="habit-manage">
        ${d.getGoals().length?d.getGoals().map(t=>{var i,s;if(t.kind==="task-list")return wo(t);const e=d.goalProgress(t,b),a=d.getBadges().some(r=>r.goalId===t.id),n=t.kind==="habit-streak"?((i=d.findHabit(t.targetId))==null?void 0:i.name)||"Deleted habit":t.kind==="task-streak"?((s=d.findPinnedTask(t.targetId))==null?void 0:s.title)||"Deleted task":"Any day at 100%";return`
                    <article class="manage-card goal-card ${a?"goal-earned":""}">
                      <div class="section-head">
                        <div>
                          <div class="item-title">${We(t.tier)} ${p(t.title)}</div>
                          <div class="item-meta">${Qi(t.tier)} · “${p(t.rewardTitle)}” · ${p(n)}</div>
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
                  <div class="reward-medal">${We(t.tier)}</div>
                  <div>
                    <div class="item-title">${p(t.rewardTitle||t.title)}</div>
                    <div class="item-meta">${p(t.title)} · ${_((t.earnedAt||"").slice(0,10))}</div>
                  </div>
                  <button class="mini-btn" data-action="remove-badge" data-id="${t.id}">✕</button>
                </article>
              `).join("")}
            </div>
          `:""}
`}function xo(){const t=d.getSettings(),e=d.getAllHabits();return[...d.getPinnedHabits(),...e.filter(n=>!n.pin)],d.getArchivedHabits(),d.getPinnedTasks(),d.lockedReports(),`
    <div class="topbar">
      <div>
        <p class="kicker">Admin rules</p>
        <h1>Settings</h1>
      </div>
      <button class="ghost-btn compact ${pt?"on":""}" data-action="toggle-settings-edit" aria-pressed="${pt}">${pt?"Done":"Edit Mode"}</button>
    </div>
    <p class="muted tight settings-sec-lead">Sections are closed by default — tap a title to open and edit it.</p>

    ${et("tutorials",{icon:"📚",title:"Tutorials",hint:"Illustrated guide to the app & its usage"},vo())}

    ${et("report-lock",{icon:"🔒",title:"Report lock",hint:`Auto-lock at ${t.lockTime}`},`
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
          ${[0,1,2,3,4,5,6].map(n=>{const i=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];return`<option value="${n}" ${d.getWeekStart()===n?"selected":""}>${i[n]}</option>`}).join("")}
        </select>
      </label>
      <p class="item-meta">Applies to the Week tab, week exports, and pin calendars.</p>
    `)}

    ${et("appearance",{icon:"🎨",title:"Appearance",hint:d.getTheme()==="dark"?"🌙 Dark mode":"☀️ Light mode"},`
      <p class="muted tight">Pick Dark or Light mode. It applies everywhere, instantly.</p>
      <div class="chip-row">
        <button type="button" class="chip ${d.getTheme()==="dark"?"on":""}" data-action="set-theme" data-theme="dark">🌙 Dark</button>
        <button type="button" class="chip ${d.getTheme()==="light"?"on":""}" data-action="set-theme" data-theme="light">☀️ Light</button>
      </div>
    `)}

    ${et("install",{icon:"📲",title:"Install app",hint:window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches?"Installed ✓":"Add to home screen"},`
      <p class="muted tight">Put Second Mind on your home screen for fullscreen offline use. Open it over http://localhost or https — it cannot install from a file:// page.</p>
      ${window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches?'<p class="item-meta">Installed — running as app ✓</p>':'<button class="primary-btn full" data-action="install-app">Install Second Mind</button>'}
    `)}

    ${et("updates",{icon:"🔄",title:"App updates",hint:`${Xe?"Update ready":p($i)}`},`
      <p class="muted tight">The app works fully offline. Only checking for updates needs internet. Tapping Check for updates installs the newest version automatically (a JSON backup of your data is saved first). Your data stays on this device.</p>
      <p class="item-meta">Version: ${p($i)}</p>
      <p class="item-meta">📅 ${p(Zs())}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button class="primary-btn" data-action="check-updates" ${At?"disabled":""}>${At?"Checking…":"Check for updates"}</button>
        ${Xe?'<button class="primary-btn" data-action="apply-update">Restart with update</button>':""}
      </div>
      <p class="item-meta">${p(Tt)}</p>
    `)}

    ${et("backup",{icon:"💾",title:"Data backup",hint:Ks()},`
      <p class="muted tight"><b>Auto-save:</b> pick a folder once (Chrome/Edge on desktop) and every change is written straight to <b>second-mind.json</b> inside it — your data lives on disk and no longer depends on browser storage. The browser keeps only a fast copy; if it is ever cleared, choose the same folder again and everything comes back. On phones no folder is available, so data stays in the browser — use Export backup there. Import accepts full backups (<b>second-mind-backup-*.json</b>) or month/week report exports, which are added as locked history.</p>
      <p class="item-meta">${p(to())}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        ${d.folderStatus()==="prompt"||d.folderStatus()==="denied"?'<button class="primary-btn" data-action="grant-folder">Allow access</button>':""}
        ${d.folderStatus()==="unsupported"?"":d.getFolderHandle()?'<button class="ghost-btn compact" data-action="choose-folder">Change folder</button><button class="ghost-btn compact" data-action="forget-folder">Unlink</button>':'<button class="primary-btn" data-action="choose-folder">Choose data folder</button>'}
        <button class="primary-btn" data-action="backup-now">Export backup now</button>
        <button class="ghost-btn compact" data-action="trigger-import">Import backup</button>
      </div>
      <input type="file" id="backup-file" accept="application/json,.json" hidden />
      <div id="folder-backup-list" style="margin-top:10px"></div>
    `)}

    ${et("drive",{icon:"☁️",title:"Google Drive sync",hint:ao()},no())}


  `}function Ao(){const t=d.getSettings(),e=d.getAllHabits(),a=d.getPinnedHabits(),n=[...a,...e.filter(o=>!o.pin)],i=d.getArchivedHabits(),s=d.getPinnedTasks(),r=d.lockedReports();return`
    <div class="topbar">
      <div>
        <p class="kicker">Manage</p>
        <h1>Manage</h1>
      </div>
      <button class="ghost-btn compact ${pt?"on":""}" data-action="toggle-settings-edit" aria-pressed="${pt}">${pt?"Done":"Edit Mode"}</button>
    </div>
    <p class="muted tight settings-sec-lead">Categories, tags, locked reports, habits and pinned tasks live here now. Tick habits or pinned tasks, then group them.</p>

    ${et("categories",{icon:"🗂️",title:"Categories",hint:`${d.getCategories().length}`},`
      <p class="muted tight">Add your own categories — they appear in forms, Activities and exports. Tap a category to open it, set its colour, then type its goals as bullet points and press Save.</p>
      <div class="cat-expand-row">
        <button class="mini-btn" data-action="expand-cats">Expand all</button>
        <button class="mini-btn" data-action="collapse-cats">Collapse all</button>
      </div>
      <div class="habit-manage">
        ${d.getCategories().map(o=>{const l=d.getCustomCategories().some(w=>w.id===o.id),u=o.color||q(o.id),g=o.goals||"",v=ye(g),m=Yt.has(o.id)?Yt.get(o.id):g,y=ve(ye(m))!==ve(v),A=Lt.has(o.id);return`
              <article class="manage-card cat-manage-card ${A?"open":""}">
                <div class="cat-manage-head">
                  <button type="button" class="cat-manage-toggle" data-action="toggle-cat" data-id="${o.id}" aria-expanded="${A?"true":"false"}" aria-controls="cat-editor-${o.id}">
                    <span class="cat-chevron" aria-hidden="true">${A?"▾":"▸"}</span>
                    <i class="cat-swatch" style="background:${p(u)}"></i>
                    <span class="cat-manage-name">${p(kt(o.id))}</span>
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
                            <input type="color" data-cat-color="${o.id}" value="${p(u)}" aria-label="Colour for ${p(o.label||kt(o.id))}" />
                          </label>
                          <div class="cat-goals-wrap">
                            <label>Goals — one per line
                              <textarea data-cat-goals="${o.id}" maxlength="1000" placeholder="• Goal one&#10;• Goal two&#10;• Goal three" style="min-height:90px">${p(m)}</textarea>
                            </label>
                            <div class="cat-save-row">
                              <button class="primary-btn compact-btn" data-action="save-cat-goals" data-id="${o.id}">${y?"Save goals":"Saved"}</button>
                              <button class="ghost-btn compact" data-action="reset-cat-goals" data-id="${o.id}" ${y?"":"hidden"}>Discard</button>
                            </div>
                            <p class="item-meta cat-goal-hint">${y?"Unsaved changes — press Save to keep them offline and in backups.":"Saved on this device and included in every backup."}</p>
                          </div>
                        </div>
                      </div>
                    `:v.length?`<ul class="note-list cat-goal-preview">${v.map(w=>`<li>${p(w)}</li>`).join("")}</ul>`:'<p class="item-meta">No goals yet — open this category to add some.</p>'}
              </article>
            `}).join("")}
      </div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <input id="new-category" maxlength="30" placeholder="New category name…" style="flex:1;min-width:0" />
        <button class="primary-btn compact-btn" data-action="add-category">Add</button>
      </div>
    `)}

    ${et("tags",{icon:"🏷️",title:"Tags",hint:`${d.getAllTags().length}`},`
      <p class="muted tight">Rename a tag everywhere at once, or delete it from all habits and tasks. New tags are added inside any habit/task form.</p>
      <div class="habit-manage">
        ${(()=>{const o=d.getAllTags();return o.length?o.map(({tag:l,count:u})=>`
              <article class="manage-card">
                <div class="section-head">
                  <div>
                    <div class="item-title">#${p(l)}</div>
                    <div class="item-meta">Used ${u} time${u===1?"":"s"}</div>
                  </div>
                  <div class="mini-actions">
                    <button class="mini-btn on" data-action="rename-tag" data-tag="${p(l)}">Rename</button>
                    <button class="mini-btn" data-action="delete-tag" data-tag="${p(l)}">✕</button>
                  </div>
                </div>
              </article>
            `).join(""):'<div class="empty">No tags yet — add some in a habit or task form.</div>'})()}
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <select id="tag-habit-pick" style="flex:1;min-width:0">
          ${d.getAllHabits().map(o=>`<option value="${o.id}">${p(o.name)}</option>`).join("")}
        </select>
        <input id="new-tag" maxlength="20" placeholder="New tag…" style="flex:1;min-width:0" />
        <button class="primary-btn compact-btn" data-action="add-tag">Add</button>
      </div>
    `)}


    ${et("locked-reports",{icon:"📅",title:"Locked reports",hint:`${r.length} locked`},`
      <div class="section-head">
        <p class="muted tight" style="max-width:260px">Red = locked, green = open. Tap days to select them, then lock or unlock all at once.</p>
        <div class="date-nav">
          <button class="icon-btn" data-action="locked-cal-nav" data-dir="-1" aria-label="Previous month">‹</button>
          <button class="icon-btn" data-action="locked-cal-nav" data-dir="1" aria-label="Next month">›</button>
        </div>
      </div>
      ${qs(r)}
      ${W.length?`
        <div class="chip-row" style="margin-top:10px">
          ${[...W].sort().map(o=>`<button type="button" class="chip on" data-action="toggle-locked-day" data-date="${o}" title="Tap to remove">${o} ✕</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="primary-btn" style="flex:1" data-action="lock-selected">🔒 Lock ${W.length} day${W.length===1?"":"s"}</button>
          <button class="ghost-btn" style="flex:1" data-action="unlock-selected">🔓 Unlock ${W.length} day${W.length===1?"":"s"}</button>
        </div>
      `:""}
    `)}

    ${et("habits",{icon:"✅",title:"Habits",hint:`${n.length}`},`
      <div class="section-head">
        <p class="muted tight" style="max-width:280px">Tap a habit to see its activity. In Edit Mode, edit habits and reorder pinned habits.</p>
        <button class="ghost-btn compact" data-action="open-add-habit">Add</button>
      </div>
      ${Ei("habit")}
      <div class="habit-manage">
        ${n.length?n.map(o=>{const l=Re.has(o.id),u=o.pin?a.findIndex(v=>v.id===o.id):-1,g=l?d.getHabitActivity(o.id,20):[];return`
                    <article class="manage-card setting-habit-card ${l?"open":""}" style="${o.pin?`border-left:4px solid ${q(o.category)}`:""}">
                      <div class="section-head">
                        <label class="manage-select"><input type="checkbox" data-manage-select="habit" data-id="${o.id}" ${me.has(o.id)?"checked":""} aria-label="Select habit for a group" /></label>
                        <button type="button" class="setting-habit-toggle" data-action="toggle-setting-habit" data-id="${o.id}" aria-expanded="${l?"true":"false"}">
                          <span class="setting-habit-chevron" aria-hidden="true">${l?"▾":"▸"}</span>
                          <span class="setting-habit-heading">
                            <span class="item-title">${p(o.name)}</span>
                            <span class="item-meta">${vt(o.category)} · ${o.pin?st(o.pin):"Not pinned"} · +${d.habitPoints(o,b)} pts ${t.showConscious!==!1?Number(o.consciousPoints)?`· 🧠 +${o.consciousPoints}`:"· No conscious pts":""} ${be(o,b)} · ${ke(d.habitStreak(o.id,b))}</span>
                          </span>
                        </button>
                        <div class="mini-actions">
                          ${pt?`
                            <button class="mini-btn on" data-action="open-edit-habit" data-id="${o.id}" aria-label="Edit ${p(o.name)}">Edit</button>
                            ${o.pin?`
                              <button class="mini-btn" data-action="move-pinned-habit" data-id="${o.id}" data-dir="-1" ${u===0?"disabled":""} aria-label="Move ${p(o.name)} up" title="Move up">↑</button>
                              <button class="mini-btn" data-action="move-pinned-habit" data-id="${o.id}" data-dir="1" ${u===a.length-1?"disabled":""} aria-label="Move ${p(o.name)} down" title="Move down">↓</button>
                            `:""}
                            <button class="mini-btn ${o.pin?"on":""}" data-action="open-pin-habit" data-id="${o.id}" aria-label="${o.pin?"Change pin schedule":"Pin habit"}">${C("pin")}</button>
                            <button class="mini-btn" data-action="remove-habit" data-id="${o.id}" aria-label="Remove ${p(o.name)}">✕</button>
                          `:""}
                        </div>
                      </div>
                      ${l?`
                        <div class="setting-habit-details">
                          ${o.description?`<p class="item-desc">${p(o.description)}</p>`:'<p class="item-meta">No description yet.</p>'}
                          ${ot(o.tags)}
                          <div class="setting-habit-activity">
                            <div class="item-title">Recent activity</div>
                            ${g.length?g.map(v=>`
                              <button type="button" class="setting-habit-activity-row" data-action="open-habit-activity-date" data-date="${v.date}">
                                <span>${_(v.date)}</span>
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

    ${i.length?et("deleted-habits",{icon:"🗑️",title:"Deleted habits",hint:`${i.length} — history kept`},`
      <p class="muted tight">Deleting a habit never erases history: days that already recorded it keep it and its points. Restore a habit to bring it back on future days.</p>
      <div class="habit-manage">
        ${i.map(o=>`
                    <article class="manage-card archived" style="border-left:4px solid ${q(o.category)}">
                      <div class="section-head">
                        <div>
                          <div class="item-title">${p(o.name)}</div>
                          <div class="item-meta">${vt(o.category)} · +${d.habitPoints(o,(o.archivedAt||"").slice(0,10))} pts${o.pin?` · ${st(o.pin)}`:" · Pin ended"} · ${Da(o.archivedAt)}</div>
                          ${o.description?`<p class="item-desc">${p(o.description)}</p>`:""}
                          ${ot(o.tags)}
                        </div>
                        <div class="mini-actions">
                          <button class="mini-btn on" data-action="restore-habit" data-id="${o.id}">${C("undo")}</button>
                        </div>
                      </div>
                    </article>
                  `).join("")}
      </div>
    `):""}

    ${et("pinned-tasks",{icon:"📌",title:"Pinned tasks",hint:`${s.length}`},`
      <p class="muted tight">Pinned tasks appear automatically on matching days.</p>
      ${Ei("pinnedTask")}
      <div class="habit-manage">
        ${s.length?s.map(o=>`
                    <article class="manage-card" style="border-left:4px solid ${q(o.category)}">
                      <div class="section-head">
                        <div>
                          <label class="manage-select"><input type="checkbox" data-manage-select="pinnedTask" data-id="${o.id}" ${he.has(o.id)?"checked":""} aria-label="Select pinned task for a group" /></label>
                          <div class="item-title">${p(o.title)}</div>
                          <div class="item-meta">${vt(o.category)} · ${st(o.pin)} · +${o.points} pts</div>
                          ${o.description?`<p class="item-desc">${p(o.description)}</p>`:""}
                          ${ot(o.tags)}
                        </div>
                        <div class="mini-actions">
                          ${pt?`
                            <button class="mini-btn on" data-action="open-edit-pinned-task" data-id="${o.id}" aria-label="Edit ${p(o.title)}">Edit</button>
                            <button class="mini-btn" data-action="move-pinned-task" data-id="${o.id}" data-dir="-1" ${s.indexOf(o)===0?"disabled":""} aria-label="Move ${p(o.title)} up" title="Move up">↑</button>
                            <button class="mini-btn" data-action="move-pinned-task" data-id="${o.id}" data-dir="1" ${s.indexOf(o)===s.length-1?"disabled":""} aria-label="Move ${p(o.title)} down" title="Move down">↓</button>
                            <button class="mini-btn on" data-action="open-pin-template" data-id="${o.id}" aria-label="Change repeat schedule">${C("pin")}</button>
                            <button class="mini-btn" data-action="unpin-template" data-id="${o.id}" aria-label="Unpin ${p(o.title)}">✕</button>
                          `:""}
                        </div>
                      </div>
                    </article>
                  `).join(""):'<div class="empty">Pin a task from Today to repeat it.</div>'}
      </div>
    `)}
    ${Ws()}
  `}function B(t){if(/^\d{4}-\d{2}$/.test(String(t||"")))return String(t);if(/^\d{4}-\d{2}-\d{2}$/.test(String(t||"")))return String(t).slice(0,7);const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}`}function zt(t,e){const[a,n]=String(t).split("-").map(Number),i=new Date(a,(n||1)-1+e,1);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}`}function Gt(t){const[e,a]=String(t).split("-").map(Number);return new Date(e,(a||1)-1,1).toLocaleDateString(void 0,{month:"long",year:"numeric"})}function Ae(){const t=d.getWeekStart(),e=It.findIndex(a=>a.value===t);return e<=0?It:[...It.slice(e),...It.slice(0,e)]}function Te(t){const[e,a]=String(t).split("-").map(Number),i=(new Date(e,a-1,1).getDay()-d.getWeekStart()+7)%7,s=new Date(e,a,0).getDate(),r=[];for(let o=0;o<i;o++)r.push(null);for(let o=1;o<=s;o++)r.push(`${e}-${String(a).padStart(2,"0")}-${String(o).padStart(2,"0")}`);return r}function Ni(t,e,a){const n=new Set(a||[]),i=Te(e);return`
    <div class="pin-cal" data-cal="${t}">
      <div class="pin-cal-head">
        <button type="button" class="mini-btn" data-action="pin-cal-nav" data-target="${t}" data-dir="-1" aria-label="Previous month">‹</button>
        <b>${Gt(e)}</b>
        <button type="button" class="mini-btn" data-action="pin-cal-nav" data-target="${t}" data-dir="1" aria-label="Next month">›</button>
      </div>
      <div class="pin-cal-grid pin-cal-week">
        ${Ae().map(s=>`<span>${s.label.slice(0,1)}</span>`).join("")}
      </div>
      <div class="pin-cal-grid">
        ${i.map(s=>s?`<button type="button" class="pin-cal-day ${n.has(s)?"on":""}" data-action="toggle-pin-date" data-target="${t}" data-date="${s}">${Number(s.slice(8,10))}</button>`:"<span></span>").join("")}
      </div>
    </div>
  `}function To(t,e){const a=(t==null?void 0:t.mode)||"forever",n=(t==null?void 0:t.until)||"",i=((t==null?void 0:t.weekdays)||[]).map(Number),s=((t==null?void 0:t.monthDays)||[]).map(Number),r=Array.isArray(t==null?void 0:t.yearDays)?[...t.yearDays].sort():[],o=Array.isArray(t==null?void 0:t.customDates)?[...t.customDates].sort():[],l=Array.isArray(t==null?void 0:t.exceptDates)?[...t.exceptDates].sort():Array.isArray(t==null?void 0:t.exceptions)?[...t.exceptions].sort():[],u=e&&e._exceptCal||B(b),g=e&&e._customCal||B(b),v=e&&e._yearMonth||"01";return`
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
      <input name="until" type="date" value="${n}" />
    </label>
    <div class="pin-weekdays" style="${a==="weekly"?"":"display:none"}">
      <p class="item-meta">Repeat every</p>
      <div class="chip-row">
        ${It.map(m=>`
            <button type="button" class="chip weekday ${i.includes(m.value)?"on":""}" data-action="toggle-weekday" data-day="${m.value}">
              ${m.label}
            </button>
          `).join("")}
      </div>
    </div>
    <div class="pin-monthdays" style="${a==="monthly"?"":"display:none"}">
      <p class="item-meta">Repeat every month on day</p>
      <div class="chip-row">
        ${Array.from({length:31},(m,y)=>y+1).map(m=>`<button type="button" class="chip monthday ${s.includes(m)?"on":""}" data-action="toggle-monthday" data-day="${m}">${m}</button>`).join("")}
      </div>
    </div>
    <div class="pin-yeardays" style="${a==="yearly"?"":"display:none"}">
      <p class="item-meta">Repeat every year on (month + day)</p>
      <div class="row-2">
        <label>Month
          <select id="year-month-select">
            ${Array.from({length:12},(m,y)=>y+1).map(m=>`<option value="${String(m).padStart(2,"0")}" ${v===String(m).padStart(2,"0")?"selected":""}>${new Date(2e3,m-1,1).toLocaleDateString(void 0,{month:"long"})}</option>`).join("")}
          </select>
        </label>
        <label>Day
          <select id="year-day-select">
            ${Array.from({length:31},(m,y)=>y+1).map(m=>`<option value="${String(m).padStart(2,"0")}">${m}</option>`).join("")}
          </select>
        </label>
      </div>
      <button type="button" class="ghost-btn compact" data-action="add-year-day" style="margin-top:8px">Add yearly date</button>
      <div class="chip-row" style="margin-top:8px">
        ${r.length?r.map(m=>`<button type="button" class="chip on" data-action="remove-year-day" data-date="${m}" title="Tap to remove">${m} ✕</button>`).join(""):'<span class="item-meta">No yearly dates yet.</span>'}
      </div>
    </div>
    <div class="pin-customdays" style="margin-top:4px">
      <p class="item-meta"><b style="color:var(--text)">Extra custom dates</b> — also show on these days. Combines with Weekly / Monthly / Yearly; pick the <b style="color:var(--text)">Custom</b> mode to show <i>only</i> on these days. Tap days on the calendar.</p>
      ${Ni("custom",g,o)}
      <div class="chip-row" style="margin-top:8px">
        ${o.length?o.map(m=>`<button type="button" class="chip on" data-action="toggle-pin-date" data-target="custom" data-date="${m}" title="Tap to remove">${m} ✕</button>`).join(""):'<span class="item-meta">No extra custom dates.</span>'}
      </div>
    </div>
    <div class="pin-exceptions" style="margin-top:4px">
      <p class="item-meta"><b style="color:var(--text)">Exceptions</b> — skip these days (tap days on the calendar). Applies to every repeat mode.</p>
      ${Ni("except",u,l)}
      <div class="chip-row" style="margin-top:8px">
        ${l.length?l.map(m=>`<button type="button" class="chip on" data-action="toggle-pin-date" data-target="except" data-date="${m}" title="Tap to remove">${m} ✕</button>`).join(""):'<span class="item-meta">No exceptions.</span>'}
      </div>
    </div>
  `}function Do(){if(!T)return"";if(T==="day-cal"){const t=B(b),e=Te(t),a=d.todayKey();return`
      <div class="modal-backdrop open" data-action="close-modal">
        <div class="sheet day-cal">
          <div class="handle"></div>
          <h2>Jump to day</h2>
          <p class="item-meta">Tap a day to open its report.</p>
          <div class="pin-cal">
            <div class="pin-cal-head"><b>${Gt(t)}</b></div>
            <div class="pin-cal-grid pin-cal-week">
              ${Ae().map(n=>`<span>${n.label.slice(0,1)}</span>`).join("")}
            </div>
            <div class="pin-cal-grid">
              ${e.map(n=>n?`<button type="button" class="pin-cal-day ${[n===b?"on":"",n===a?"is-today":""].filter(Boolean).join(" ")}" data-action="pick-day-cal" data-date="${n}" title="Open the report for ${p(n)}"><b>${Number(n.slice(8,10))}</b></button>`:"<span></span>").join("")}
            </div>
          </div>
          <button class="ghost-btn full" data-action="close-modal">Cancel</button>
        </div>
      </div>
    `}if(T==="choose")return`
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
    `;if(T==="habit"||T==="task"||T==="edit-habit"||T==="edit-task"||T==="edit-pinned-task"){const t=T==="habit"||T==="edit-habit",e=T.startsWith("edit-"),a=$||{},n=a.category||(t?"physically":"mentally"),i=Math.max(0,Math.min(5,Number(a.rating)||0)),s=Array.isArray(a.tags)?a.tags.join(", "):a.tags||"",r=a.consciousPoints!=null?Number(a.consciousPoints):a.conscious!=null?Number(a.conscious):0,o=t?d.habitUpgradeEntry(a.id||"",b):null,l=a.upgradeType||(o?o.type:"count"),u=a.upgradeValue!==void 0&&a.upgradeValue!==""?a.upgradeValue:o?o.value:"",g=a._upgradeDirection||"upgrade",v=!!a._upgradePanel,m=Number(a.points)||(t?10:5);return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="${T}" data-id="${a.id||""}">
          <div class="handle"></div>
          <h2>${e?"Edit":"New"} ${t?"habit":"task"}</h2>
          <div class="form" style="margin-top:14px">
            <label>
              ${t?"Habit name":"Task name"}
              <input name="title" required maxlength="60" value="${p(a.title||a.name||"")}" placeholder="${t?"Meditate":"Finish report"}" />
            </label>
            ${(()=>{const y=T==="edit-task";if(t||!(T==="task"||y)||!d.taskListGoals().length)return"";const A=y?d.openTaskListGoals():d.taskListGoals(),w=y?"Attach to Goal List":"Select Goal",D=y?"Not attached to a goal":"No goal — add to today's task list",S=y?"Picking a goal adds this task to that goal’s list as well (open goals only).":"A goal attached here puts the task on that goal’s list instead of today’s list.";return`
                <div>
                  <p class="item-meta">${w}</p>
                  ${y&&!A.length?'<p class="item-meta">No open list-of-tasks goals — unlock a goal first to attach to it.</p>':`
                  <label style="margin-top:6px">
                    Attach this task to a list-of-tasks goal (optional)
                    <select name="goalTarget">
                      <option value="">${D}</option>
                      ${A.map(P=>{const x=!P.locked;return`<option value="${P.id}" ${x?"":"disabled"}>${p(P.title)} — ${vn(P)}</option>`}).join("")}
                    </select>
                  </label>`}
                  <p class="item-meta">${S}</p>
                </div>
              `})()}
            ${t?`
                  <label>
                    Description (optional)
                    <textarea name="description" maxlength="2000" placeholder="Why this habit matters, extra notes...">${p(a.description||"")}</textarea>
                  </label>
                `:`
                  <label>
                    Description (optional)
                    <textarea name="description" maxlength="240" placeholder="Why this matters, extra notes...">${p(a.description||"")}</textarea>
                  </label>
                  <div>
                    <p class="item-meta">Rating (optional, info only — does not change points)</p>
                    <div class="chip-row rating-row">
                      <button type="button" class="chip ${i===0?"on":""}" data-action="set-rating" data-rating="0">No rating</button>
                      ${[1,2,3,4,5].map(y=>`
                            <button type="button" class="chip ${i===y?"on":""}" data-action="set-rating" data-rating="${y}">${y}★</button>
                          `).join("")}
                    </div>
                    <input type="hidden" name="rating" value="${i}" />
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
                ${d.getCategories().map(y=>`
                    <button type="button" class="chip ${n===y.id?"on":""}" data-action="set-category" data-category="${y.id}">${p(y.label)}</button>
                  `).join("")}
              </div>
              <input type="hidden" name="category" value="${n}" />
            </div>
            <label>
              Tags (optional, comma separated)
              <input name="tags" maxlength="120" value="${p(s)}" placeholder="morning, health" />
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
                    ${l==="degree"?`<input name="upgrade" type="text" maxlength="40" value="${p(u??"")}" placeholder="e.g. Advanced" />`:`<input name="upgrade" type="number" min="1" max="9999" step="1" inputmode="numeric" value="${u??""}" placeholder="e.g. 20" />`}
                  </label>
                  <p class="item-meta">The level / count or degree you aim for each day. Changing it applies from ${p(_(b))} onward — earlier days keep their old target. Leave blank for no target.</p>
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
                            Change points? Type how many to ${g==="degrade"?"subtract":"add"} (blank = keep ${m} pts)
                            <input name="upgradePointsDelta" type="number" min="0" max="100" step="1" inputmode="numeric" placeholder="0" />
                          </label>
                          <p class="item-meta upgrade-points-preview">Points from ${p(_(b))}: ${m} → ${m}</p>
                        </div>
                      `:""}
                `:""}
            <label>
              Points${t&&e?" (use Upgrade or Degrade above to change from this day onward)":""}
              <input name="points" type="number" min="1" max="100" value="${a.points||(t?10:5)}" ${t&&e?"readonly":""} />
            </label>
            <div class="chip-row">
              ${(t?[5,10,15,20]:[5,10,15,25]).map(y=>`<button type="button" class="chip" data-action="set-points" data-points="${y}" ${t&&e?"disabled":""}>${y} pts</button>`).join("")}
            </div>
            ${t?`
                  <div>
                    <p class="item-meta">Conscious points (bonus when habit is done, 0 = Never)</p>
                    <div class="chip-row conscious-row">
                      ${[0,5,10,15,20].map(y=>`
                            <button type="button" class="chip ${r===y?"on":""}" data-action="set-conscious" data-conscious="${y}">${y===0?"Never":`+${y}🧠`}</button>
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
    `}if(T==="export"){const t=$&&$.range||"day";return`
      <div class="modal-backdrop open" data-action="close-modal">
        <div class="sheet">
          <div class="handle"></div>
          <h2>Export report</h2>
          <p class="muted tight">Date: ${_(b)}. Pick a range, then a format.</p>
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
    `}if(T==="goal"||T==="edit-goal"){const t=T==="edit-goal",e=$||{},a=e.kind||"habit-streak",n=d.getAllHabits(),i=d.getPinnedTasks(),s=e.targetId||"",r=a==="task-list"?(e.tasks||[]).filter(l=>!d.goalTaskDone(l)).length:0,o=a==="task-list"?d.goalAttachCandidates():{archived:[],unpinned:[],pinned:[]};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="${T}" data-id="${e.id||""}">
          <div class="handle"></div>
          <h2>${t?"Edit":"New"} goal</h2>
          <div class="form" style="margin-top:14px">
            <label>
              Goal title
              <input name="title" required maxlength="60" value="${p(e.title||"")}" placeholder="Exercise every day" />
            </label>
            <div>
              <p class="item-meta">Goal type</p>
              <div class="chip-row goal-kind-row">
                ${Yi.map(l=>`<button type="button" class="chip ${a===l.id?"on":""}" data-action="set-goal-kind" data-kind="${l.id}">${l.label}</button>`).join("")}
              </div>
              <input type="hidden" name="kind" value="${a}" />
              ${a==="task-list"?'<p class="item-meta">No target needed — pick the tasks to attach below. You can add more later from the task form (Select Goal) or inside Goals &amp; Rewards.</p>':""}
            </div>
            <div class="goal-attach" style="${a==="task-list"?"":"display:none"}">
              <p class="item-meta"><b style="color:var(--text)">Attach tasks</b> — tick the tasks that belong to this goal's list${r?` · already on the goal: ${r} unfinished`:""}.</p>
              ${(()=>{const l=(u,g,v)=>{const m=g.map(y=>{const A=String(y.title||"").trim();if(!A)return"";const w=y.category?`${y.category.charAt(0).toUpperCase()}${y.category.slice(1)}${y.date?` · ${y.date}`:""}`:y.date||"";return`
                        <label class="goal-attach-row">
                          <input type="checkbox" name="attachTask" value="${p(A)}" />
                          <span class="goal-attach-title">${p(A)}</span>
                          ${w?`<span class="goal-attach-meta">${p(w)}</span>`:""}
                        </label>
                      `}).filter(Boolean);return`
                    <div class="goal-attach-group">
                      <p class="goal-attach-heading">${u}</p>
                      ${m.length?m.join(""):`<p class="item-meta">${v}</p>`}
                    </div>
                  `};return`${l("Archived tasks",o.archived,"No archived tasks yet.")}${l("Unpinned tasks",o.unpinned,"No unpinned undone tasks.")}${l("Pinned tasks · Until / Custom only",o.pinned,"No pinned tasks with an Until or Custom schedule.")}`})()}
            </div>
            <label class="goal-target-habit" style="${a==="habit-streak"?"":"display:none"}">
              Habit
              <select name="habitTarget">
                ${n.map(l=>`<option value="${l.id}" ${s===l.id?"selected":""}>${p(l.name)}</option>`).join("")}
              </select>
            </label>
            <label class="goal-target-task" style="${a==="task-streak"?"":"display:none"}">
              Pinned task
              <select name="taskTarget">
                ${i.length?i.map(l=>`<option value="${l.id}" ${s===l.id?"selected":""}>${p(l.title)}</option>`).join(""):'<option value="">No pinned tasks yet</option>'}
              </select>
            </label>
            <label class="goal-target-days" style="${a==="task-list"?"display:none":""}">
              Number of days
              <input name="targetDays" type="number" min="1" max="365" value="${e.targetDays||7}" />
            </label>
            <div>
              <p class="item-meta">Badge</p>
              <div class="chip-row goal-tier-row">
                ${we.map(l=>`<button type="button" class="chip ${(e.tier||"bronze")===l.id?"on":""}" data-action="set-goal-tier" data-tier="${l.id}">${l.medal} ${l.label}</button>`).join("")}
              </div>
              <input type="hidden" name="tier" value="${e.tier||"bronze"}" />
            </div>
            <label>
              Reward title (yours)
              <input name="rewardTitle" required maxlength="60" value="${p(e.rewardTitle||"")}" placeholder="Champion" />
            </label>
            <button class="primary-btn" type="submit">Save goal</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(T==="pin"){const{kind:t,id:e,title:a,pin:n}=$||{};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet sheet-wide" data-form="pin" data-kind="${t}" data-id="${e}">
          <div class="handle"></div>
          <h2>Pin ${t==="habit"?"habit":"task"}</h2>
          <p class="muted tight">${p(a||"")}</p>
          <div class="form" style="margin-top:14px">
            ${To(n,$)}
            <button class="primary-btn" type="submit">Save pin</button>
            ${n?'<button class="ghost-btn danger" type="button" data-action="clear-pin">Unpin</button>':""}
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(T==="forward"){const{kind:t,id:e,title:a,from:n}=$||{};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="forward" data-kind="${t}" data-id="${e}">
          <div class="handle"></div>
          <h2>Forward task</h2>
          <p class="muted tight">${p(a||"")}</p>
          <p class="item-meta">From ${p(n||b)} — a copy will be created on the day you pick, marked “↩ Forwarded from ${p(n||b)}”.</p>
          <div class="form" style="margin-top:14px">
            <label>
              Forward to day
              <input name="targetDate" type="date" required value="${Ls(n||b)}" />
            </label>
            <button class="primary-btn" type="submit">Forward task →</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(T==="replace"){const{id:t,title:e,from:a,info:n}=$||{},i=n&&n.days||[];return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="replace" data-id="${t}">
          <div class="handle"></div>
          <h2>Replace habit day</h2>
          <p class="muted tight">${p(e||"")}</p>
          <p class="item-meta">Currently due on <b>${p(a||b)}</b>. Its next direct day is <b>${p(n&&n.next||"")}</b>, so the day may only move to one of the ${i.length} day${i.length===1?"":"s"} in between — the allowable replace days.</p>
          <div class="form" style="margin-top:14px">
            <div class="replace-day-grid">
              ${i.map(s=>`<button type="button" class="chip replace-day-chip" data-action="pick-replace-day" data-date="${s}">${p(s)}</button>`).join("")}
            </div>
            <input type="hidden" name="targetDate" value="${i[0]||""}" />
            <button class="primary-btn" type="submit" ${i.length?"":"disabled"}>Replace day ⇄</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(T==="image"){const{image:t,title:e}=$||{};return t?`
      <div class="lightbox-backdrop" data-action="close-modal">
        <img src="${t}" alt="${p(e||"Task photo")}" />
        <button type="button" class="ghost-btn compact lightbox-close" data-action="close-modal">✕ Close</button>
      </div>
    `:""}return""}function f(){if(la){Va();try{const t=d.isLocked(b);la.innerHTML=`
    <div class="app-shell">
      ${eo()}
      <main class="screen active${H==="today"?" home-screen":H==="habits"?" activities-screen":""}">
        ${H==="today"?Hs():""}
        ${H==="profile"?js():""}
        ${H==="history"?zs():""}
        ${H==="habits"?Xs():""}
        ${H==="manage"?Ao():""}
        ${H==="settings"?xo():""}
      </main>
      ${H==="today"&&!t?'<button class="fab" data-action="open-add" aria-label="Add">+</button>':""}
      ${H==="settings"||H==="manage"?'<button class="fab" data-action="open-add-habit" aria-label="Add habit">+</button>':""}
      <nav class="tabbar tabs-6">
        <button class="tab ${H==="today"?"active":""}" data-screen="today">${C("home")}Today</button>
        <button class="tab ${H==="habits"?"active":""}" data-screen="habits">${C("habit")}Activities</button>
        <button class="tab ${H==="history"?"active":""}" data-screen="history">${C("history")}History</button>
        <button class="tab ${H==="manage"?"active":""}" data-screen="manage">${C("manage")}Manage</button>
        <button class="tab ${H==="profile"?"active":""}" data-screen="profile">${C("profile")}Profile</button>
        <button class="tab ${H==="settings"?"active":""}" data-screen="settings">${C("settings")}Settings</button>
      </nav>
    </div>
    ${Do()}
    <div class="toast" id="toast"></div>
  `,Eo(),Gs(),Ho(),No(),Po(),ae(),Co()}catch(t){const e=t&&t.stack?String(t.stack).slice(0,400):t&&t.message?t.message:"Unknown error";la.innerHTML=`<div class="app-shell"><section class="manage-card"><h2>Could not load (Error B)</h2><p class="muted tight">${p(e)}</p><button class="primary-btn full" data-action="reload-app">Reload</button></section></div>`}}}function Co(){if(T!=="habit"&&T!=="task")return;const t=document.querySelector(".sheet");t&&(t.scrollTop=0);const e=document.querySelector('.sheet input[name="title"]');if(e)try{e.focus({preventScroll:!0})}catch{try{e.focus()}catch{}}}function Po(){document.querySelectorAll("[data-goal-date]").forEach(t=>{t.addEventListener("change",()=>{const e=String(t.dataset.goalDate||"").split(":"),a=d.setGoalItemDate(e[0],e[1],t.value);a.ok||h(a.reason||"Couldn't assign day"),f()})})}function Eo(){const t=document.getElementById("day-note");t&&t.addEventListener("input",()=>{d.isLocked(b)||d.setNote(b,t.value)})}const Mo=3e3,Lo=180,Hi=10,E={list:null,card:null,timer:null,startX:0,startY:0,dragging:!1,order0:"",swallowClick:!1,fromHandle:!1,bound:!1};function Pa(){E.timer&&(clearTimeout(E.timer),E.timer=null),E.card=null,E.fromHandle=!1}function kn(t,e){return[...t.querySelectorAll(".item-card[data-sortable]")].filter(a=>a.dataset.sortable===e).map(a=>a.dataset.id)}function Ii(t){const e=E.card,a=E.list;if(Pa(),E.list=null,E.dragging=!1,!e||(e.classList.remove("is-dragging"),a&&a.classList.remove("is-reordering"),document.body.classList.remove("is-reordering-body"),!t))return;const n=e.dataset.sortable,i=kn(a,n);i.join("|")!==E.order0&&(E.swallowClick=!0,setTimeout(()=>{E.swallowClick=!1},400),n==="habit"?(d.setHabitOrder(i),d.setHabitSort("custom")):n==="task"&&(d.setTaskOrder(b,i),d.setTaskSort("custom")),f(),h("Order saved"))}function No(){E.bound||(E.bound=!0,document.addEventListener("pointerdown",t=>{if(t.button!=null&&t.button!==0||t.target.closest("input, textarea, select, img, video, .stars, .mini-btn, .check, .fab, .tabbar"))return;const e=t.target.closest(".item-card[data-sortable]");if(!e)return;const a=e.closest(".list");if(!a||d.isLocked(b))return;const n=e.dataset.sortable,i=d.getSettings(),s=(n==="habit"?i.habitSort:i.taskSort)||"default";s!=="default"&&s!=="custom"&&(n==="habit"?d.setHabitSort("custom"):d.setTaskSort("custom"),h("Switched to Custom order so your drag sticks"));const r=t.target.closest(".drag-handle");r&&t.preventDefault(),Pa(),E.list=a,E.card=e,E.fromHandle=!!r,E.startX=t.clientX,E.startY=t.clientY,E.order0=kn(a,n).join("|"),E.timer=setTimeout(()=>{E.timer=null,!(!E.card||!E.card.isConnected)&&(E.dragging=!0,navigator.vibrate&&navigator.vibrate(15),E.card.classList.add("is-dragging"),E.list.classList.add("is-reordering"),document.body.classList.add("is-reordering-body"),h("Drag to reorder, lift to drop"))},r?Lo:Mo)},!0),document.addEventListener("pointermove",t=>{if(E.timer&&E.card&&!E.fromHandle&&(Math.abs(t.clientX-E.startX)>Hi||Math.abs(t.clientY-E.startY)>Hi)){Pa(),E.list=null;return}if(!E.dragging||!E.card)return;t.preventDefault();const e=E.card,a=E.list;if(!a)return;const n=t.clientY,i=e.dataset.sortable,s=[...a.querySelectorAll(".item-card[data-sortable]")].filter(o=>o!==e&&o.dataset.sortable===i);let r=!1;for(const o of s){const l=o.getBoundingClientRect();if(n<l.top+l.height/2){a.insertBefore(e,o),r=!0;break}}r||a.appendChild(e)},{passive:!1}),document.addEventListener("pointerup",()=>Ii(E.dragging)),document.addEventListener("pointercancel",()=>Ii(!1)),document.addEventListener("contextmenu",t=>{(E.dragging||E.card)&&t.preventDefault()}),document.addEventListener("touchmove",t=>{E.dragging&&t.preventDefault()},{passive:!1}),document.addEventListener("click",t=>{E.swallowClick&&(t.stopPropagation(),t.preventDefault())},!0))}function Ho(){const t=document.getElementById("lock-time"),e=document.getElementById("auto-lock");t&&t.addEventListener("change",()=>{d.setLockTime(t.value),h(`Lock time set to ${t.value}`),f()}),e&&e.addEventListener("change",()=>{d.setAutoLock(e.checked),h(e.checked?"Auto-lock on":"Auto-lock off"),f()}),document.querySelectorAll("[data-cat-color]").forEach(n=>{n.addEventListener("input",()=>{var s;d.updateCategory(n.dataset.catColor,{color:n.value});const i=(s=n.closest(".cat-manage-card"))==null?void 0:s.querySelector(".cat-swatch");i&&(i.style.background=n.value)})}),document.querySelectorAll("[data-cat-goals]").forEach(n=>{const i=()=>{const s=n.dataset.catGoals,r=n.closest(".cat-manage-card");if(!r)return;const o=ye((d.getCategories().find(m=>m.id===s)||{}).goals||""),l=ve(ye(n.value))!==ve(o),u=r.querySelector('[data-action="save-cat-goals"]');u&&(u.textContent=l?"Save goals":"Saved");const g=r.querySelector('[data-action="reset-cat-goals"]');g&&(g.hidden=!l);const v=r.querySelector(".cat-goal-hint");v&&(v.textContent=l?"Unsaved changes — press Save to keep them offline and in backups.":"Saved on this device and included in every backup.")};n.addEventListener("input",()=>{Yt.set(n.dataset.catGoals,n.value),i()}),n.addEventListener("change",i)});const a=document.getElementById("backup-file");a&&a.addEventListener("change",()=>{const n=a.files[0];if(!n)return;const i=new FileReader;i.onload=()=>{bn(String(i.result||""),n.name),a.value=""},i.onerror=()=>{h("Couldn't read that file."),a.value=""},i.readAsText(n)})}function h(t){const e=document.getElementById("toast");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800))}function te(){const t=d.getTheme();document.documentElement.dataset.theme=t;const e=document.querySelector('meta[name="theme-color"]');e&&(e.content=t==="light"?"#f3f1ea":"#0e1116")}function p(t){return String(t||"").split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split('"').join("&quot;")}function U(){return d.isLocked(b)?(h("This report is locked. Unlock it in Settings."),!0):!1}function ei(t){return{mode:(t==null?void 0:t.mode)||"forever",until:(t==null?void 0:t.until)||"",weekdays:Array.isArray(t==null?void 0:t.weekdays)?t.weekdays.map(Number):[],monthDays:Array.isArray(t==null?void 0:t.monthDays)?t.monthDays.map(Number):[],yearDays:Array.isArray(t==null?void 0:t.yearDays)?[...t.yearDays]:[],customDates:Array.isArray(t==null?void 0:t.customDates)?[...t.customDates]:[],exceptDates:Array.isArray(t==null?void 0:t.exceptDates)?[...t.exceptDates]:Array.isArray(t==null?void 0:t.exceptions)?[...t.exceptions]:[]}}function Io(t){const e=d.findHabit(t);e&&(T="pin",$={kind:"habit",id:t,title:e.name,pin:e.pin?ei(e.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:B(b),_customCal:B(b),_yearMonth:"01"})}function Fo(t){const e=d.findTask(b,t);if(!e)return;const a=e.sourcePinId?d.findPinnedTask(e.sourcePinId):null;T="pin",$={kind:"task",id:t,title:e.title,pin:a!=null&&a.pin?ei(a.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:B(b),_customCal:B(b),_yearMonth:"01"}}function Oo(t){const e=d.findPinnedTask(t);e&&(T="pin",$={kind:"template",id:t,title:e.title,pin:e.pin?ei(e.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:B(b),_customCal:B(b),_yearMonth:"01"})}function Ro(t){var u;const e=t.querySelector('input[name="mode"]').value,a=((u=t.querySelector('input[name="until"]'))==null?void 0:u.value)||"",n=[...t.querySelectorAll(".weekday.on")].map(g=>Number(g.dataset.day)),i=[...t.querySelectorAll(".monthday.on")].map(g=>Number(g.dataset.day)),s=$&&$.pin||{},r=Array.isArray(s.yearDays)?s.yearDays:[],o=Array.isArray(s.customDates)?s.customDates:[],l=Array.isArray(s.exceptDates)?s.exceptDates:[];return e==="until"&&!a?(h("Pick an until date"),null):e==="weekly"&&!n.length?(h("Pick at least one weekday"),null):e==="monthly"&&!i.length?(h("Pick at least one day of month"),null):e==="yearly"&&!r.length?(h("Add at least one yearly date"),null):e==="custom"&&!o.length?(h("Pick at least one custom date"),null):{mode:e,until:a,weekdays:n,monthDays:i,yearDays:r,customDates:o,exceptDates:l}}function ee(t,e,a){const n=e instanceof Blob?e:new Blob([e],{type:a||"text/plain;charset=utf-8"}),i=URL.createObjectURL(n),s=document.createElement("a");s.href=i,s.download=t,document.body.appendChild(s),s.click(),setTimeout(()=>{document.body.removeChild(s),URL.revokeObjectURL(i)},500)}function oe(t){const e=String(t??"");return/[",\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function ai(t,e){const[a,n]=d.resolveRange(t,e||b);return{range:t,start:a,end:n,rows:d.exportRows(a,n)}}function Fi(t,e){const a=t||$&&$.range||"day",{start:n,end:i,rows:s}=ai(a,e),r=[];r.push(["Second Mind export",`${n} to ${i}`].map(oe).join(",")),r.push(["Date","Type","Name","Category","Tags","Points","Rating","Earned","ConsciousPts","Status","Note/Description"].map(oe).join(",")),s.forEach(o=>{o.habits.forEach(l=>{r.push([o.date,"Habit",l.name,l.category,(l.tags||[]).join("|"),l.points,l.rating,l.earned,l.consciousPoints,l.status||(l.rating>0?"done":o.locked?"missed":"pending"),l.description||""].map(oe).join(","))}),o.tasks.forEach(l=>{r.push([o.date,"Task",l.hasImage?`${l.title} [photo]`:l.title,l.category,(l.tags||[]).join("|"),l.points,l.rating||"",l.earned,"",l.status||(l.done?"done":o.locked?"missed":"pending"),l.description||""].map(oe).join(","))}),r.push([o.date,"Summary",`Earned ${o.earned}/${o.max} (${o.percent}%)`,"","","","","","",o.locked?"locked":"open",o.note||""].map(oe).join(","))}),ee(`second-mind-${a}-${n}-to-${i}.csv`,"\uFEFF"+r.join(`
`),"text/csv;charset=utf-8"),h("Excel (CSV) exported")}function Oi(t,e){const a=t||$&&$.range||"day",{start:n,end:i,rows:s}=ai(a,e),r={app:"Second Mind",exportedAt:new Date().toISOString(),range:a,start:n,end:i,days:s};ee(`second-mind-${a}-${n}-to-${i}.json`,JSON.stringify(r,null,2),"application/json"),h("JSON exported")}function Ri(t,e){const a=t||$&&$.range||"day",{start:n,end:i,rows:s}=ai(a,e),r=s.map(l=>`
        <section style="margin-bottom:18px;border:1px solid #ddd;border-radius:12px;padding:12px">
          <h2 style="margin:0 0 4px;font-size:16px">${p(l.date)} — ${l.earned}/${l.max} pts (${l.percent}%)</h2>
          <p style="margin:0 0 8px;font-size:12px;color:#555">Habits ${l.habitScore} + Conscious ${l.consciousScore} + Tasks ${l.taskScore} · ${l.locked?"Locked":"Open"}${l.note?` · Note: ${p(l.note)}`:""}</p>
          <table style="width:100%;border-collapse:collapse;font-size:12px">
            <thead><tr><th align="left">Type</th><th align="left">Name</th><th align="left">Category</th><th>Points</th><th>Rating</th><th>Earned</th><th>Status</th></tr></thead>
            <tbody>
              ${l.habits.map(u=>`<tr><td>Habit</td><td>${p(u.name)}${u.description?` (${p(u.description)})`:""}</td><td>${p(u.category)}</td><td align="center">${u.points}${u.consciousPoints?`+${u.consciousPoints}🧠`:""}</td><td align="center">${u.rating||"-"}/5</td><td align="center">${u.earned}</td><td align="center">${u.status||(u.rating>0?"done":l.locked?"missed":"pending")}</td></tr>`).join("")}
              ${l.tasks.map(u=>`<tr><td>Task</td><td>${p(u.title)}${u.hasImage?" 📷":""}${u.description?` (${p(u.description)})`:""}</td><td>${p(u.category)}</td><td align="center">${u.points}</td><td align="center">${u.rating?`${u.rating}/5`:"-"}</td><td align="center">${u.earned}</td><td align="center">${u.status||(u.done?"done":l.locked?"missed":"pending")}</td></tr>`).join("")}
            </tbody>
          </table>
        </section>
      `).join(""),o=window.open("","_blank");if(!o){h("Popup blocked — allow popups to export PDF");return}o.document.write(`<!DOCTYPE html><html><head><title>Second Mind ${n} to ${i}</title></head><body style="font-family:sans-serif;padding:24px"><h1>Second Mind — ${n} to ${i}</h1>${r}<script>window.onload=function(){window.print()}<\/script></body></html>`),o.document.close(),h("PDF print view opened")}document.addEventListener("click",t=>{const e=t.target.closest("[data-screen]");if(e){H=e.dataset.screen,f();return}const a=t.target.closest("[data-action]");if(!a)return;const n=a.dataset.action;if(n==="close-modal"){if(T==="image"){T=null,$=null,f();return}(t.target.classList.contains("modal-backdrop")||a.classList.contains("ghost-btn"))&&(T=null,$=null,f());return}if(n==="note-bullets"){Ti("bullets");return}if(n==="note-numbered"){Ti("numbered");return}if(n==="values-bullets"){Di("bullets");return}if(n==="values-numbered"){Di("numbered");return}if(n==="pick-task-image"){const i=document.getElementById("task-image-input");i?i.click():h("Photo picking needs a browser file picker");return}if(n==="remove-task-image"){$&&($._image="",f(),h("Photo removed — save to apply"));return}if(n==="view-task-image"){const i=d.findTask(b,a.dataset.id),s=i&&i.image?i.image:$&&($._image||$.image)||"";if(!s){h("No photo on this task");return}T="image",$={image:s,title:i&&i.title||"Task photo"},f();return}if(n==="prev-day"&&wi(-1),n==="next-day"&&wi(1),n==="open-day-cal"&&(T="day-cal",$=null),n==="pick-day-cal"){T=null,$=null;const i=a.dataset.date;i&&/^\d{4}-\d{2}-\d{2}$/.test(String(i))&&(b=i)}if(n==="reload-app"){window.location.reload();return}if(n==="set-theme"){const i=a.dataset.theme==="light"?"light":"dark";d.setTheme(i),te(),h(i==="light"?"Light mode on":"Dark mode on")}if(n==="install-app"){fo();return}if(n==="check-updates"){ho();return}if(n==="apply-update"){yn();return}if(n==="backup-now"){uo();return}if(n==="trigger-import"){const i=document.getElementById("backup-file");i&&i.click();return}if(n==="choose-folder"){so();return}if(n==="grant-folder"){ro();return}if(n==="forget-folder"){oo();return}if(n==="drive-save-id"){const i=document.getElementById("drive-client-id"),s=d.setDriveClientId(i?i.value:"");h(s?"Client ID saved — press Connect to turn sync on":"That does not look like a Client ID"),f();return}if(n==="drive-clear-id"){d.setDriveClientId(""),h("Client ID cleared — sync is off"),f();return}if(n==="drive-connect"){lo();return}if(n==="drive-disconnect"){d.disconnectDrive(),h("Drive sync turned off — your data stays where it is"),f();return}if(n==="drive-enable"){d.resumeDriveSetup(),f();return}if(n==="drive-sync-now"){co();return}if(n==="restore-backup"){go(a.dataset.name);return}if(n==="goto-settings"&&(H="settings"),n==="open-add-habit"&&(T="habit",$=null),n==="open-add-task"){if(U())return;T="task",$={category:"mentally"}}if(n==="open-add"){if(U())return;T="choose",$={category:"mentally"}}if(n==="toggle-edit"&&(O=!O),n==="toggle-settings-edit"){pt=!pt,f();return}if(n==="toggle-setting-habit"){const i=a.dataset.id;Re.has(i)?Re.delete(i):Re.add(i),f();return}if(n==="toggle-settings-section"){const i=a.dataset.id;le.has(i)?le.delete(i):le.add(i),i==="tutorials"&&!le.has("tutorials")&&(Ge=null),f();return}if(n==="open-tutorial"){Ge=Ge===a.dataset.id?null:a.dataset.id,f();return}if(n==="toggle-activity-cat"){const i=a.dataset.id;Be.has(i)?Be.delete(i):Be.add(i),f();return}if(n==="toggle-home-view"){const i=a.dataset.id==="task"?"task":"habit";d.setHomeView(i,d.getHomeView(i)==="full"?"compact":"full"),f();return}if(n==="toggle-home-section"){const i=a.dataset.id==="task"?"task":"habit";d.setSectionCollapsed(i,!d.getSectionCollapsed(i)),f();return}if(n==="toggle-home-card"){const i=a.dataset.id;pe.has(i)?pe.delete(i):pe.add(i),f();return}if(n==="add-goal-item"){const i=a.dataset.id,s=document.getElementById(`goal-item-input-${i}`),r=document.getElementById(`goal-item-date-${i}`),o=d.addGoalItem(i,s?s.value:"",r?r.value:"");o.ok?h("Task added to goal"):h(o.reason||"Could not add a task"),f();return}if(n==="toggle-goal-item"){const{id:i,item:s,done:r}=a.dataset,o=d.setGoalItemDone(i,s,r!=="true");if(!o.ok){h(o.reason||"Could not update the task"),f();return}const l=o.awarded&&o.awarded.length?o.awarded:d.checkGoals(b);l.length?h(`🏅 Reward earned: ${l[0].rewardTitle}!`):o.revoked&&o.revoked.length?h("Badge returned — not earned yet"):o.autoLocked&&h("All tasks done — goal completed and locked 🔒"),f();return}if(n==="toggle-goal-slot"){const{id:i,item:s,slot:r,on:o}=a.dataset,l=d.setGoalItemSlot(i,s,r,o!=="true");if(!l.ok){h(l.reason||"Could not update the day"),f();return}const u=l.awarded||[];u.length?h(`🏅 Reward earned: ${u[0].rewardTitle}!`):l.autoLocked?h("All days ticked — goal completed and locked 🔒"):l.revoked&&l.revoked.length?h("Badge returned — not earned yet"):l.done&&h("Task complete ✓ — every pinned day ticked"),f();return}if(n==="remove-goal-item"){const i=d.findGoal(a.dataset.id),s=i?(i.tasks||[]).find(o=>o.id===a.dataset.item):null;if(s&&!window.confirm(`Remove task "${s.title}" from this goal?`))return;const r=d.removeGoalItem(a.dataset.id,a.dataset.item);h(r.ok?"Task removed from goal":r.reason||"Could not remove"),f();return}if(n==="lock-goal"){const i=d.findGoal(a.dataset.id),s=d.setGoalLocked(a.dataset.id,!0),r=i&&s.ok&&i.tasks.length>0&&!i.tasks.every(o=>d.goalTaskDone(o));s.ok?h(r?"Goal locked and terminated ⛔":"Goal locked 🔒"):h(s.reason||"Could not lock"),f();return}if(n==="unlock-goal"){const i=d.setGoalLocked(a.dataset.id,!1);h(i.ok?"Goal unlocked":i.reason||"Could not unlock"),f();return}if(n==="move-pinned-habit"){const i=d.getPinnedHabits(),s=i.findIndex(o=>o.id===a.dataset.id),r=s+(Number(a.dataset.dir)||0);if(s>=0&&r>=0&&r<i.length){const o=i[s];i[s]=i[r],i[r]=o,d.setPinnedHabitOrder(i.map(l=>l.id))}f();return}if(n==="move-pinned-task"){const i=d.getPinnedTasks(),s=i.findIndex(o=>o.id===a.dataset.id),r=s+(Number(a.dataset.dir)||0);if(s>=0&&r>=0&&r<i.length){const o=i[s];i[s]=i[r],i[r]=o,d.setPinnedTaskOrder(i.map(l=>l.id))}f();return}if(n==="open-habit-activity-date"){b=a.dataset.date,H="today",f();return}if(n==="open-edit-habit"){const i=d.findHabit(a.dataset.id);if(!i)return;T="edit-habit";const s=d.habitUpgradeEntry(i.id,b);$={id:i.id,name:i.name,description:i.description||"",points:d.habitPoints(i.id,b),category:i.category,tags:i.tags||[],consciousPoints:Number(i.consciousPoints)||0,upgradeType:s?s.type:"count",upgradeValue:s?s.value:"",_upgradeDirection:"upgrade",_upgradePanel:!1}}if(n==="open-upgrade-habit"){const i=d.findHabit(a.dataset.id);if(!i)return;T="edit-habit";const s=d.habitUpgradeEntry(i.id,b);$={id:i.id,name:i.name,description:i.description||"",points:d.habitPoints(i.id,b),category:i.category,tags:i.tags||[],consciousPoints:Number(i.consciousPoints)||0,upgradeType:s?s.type:"count",upgradeValue:s?s.value:"",_upgradeDirection:"upgrade",_upgradePanel:!0}}if(n==="open-edit-task"){if(U())return;const i=d.findTask(b,a.dataset.id);if(!i)return;T="edit-task",$={id:i.id,title:i.title,points:i.points,description:i.description,category:i.category,tags:i.tags||[],rating:Number(i.rating)||0,image:i.image||"",_image:void 0}}if(n==="open-edit-pinned-task"){const i=d.findPinnedTask(a.dataset.id);if(!i)return;T="edit-pinned-task",$={id:i.id,title:i.title,points:i.points,description:i.description||"",category:i.category,tags:i.tags||[],rating:0,image:i.image||"",_image:void 0}}if(n==="toggle-badges"&&(Qe=!Qe),n==="open-goal"&&(T="goal",$={kind:"habit-streak",targetDays:7,tier:"bronze"}),n==="open-edit-goal"){const i=d.getGoals().find(s=>s.id===a.dataset.id);if(!i)return;T="edit-goal",$={...i}}if(n==="remove-goal"&&(d.removeGoal(a.dataset.id),h("Goal removed")),n==="remove-badge"&&(d.removeBadge(a.dataset.id),h("Badge removed")),n==="rate-habit"){if(U())return;const s=d.habitRating(b,a.dataset.id)===Number(a.dataset.rating)?0:Number(a.dataset.rating);d.setHabitRating(b,a.dataset.id,s)}if(n==="rate-task"){if(U())return;const i=d.findTask(b,a.dataset.id);if(!i)return;const r=(Number(i.rating)||0)===Number(a.dataset.rating)?0:Number(a.dataset.rating);d.setTaskRating(b,a.dataset.id,r)}if(n==="open-export"&&(T="export",$={range:$&&$.range||"day"}),n==="set-export-range"){T="export",$={range:a.dataset.range||"day"},f();return}if(n==="do-export"){const i=a.dataset.format,s=$&&$.range||"day";i==="csv"&&Fi(s,b),i==="json"&&Oi(s,b),i==="pdf"&&Ri(s,b),T=null,$=null}if(n==="set-histexp-range"){J=["day","week","month","year"].includes(a.dataset.range)?a.dataset.range:"day",f();return}if(n==="histexp-do"){const i=a.dataset.format;let s=b;if(J==="day"||J==="week"){const r=document.getElementById("histexp-date");r&&/^\d{4}-\d{2}-\d{2}$/.test(r.value)&&(s=r.value)}else if(J==="month"){const r=document.getElementById("histexp-month");r&&/^\d{4}-\d{2}$/.test(r.value)&&(s=`${r.value}-15`)}else if(J==="year"){const r=document.getElementById("histexp-year"),o=Number(r&&r.value);Number.isInteger(o)&&o>=2e3&&o<=2100&&(s=`${String(o)}-06-15`)}i==="csv"&&Fi(J,s),i==="json"&&Oi(J,s),i==="pdf"&&Ri(J,s);return}if(n==="history-cal-nav"){const i=Ze||B(b);Ze=zt(i,Number(a.dataset.dir)||0),f();return}if(n==="locked-cal-nav"){const i=Ke||B(b);Ke=zt(i,Number(a.dataset.dir)||0),f();return}if(n==="notes-cal-nav"){const i=Ta||B(b);Ta=zt(i,Number(a.dataset.dir)||0),f();return}if(n==="show-day-note"){const i=a.dataset.date;if(!d.noteFor(i))return;Wt=i,f();return}if(n==="toggle-locked-day"){const i=a.dataset.date,s=W.indexOf(i);s>=0?W.splice(s,1):W.push(i),f();return}if(n==="lock-selected"){const i=[...W].sort();if(!i.length)return;const s=d.lockDays(i);W=[],h(s===1?`Locked ${s} day`:`Locked ${s} days`),f();return}if(n==="unlock-selected"){const i=[...W].sort();if(!i.length)return;const s=d.unlockDays(i);W=[],h(s===1?`Unlocked ${s} day`:`Unlocked ${s} days`),f();return}if(n==="submit-day"&&(d.submitDay(b),h("Report submitted and locked")),n==="unlock-day"&&(d.unlockDay(a.dataset.date),h("Report unlocked")),n==="toggle-habit"){if(U())return;d.toggleHabit(b,a.dataset.id),f()}if(n==="toggle-task"){if(U())return;d.toggleTask(b,a.dataset.id),f()}if(n==="remove-task"){if(!O||U())return;const i=d.findTask(b,a.dataset.id);if(i&&!window.confirm(`Delete task "${i.title}"? This cannot be undone.`))return;d.removeTask(b,a.dataset.id),f()}if(n==="remove-habit"){const i=d.findHabit(a.dataset.id);if(i&&!window.confirm(`Delete habit "${i.name}"? It will be archived and can be restored from Manage; recorded days keep their history.`))return;d.removeHabit(a.dataset.id),h("Habit deleted"),f()}if(n==="restore-habit"){const i=d.restoreHabit(a.dataset.id);i.ok&&d.setSectionCollapsed("habit",!1),h(i.ok?"Habit restored":i.reason||"Could not restore that habit"),f()}if(n==="toggle-archive"){Rt=!Rt,f();return}if(n==="archive-habit"){const i=d.findHabit(a.dataset.id);if(i&&!window.confirm(`Archive habit "${i.name}"? It leaves the active list but can be restored from Manage.`))return;d.removeHabit(a.dataset.id),Rt=!0,h("Habit archived — restore it from the Archive"),f();return}if(n==="archive-task"){if(U())return;const i=d.archiveTask(b,a.dataset.id);if(!i.ok){h(i.reason||"Could not archive that task");return}Rt=!0,h("Task archived — restore it from the Archive"),f();return}if(n==="restore-task"){const i=d.isLocked(b)?d.todayKey():b,s=d.restoreTask(a.dataset.id,i);s.ok?(d.setSectionCollapsed("task",!1),h(s.from&&s.from!==i?`Task restored to ${i} — forwarded from ${s.from}`:`Task restored to ${i}`)):h(s.reason||"Could not restore that task"),i!==b&&(b=i),f();return}if(n==="delete-archived-task"){if(!O||!window.confirm("Delete this archived task permanently? This cannot be undone."))return;const i=d.deleteArchivedTask(a.dataset.id);h(i.ok?"Task deleted permanently":i.reason||"Could not delete"),f();return}if(n==="delete-archived-habit"){if(!window.confirm("Delete this archived habit permanently? This cannot be undone."))return;const i=d.deleteArchivedHabit(a.dataset.id);h(i.ok?"Habit deleted permanently":i.reason||"Could not delete"),f();return}if(n==="open-pin-habit"&&Io(a.dataset.id),n==="open-replace-habit"){if(U())return;const i=d.findHabit(a.dataset.id);if(!i)return;const s=d.habitReplaceDays(b,i.id);T="replace",$={id:i.id,title:i.name,from:b,info:s};return}if(n==="pick-replace-day"){const i=document.querySelector('.sheet input[name="targetDate"]');i&&(i.value=a.dataset.date),document.querySelectorAll(".replace-day-chip").forEach(s=>{s.classList.toggle("on",s.dataset.date===a.dataset.date)});return}if(n==="undo-replace-habit"){if(U())return;const i=d.undoReplaceHabit(a.dataset.id,a.dataset.from,a.dataset.to);h(i.ok?"Habit is due on this day again":i.reason||"Could not undo that"),f();return}if(n==="open-forward-task"){if(U())return;const i=d.findTask(b,a.dataset.id);if(!i)return;T="forward",$={kind:"task",id:i.id,title:i.title,from:b}}if(n==="open-pin-task"){if(U())return;Fo(a.dataset.id)}if(n==="open-pin-template"&&Oo(a.dataset.id),n==="unpin-template"){const i=d.findPinnedTask(a.dataset.id);if(i&&!window.confirm(`Unpin "${i.title}"? This deletes the pinned task and removes it from today and all upcoming days.`))return;d.unpinTaskTemplate(a.dataset.id),h("Task unpinned — removed from today and all upcoming days")}if(n==="pick-date"&&(b=a.dataset.date,tt=0,H="today"),n==="set-chart-range"){it=["week","month","year"].includes(a.dataset.range)?a.dataset.range:"week",yt=0,f();return}if(n==="set-chart-cat"){dt=a.dataset.cat||"all",f();return}if(n==="week-nav"){tt+=Number(a.dataset.dir)||0,tt>0&&(tt=0),f();return}if(n==="chart-nav"){yt+=Number(a.dataset.dir)||0,yt>0&&(yt=0),f();return}if(n==="add-category"){const i=document.getElementById("new-category"),s=d.addCategory(i?i.value:"");h(s.ok?"Category added":s.reason||"Couldn't add category"),f();return}if(n==="rename-category"){const i=d.getCustomCategories().find(o=>o.id===a.dataset.id),s=window.prompt("Rename category",i?i.label:"");if(s==null)return;const r=d.renameCategory(a.dataset.id,s);h(r.ok?"Category renamed":r.reason||"Couldn't rename"),f();return}if(n==="delete-category"){if(!window.confirm("Delete this category? Its habits and tasks move to Mentally."))return;const i=d.deleteCategory(a.dataset.id);i.ok&&Lt.delete(a.dataset.id),h(i.ok?"Category deleted":i.reason||"Couldn't delete"),f();return}if(n==="rename-tag"){const i=window.prompt("Rename tag everywhere",a.dataset.tag||"");if(i==null)return;const s=d.renameTag(a.dataset.tag,i);h(s.ok?s.merged?"Tags merged":"Tag renamed everywhere":s.reason||"Couldn't rename"),f();return}if(n==="delete-tag"){if(!window.confirm(`Delete tag "#${a.dataset.tag}" from all habits and tasks?`))return;d.deleteTag(a.dataset.tag),h("Tag deleted everywhere"),f();return}if(n==="add-tag"){const i=document.getElementById("tag-habit-pick"),s=document.getElementById("new-tag"),r=d.addTagToHabit(i?i.value:"",s?s.value:"");h(r.ok?"Tag added to habit":r.reason||"Couldn't add tag"),f();return}if(n==="set-points"){const i=document.querySelector('input[name="points"]');i&&(i.value=a.dataset.points),document.querySelectorAll(".chip-row .chip[data-points]").forEach(s=>s.classList.remove("on")),a.classList.add("on");return}if(n==="set-category"){const i=a.closest("form")||a.closest(".sheet"),s=i.querySelector('input[name="category"]');s&&(s.value=a.dataset.category),i.querySelectorAll(".cat-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(n==="set-rating"){const i=a.closest(".sheet")||a.closest("form")||document,s=i.querySelector('input[name="rating"]');s&&(s.value=a.dataset.rating),i.querySelectorAll(".rating-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(n==="set-conscious"){const i=a.closest(".sheet")||a.closest("form")||document,s=i.querySelector('input[name="consciousPoints"]');s&&(s.value=a.dataset.conscious),i.querySelectorAll(".conscious-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(n==="set-upgrade-type"){const i=a.closest(".sheet")||a.closest("form")||document,s=a.dataset.type==="degree"?"degree":"count",r=i.querySelector('input[name="upgradeType"]');r&&(r.value=s),i.querySelectorAll(".upgrade-type-row .chip").forEach(l=>l.classList.remove("on")),a.classList.add("on");const o=i.querySelector('input[name="upgrade"]');o&&(o.type=s==="degree"?"text":"number",o.placeholder=s==="degree"?"e.g. Advanced":"e.g. 20",s==="degree"?(o.removeAttribute("min"),o.removeAttribute("max"),o.removeAttribute("step"),o.removeAttribute("inputmode"),o.maxLength=40):(o.min="1",o.max="9999",o.step="1",o.inputMode="numeric",o.removeAttribute("maxlength")));return}if(n==="toggle-upgrade-panel"){const s=(a.closest(".sheet")||a.closest("form")||document).querySelector(".upgrade-panel");s&&(s.hidden=!s.hidden,a.setAttribute("aria-expanded",s.hidden?"false":"true"));return}if(n==="set-upgrade-direction"){const i=a.closest(".sheet")||a.closest("form")||document,s=a.dataset.direction==="degrade"?"degrade":"upgrade",r=i.querySelector('input[name="upgradeDirection"]');r&&(r.value=s),i.querySelectorAll(".upgrade-dir-row .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on"),un(i);return}if(n==="set-goal-kind"){const i=a.closest(".sheet")||document,s=i.querySelector('input[name="kind"]');s&&(s.value=a.dataset.kind),i.querySelectorAll(".goal-kind-row .chip").forEach(g=>g.classList.remove("on")),a.classList.add("on");const r=a.dataset.kind,o=i.querySelector(".goal-target-habit"),l=i.querySelectorAll(".goal-target-task, .goal-target-days"),u=i.querySelector(".goal-attach");o&&(o.style.display=r==="habit-streak"?"":"none"),l.forEach(g=>{g.style.display=r==="task-streak"||r==="perfect-days"?"":"none"}),u&&(u.style.display=r==="task-list"?"":"none"),$&&($.kind=r);return}if(n==="set-goal-tier"){const i=a.closest(".sheet")||document,s=i.querySelector('input[name="tier"]');s&&(s.value=a.dataset.tier),i.querySelectorAll(".goal-tier-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");return}if(n==="pin-mode"){const i=a.closest("form"),s=a.dataset.mode;i.querySelector('input[name="mode"]').value=s,i.querySelectorAll(".pin-modes .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on");const r=(o,l)=>{const u=i.querySelector(o);u&&(u.style.display=l?"":"none")};r(".pin-until",s==="until"),r(".pin-weekdays",s==="weekly"),r(".pin-monthdays",s==="monthly"),r(".pin-yeardays",s==="yearly"),$&&$.pin&&($.pin.mode=s);return}if(n==="toggle-weekday"){a.classList.toggle("on");return}if(n==="toggle-monthday"){a.classList.toggle("on");return}if(n==="pin-cal-nav"){if(!$)return;const i=a.dataset.target,s=Number(a.dataset.dir)||0;i==="except"?$._exceptCal=zt($._exceptCal||B(b),s):$._customCal=zt($._customCal||B(b),s),f();return}if(n==="toggle-pin-date"){if(!$||!$.pin)return;const i=a.dataset.target,s=a.dataset.date,r=i==="custom"?"customDates":"exceptDates",o=Array.isArray($.pin[r])?[...$.pin[r]]:[],l=o.indexOf(s);l>=0?o.splice(l,1):(o.push(s),o.length>365&&o.shift()),$.pin[r]=o.sort(),f();return}if(n==="add-year-day"){if(!$||!$.pin)return;const i=a.closest("form")||document,s=i.querySelector("#year-month-select"),r=i.querySelector("#year-day-select");s&&($._yearMonth=s.value);const o=`${s?s.value:"01"}-${r?r.value:"01"}`,l=Array.isArray($.pin.yearDays)?[...$.pin.yearDays]:[];l.includes(o)||l.push(o),$.pin.yearDays=l.sort(),f();return}if(n==="remove-year-day"){if(!$||!$.pin)return;const i=a.dataset.date;$.pin.yearDays=($.pin.yearDays||[]).filter(s=>s!==i),f();return}if(n==="clear-pin"){const i=a.closest("form"),s=i.dataset.kind,r=i.dataset.id;let o=!1;if(s==="habit"&&d.unpinHabit(r),s==="task"){const l=d.findTask(b,r);l!=null&&l.sourcePinId&&(d.unpinTaskTemplate(l.sourcePinId),o=!0)}s==="template"&&(d.unpinTaskTemplate(r),o=!0),T=null,$=null,h(o?"Task unpinned — removed from today and all upcoming days":"Unpinned"),f();return}if(n==="lock-profile"){d.setProfileLocked(!0),h("Profile locked — read only"),f();return}if(n==="unlock-profile"){d.setProfileLocked(!1),h("Profile unlocked"),f();return}if(n==="add-whoami"){const i=document.getElementById("new-whoami"),s=d.addWhoAmI(i?i.value:"");h(s.ok?"Added":s.reason||"Couldn't add"),f();return}if(n==="move-whoami"){d.moveWhoAmI(a.dataset.id,Number(a.dataset.dir)||0),f();return}if(n==="remove-whoami"){d.removeWhoAmI(a.dataset.id),h("Removed"),f();return}if(n==="add-lifearea"){const i=document.getElementById("new-lifearea"),s=d.addLifeArea(i?i.value:"");s.ok?(Ut=s.id,h("Life area added")):h(s.reason||"Couldn't add"),f();return}if(n==="toggle-lifearea"){const i=a.dataset.id;Ut=Ut===i?null:i,f();return}if(n==="move-lifearea"){d.moveLifeArea(a.dataset.id,Number(a.dataset.dir)||0),f();return}if(n==="toggle-cat"){const i=a.dataset.id;Lt.has(i)?Lt.delete(i):Lt.add(i),f();const s=document.querySelector(`[data-action="toggle-cat"][data-id="${CSS.escape(i)}"]`);s&&s.focus({preventScroll:!0});return}if(n==="expand-cats"){d.getCategories().forEach(i=>Lt.add(i.id)),f();return}if(n==="collapse-cats"){Lt.clear(),f();return}if(n==="save-cat-goals"){const i=a.dataset.id,s=document.querySelector(`[data-cat-goals="${CSS.escape(i)}"]`),r=s?s.value:Yt.get(i)||"",o=ye(r);d.updateCategory(i,{goals:ve(o)}),Yt.delete(i),h(o.length?`Saved ${o.length} goal${o.length===1?"":"s"} for ${kt(i)}`:`Cleared goals for ${kt(i)}`),f();return}if(n==="reset-cat-goals"){const i=a.dataset.id;Yt.delete(i),f();return}if(n==="remove-lifearea"){d.removeLifeArea(a.dataset.id),Ut===a.dataset.id&&(Ut=null),h("Life area removed"),f();return}if(n==="set-pgoal-term"){ut=["short","medium","long"].includes(a.dataset.term)?a.dataset.term:"short",Qt=d.profileGoalDurations()[ut][0],f();return}if(n==="set-pgoal-filter"){je=["all","short","medium","long"].includes(a.dataset.filter)?a.dataset.filter:"all",f();return}if(n==="add-pgoal"){const i=document.getElementById("new-pgoal"),s=document.getElementById("new-pgoal-duration"),r=d.addProfileGoal(i?i.value:"",ut,s?s.value:Qt);h(r.ok?`Goal added ${_e(ut)}`:r.reason||"Couldn't add"),f();return}if(n==="remove-pgoal"){d.removeProfileGoal(a.dataset.id),h("Goal removed"),f();return}if(n==="add-idea"){const i=document.getElementById("new-idea"),s=String(i?i.value:"").trim().slice(0,200);if(!s){h("Write an idea first");return}if(d.isProfileLocked()){h("Profile is locked");return}const r=String(d.getProfile().ideas||"").split(`
`).map(o=>o.trim()).filter(Boolean);r.push(`• ${s}`),d.setProfileField("ideas",r.join(`
`)),h("Idea added"),f();return}if(n==="remove-idea"){if(d.isProfileLocked())return;const i=Number(a.dataset.index),s=String(d.getProfile().ideas||"").split(`
`).filter(r=>r.trim());if(!Number.isInteger(i)||i<0||i>=s.length)return;s.splice(i,1),d.setProfileField("ideas",s.join(`
`)),h("Idea removed"),f();return}if(n==="add-quote"){const i=document.getElementById("new-quote"),s=document.getElementById("new-quote-author"),r=d.addQuote(i?i.value:"",s?s.value:"");h(r.ok?"Quote added":r.reason||"Couldn't add"),f();return}if(n==="toggle-quote-fav"){d.toggleQuoteFav(a.dataset.id),f();return}if(n==="remove-quote"){d.removeQuote(a.dataset.id),h("Quote removed"),f();return}if(n==="toggle-quotes"){ue=!ue,f();return}if(n==="go-today"){b=d.todayKey(),tt=0,H="today",f();return}if(n==="select-history-date"){b=a.dataset.date,tt=0,f();return}if(n==="go-history-date"){H="today",tt=0,f();return}if(n==="profile-sec-move"){const i=mn(),s=i.indexOf(a.dataset.id),r=s+(Number(a.dataset.dir)||0);if(s>=0&&r>=0&&r<i.length){const o=i[s];i[s]=i[r],i[r]=o,d.setProfileSectionOrder(i)}f();return}if(n==="profile-sec-toggle-hidden"){d.toggleProfileSectionHidden(a.dataset.id),f();return}if(n==="profile-sec-toggle-collapsed"){d.toggleProfileSectionCollapsed(a.dataset.id),f();return}if(n==="reset-profile-layout"){d.resetProfileLayout(),h("Profile layout reset"),f();return}if(n==="add-profile-section"){const i=document.getElementById("new-profile-section-title"),s=document.getElementById("new-profile-section-type"),r=d.addProfileCustomSection(i?i.value:"",s?s.value:"text");h(r.ok?"Section added":r.reason||"Couldn't add"),f();return}if(n==="remove-profile-section"){if(!window.confirm("Remove this custom section?"))return;d.removeProfileCustomSection(a.dataset.id),h("Section removed"),f();return}if(n==="add-custom-entry"){const i=a.dataset.sec,s=document.getElementById("custom-entry-"+i),r=d.addCustomSectionEntry(i,s?s.value:"");h(r.ok?"Entry added":r.reason||"Couldn't add"),f();return}if(n==="remove-custom-entry"){d.removeCustomSectionEntry(a.dataset.sec,a.dataset.id),f();return}if(n==="add-custom-card"){const i=d.addCustomSectionCard(a.dataset.sec);i.ok||h(i.reason||"Couldn't add"),f();return}if(n==="remove-custom-card"){d.removeCustomSectionCard(a.dataset.sec,a.dataset.id),f();return}if(n==="create-manage-group"){const i=a.dataset.kind==="pinnedTask"?"pinnedTask":"habit",s=document.getElementById("manage-group-name-"+i),r=i==="pinnedTask"?he:me,o=d.createManageGroup(s?s.value:"",i,[...r]);if(!o.ok){h(o.reason||"Couldn't create group");return}r.clear(),h(o.merged?"Added to existing group":"Group created"),f();return}if(n==="add-to-manage-group"){const i=a.dataset.kind==="pinnedTask"?"pinnedTask":"habit",s=document.getElementById("manage-group-target-"+i),r=i==="pinnedTask"?he:me,o=d.addToManageGroup(s?s.value:"",[...r]);if(!o.ok){h(o.reason||"Couldn't add to group");return}r.clear(),h("Added to group"),f();return}if(n==="delete-manage-group"){if(!window.confirm("Delete this group? The habits/tasks themselves are not deleted."))return;d.deleteManageGroup(a.dataset.id),h("Group deleted"),f();return}if(n==="remove-from-manage-group"){d.removeFromManageGroup(a.dataset.group,a.dataset.item),f();return}if(n==="toggle-group-collapse"){const i=a.dataset.id;Dt.has(i)?Dt.delete(i):Dt.add(i),f();return}if(n==="toggle-group-visible"){const i=a.dataset.id;Ct.has(i)?Ct.delete(i):Ct.add(i),f();return}f()});document.addEventListener("submit",t=>{const e=t.target.closest("[data-form]");if(!e)return;t.preventDefault();const a=e.dataset.form;if(a==="habit"||a==="task"||a==="edit-habit"||a==="edit-task"||a==="edit-pinned-task"){const n=new FormData(e),i=String(n.get("title")||""),s=Number(n.get("points")||0),r=String(n.get("category")||"mentally"),o=String(n.get("description")||""),l=String(n.get("tags")||""),u=Math.max(0,Math.min(5,Number(n.get("rating")||0))),g=Math.max(0,Math.min(100,Number(n.get("consciousPoints")||0))),v=n.get("upgradeType")==="degree"?"degree":"count",m=String(n.get("upgrade")||"").trim(),y=m===""?null:v==="degree"?{type:"degree",value:m.slice(0,40)}:{type:"count",value:Math.max(1,Math.min(9999,Math.round(Number(m)||0)))||null},A=n.get("upgradeDirection")==="degrade"?"degrade":"upgrade",w=Math.max(0,Math.min(100,Number(n.get("upgradePointsDelta")||0)||0));if(!i.trim())return;const D=$&&$._image!==void 0?Q($._image):Q($&&$.image);if(a==="habit")d.addHabit(i,s,{description:o,category:r,consciousPoints:g,upgrade:y,tags:l,startFrom:b}),d.setSectionCollapsed("habit",!1),h("Habit added");else if(a==="task"){const S=String(n.get("goalTarget")||"");if(S){const P=d.addGoalItem(S,i);if(!P.ok){h(P.reason||"Could not add the task to the goal");return}const x=d.findGoal(S);h(`Added to goal “${x?x.title:i}”`)}else{if(U())return;d.addTask(b,i,s,{description:o,category:r,rating:u,tags:l,image:D}),d.setSectionCollapsed("task",!1),h("Task added")}}else if(a==="edit-habit"){const S={name:i,description:o,category:r,consciousPoints:g,upgrade:y,tags:l};if(w>0){const P=d.habitPoints(e.dataset.id,b);S.points=Math.max(1,Math.min(100,A==="degrade"?P-w:P+w))}d.updateHabit(e.dataset.id,S,b),h(w>0?`Habit updated — points ${A==="degrade"?"decreased":"increased"} to ${S.points}`:"Habit updated")}else if(a==="edit-pinned-task")d.updatePinnedTaskDetails(e.dataset.id,{title:i,description:o,points:s,category:r,tags:l,image:D}),h("Pinned task updated");else{if(U())return;d.updateTask(b,e.dataset.id,{title:i,points:s,description:o,category:r,rating:u,tags:l,image:D}),h("Task updated");const S=String(n.get("goalTarget")||"");if(S){const P=d.addGoalItems(S,[i]);P.ok&&P.added?h(`Attached to goal “${(d.findGoal(S)||{}).title}”`):P.ok?h("Already on that goal’s list"):h(P.reason||"Could not attach to the goal")}}T=null,$=null,f();return}if(a==="pin"){const n=Ro(e);if(!n)return;const i=e.dataset.kind,s=e.dataset.id;i==="habit"&&d.pinHabit(s,n),i==="task"&&d.pinTask(b,s,n),i==="template"&&d.updatePinnedTask(s,n),T=null,$=null,h("Pin saved"),f();return}if(a==="replace"){const n=new FormData(e),i=String(n.get("targetDate")||""),s=e.dataset.id,r=$&&$.from||b,o=d.replaceHabit(r,s,i);if(!o.ok){h(o.reason||"Could not replace that habit day");return}T=null,$=null,h(`Habit moved from ${o.from} to ${o.to}`),f();return}if(a==="goal"||a==="edit-goal"){const n=new FormData(e),i=String(n.get("title")||"").trim(),s=String(n.get("kind")||"habit-streak"),r=String(n.get("tier")||"bronze"),o=String(n.get("rewardTitle")||"").trim(),l=Math.max(1,Math.min(365,Number(n.get("targetDays")||7)));if(!i||!o){h("Goal title and reward title are required");return}let u="";if(s==="habit-streak"&&(u=String(n.get("habitTarget")||"")),s==="task-streak"&&(u=String(n.get("taskTarget")||"")),(s==="habit-streak"||s==="task-streak")&&!u){h(s==="habit-streak"?"Pick a habit":"Pin a task first, then pick it");return}if(a==="goal"){const v=d.addGoal({title:i,kind:s,targetId:u,targetDays:l,tier:r,rewardTitle:o});if(s==="task-list"){const m=Array.from(e.querySelectorAll('input[name="attachTask"]:checked')).map(A=>A.value),y=d.addGoalItems(v.id,m);h(y.added?`Goal added with ${y.added} task(s)`:"Goal added")}else h("Goal added")}else if(d.updateGoal(e.dataset.id,{title:i,kind:s,targetId:u,targetDays:l,tier:r,rewardTitle:o}),s==="task-list"){const v=Array.from(e.querySelectorAll('input[name="attachTask"]:checked')).map(y=>y.value),m=d.addGoalItems(e.dataset.id,v);h(m.added?`Goal updated — ${m.added} task(s) attached`:"Goal updated")}else h("Goal updated");const g=d.checkGoals(b);g.length&&h(`🏅 Reward earned: ${g[0].rewardTitle}!`),T=null,$=null,f()}});document.addEventListener("change",t=>{if(t.target&&t.target.matches&&t.target.matches("[data-manage-select]")){const a=t.target.dataset.manageSelect==="pinnedTask"?he:me;t.target.checked?a.add(t.target.dataset.id):a.delete(t.target.dataset.id);const n=document.querySelector('[data-manage-count="'+t.target.dataset.manageSelect+'"]');n&&(n.textContent=String(a.size));return}if(t.target&&t.target.matches&&t.target.matches("[data-goal-sort]")){d.setGoalSortMode(t.target.dataset.goalSort,t.target.value),f();return}const e=t.target.closest(".sort-select");if(e){const a=e.dataset.sortKind;a==="habit"&&d.setHabitSort(e.value),a==="task"&&d.setTaskSort(e.value),f()}if(t.target&&t.target.id==="show-conscious"&&(d.setShowConscious(t.target.checked),h(t.target.checked?"Conscious points on":"Conscious points hidden"),f()),t.target&&t.target.id==="week-start"&&(d.setWeekStart(Number(t.target.value)),h("Week starts on "+t.target.selectedOptions[0].textContent),f()),t.target&&t.target.id==="new-pgoal-duration"){Qt=t.target.value;return}if(t.target&&t.target.id==="year-month-select"&&$&&($._yearMonth=t.target.value),t.target&&t.target.id==="task-image-input"){const a=t.target.files&&t.target.files[0];if(!a)return;if(!String(a.type||"").startsWith("image/")){h("Please pick an image file"),t.target.value="";return}h("Processing photo…"),Ps(a).then(n=>{if(t.target.value="",!n){h("Photo too large or unreadable — try a smaller one");return}$&&($._image=n,f(),h("Photo attached — save to apply"))})}});function jo(){const t=window.visualViewport;if(!t)return;const e=document.documentElement,a=()=>{e.style.setProperty("--vvh",`${Math.max(0,Math.round(t.height))}px`);const n=window.innerHeight-t.height>120;e.classList.toggle("vk-open",n)};t.addEventListener("resize",a),t.addEventListener("scroll",a),a()}jo();if("serviceWorker"in navigator){window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});let t=!1;try{const e=Number(sessionStorage.getItem("dr-reload-at")||0);Date.now()-e<8e3&&(t=!0)}catch{}navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!t){t=!0;try{sessionStorage.setItem("dr-reload-at",String(Date.now()))}catch{}window.location.reload()}})}function Go(){const t=document.getElementById("boot-error");t&&(t.style.display="none")}Go();te();f();d.initFolderSync().then(t=>{if(t)return t.replaced&&(te(),h(t.status==="granted"?"Data loaded from your data folder":"Data restored from this device")),t.corrupt&&h("The data file was unreadable — a copy was saved aside, the newest good copy is in use"),ae(),(H==="settings"||t.replaced||t.corrupt)&&f(),d.initDriveSync().then(e=>{e&&(e.replaced?(te(),h("Google Drive had newer data — it has been loaded"),f()):H==="settings"&&f())})}).catch(()=>{});window.addEventListener("pagehide",()=>{d.flushFolderWrite().catch(()=>{}),d.flushDriveWrite().catch(()=>{})});document.addEventListener("visibilitychange",()=>{document.hidden&&(d.flushFolderWrite().catch(()=>{}),d.flushDriveWrite().catch(()=>{}))});setInterval(()=>{!document.hidden&&Va()&&f()},6e4);document.addEventListener("visibilitychange",()=>{!document.hidden&&Va()&&f()});
