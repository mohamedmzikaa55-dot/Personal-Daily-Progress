(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=a(n);fetch(n.href,s)}})();const ut="second-mind.json",na="daily-report.json",xn="second-mind-corrupt",fi="daily-report-fs",Ht="kv",wa=["dataDir","backupDir"];function Jt(){return typeof window<"u"&&typeof window.showDirectoryPicker=="function"&&typeof indexedDB<"u"}function gi(){return window.showDirectoryPicker({id:"second-mind-data",mode:"readwrite"})}function mi(t){return!t||typeof t.queryPermission!="function"?Promise.resolve("granted"):t.queryPermission({mode:"readwrite"}).then(e=>["granted","denied","prompt"].includes(e)?e:"prompt",()=>"prompt")}function _a(t){return!t||typeof t.requestPermission!="function"?Promise.resolve("granted"):t.requestPermission({mode:"readwrite"}).then(e=>["granted","denied","prompt"].includes(e)?e:"prompt",()=>"prompt")}function Sa(){return new Promise((t,e)=>{if(typeof indexedDB>"u"){e(new Error("no-indexeddb"));return}const a=indexedDB.open(fi,1);a.onupgradeneeded=()=>{try{a.result.createObjectStore(Ht)}catch{}},a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)})}function hi(t){return Sa().then(e=>new Promise((a,i)=>{const n=e.transaction(Ht,"readonly").objectStore(Ht).get(t);n.onsuccess=()=>a(n.result),n.onerror=()=>i(n.error)}))}function bi(t,e){return Sa().then(a=>new Promise((i,n)=>{const s=a.transaction(Ht,"readwrite");s.objectStore(Ht).put(e,t),s.oncomplete=()=>i(),s.onerror=()=>n(s.error),s.onabort=()=>n(s.error)}))}function yi(t){return Sa().then(e=>new Promise((a,i)=>{const n=e.transaction(Ht,"readwrite");n.objectStore(Ht).delete(t),n.oncomplete=()=>a(),n.onerror=()=>i(n.error),n.onabort=()=>i(n.error)}))}async function vi(){for(const t of wa)try{const e=await hi(t);if(e)return e}catch{}return null}async function ki(t){await bi(wa[0],t)}async function $i(){await Promise.all(wa.map(t=>yi(t).catch(()=>{})))}async function ia(t,e){if(!t)return{missing:!0,raw:"",modified:0,error:"no-folder"};try{const i=await(await t.getFileHandle(e)).getFile();return{missing:!1,raw:await i.text(),modified:Number(i.lastModified)||0,error:""}}catch(a){return a&&(a.name==="NotFoundError"||a.name==="TypeMismatchError")?{missing:!0,raw:"",modified:0,error:""}:{missing:!1,raw:"",modified:0,error:String(a&&a.message||a)}}}async function wi(t){const e=await ia(t,ut);if(!e.missing)return{...e,name:ut};const a=await ia(t,na);return!a.missing&&!a.error?{...a,name:na}:{...e,name:ut}}async function xa(t,e,a){if(!t)return{ok:!1,denied:!1,error:"no-folder"};try{const n=await(await t.getFileHandle(e,{create:!0})).createWritable();return await n.write(a),await n.close(),{ok:!0,denied:!1,error:""}}catch(i){return{ok:!1,denied:!!(i&&(i.name==="NotAllowedError"||i.name==="SecurityError")),error:String(i&&i.message||i)}}}function Si(t,e){return xa(t,`${xn}-${Date.now()}.json`,e)}async function xi(t){const e=[];if(!t||typeof t.values!="function")return e;try{for await(const a of t.values())if(!(!a||a.kind!=="file"||!/\.json$/i.test(a.name)))try{const i=await a.getFile();e.push({name:a.name,modified:Number(i.lastModified)||0})}catch{}}catch{return e}return e}function Ai(t){const e=String(t||"");return!(!/\.json$/i.test(e)||e===ut||e===na||e.startsWith(xn))}function Ti(){return typeof navigator<"u"&&navigator.storage&&typeof navigator.storage.getDirectory=="function"}let me=null,qa=!1;async function Aa(){if(qa)return me;if(qa=!0,!Ti())return null;try{me=await navigator.storage.getDirectory()}catch{me=null}return me}async function Di(t,e){const a=await Aa();if(!a)return{ok:!1,error:"unsupported"};try{const n=await(await a.getFileHandle(t,{create:!0})).createWritable();return await n.write(e),await n.close(),{ok:!0,error:""}}catch(i){return{ok:!1,error:String(i&&i.message||i)}}}async function Ci(t){const e=await Aa();if(!e)return{missing:!0,raw:"",modified:0,error:"unsupported"};try{const i=await(await e.getFileHandle(t)).getFile();return{missing:!1,raw:await i.text(),modified:Number(i.lastModified)||0,error:""}}catch(a){return a&&(a.name==="NotFoundError"||a.name==="TypeMismatchError")?{missing:!0,raw:"",modified:0,error:""}:{missing:!1,raw:"",modified:0,error:String(a&&a.message||a)}}}const Pi={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},Ei="https://www.googleapis.com/auth/drive.appdata",An="https://www.googleapis.com/drive/v3/files",Wa="https://www.googleapis.com/upload/drive/v3/files",sa="second-mind-drive-client-id",Ta="second-mind-drive-token",oa="second-mind-drive-off",Li="https://accounts.google.com/gsi/client",Tn=60*1e3;function Da(t){try{return typeof localStorage>"u"?null:localStorage.getItem(t)}catch{return null}}function Ca(t,e){try{if(typeof localStorage>"u")return;localStorage.setItem(t,e)}catch{}}function Pa(t){try{if(typeof localStorage>"u")return;localStorage.removeItem(t)}catch{}}function Ve(){const t=Da(sa);if(t&&t.trim())return t.trim();try{const e=Pi&&void 0;e&&String(e).trim()}catch{}return""}function Mi(t){const e=String(t||"").trim();return e?Ca(sa,e):Pa(sa),ve=null,Ve()}function Dt(){return!!Ve()}function Ua(){return Da(oa)==="1"}function he(t){t?Ca(oa,"1"):Pa(oa)}function Dn(){const t=Da(Ta);if(!t)return null;try{const e=JSON.parse(t);return!e||typeof e.access_token!="string"?null:e}catch{return null}}function Ni(t){const e=Number(t&&t.expires_in)||3600,a={access_token:String(t.access_token),expires_at:Date.now()+e*1e3};return Ca(Ta,JSON.stringify(a)),a}function za(){const t=Dn();return!!(t&&t.expires_at-Tn>Date.now())}function Cn(){Pa(Ta)}let be=null;function Hi(){if(typeof window>"u")return Promise.reject(new Error("no-window"));const t=window.google&&window.google.accounts&&window.google.accounts.oauth2;return t&&typeof t.initTokenClient=="function"?Promise.resolve(t):typeof document>"u"?Promise.reject(new Error("no-document")):be||(be=new Promise((e,a)=>{const i=document.createElement("script");i.src=Li,i.async=!0,i.onload=()=>{const n=window.google&&window.google.accounts&&window.google.accounts.oauth2;n&&typeof n.initTokenClient=="function"?e(n):a(new Error("gis-unavailable"))},i.onerror=()=>a(new Error("gis-load-failed")),document.head.appendChild(i)}),be)}let ve=null,Va="",Ct=null;function Ii(){const t=Ve();if(!t)return null;if(ve&&Va===t)return ve;let e=null;try{e=window.google.accounts.oauth2.initTokenClient({client_id:t,scope:Ei,callback:a=>{const i=Ct;Ct=null,i&&(a&&a.access_token?(Ni(a),i.resolve(a)):i.reject(new Error(a&&a.error||"access_denied")))},error_callback:a=>{const i=Ct;Ct=null,i&&i.reject(new Error(a&&a.type||"popup-closed"))}})}catch{return null}return!e||typeof e.requestAccessToken!="function"?null:(ve=e,Va=t,e)}function ra(t){return Hi().then(()=>new Promise((e,a)=>{let i=null;try{i=Ii()}catch(n){a(n);return}if(!i){a(new Error(Dt()?"gis-unavailable":"no-client-id"));return}if(Ct){a(new Error("busy"));return}Ct={resolve:e,reject:a};try{i.requestAccessToken({prompt:t||""})}catch(n){Ct=null,a(n)}}))}async function Ja(){const t=Dn();return t&&t.expires_at-Tn>Date.now()?t.access_token:(await ra("")).access_token}async function Fi(){if(!Dt())throw new Error("no-client-id");try{await ra("")}catch(t){if(!Pn(t))throw t;await ra("consent")}return{ok:!0}}function Pn(t){const e=String(t&&t.message||t||"");return e.includes("no-client-id")||e.includes("interaction_required")||e.includes("popup_closed")||e.includes("popup-closed")||e.includes("access_denied")||e.includes("login_required")||e.includes("gis-unavailable")}async function Le(t,e){const a=await Ja(),i=await fetch(t,{...e,headers:{...e&&e.headers,Authorization:`Bearer ${a}`}});if(i.status===401){Cn();const n=await Ja();return fetch(t,{...e,headers:{...e&&e.headers,Authorization:`Bearer ${n}`}})}return i}async function En(){const t=`name='${ut}' and 'appDataFolder' in parents`,e=`${An}?q=${encodeURIComponent(t)}&spaces=appDataFolder&pageSize=1&fields=files(id,name,modifiedTime)`,a=await Le(e,{method:"GET"});if(!a.ok)throw new Error(`drive-list-${a.status}`);const i=await a.json().catch(()=>({})),n=i&&Array.isArray(i.files)?i.files[0]:null;return n?{id:String(n.id),modified:Date.parse(n.modifiedTime)||0}:null}async function Oi(){const t=await En();if(!t)return{missing:!0,raw:"",modified:0};const e=await Le(`${An}/${t.id}?alt=media`,{method:"GET"});if(!e.ok)throw new Error(`drive-read-${e.status}`);return{missing:!1,raw:await e.text(),modified:t.modified||Date.now()}}async function Ri(t){const e=await En();if(e){const r=await Le(`${Wa}/${e.id}?uploadType=media`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:String(t)});if(!r.ok)throw new Error(`drive-write-${r.status}`);const l=await r.json().catch(()=>({}));return{ok:!0,id:e.id,modified:Date.parse(l.modifiedTime)||Date.now()}}const a=`secondmind${Date.now().toString(36)}`,i=JSON.stringify({name:ut,parents:["appDataFolder"]}),n=[`--${a}`,"Content-Type: application/json; charset=UTF-8","",i,`--${a}`,"Content-Type: application/json; charset=UTF-8","",String(t),`--${a}--`,""].join(`\r
`),s=await Le(`${Wa}?uploadType=multipart`,{method:"POST",headers:{"Content-Type":`multipart/related; boundary=${a}`},body:n});if(!s.ok)throw new Error(`drive-create-${s.status}`);const o=await s.json().catch(()=>({}));return{ok:!0,id:String(o.id||""),modified:Date.parse(o.modifiedTime)||Date.now()}}const Ea=Pn,Ln="daily-report-v2",Mn="daily-report-v2-meta",le=[{id:"mentally",label:"Mentally"},{id:"psychology",label:"Psychology"},{id:"physically",label:"Physically"},{id:"spiritually",label:"Spiritually"},{id:"socially",label:"Socially"}];le.map(t=>t.id);const Nn={lockTime:"21:00",autoLock:!0,showConscious:!0,habitSort:"default",taskSort:"default",theme:"dark",habitOrder:[],pinnedTaskOrder:[],habitView:"compact",taskView:"compact",habitSectionCollapsed:!1,taskSectionCollapsed:!1,weekStart:1,profileLayout:{order:[],hidden:[],collapsed:[]},profileCustomSections:[],manageGroups:[]};function da(t){const e=Number(t);return Number.isInteger(e)&&e>=0&&e<=6?e:1}function Me(t){return t==="full"?"full":"compact"}const ce=[{id:"iron",label:"Iron",medal:"🥉",rank:1},{id:"bronze",label:"Bronze",medal:"🥉",rank:2},{id:"silver",label:"Silver",medal:"🥈",rank:3},{id:"gold",label:"Gold",medal:"🥇",rank:4}],Hn=[{id:"habit-streak",label:"Habit streak"},{id:"task-streak",label:"Pinned task streak"},{id:"perfect-days",label:"Perfect days (100%)"},{id:"task-list",label:"List of tasks goal"}];function Ya(t){var e;return((e=ce.find(a=>a.id===t))==null?void 0:e.rank)||0}function Ne(t){var e;return((e=ce.find(a=>a.id===t))==null?void 0:e.medal)||"🏅"}function In(t){var e;return((e=ce.find(a=>a.id===t))==null?void 0:e.label)||t||"Badge"}function M(t){const e=Array.isArray(t)?t:String(t||"").split(","),a=[];return e.forEach(i=>{const n=String(i||"").trim().slice(0,20);n&&!a.some(s=>s.toLowerCase()===n.toLowerCase())&&a.push(n),a.length>=10}),a.slice(0,10)}function Qe(t,e){const a=[...t];return e==="points"?a.sort((i,n)=>(Number(n.points)||0)-(Number(i.points)||0)):e==="category"?a.sort((i,n)=>yt(I(i.category)).localeCompare(yt(I(n.category)))):e==="tags"&&a.sort((i,n)=>(i.tags&&i.tags[0]||"~~~").localeCompare(n.tags&&n.tags[0]||"~~~")),a}const Pt=[{value:1,label:"Mon"},{value:2,label:"Tue"},{value:3,label:"Wed"},{value:4,label:"Thu"},{value:5,label:"Fri"},{value:6,label:"Sat"},{value:0,label:"Sun"}];function G(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${i}`}function La(){return{habits:{},habitRatings:{},habitMissed:{},habitForwarded:{},tasks:[],note:"",locked:!1,lockOverride:null,submittedAt:null,lockedHabits:null,skippedPins:[]}}var Y=[],pt={};function ji(t){const e=pt[t.id];return e?{...t,color:e.color||t.color,goals:e.goals!==void 0?e.goals:t.goals}:t}function ft(){return[...le.map(ji),...Y]}function I(t){return ft().map(a=>a.id).includes(t)?t:"mentally"}function yt(t){var e;return((e=ft().find(a=>a.id===t))==null?void 0:e.label)||"Mentally"}const ke=7e5;function Q(t){const e=String(t||"");return e.startsWith("data:image/")?e.length>ke?"":e:""}function Qa(t){const e=Math.max(0,Math.min(5,Number(t.rating)||0)),a=n=>/^\d{4}-\d{2}-\d{2}$/.test(String(n||""))?String(n):"",i=n=>Array.isArray(n)?n.filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,50):[];return{...t,description:t.description||"",category:I(t.category),tags:M(t.tags),rating:e,done:!!t.done,missed:!!t.missed,forwardedFrom:a(t.forwardedFrom),forwardedHabitId:String(t.forwardedHabitId||""),forwardedTo:i(t.forwardedTo),image:Q(t.image)}}function Z(t){const e=Number(t);return!Number.isFinite(e)||e<0?0:Math.min(100,Math.round(e))}function Ma(t){return t==="degree"?"degree":"count"}function $e(t,e){if(t==null||t==="")return null;if(Ma(e)==="degree")return String(t).trim().slice(0,40)||null;const a=Number(t);return!Number.isFinite(a)||a<=0?null:Math.min(9999,Math.round(a))}function Gi(t){if(!t||typeof t!="object")return null;const e=at(t.from);if(!e)return null;const a=Ma(t.type);return{from:e,type:a,value:$e(t.value!=null?t.value:t.text,a)}}function St(t){if(!Array.isArray(t))return[];const e=new Map;return t.forEach(a=>{const i=Gi(a);i&&e.set(i.from,i)}),[...e.values()].sort((a,i)=>a.from<i.from?-1:1).slice(-1e3)}function Bi(t,e){const a=St(t&&t.upgradeHistory),i=at(e)||G();let n=null;for(const s of a){if(s.from>i)break;n=s.value==null?null:s}return n}function Xa(t,e,a){const i=at(a)||G();let n;e&&typeof e=="object"?n={from:i,type:Ma(e.type),value:$e(e.value!=null?e.value:e.text,e.type)}:typeof e=="string"&&e.trim()&&Number.isNaN(Number(e))?n={from:i,type:"degree",value:$e(e,"degree")}:n={from:i,type:"count",value:$e(e,"count")};const s=St(t&&t.upgradeHistory).filter(o=>o.from!==i);return s.push(n),St(s)}function Na(t){const e=Number(t);return!Number.isFinite(e)||e<=0?null:Math.max(1,Math.min(100,Math.round(e)))}function xt(t){if(!Array.isArray(t))return[];const e=new Map;return t.forEach(a=>{if(!a||typeof a!="object")return;const i=at(a.from),n=Na(a.value!=null?a.value:a.points);!i||n==null||e.set(i,{from:i,value:n})}),[...e.values()].sort((a,i)=>a.from<i.from?-1:1).slice(-1e3)}function rt(t,e){const a=Na(t&&t.points)||10,i=xt(t&&t.pointsHistory);if(!i.length)return a;const n=at(e)||G();let s=null;for(const o of i){if(o.from>n)break;s=o.value}return s??a}function _i(t,e,a){const i=at(a)||G(),n=Na(e);if(n==null)return xt(t&&t.pointsHistory);const s=xt(t&&t.pointsHistory).filter(o=>o.from!==i);return s.length||s.push({from:at(t&&t.startFrom)||"1970-01-01",value:rt(t,i)}),s.push({from:i,value:n}),xt(s)}function at(t){const e=String(t??"").slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(e)?e:""}function ue(t,e){const a=at(t&&t.startFrom);return a?String(e)>=a:!0}function Ha(t,e,a){return{id:String(t.id||""),name:String(t.name||"").slice(0,80),description:String(t.description||"").slice(0,2e3),points:a?rt(t,a):Number(t.points)||0,pointsHistory:xt(t.pointsHistory),icon:t.icon||"star",category:I(t.category),consciousPoints:Z(t.consciousPoints),upgradeHistory:St(t.upgradeHistory),tags:M(t.tags),pin:z(t.pin),startFrom:at(t.startFrom),archivedAt:e||t.archivedAt||null}}function Fn(t,e,a){const i=/^\d{4}-\d{2}-\d{2}$/.test(String(a||""))?String(a):"",n=/^\d{4}-\d{2}-\d{2}$/.test(String(t&&t.forwardedFrom||""))?String(t.forwardedFrom):i;return{id:String(t.id||""),title:String(t.title||"Task").slice(0,120),points:Number(t.points)||0,description:String(t.description||"").slice(0,500),category:I(t.category),tags:M(t.tags),image:Q(t.image),fromDate:i,originDate:n,archivedAt:e||t.archivedAt||null,sourcePinId:String(t.sourcePinId||"")}}function qi(t){return Array.isArray(t)?t.filter(e=>e&&typeof e=="object"&&e.id).map(e=>Fn(e,e.archivedAt||null,e.fromDate)).filter(e=>e.id.length<=80).slice(0,500):[]}function z(t){if(!t||!t.mode)return null;const e=(n,s,o)=>Array.isArray(n)?n.map(Number).filter(r=>Number.isFinite(r)&&r>=s&&r<=o):[],a=n=>Array.isArray(n)?n.filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,365):[],i=n=>Array.isArray(n)?n.filter(s=>/^\d{2}-\d{2}$/.test(String(s))).map(String).slice(0,366):[];return{mode:["forever","until","weekly","monthly","yearly","custom"].includes(t.mode)?t.mode:"forever",until:t.until||"",weekdays:e(t.weekdays,0,6),monthDays:e(t.monthDays,1,31),yearDays:i(t.yearDays),customDates:a(t.customDates),exceptDates:a(t.exceptDates||t.exceptions)}}function Wi(t,e){const a=`${t} ${e}`.toLowerCase();return a.includes("read")||a.includes("study")||a.includes("learn")?"mentally":a.includes("meditat")||a.includes("pray")||a.includes("journal")?"spiritually":a.includes("mood")||a.includes("calm")||a.includes("therapy")?"psychology":a.includes("friend")||a.includes("family")||a.includes("social")||a.includes("call")||a.includes("visit")?"socially":"physically"}function Ui(t){if(!Array.isArray(t))return[];const e=[];return t.forEach(a=>{if(!a||typeof a!="object")return;const i=String(a.title||a.text||"").trim().slice(0,120);i&&e.push({id:String(a.id||st("gt")),title:i,done:!!a.done,doneAt:a.doneAt||null,date:/^\d{4}-\d{2}-\d{2}$/.test(String(a.date||""))?String(a.date):"",checked:Array.isArray(a.checked)?[...new Set(a.checked.map(String).filter(n=>n.length<=24))].slice(0,64):[]})}),e.slice(0,100)}function la(t){const e=Hn.some(n=>n.id===t.kind)?t.kind:"habit-streak",a=e==="task-list",i=a?Ui(t.tasks):[];return{id:String(t.id||`g${Date.now()}`),title:String(t.title||"").trim().slice(0,60)||"My goal",kind:e,targetId:String(t.targetId||""),targetDays:Math.max(1,Math.min(365,Number(t.targetDays)||7)),tier:ce.some(n=>n.id===t.tier)?t.tier:"bronze",rewardTitle:String(t.rewardTitle||"").trim().slice(0,60)||"Reward",createdAt:t.createdAt||new Date().toISOString(),tasks:i,locked:a?!!t.locked:!1,terminated:a?!!t.terminated:!1,sortMode:a&&["manual","title","date","open"].includes(t.sortMode)?t.sortMode:"manual"}}function zi(t){if(!Array.isArray(t))return[];const e=new Set(le.map(i=>i.id)),a=[];return t.forEach(i=>{if(!i||typeof i!="object")return;const n=String(i.id||"").trim().slice(0,40),s=String(i.label||"").trim().slice(0,30);!n||!s||e.has(n.toLowerCase())||(e.add(n.toLowerCase()),a.push({id:n,label:s,color:String(i.color||"").slice(0,20),goals:String(i.goals||"").slice(0,1e3)}))}),a.slice(0,20)}function Vi(t){const e=t&&typeof t=="object"?t:{},a={};return le.forEach(i=>{const n=e[i.id];if(!n||typeof n!="object")return;const s=String(n.color||"").trim().slice(0,20),o=n.goals===void 0?void 0:String(n.goals||"").slice(0,1e3);!s&&o===void 0||(a[i.id]={},s&&(a[i.id].color=s),o!==void 0&&(a[i.id].goals=o))}),a}const ca={name:80,wantToBe:1e3,vision:1e3,values:1e3,ideas:4e3},ua=["short","medium","long"],Xt={short:["1 Week","2 Weeks","3 Weeks","4 Weeks"],medium:["1 Month","2 Months","3 Months"],long:["1 Year","2 Years","3 Years","5 Years","10+ Years"]};function H(t){return`${t||"id"}${Date.now().toString(36)}${Math.floor(Math.random()*9999)}`}function Ji(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string")return{id:H("w"),text:e.trim().slice(0,120)};if(!e||typeof e!="object")return null;const a=String(e.text||e.label||e.name||"").trim().slice(0,120);return a?{id:String(e.id||H("w")),text:a}:null}).filter(Boolean).slice(0,50):[]}function Yi(t){return typeof t=="string"?t.split(`
`).map(e=>e.trim().replace(/^[-•*]\s+/,"")).filter(Boolean).slice(0,20).map(e=>({id:H("a"),title:e.slice(0,60),description:""})):Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const i=e.trim().slice(0,60);return i?{id:H("a"),title:i,description:""}:null}if(!e||typeof e!="object")return null;const a=String(e.title||e.name||"").trim().slice(0,60);return a?{id:String(e.id||H("a")),title:a,description:String(e.description||"").slice(0,1e3)}:null}).filter(Boolean).slice(0,20):[]}function Qi(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const o=e.trim().slice(0,200);return o?{id:H("g"),text:o,term:"short",duration:"1 Week",createdAt:new Date().toISOString()}:null}if(!e||typeof e!="object")return null;const a=String(e.text||e.title||"").trim().slice(0,200);if(!a)return null;const i=ua.includes(e.term)?e.term:"short",n=Xt[i],s=n.includes(e.duration)?e.duration:n[0];return{id:String(e.id||H("g")),text:a,term:i,duration:s,createdAt:e.createdAt||new Date().toISOString()}}).filter(Boolean).slice(0,100):[]}function Xi(t){return Array.isArray(t)?t.map(e=>{if(typeof e=="string"){const i=e.trim().slice(0,500);return i?{id:H("q"),text:i,author:"",fav:!1,createdAt:new Date().toISOString()}:null}if(!e||typeof e!="object")return null;const a=String(e.text||e.quote||"").trim().slice(0,500);return a?{id:String(e.id||H("q")),text:a,author:String(e.author||"").trim().slice(0,80),fav:!!(e.fav||e.favorite),createdAt:e.createdAt||new Date().toISOString()}:null}).filter(Boolean).slice(0,200):[]}function gt(t,e){return Array.isArray(t)?[...new Set(t.map(a=>String(a||"").trim()).filter(Boolean))].slice(0,e||100):[]}function Zt(t){const e=t&&typeof t=="object"?t:{};return{order:gt(e.order,60),hidden:gt(e.hidden,60),collapsed:gt(e.collapsed,60)}}const On=["text","list","cards"];function Rn(t){return Array.isArray(t)?t.map(e=>{if(!e||typeof e!="object")return null;const a=String(e.title||e.name||"").trim().slice(0,60);if(!a)return null;const i=On.includes(e.type)?e.type:"text",n=Array.isArray(e.entries)?e.entries.map(o=>{if(typeof o=="string")return{id:H("ce"),text:o.trim().slice(0,120)};if(!o||typeof o!="object")return null;const r=String(o.text||"").trim().slice(0,120);return r?{id:String(o.id||H("ce")),text:r}:null}).filter(Boolean).slice(0,50):[],s=Array.isArray(e.cards)?e.cards.map(o=>!o||typeof o!="object"?null:{id:String(o.id||H("cc")),title:String(o.title||"").trim().slice(0,60),description:String(o.description||"").slice(0,1e3)}).filter(o=>o&&(o.title||o.description)).slice(0,50):[];return{id:String(e.id||H("ps")),title:a,type:i,text:String(e.text||e.body||"").slice(0,2e3),entries:n,cards:s}}).filter(Boolean).slice(0,20):[]}function jn(t){return Array.isArray(t)?t.map(e=>{if(!e||typeof e!="object")return null;const a=String(e.name||e.title||"").trim().slice(0,40);return a?{id:String(e.id||H("mg")),kind:e.kind==="pinnedTask"?"pinnedTask":"habit",name:a,ids:gt(e.ids,300)}:null}).filter(Boolean).slice(0,50):[]}function te(t){const e=t&&typeof t=="object"?t:{},a={};Object.entries(ca).forEach(([n,s])=>{n==="wantToBe"&&!e.wantToBe&&e.about?a[n]=String(e.about||"").slice(0,s):a[n]=String(e[n]||"").slice(0,s)}),a.locked=!!e.locked,a.whoAmI=Ji(e.whoAmI||e.whoIAm||[]),a.lifeAreas=Yi(Array.isArray(e.lifeAreas)||typeof e.lifeAreas=="string"?e.lifeAreas:[]);let i=Qi(e.pGoals||e.goalsList||e.profileGoals||[]);return i.length||[["goalsShort","short","1 Week"],["goalsMid","medium","1 Month"],["goalsLong","long","1 Year"]].forEach(([s,o,r])=>{const l=String(e[s]||"");l.trim()&&l.split(`
`).map(u=>u.trim().replace(/^[-•*]\s+/,"")).filter(Boolean).forEach(u=>{i.length>=100||i.push({id:H("g"),text:u.slice(0,200),term:o,duration:r,createdAt:new Date().toISOString()})})}),a.pGoals=i,a.quotes=Xi(e.quotes||e.favQuotes||[]),a}function Zi(t,e){const a=String(t&&t.installedAt||"");if(/^\d{4}-\d{2}-\d{2}/.test(a))return a;const i=Object.keys(e||{}).sort();return i.length?`${i[0]}T00:00:00.000`:new Date().toISOString()}function Ki(t,e){if(!t)return!1;if(Ye(t,e)>0)return!0;const a=t.habitForwarded&&t.habitForwarded[e];return Array.isArray(a)&&a.length>0?!0:Array.isArray(t.tasks)&&t.tasks.some(i=>String(i&&i.forwardedHabitId||"")===String(e))}function ts(t,e){return!t||!Array.isArray(t.lockedHabits)?!1:t.lockedHabits.some(a=>String(a&&a.id||"")===String(e))}function es(t,e,a){const i=String(t||"");for(const n of e){const s=a[n];if(Ki(s,i)||ts(s,i))return n}return""}function as(t,e){const a=Object.keys(e).sort(),i=a[0]||"";return t.map(n=>{const s=at(n&&n.startFrom);return s?{...n,startFrom:s}:{...n,startFrom:es(n&&n.id,a,e)||i}})}function ns(t,e){const a=Object.keys(e).sort(),i=a[0]||"",n={};return a.forEach(s=>{const o=e[s]&&e[s].tasks;Array.isArray(o)&&o.forEach(r=>{const l=String(r&&r.sourcePinId||"");!l||n[l]||(n[l]=s)})}),t.map(s=>{const o=at(s&&s.startFrom);if(o)return{...s,startFrom:o};const r=String(s&&s.id||"");return{...s,startFrom:n[r]||i}})}function Gn(t){const e=new Set,a=new Set,i=new Set;return t.filter(n=>{if(!n||typeof n!="object")return!1;const s=String(n.id||"");if(s&&e.has(s))return!1;s&&e.add(s);const o=String(n.sourcePinId||"");if(o){if(a.has(o))return!1;a.add(o)}const r=`${String(n.title||"").trim().toLowerCase()}|${Number(n.points)||0}|${String(n.category||"")}`;return i.has(r)?!1:(i.add(r),!0)})}function Je(t){Y=zi(t.customCategories||[]),pt=Vi(t.categoryOverrides);const e={};Object.entries(t.days||{}).forEach(([r,l])=>{e[r]={...La(),habits:l.habits||{},habitRatings:l.habitRatings||{},habitMissed:l.habitMissed||{},habitForwarded:l.habitForwarded&&typeof l.habitForwarded=="object"?l.habitForwarded:{},tasks:Gn(Array.isArray(l.tasks)?l.tasks.map(Qa):[]),note:l.note||"",locked:!!l.locked,lockOverride:l.lockOverride||(l.locked?"locked":null),submittedAt:l.submittedAt||null,lockedHabits:Array.isArray(l.lockedHabits)?l.lockedHabits:null,skippedPins:Array.isArray(l.skippedPins)?l.skippedPins.map(String).filter(u=>u.length<=60).slice(0,100):[]}});const a=as(Array.isArray(t.habits)?t.habits:[],e).map(r=>({...r,description:String(r.description||"").slice(0,2e3),category:I(r.category||Wi(r.id,r.name)),consciousPoints:Z(r.consciousPoints),upgradeHistory:St(r.upgradeHistory),pointsHistory:xt(r.pointsHistory),tags:M(r.tags),pin:z(r.pin)})),i=(Array.isArray(t.archivedHabits)?t.archivedHabits:[]).filter(r=>r&&typeof r=="object"&&r.id).map(r=>Ha(r,r.archivedAt||null)).filter(r=>r.id.length<=60).slice(0,500),n=ns(Array.isArray(t.pinnedTasks)?t.pinnedTasks.map(r=>({...Qa(r),pin:z(r.pin)})):[],e),s=new Map(n.map(r=>[String(r.id),r])),o=new Map;return Object.entries(e).sort(([r],[l])=>r.localeCompare(l)).forEach(([r,l])=>{l.tasks.forEach(u=>{const h=z(u.pin);if(!h)return;const v=String(u.sourcePinId||""),b=v?s.get(v):null;if(b){b.pin||(b.pin=h);return}const p=[String(u.title||"").trim().toLowerCase(),Number(u.points)||0,String(u.category||""),String(u.description||""),JSON.stringify(M(u.tags)),Q(u.image),JSON.stringify(h)].join("|"),x=o.get(v||p);if(x){u.sourcePinId=x.id;return}const S=v||`legacy-pin-${String(u.id||"task").slice(0,48)}`,A={id:S,title:String(u.title||"Task").slice(0,120),points:Number(u.points)||0,description:String(u.description||"").slice(0,500),category:I(u.category),tags:M(u.tags),pin:h,startFrom:r,image:Q(u.image)};n.push(A),s.set(S,A),o.set(v||p,A),u.sourcePinId=S})}),{habits:a,archivedHabits:i,archivedTasks:qi(t.archivedTasks),customCategories:Y,categoryOverrides:pt,installedAt:Zi(t,e),profile:te(t.profile),pinnedTasks:n,days:e,goals:Array.isArray(t.goals)?t.goals.map(la):[],badges:Array.isArray(t.badges)?t.badges.filter(r=>r&&r.id&&r.goalId).map(r=>({id:String(r.id),goalId:String(r.goalId),title:String(r.title||""),tier:r.tier||"bronze",rewardTitle:String(r.rewardTitle||""),earnedAt:r.earnedAt||new Date().toISOString()})):[],settings:{lockTime:t.settings&&t.settings.lockTime||Nn.lockTime,autoLock:!t.settings||t.settings.autoLock!==!1,showConscious:!t.settings||t.settings.showConscious!==!1,habitSort:["default","points","category","tags","custom"].includes(t.settings&&t.settings.habitSort)?t.settings.habitSort:"default",taskSort:["default","points","category","tags","custom"].includes(t.settings&&t.settings.taskSort)?t.settings.taskSort:"default",theme:["light","dark"].includes(t.settings&&t.settings.theme)?t.settings.theme:"dark",habitView:Me(t.settings&&t.settings.habitView||t.settings&&t.settings.homeView),taskView:Me(t.settings&&t.settings.taskView||t.settings&&t.settings.homeView),habitSectionCollapsed:!!(t.settings&&t.settings.habitSectionCollapsed===!0),taskSectionCollapsed:!!(t.settings&&t.settings.taskSectionCollapsed===!0),weekStart:da(t.settings&&t.settings.weekStart),habitOrder:Array.isArray(t.settings&&t.settings.habitOrder)?t.settings.habitOrder.map(String).filter(Boolean).slice(0,300):[],pinnedTaskOrder:Array.isArray(t.settings&&t.settings.pinnedTaskOrder)?t.settings.pinnedTaskOrder.map(String).filter(Boolean).slice(0,300):[],profileLayout:Zt(t.settings&&t.settings.profileLayout),profileCustomSections:Rn(t.settings&&t.settings.profileCustomSections),manageGroups:jn(t.settings&&t.settings.manageGroups)}}}function Za(){return{habits:[],archivedHabits:[],archivedTasks:[],customCategories:[],categoryOverrides:{},installedAt:new Date().toISOString(),profile:te({}),pinnedTasks:[],days:{},goals:[],badges:[],settings:{...Nn}}}function is(){try{const t=localStorage.getItem(Ln)||localStorage.getItem("daily-report-v1");return t?Je(JSON.parse(t)):Za()}catch{return Za()}}let c=is();Y=c.customCategories||[];c.customCategories=Y;pt=c.categoryOverrides||{};c.categoryOverrides=pt;function we(){c.goals.forEach(t=>{t.kind!=="task-list"||!Array.isArray(t.tasks)||t.tasks.forEach(e=>{if(!e||!e.done||Array.isArray(e.checked)&&e.checked.length)return;const a=Wn(e);a&&(e.checked=a.slots.map(i=>i.key))})})}we();let F=null,L="boot",Wt=ss(),Ia=0,dt=!1,Fa=0,ne=!1,K=!1,E="off",it="",Bn=0,_n=0,V=null,Se=0,Ka=Promise.resolve(),xe=0,ie=0,Et=null,Ae=0,tn=Promise.resolve();function ss(){try{const t=JSON.parse(localStorage.getItem(Mn)||"null"),e=t&&Number(t.savedAt);return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Oa(t){c=t,Y=c.customCategories||[],c.customCategories=Y,pt=c.categoryOverrides||{},c.categoryOverrides=pt}function Lt(){return!!F&&L==="granted"}function os(){if(!Lt()&&!dt)return;const t=Date.now();Ae||(Ae=t);const e=t-Ae,a=e>=3e3?0:Math.max(400,Math.min(900,900-e));Et&&clearTimeout(Et),Et=setTimeout(()=>{Et=null,He().catch(()=>{})},a)}function He(){Et&&(clearTimeout(Et),Et=null),Ae=0;const t=Lt(),e=dt;if(!t&&!e||!ne)return Promise.resolve(!1);const a=ie;let i="";try{i=JSON.stringify(c)}catch{return Promise.resolve(!1)}const n=F,s=tn.then(async()=>{let o=!0;if(t)try{const r=await xa(n,ut,i);r.ok?Ia=Date.now():(o=!1,r.denied&&(L="prompt"))}catch{o=!1}return e&&((await Di(ut,i)).ok?Fa=Date.now():o=!1),o&&ie===a&&(ne=!1),o});return tn=s.then(()=>{},()=>{}),s}function rs(){return Math.max(Wt,Ia,Fa)}function pa(t){if(!K)return;if(typeof t=="number"){V&&clearTimeout(V),V=setTimeout(()=>{V=null,Bt().catch(()=>{})},Math.max(0,t));return}const e=Date.now();Se||(Se=e);const a=e-Se,i=a>=15e3?0:Math.max(1500,Math.min(6e3,6e3-a));V&&clearTimeout(V),V=setTimeout(()=>{V=null,Bt().catch(()=>{})},i)}function Bt(){if(!K)return Promise.resolve(!1);V&&(clearTimeout(V),V=null),Se=0;let t="";try{t=JSON.stringify(c)}catch{return Promise.resolve(!1)}const e=ie,a=Ka.then(async()=>{E="syncing";try{const i=await Ri(t);return Bn=Date.now(),E="ok",it="",xe=0,ie!==e&&pa(),!!(i&&i.ok)}catch(i){return it=String(i&&i.message||i),Ea(i)?(K=!1,E="needs-signin"):(E="error",xe+=1,pa(Math.min(6e4,5e3*xe))),!1}});return Ka=a.then(()=>{},()=>{}),a}async function Xe(){if(!K)return{status:E};E="syncing";try{const t=await Oi();if(_n=Date.now(),t.missing)return E="ok",it="",{status:"ok",seeded:!0,pushed:await Bt()};E="ok",it="";const e=rs();if(e&&t.modified<=e+2e3)return{status:"ok",pushed:!0,uploaded:await Bt()};let a=null;try{a=JSON.parse(t.raw)}catch{a=null}if(!a||d.backupKind(a)!=="ok")return{status:"ok",corrupt:!0,uploaded:await Bt()};const i=a.data&&typeof a.data=="object"&&!Array.isArray(a.data)?a.data:a;return Oa(Je(i)),k(),{status:"ok",replaced:!0}}catch(t){return it=String(t&&t.message||t),Ea(t)?(K=!1,E="needs-signin"):E="error",{status:E,error:it}}}async function Ft(){const t=Lt();if(!t&&!dt)return{status:L};const e=[];let a=!1;if(t){const s=await wi(F);if(s.error)return{status:"granted",error:s.error};if(!s.missing){let o=null;try{o=JSON.parse(s.raw)}catch{o=null}!o||d.backupKind(o)!=="ok"?(await Si(F,s.raw),a=!0):e.push({raw:s.raw,parsed:o,modified:Number(s.modified)||0})}}if(dt){const s=await Ci(ut);if(!s.missing&&!s.error&&s.raw){let o=null;try{o=JSON.parse(s.raw)}catch{o=null}o&&d.backupKind(o)==="ok"&&e.push({raw:s.raw,parsed:o,modified:Number(s.modified)||0})}}const i=t?"granted":L;if(!e.length)return ne=!0,await He(),{status:i,seeded:!0,corrupt:a};e.sort((s,o)=>s.modified-o.modified);const n=e[e.length-1];if(!Wt||n.modified>Wt+2e3){const s=n.parsed.data&&typeof n.parsed.data=="object"&&!Array.isArray(n.parsed.data)?n.parsed.data:n.parsed;return Oa(Je(s)),k(),{status:i,replaced:!0,corrupt:a}}return ne=!0,await He(),{status:i,pushed:!0,corrupt:a}}let qn=0,Ze={key:null,value:null},fa=0;function Ra(){return fa>0}function kt(t){fa+=1;try{return t()}finally{fa-=1}}function k(){qn+=1,ie+=1,ne=!0;try{localStorage.setItem(Ln,JSON.stringify(c)),Wt=Date.now(),localStorage.setItem(Mn,JSON.stringify({savedAt:Wt}))}catch{}os(),pa()}let en=0;function st(t){return en+=1,`${t||"id"}${Date.now().toString(36)}${en.toString(36)}${Math.floor(Math.random()*1296).toString(36)}`}function ds(t){return new Date(`${t}T00:00:00`).getDay()}function Ie(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()+1),G(e)}function Yt(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()-1),G(e)}function pe(t,e){if(!t)return!0;if(Array.isArray(t.exceptDates)&&t.exceptDates.includes(e)||Array.isArray(t.exceptions)&&t.exceptions.includes(e))return!1;if((Array.isArray(t.customDates)?t.customDates:[]).includes(e)||t.mode==="forever")return!0;if(t.mode==="until")return!!t.until&&e<=t.until;if(t.mode==="weekly")return Array.isArray(t.weekdays)&&t.weekdays.includes(ds(e));if(t.mode==="monthly"){const i=Array.isArray(t.monthDays)?t.monthDays.map(Number):[];return i.length?i.includes(Number(String(e).slice(8,10))):!0}if(t.mode==="yearly"){const i=Array.isArray(t.yearDays)?t.yearDays:[];return i.length?i.includes(String(e).slice(5,10)):!0}return t.mode!=="custom"}function ht(t){if(!t)return"Not pinned";const e=(t.exceptDates||t.exceptions||[]).length,a=e?` · ⛔ ${e} exception${e>1?"s":""}`:"",i=t.mode==="custom"?0:Array.isArray(t.customDates)?t.customDates.length:0,n=i?` +${i} custom`:"";if(t.mode==="forever")return`Pinned forever${n}${a}`;if(t.mode==="until")return`${t.until?`Pinned until ${t.until}`:"Pinned until a date"}${n}${a}`;if(t.mode==="weekly"){const s=Array.isArray(t.weekdays)?t.weekdays:[],o=Pt.filter(r=>s.includes(r.value)).map(r=>r.label);return`${o.length?`Weekly: ${o.join(", ")}`:"Weekly (no days)"}${n}${a}`}if(t.mode==="monthly"){const s=Array.isArray(t.monthDays)?t.monthDays:[];return`${s.length?`Monthly: day${s.length>1?"s":""} ${[...s].sort((o,r)=>o-r).join(", ")}`:"Monthly"}${n}${a}`}if(t.mode==="yearly"){const s=Array.isArray(t.yearDays)?t.yearDays:[];return`${s.length?`Yearly: ${[...s].sort().join(", ")}`:"Yearly"}${n}${a}`}if(t.mode==="custom"){const s=Array.isArray(t.customDates)?t.customDates:[];return`${s.length?`Custom: ${s.length} date${s.length>1?"s":""}`:"Custom dates"}${a}`}return"Pinned"}function ls(t){if(!t)return[];const e=[],a=(n,s)=>{e.some(o=>o.key===n)||e.push({key:n,label:s})},i=n=>(Pt.find(s=>s.value===n)||{label:`Day ${n}`}).label;return t.mode==="forever"?a("daily","Every day"):t.mode==="until"?a("daily",t.until?`Daily until ${t.until}`:"Daily"):t.mode==="weekly"?[...t.weekdays||[]].sort((n,s)=>(n+6)%7-(s+6)%7).forEach(n=>a(`w${n}`,i(n))):t.mode==="monthly"?[...t.monthDays||[]].sort((n,s)=>n-s).forEach(n=>a(`m${n}`,`Day ${n}`)):t.mode==="yearly"&&[...t.yearDays||[]].sort().forEach(n=>a(`y${n}`,n)),(t.customDates||[]).forEach(n=>a(`d${n}`,String(n).slice(5))),e}function Wn(t){if(!t||typeof t!="object")return null;const e=String(t.title||"").trim().toLowerCase();if(!e)return null;const a=c.pinnedTasks.find(n=>String(n&&n.title||"").trim().toLowerCase()===e);if(!a)return null;const i=ls(a.pin);return i.length?{pin:a.pin,title:a.title,slots:i}:null}function ga(t){const[e,a]=(c.settings.lockTime||"21:00").split(":").map(Number),i=new Date(`${t}T00:00:00`);return i.setHours(e||0,a||0,0,0),i}function Fe(t){const e=c.days[t];return e?e.lockOverride==="locked"||e.locked===!0:!1}function Ye(t,e){return t?t.habitRatings&&t.habitRatings[e]!=null?Number(t.habitRatings[e])||0:t.habits&&t.habits[e]?5:0:0}function ma(t,e){return Ye(c.days[t],e)}function cs(t,e){if(!t)return!1;if(Ye(t,e)>0||t.habitMissed&&t.habitMissed[e])return!0;const i=t.habitForwarded&&t.habitForwarded[e];return Array.isArray(i)&&i.length>0?!0:Array.isArray(t.tasks)&&t.tasks.some(n=>String(n&&n.forwardedHabitId||"")===String(e))}function Un(t){if(!t)return[...c.habits];const e=c.habits.filter(i=>ue(i,t)&&pe(i.pin,t)),a=c.days[t];if(a){const i=new Set(e.map(s=>s.id)),n=s=>{!s||i.has(s.id)||cs(a,s.id)&&(i.add(s.id),e.push(s))};c.habits.forEach(n),Fe(t)&&c.archivedHabits&&c.archivedHabits.length&&c.archivedHabits.forEach(n)}return e}function ye(t,e){if(!Array.isArray(e)||!e.length)return t;const a=new Map(e.map((i,n)=>[String(i),n]));return t.some(i=>a.has(String(i&&i.id)))?t.map((i,n)=>({item:i,i:n})).sort((i,n)=>{const s=a.has(String(i.item&&i.item.id))?a.get(String(i.item.id)):Number.MAX_SAFE_INTEGER,o=a.has(String(n.item&&n.item.id))?a.get(String(n.item.id)):Number.MAX_SAFE_INTEGER;return s===o?i.i-n.i:s-o}).map(i=>i.item):t}function Ke(t){const e=c.habits.find(a=>a.id===t);return e||(c.archivedHabits||[]).find(a=>a.id===t)||null}function us(t){c.archivedHabits||(c.archivedHabits=[]),!c.archivedHabits.some(e=>e.id===t.id)&&(c.archivedHabits.push(Ha(t,new Date().toISOString())),c.archivedHabits.length>500&&c.archivedHabits.splice(0,c.archivedHabits.length-500))}function ha(t){const e=R(t),a=Un(t);e.lockedHabits=a.map(i=>Ha(i,null,t)),e.habitMissed={},a.forEach(i=>{ma(t,i.id)<=0&&(e.habitMissed[i.id]=!0)}),e.tasks.forEach(i=>{i.missed=!i.done})}function At(t){const e=c.days[t];return!e||e.lockOverride==="unlocked"?!1:e.lockOverride==="locked"||e.locked===!0?!0:c.settings.autoLock?Date.now()>=ga(t).getTime():!1}function an(t){if(Ra())return At(t);const e=R(t);return e.lockOverride==="unlocked"?!1:e.lockOverride==="locked"||e.locked?((!Array.isArray(e.lockedHabits)||!e.habitMissed)&&ha(t),!0):c.settings.autoLock&&Date.now()>=ga(t).getTime()?(e.locked=!0,e.lockOverride="locked",e.submittedAt=e.submittedAt||ga(t).toISOString(),ha(t),k(),!0):!1}function R(t){if(!c.days[t]){const e=La();if(Ra())return e;c.days[t]=e}return c.days[t]}function ta(t){const e=String(t);Object.values(c.days).forEach(a=>{!Array.isArray(a.skippedPins)||!a.skippedPins.includes(e)||(a.skippedPins=a.skippedPins.filter(i=>i!==e))})}function nn(t){const e=R(t);if(Fe(t)||Ra())return e;let a=!1;const i=new Set(Array.isArray(e.skippedPins)?e.skippedPins.map(String):[]);if(e.tasks.length>1){const n=Gn(e.tasks);n.length!==e.tasks.length&&(e.tasks=n,a=!0)}return c.pinnedTasks.forEach(n=>{ue(n,t)&&pe(n.pin,t)&&(i.has(String(n.id))||e.tasks.some(s=>s.sourcePinId===n.id)||(e.tasks.push({id:`ptask-${n.id}-${t}`,title:n.title,points:n.points,description:n.description||"",category:I(n.category),tags:M(n.tags),rating:0,done:!1,missed:!1,sourcePinId:n.id,image:Q(n.image)}),a=!0))}),a&&k(),e}function zn(t){return!(!t||t.pin&&t.pin.mode==="forever")}function ps(t,e){let a=Ie(e),i=0;for(;i<800;){if(i+=1,ue(t,a)&&pe(t.pin,a))return a;a=Ie(a)}return""}function Oe(t,e,a=[],i=[]){if(!t||!/^\d{4}-\d{2}-\d{2}$/.test(String(e||"")))return{allowed:!1,next:"",days:[]};let n=t;if(a.length||i.length){const u=a.map(String),h=i.map(String),v=z(t.pin);v.exceptDates=(v.exceptDates||[]).filter(b=>!u.includes(b)),v.customDates=(v.customDates||[]).filter(b=>!h.includes(b)),n={...t,pin:v}}if(!zn(n))return{allowed:!1,next:"",days:[]};if(!ue(n,e)||!pe(n.pin,e))return{allowed:!1,next:"",days:[]};const s=ps(n,e);if(!s)return{allowed:!1,next:"",days:[]};const o=[];let r=Ie(e),l=0;for(;r<s&&l<400;)l+=1,o.push(r),r=Ie(r);return o.length?{allowed:!0,next:s,days:o}:{allowed:!1,next:s,days:[]}}function fs(t,e){const a=t.pin||{},i=Array.isArray(a.exceptDates)?a.exceptDates:[];return i.includes(e)&&(Array.isArray(a.customDates)?a.customDates:[]).filter(s=>s>e).filter(s=>!i.includes(s)).sort().find(s=>Oe(t,e,[e],[s]).days.includes(s))||""}function gs(t,e){const a=t.pin||{};if(!(Array.isArray(a.customDates)?a.customDates:[]).includes(e))return"";const n=Array.isArray(a.exceptDates)?a.exceptDates:[];let s="";return n.forEach(o=>{o>=e||Oe(t,o,[o],[e]).days.includes(e)&&(!s||o>s)&&(s=o)}),s}function X(t){return!d.isLocked(t)}function sn(t){const e=ft().find(a=>a.label.toLowerCase()===String(t||"").trim().toLowerCase());return e?e.id:"mentally"}function on(t){return!t||typeof t!="object"||Array.isArray(t)?[]:Array.isArray(t.days)?t.days.filter(e=>e&&/^\d{4}-\d{2}-\d{2}$/.test(String(e.date||""))):[]}const d={todayKey:G,exportBackup(){return JSON.stringify({app:"Second Mind",kind:"full-backup",version:1,exportedAt:new Date().toISOString(),data:c},null,2)},backupKind(t){if(!t||typeof t!="object"||Array.isArray(t))return"invalid";const e=t.data&&typeof t.data=="object"&&!Array.isArray(t.data)?t.data:t;return Array.isArray(e.days)?"report-export":Array.isArray(e.categories)||Array.isArray(e.plans)||Array.isArray(e.schedule)?"wrong-app":typeof e!="object"||e===null||e.habits!==void 0&&!Array.isArray(e.habits)||e.days!==void 0&&(typeof e.days!="object"||e.days===null||Array.isArray(e.days))||e.settings!==void 0&&(typeof e.settings!="object"||e.settings===null||Array.isArray(e.settings))||!["habits","pinnedTasks","days","goals","badges","settings"].some(i=>e[i]!==void 0)?"invalid":"ok"},importBackup(t){if(this.backupKind(t)!=="ok")return!1;const e=t.data&&typeof t.data=="object"&&!Array.isArray(t.data)?t.data:t;return Oa(Je(e)),k(),!0},folderStatus(){return L},folderName(){return F&&F.name?String(F.name):""},folderFileName(){return ut},lastFileSavedAt(){return Ia},lastCacheSavedAt(){return Wt},deviceSaveReady(){return dt},lastDeviceSavedAt(){return Fa},autoSaveStatus(){const t=Lt(),e=dt;return t&&e?"both":t?"folder":e?"device":"none"},driveStatus(){return E!=="off"?E:Dt()?Ua()?"off":za()?K?"ok":"ready":"needs-signin":"needs-client"},driveError(){return it},driveLastPushAt(){return Bn},driveLastPullAt(){return _n},driveConfigured(){return Dt()},driveClientId(){return Ve()},setDriveClientId(t){const e=Mi(t);return e&&he(!1),!e&&K?(K=!1,E="off"):e&&(E==="needs-client"||E==="off")&&(E="needs-signin"),e},async connectDrive(){if(!Dt())return E="needs-client",{status:"needs-client"};he(!1),E="syncing";try{await Fi()}catch(e){return it=String(e&&e.message||e),E=Ea(e)?"needs-signin":"error",{status:E,error:it}}K=!0,it="",xe=0;const t=await Xe();return{status:E,...t}},disconnectDrive(){return Cn(),he(!0),V&&(clearTimeout(V),V=null),K=!1,E="off",it="",{status:"off"}},resumeDriveSetup(){return he(!1),E=Dt()?"needs-signin":"needs-client",{status:E}},async initDriveSync(){if(Ua())return E="off",{status:"off"};if(!Dt())return E="needs-client",{status:"needs-client"};if(!za())return E="needs-signin",{status:"needs-signin"};K=!0;const t=await Xe();return{status:E,...t}},async syncDriveNow(){if(!K){const t=await this.connectDrive();if(t.status!=="ok"&&t.status!=="syncing")return t}return Xe()},flushDriveWrite(){return K?Bt().catch(()=>!1):Promise.resolve(!1)},getFolderHandle(){return F},async initFolderSync(){try{const e=typeof navigator<"u"&&navigator.storage&&navigator.storage.persist?navigator.storage.persist():null;e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}try{dt=!!await Aa()}catch{dt=!1}if(!Jt())return L="unsupported",dt?Ft():{status:"unsupported"};const t=await this.refreshFolder();if(t==="granted")return Ft();if(t==="prompt"||t==="denied"){try{L=await _a(F)}catch{L="prompt"}if(L==="granted")return Ft()}return dt?Ft():{status:L}},async refreshFolder(){if(!Jt())return L="unsupported",L;if(!F)try{F=await vi()}catch{F=null}return F?(L=await mi(F),L):(L="unset",L)},async chooseDataFolder(){if(!Jt())return L="unsupported",{status:"unsupported"};let t=null;try{t=await gi()}catch(a){return a&&a.name==="AbortError"?{status:L,cancelled:!0}:{status:L,error:String(a&&a.message||a)}}if(!t)return{status:L,error:"no-folder"};try{await ki(t)}catch{}return F=t,L="granted",{...await Ft(),name:String(t.name||"")}},async grantFolderAccess(){if(!Jt())return L="unsupported",{status:"unsupported"};if(!F){const e=await this.refreshFolder();if(e!=="granted")return{status:e}}return L=await _a(F),L!=="granted"?{status:L}:{...await Ft(),name:this.folderName()}},async forgetDataFolder(){try{await $i()}catch{}return F=null,L=Jt()?"unset":"unsupported",{status:L}},async writeFolderFile(t,e){if(!Lt())return{ok:!1,denied:!1,error:"no-folder"};const a=await xa(F,t,e);return a.denied&&(L="prompt"),a},async readFolderFile(t){return Lt()?ia(F,t):{missing:!0,raw:"",modified:0,error:"no-folder"}},async listFolderBackups(){return Lt()?(await xi(F)).filter(e=>Ai(e.name)).sort((e,a)=>a.modified-e.modified).map(e=>({name:e.name,modified:e.modified})):[]},flushFolderWrite(){return He()},previewReport(t){const e=on(t);if(!e.length)return{days:0,start:"",end:"",newHabits:0};const a=new Set(c.habits.map(s=>String(s.name||"").trim().toLowerCase())),i=new Set;e.forEach(s=>{(Array.isArray(s.habits)?s.habits:[]).forEach(o=>{const r=String(o&&o.name||"").trim().toLowerCase();r&&!a.has(r)&&i.add(r)})});const n=e.map(s=>String(s.date)).sort();return{days:e.length,start:n[0],end:n[n.length-1],newHabits:i.size}},importReport(t){const e=on(t);if(!e.length)return!1;const a=e.map(r=>String(r.date)).sort(),i=a[a.length-1],n={};c.habits.forEach(r=>{n[String(r.name||"").trim().toLowerCase()]=r});let s=0;const o=Date.now();return e.forEach((r,l)=>{const u=String(r.date);(Array.isArray(r.habits)?r.habits:[]).forEach(b=>{const p=String(b&&b.name||"").trim().slice(0,80);if(!p)return;const x=p.toLowerCase();if(!n[x]){const S={id:`h${o}_${s}`,name:p,description:String(b&&b.description||"").slice(0,2e3),points:Number(b&&b.points||10)||10,icon:"star",category:sn(b&&b.category),consciousPoints:Z(b&&b.consciousPoints),tags:M(b&&b.tags),pin:{mode:"until",until:i,weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},startFrom:a[0]};c.habits.push(S),n[x]=S,s+=1}});const h=La();h.note=String(r.note||""),h.locked=!0,h.lockOverride="locked",h.submittedAt=null;const v=[];(Array.isArray(r.habits)?r.habits:[]).forEach(b=>{const p=n[String(b&&b.name||"").trim().toLowerCase()];if(!p)return;const x=Math.max(0,Math.min(5,Number(b&&b.rating||0)));h.habitRatings[p.id]=x,h.habits[p.id]=x>0,x<=0&&(h.habitMissed[p.id]=!0),p.startFrom&&u<p.startFrom&&(p.startFrom=u),v.push({id:p.id,name:p.name,description:p.description,points:rt(p,u),pointsHistory:xt(p.pointsHistory),icon:p.icon||"star",category:I(p.category),consciousPoints:Z(p.consciousPoints),upgradeHistory:St(p.upgradeHistory),tags:M(p.tags),pin:z(p.pin)})}),h.lockedHabits=v,h.tasks=(Array.isArray(r.tasks)?r.tasks:[]).map((b,p)=>({id:`t${o}_${l}_${p}`,title:String(b&&b.title||"Task").slice(0,120),points:Number(b&&b.points||5)||5,description:String(b&&b.description||""),category:sn(b&&b.category),tags:M(b&&b.tags),rating:Math.max(0,Math.min(5,Number(b&&b.rating||0))),done:!!(b&&b.done),missed:!(b&&b.done),image:"",forwardedFrom:/^\d{4}-\d{2}-\d{2}$/.test(String(b&&b.forwardedFrom||""))?String(b.forwardedFrom):"",forwardedHabitId:"",forwardedTo:Array.isArray(b&&b.forwardedTo)?b.forwardedTo.filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(String(x))).map(String).slice(0,50):[]})),c.days[u]=h}),k(),{days:e.length,habits:s}},getSettings(){return c.settings},setLockTime(t){c.settings.lockTime=t||"21:00",k()},setAutoLock(t){c.settings.autoLock=!!t,k()},setShowConscious(t){c.settings.showConscious=!!t,k()},consciousEnabled(){return c.settings.showConscious!==!1},setHabitSort(t){c.settings.habitSort=["default","points","category","tags","custom"].includes(t)?t:"default",k()},setTaskSort(t){c.settings.taskSort=["default","points","category","tags","custom"].includes(t)?t:"default",k()},getHomeView(t){return Me(c.settings[t==="task"?"taskView":"habitView"])},setHomeView(t,e){c.settings[t==="task"?"taskView":"habitView"]=Me(e),k()},getSectionCollapsed(t){return c.settings[t==="task"?"taskSectionCollapsed":"habitSectionCollapsed"]===!0},setSectionCollapsed(t,e){const a=t==="task"?"taskSectionCollapsed":"habitSectionCollapsed";c.settings[a]!==(e===!0)&&(c.settings[a]=e===!0,k())},getWeekStart(){return da(c.settings.weekStart)},setWeekStart(t){c.settings.weekStart=da(t),k()},getTheme(){return c.settings.theme==="light"?"light":"dark"},setTheme(t){c.settings.theme=t==="light"?"light":"dark",k()},getProfileLayout(){return c.settings.profileLayout||(c.settings.profileLayout=Zt({})),JSON.parse(JSON.stringify(c.settings.profileLayout))},setProfileSectionOrder(t){c.profile&&c.profile.locked||(c.settings.profileLayout.order=gt(t,60),k())},toggleProfileSectionHidden(t){if(c.profile&&c.profile.locked)return;const e=c.settings.profileLayout||(c.settings.profileLayout=Zt({})),a=String(t),i=e.hidden.indexOf(a);i>=0?e.hidden.splice(i,1):e.hidden.push(a),k()},toggleProfileSectionCollapsed(t){if(c.profile&&c.profile.locked)return;const e=c.settings.profileLayout||(c.settings.profileLayout=Zt({})),a=String(t),i=e.collapsed.indexOf(a);i>=0?e.collapsed.splice(i,1):e.collapsed.push(a),k()},resetProfileLayout(){c.profile&&c.profile.locked||(c.settings.profileLayout=Zt({}),k())},getProfileCustomSections(){return Array.isArray(c.settings.profileCustomSections)||(c.settings.profileCustomSections=Rn([])),JSON.parse(JSON.stringify(c.settings.profileCustomSections))},addProfileCustomSection(t,e){if(c.profile&&c.profile.locked)return{ok:!1,reason:"Profile is locked"};const a=String(t||"").trim().slice(0,60);if(!a)return{ok:!1,reason:"Name the section first"};const i=this.getProfileCustomSections();if(i.length>=20)return{ok:!1,reason:"Max 20 custom sections"};const n={id:H("ps"),title:a,type:On.includes(e)?e:"text",text:"",entries:[],cards:[]};return i.push(n),c.settings.profileCustomSections=i,k(),{ok:!0,id:n.id}},updateProfileCustomSection(t,e={}){if(c.profile&&c.profile.locked)return;const a=this.getProfileCustomSections(),i=a.find(n=>n.id===t);i&&(e.title!=null&&(i.title=String(e.title).trim().slice(0,60)||i.title),e.text!=null&&(i.text=String(e.text).slice(0,2e3)),c.settings.profileCustomSections=a,k())},removeProfileCustomSection(t){if(c.profile&&c.profile.locked)return;c.settings.profileCustomSections=this.getProfileCustomSections().filter(a=>a.id!==t);const e=c.settings.profileLayout;e&&(e.order=e.order.filter(a=>a!==t),e.hidden=e.hidden.filter(a=>a!==t),e.collapsed=e.collapsed.filter(a=>a!==t)),k()},addCustomSectionEntry(t,e){if(c.profile&&c.profile.locked)return{ok:!1,reason:"Profile is locked"};const a=String(e||"").trim().slice(0,120);if(!a)return{ok:!1,reason:"Type an entry first"};const i=this.getProfileCustomSections(),n=i.find(s=>s.id===t);return n?n.entries.length>=50?{ok:!1,reason:"List is full (50)"}:(n.entries.push({id:H("ce"),text:a}),c.settings.profileCustomSections=i,k(),{ok:!0}):{ok:!1,reason:"Section not found"}},updateCustomSectionEntry(t,e,a){if(c.profile&&c.profile.locked)return;const i=this.getProfileCustomSections(),n=i.find(o=>o.id===t);if(!n)return;const s=String(a||"").trim().slice(0,120);if(!s)n.entries=n.entries.filter(o=>o.id!==e);else{const o=n.entries.find(r=>r.id===e);o&&(o.text=s)}c.settings.profileCustomSections=i,k()},removeCustomSectionEntry(t,e){if(c.profile&&c.profile.locked)return;const a=this.getProfileCustomSections(),i=a.find(n=>n.id===t);i&&(i.entries=i.entries.filter(n=>n.id!==e),c.settings.profileCustomSections=a,k())},addCustomSectionCard(t){if(c.profile&&c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=this.getProfileCustomSections(),a=e.find(i=>i.id===t);return a?a.cards.length>=50?{ok:!1,reason:"Too many cards (50)"}:(a.cards.push({id:H("cc"),title:"",description:""}),c.settings.profileCustomSections=e,k(),{ok:!0}):{ok:!1,reason:"Section not found"}},updateCustomSectionCard(t,e,a={}){if(c.profile&&c.profile.locked)return;const i=this.getProfileCustomSections(),n=i.find(o=>o.id===t);if(!n)return;const s=n.cards.find(o=>o.id===e);s&&(a.title!=null&&(s.title=String(a.title).slice(0,60)),a.description!=null&&(s.description=String(a.description).slice(0,1e3)),n.cards=n.cards.filter(o=>o.title.trim()||o.description.trim()||o.id===e),c.settings.profileCustomSections=i,k())},removeCustomSectionCard(t,e){if(c.profile&&c.profile.locked)return;const a=this.getProfileCustomSections(),i=a.find(n=>n.id===t);i&&(i.cards=i.cards.filter(n=>n.id!==e),c.settings.profileCustomSections=a,k())},getManageGroups(){return Array.isArray(c.settings.manageGroups)||(c.settings.manageGroups=jn([])),JSON.parse(JSON.stringify(c.settings.manageGroups))},createManageGroup(t,e,a){const i=String(t||"").trim().slice(0,40);if(!i)return{ok:!1,reason:"Name the group first"};const n=e==="pinnedTask"?"pinnedTask":"habit",s=gt(Array.isArray(a)?a:[],300);if(!s.length)return{ok:!1,reason:"Select at least one item first"};const o=this.getManageGroups(),r=o.find(u=>u.kind===n&&u.name.toLowerCase()===i.toLowerCase());if(r)return r.ids=gt([...r.ids,...s],300),c.settings.manageGroups=o,k(),{ok:!0,id:r.id,merged:!0};if(o.length>=50)return{ok:!1,reason:"Too many groups (50)"};const l={id:H("mg"),kind:n,name:i,ids:s};return o.push(l),c.settings.manageGroups=o,k(),{ok:!0,id:l.id}},addToManageGroup(t,e){const a=gt(Array.isArray(e)?e:[],300);if(!a.length)return{ok:!1,reason:"Select at least one item first"};const i=this.getManageGroups(),n=i.find(s=>s.id===t);return n?(n.ids=gt([...n.ids,...a],300),c.settings.manageGroups=i,k(),{ok:!0}):{ok:!1,reason:"Group not found"}},removeFromManageGroup(t,e){const a=this.getManageGroups(),i=a.find(n=>n.id===t);i&&(i.ids=i.ids.filter(n=>n!==String(e)),c.settings.manageGroups=a,k())},deleteManageGroup(t){c.settings.manageGroups=this.getManageGroups().filter(e=>e.id!==t),k()},getHabits(t,e){if(t&&Fe(t)){const s=c.days[t];if(s&&Array.isArray(s.lockedHabits)){const o=e||c.settings.habitSort||"default",r=[...s.lockedHabits];return o==="default"||o==="custom"?ye(r,c.settings.habitOrder):Qe(r,o)}}const a=e||c.settings.habitSort||"default",i=Un(t),n=a==="default"||a==="custom"?ye(i,c.settings.habitOrder):Qe(i,a);return a==="default"||a==="custom"?n.slice().sort((s,o)=>+!!o.pin-+!!s.pin):n},getTasks(t,e){const a=this.getDay(t),i=e||c.settings.taskSort||"default";return i==="default"||i==="custom"?a.tasks:Qe(a.tasks,i)},getAllHabits(){return c.habits},getPinnedHabits(){return ye(c.habits.filter(t=>!!t.pin),c.settings.habitOrder)},setPinnedHabitOrder(t){const e=new Set(c.habits.filter(s=>s.pin).map(s=>String(s.id))),a=(Array.isArray(t)?t:[]).map(String).filter(s=>e.has(s)),i=new Set(a);e.forEach(s=>{i.has(s)||a.push(s)});const n=c.settings.habitOrder.filter(s=>!e.has(s));c.settings.habitOrder=[...a,...n].slice(0,300),k()},getHabitActivity(t,e=30){const a=String(t||"");return a?Object.keys(c.days).sort().reverse().flatMap(i=>{const n=c.days[i],s=n.habitForwarded&&n.habitForwarded[a],o=!!(n.habits&&n.habits[a])||!!(n.habitMissed&&n.habitMissed[a])||[n.habitRatings,n.habitMissed].some(u=>u&&Object.prototype.hasOwnProperty.call(u,a))||Array.isArray(s)&&s.length>0,r=Array.isArray(n.lockedHabits)&&n.lockedHabits.some(u=>String(u.id)===a);if(!o&&!r)return[];const l=Ye(n,a);return[{date:i,rating:l,status:l?"Completed":n.habitMissed[a]||r&&At(i)?"Missed":"Not rated",locked:At(i)}]}).slice(0,Math.max(1,Math.min(365,Number(e)||30))):[]},getPinnedTasks(){return ye(c.pinnedTasks,c.settings.pinnedTaskOrder)},setPinnedTaskOrder(t){const e=new Set(c.pinnedTasks.map(n=>String(n.id))),a=(Array.isArray(t)?t:[]).map(String).filter(n=>e.has(n)),i=new Set(a);c.pinnedTasks.forEach(n=>{const s=String(n.id);i.has(s)||a.push(s)}),c.settings.pinnedTaskOrder=a.slice(0,300),k()},getDay(t){return an(t),nn(t)},isLocked(t){return an(t)},submitDay(t){const e=R(t);e.locked=!0,e.lockOverride="locked",e.submittedAt=new Date().toISOString(),ha(t),k(),this.checkGoals(t)},unlockDay(t){const e=R(t);e.locked=!1,e.lockOverride="unlocked",e.habitMissed={},e.lockedHabits=null,e.tasks.forEach(a=>{a.missed=!1}),k()},isHabitMissed(t,e){const a=c.days[t];return!a||!(a.locked||a.lockOverride==="locked")||!this.getHabits(t).some(i=>i.id===e)||ma(t,e)>0?!1:(a.habitMissed&&a.habitMissed[e],!0)},isTaskMissed(t,e){const a=c.days[t];if(!a)return!1;const i=(a.tasks||[]).find(n=>n.id===e);return i?i.missed===!0?!0:i.missed===!1?!1:!!(a.locked||a.lockOverride==="locked")&&!i.done:!1},missedCounts(t){return kt(()=>{const e=this.getDay(t),a=this.getHabits(t),i=At(t);return{habits:a.filter(n=>e.habitMissed&&e.habitMissed[n.id]?!0:i&&ma(t,n.id)<=0).length,tasks:e.tasks.filter(n=>n.done?!1:n.missed===!0?!0:n.missed===!1?!1:i).length}})},lockDay(t){this.submitDay(t)},lockDays(t){let e=0;return t.forEach(a=>{this.isLocked(a)||(this.submitDay(a),e+=1)}),e},unlockDays(t){let e=0;return t.forEach(a=>{this.isLocked(a)&&(this.unlockDay(a),e+=1)}),e},lockedReports(){return kt(()=>Object.keys(c.days).sort().reverse().filter(t=>At(t)).map(t=>({date:t,submittedAt:c.days[t].submittedAt,...this.scoreFor(t)})))},habitRating(t,e){const a=c.days[t];return a?a.habitRatings&&a.habitRatings[e]!=null?Number(a.habitRatings[e])||0:a.habits&&a.habits[e]?5:0:0},setHabitRating(t,e,a){if(!X(t))return;const i=R(t),n=Math.max(0,Math.min(5,Number(a)||0));i.habitRatings[e]=n,i.habits[e]=n>0,k(),this.checkGoals(t)},toggleHabit(t,e){if(!X(t))return;const a=this.habitRating(t,e)>0?0:5;this.setHabitRating(t,e,a)},addTask(t,e,a,i={}){if(!X(t))return;R(t).tasks.push({id:st("t"),title:e.trim(),points:Number(a)||5,description:String(i.description||"").trim(),category:I(i.category),tags:M(i.tags),rating:Math.max(0,Math.min(5,Number(i.rating)||0)),done:!1,missed:!1,forwardedFrom:/^\d{4}-\d{2}-\d{2}$/.test(String(i.forwardedFrom||""))?String(i.forwardedFrom):"",forwardedHabitId:String(i.forwardedHabitId||""),forwardedTo:[],image:Q(i.image)}),k(),this.checkGoals(t)},setTaskRating(t,e,a){if(!X(t))return;const n=R(t).tasks.find(o=>o.id===e);if(!n)return;const s=Math.max(0,Math.min(5,Number(a)||0));n.rating=s,k()},setTaskOrder(t,e){if(!X(t))return;const a=R(t),i=(Array.isArray(e)?e:[]).map(String).filter(Boolean);if(!i.length)return;const n=new Map(i.map((o,r)=>[o,r])),s=a.tasks.slice().sort((o,r)=>{const l=n.has(o.id)?n.get(o.id):Number.MAX_SAFE_INTEGER,u=n.has(r.id)?n.get(r.id):Number.MAX_SAFE_INTEGER;return l-u});a.tasks=s,k()},setHabitOrder(t){const e=(Array.isArray(t)?t:[]).map(String).filter(Boolean);e.length&&(c.settings.habitOrder=e.slice(0,300),k())},toggleTask(t,e){if(!X(t))return;const i=R(t).tasks.find(n=>n.id===e);i&&(i.done=!i.done,k(),this.checkGoals(t))},removeTask(t,e){if(!X(t))return;const a=R(t),i=a.tasks.find(s=>s.id===e);a.tasks=a.tasks.filter(s=>s.id!==e);const n=i&&i.sourcePinId?String(i.sourcePinId):"";n&&(Array.isArray(a.skippedPins)||(a.skippedPins=[]),a.skippedPins.includes(n)||a.skippedPins.push(n),a.skippedPins.length>100&&a.skippedPins.splice(0,a.skippedPins.length-100)),k()},forwardTask(t,e,a){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a||"")))return{ok:!1,reason:"Pick a valid date"};if(t===a)return{ok:!1,reason:"Already on that day"};if(!X(t))return{ok:!1,reason:"Source day is locked"};if(this.isLocked(a))return{ok:!1,reason:"Target day is locked"};const n=R(t).tasks.find(l=>l.id===e);if(!n)return{ok:!1,reason:"Task not found"};const s=R(a),o=String(n.title||"").trim().toLowerCase();if(s.tasks.some(l=>String(l.title||"").trim().toLowerCase()===o))return{ok:!1,reason:"That task is already on that day"};s.tasks.push({id:st("t"),title:n.title,points:Number(n.points)||5,description:String(n.description||""),category:I(n.category),tags:M(n.tags),rating:0,done:!1,missed:!1,forwardedFrom:t,forwardedHabitId:String(n.forwardedHabitId||""),forwardedTo:[],image:Q(n.image)});const r=Array.isArray(n.forwardedTo)?n.forwardedTo:[];return r.includes(a)||r.push(a),n.forwardedTo=r.slice(0,50),k(),this.checkGoals(a),{ok:!0}},habitForwardedTo(t,e){const a=c.days[t];if(!a||!a.habitForwarded)return[];const i=a.habitForwarded[e];return Array.isArray(i)?i:[]},habitReplaceDays(t,e){const a=c.habits.find(n=>n.id===e),i=Oe(a,t);return{allowed:i.allowed,next:i.next,days:i.days.slice()}},replaceHabit(t,e,a){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a||"")))return{ok:!1,reason:"Pick a valid date"};if(String(a)===String(t))return{ok:!1,reason:"Already on that day"};const i=c.habits.find(o=>o.id===e);if(!i)return{ok:!1,reason:"Habit not found"};if(!zn(i))return{ok:!1,reason:"This habit is pinned forever — every day is already its day"};if(!X(t))return{ok:!1,reason:"That day is locked"};if(this.isLocked(a))return{ok:!1,reason:"That day is locked"};const n=Oe(i,t);if(!n.allowed)return{ok:!1,reason:"No replace days available for this habit"};if(!n.days.includes(a))return{ok:!1,reason:`Pick a day before ${n.next}`};const s=z(i.pin);return s.exceptDates.includes(t)||(s.exceptDates=[...s.exceptDates,t].sort()),s.customDates.includes(a)||(s.customDates=[...s.customDates,a].sort()),i.pin=s,k(),this.checkGoals(a),{ok:!0,from:t,to:a}},undoReplaceHabit(t,e,a){const i=c.habits.find(s=>s.id===t);if(!i)return{ok:!1,reason:"Habit not found"};const n=z(i.pin);return n.exceptDates=(n.exceptDates||[]).filter(s=>s!==e),n.customDates=(n.customDates||[]).filter(s=>s!==a),i.pin=n,k(),{ok:!0}},habitReplacedTo(t,e){const a=c.habits.find(i=>i.id===e);return a?fs(a,t):""},habitReplacedFrom(t,e){const a=c.habits.find(i=>i.id===e);return a?gs(a,t):""},setNote(t,e){X(t)&&(R(t).note=e,k())},noteFor(t){const e=c.days[String(t||"")];return e?String(e.note||""):""},notedDays(t){const e=t?`${t}-`:"";return Object.keys(c.days).filter(a=>a.startsWith(e)&&String(c.days[a].note||"").trim()).sort()},addHabit(t,e,a={}){c.habits.push({id:st("h"),name:t.trim(),description:String(a.description||"").trim().slice(0,2e3),points:Number(e)||10,icon:"star",category:I(a.category||"physically"),consciousPoints:Z(a.consciousPoints),upgradeHistory:a.upgrade!==void 0&&a.upgrade!==null&&a.upgrade!==""?Xa({},a.upgrade,at(a.startFrom)||G()):St(a.upgradeHistory),pointsHistory:[],tags:M(a.tags),pin:z({mode:"forever"}),startFrom:at(a.startFrom)||G()}),k()},updateHabit(t,e,a){const i=c.habits.find(n=>n.id===t);i&&(e.name!=null&&(i.name=String(e.name).trim()||i.name),e.description!=null&&(i.description=String(e.description).trim().slice(0,2e3)),e.points!=null&&(i.pointsHistory=_i(i,e.points,a)),e.category!=null&&(i.category=I(e.category)),e.consciousPoints!=null&&(i.consciousPoints=Z(e.consciousPoints)),e.upgrade!==void 0&&(i.upgradeHistory=Xa(i,e.upgrade,a)),e.tags!=null&&(i.tags=M(e.tags)),k())},habitUpgradeEntry(t,e){const a=t&&typeof t=="object"?t:Ke(t);return a?Bi(a,e):null},habitUpgrade(t,e){const a=this.habitUpgradeEntry(t,e);return a?a.value:null},habitPoints(t,e){const a=t&&typeof t=="object"?t:Ke(t);return a?rt(a,e):0},updateTask(t,e,a){if(!X(t))return;const n=R(t).tasks.find(s=>s.id===e);if(n){if(a.title!=null&&(n.title=String(a.title).trim()||n.title),a.points!=null&&(n.points=Number(a.points)||n.points),a.description!=null&&(n.description=String(a.description).trim()),a.category!=null&&(n.category=I(a.category)),a.tags!=null&&(n.tags=M(a.tags)),a.image!==void 0&&(n.image=Q(a.image)),a.rating!=null&&(n.rating=Math.max(0,Math.min(5,Number(a.rating)||0))),n.sourcePinId){const s=c.pinnedTasks.find(o=>o.id===n.sourcePinId);s&&(s.title=n.title,s.points=n.points,s.description=n.description,s.category=n.category,a.tags!=null&&(s.tags=M(a.tags)),a.image!==void 0&&(s.image=Q(a.image)))}k()}},habitStreak(t,e){const a=Ke(t);if(!a)return 0;let i=e,n=0;this.habitRating(i,t)===0&&(i=Yt(i));let s=0;for(;n<400;){if(n+=1,!ue(a,i)||!pe(a.pin,i)){i=Yt(i);continue}if(this.habitRating(i,t)>0){s+=1,i=Yt(i);continue}break}return s},categoryBreakdown(t){const e=this.getDay(t),a=this.getHabits(t);return ft().map(i=>{const n=a.filter(S=>I(S.category)===i.id),s=e.tasks.filter(S=>I(S.category)===i.id),o=n.reduce((S,A)=>{const $=this.habitRating(t,A.id);return S+Math.round(rt(A,t)*$/5)},0),r=c.settings.showConscious!==!1,l=r?n.reduce((S,A)=>S+(this.habitRating(t,A.id)>0?Z(A.consciousPoints):0),0):0,u=n.reduce((S,A)=>S+rt(A,t),0),h=r?n.reduce((S,A)=>S+Z(A.consciousPoints),0):0,v=s.reduce((S,A)=>S+(A.done?A.points:0),0),b=s.reduce((S,A)=>S+A.points,0),p=n.map(S=>this.habitRating(t,S.id)),x=p.length?Math.round(p.reduce((S,A)=>S+A,0)/p.length*10)/10:0;return{...i,habits:n,tasks:s,earned:o+l+v,max:u+h+b,habitAvg:x,consciousEarned:l,consciousMax:h,completed:n.filter(S=>this.habitRating(t,S.id)>0).length+s.filter(S=>S.done).length,total:n.length+s.length}})},removeHabit(t){const e=c.habits.find(a=>a.id===t);e&&us(e),c.habits=c.habits.filter(a=>a.id!==t),k()},getArchivedHabits(){return(c.archivedHabits||[]).map(t=>({...t}))},deleteArchivedHabit(t){const e=(c.archivedHabits||[]).length;return c.archivedHabits=(c.archivedHabits||[]).filter(a=>a.id!==t),c.archivedHabits.length===e?{ok:!1,reason:"That habit is no longer archived"}:(k(),{ok:!0})},archiveTask(t,e){if(!X(t))return{ok:!1,reason:"Day is locked"};const a=R(t),i=a.tasks.find(s=>s.id===e);if(!i)return{ok:!1,reason:"Task not found"};c.archivedTasks||(c.archivedTasks=[]),c.archivedTasks.unshift(Fn(i,new Date().toISOString(),t)),c.archivedTasks.length>500&&(c.archivedTasks.length=500),a.tasks=a.tasks.filter(s=>s.id!==e);const n=i.sourcePinId?String(i.sourcePinId):"";return n&&(Array.isArray(a.skippedPins)||(a.skippedPins=[]),a.skippedPins.includes(n)||a.skippedPins.push(n)),k(),{ok:!0}},getArchivedTasks(){return(c.archivedTasks||[]).map(t=>({...t}))},restoreTask(t,e){const a=(c.archivedTasks||[]).findIndex(u=>u.id===t);if(a<0)return{ok:!1,reason:"That task is no longer archived"};const i=c.archivedTasks[a],n=e||G();nn(n);const s=R(n),o=String(i.title||"").trim().toLowerCase();if(s.tasks.some(u=>String(u.title||"").trim().toLowerCase()===o))return{ok:!1,reason:"That task is already on that day"};const l=/^\d{4}-\d{2}-\d{2}$/.test(String(i.originDate||""))?String(i.originDate):"";return s.tasks.push({id:st("t"),title:i.title,points:Number(i.points)||5,description:String(i.description||""),category:I(i.category),tags:M(i.tags),rating:0,done:!1,missed:!1,forwardedFrom:l&&l!==n?l:"",forwardedHabitId:"",forwardedTo:[],image:Q(i.image),sourcePinId:String(i.sourcePinId||"")}),c.archivedTasks.splice(a,1),k(),{ok:!0,from:l,to:n}},deleteArchivedTask(t){const e=(c.archivedTasks||[]).length;return c.archivedTasks=(c.archivedTasks||[]).filter(a=>a.id!==t),c.archivedTasks.length===e?{ok:!1,reason:"That task is no longer archived"}:(k(),{ok:!0})},restoreHabit(t){const e=(c.archivedHabits||[]).findIndex(n=>n.id===t);if(e<0)return{ok:!1,reason:"That habit is no longer archived"};const a=c.archivedHabits[e];if(c.habits.some(n=>n.id===a.id))return c.archivedHabits.splice(e,1),k(),{ok:!0};const i={...a,description:String(a.description||"").slice(0,2e3),category:I(a.category),consciousPoints:Z(a.consciousPoints),upgradeHistory:St(a.upgradeHistory),pointsHistory:xt(a.pointsHistory),tags:M(a.tags),pin:z(a.pin),archivedAt:null};return c.habits.push(i),c.archivedHabits.splice(e,1),k(),{ok:!0,habit:{...i}}},pinHabit(t,e){const a=c.habits.find(i=>i.id===t);a&&(a.pin=z(e),k())},updatePinnedTaskDetails(t,e){const a=c.pinnedTasks.find(i=>i.id===t);if(a){if(e.title!=null&&(a.title=String(e.title).trim().slice(0,120)||a.title),e.points!=null){const i=Number(e.points);Number.isFinite(i)&&(a.points=Math.max(0,i))}e.description!=null&&(a.description=String(e.description).trim().slice(0,2e3)),e.category!=null&&(a.category=I(e.category)),e.tags!=null&&(a.tags=M(e.tags)),e.image!==void 0&&(a.image=Q(e.image)),ta(t),k()}},unpinHabit(t){const e=c.habits.find(a=>a.id===t);e&&(e.pin=null,k())},pinTask(t,e,a){if(!X(t))return;const n=R(t).tasks.find(r=>r.id===e);if(!n)return;const s=n.sourcePinId?c.pinnedTasks.find(r=>r.id===n.sourcePinId):null;if(s){s.pin=z(a),ta(s.id),we(),k();return}const o=st("p");c.pinnedTasks.push({id:o,title:n.title,points:n.points,description:n.description||"",category:I(n.category),tags:M(n.tags),pin:z(a),startFrom:t,image:Q(n.image)}),n.sourcePinId=o,we(),k()},unpinTaskTemplate(t){c.pinnedTasks=c.pinnedTasks.filter(a=>a.id!==t);const e=String(t);Object.entries(c.days).forEach(([a,i])=>{if(!Array.isArray(i.tasks)||!i.tasks.length||Fe(a))return;const n=i.tasks.length;i.tasks=i.tasks.filter(s=>String(s&&s.sourcePinId||"")!==e),i.tasks.length!==n&&(Array.isArray(i.skippedPins)||(i.skippedPins=[]),i.skippedPins=i.skippedPins.filter(s=>s!==e))}),k()},updatePinnedTask(t,e){const a=c.pinnedTasks.find(i=>i.id===t);a&&(a.pin=z(e),ta(t),we(),k())},findHabit(t){return c.habits.find(e=>e.id===t)||null},findTask(t,e){return R(t).tasks.find(a=>a.id===e)||null},findPinnedTask(t){return c.pinnedTasks.find(e=>e.id===t)||null},getInstalledAt(){return String(c.installedAt||new Date().toISOString())},getProfile(){const t=te(c.profile);return c.profile=t,JSON.parse(JSON.stringify(t))},setProfileField(t,e){return!Object.prototype.hasOwnProperty.call(ca,t)||c.profile.locked?!1:((!c.profile||typeof c.profile!="object")&&(c.profile=te({})),c.profile[t]=String(e||"").slice(0,ca[t]),k(),!0)},setProfileLocked(t){(!c.profile||typeof c.profile!="object")&&(c.profile=te({})),c.profile.locked=!!t,k()},isProfileLocked(){return!!(c.profile&&c.profile.locked)},profileGoalDurations(){return JSON.parse(JSON.stringify(Xt))},addWhoAmI(t){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=String(t||"").trim().slice(0,120);return e?(c.profile.whoAmI||[]).length>=50?{ok:!1,reason:"List is full (50)"}:(c.profile.whoAmI.push({id:H("w"),text:e}),k(),{ok:!0}):{ok:!1,reason:"Type something first"}},updateWhoAmI(t,e){if(c.profile.locked)return;const a=(c.profile.whoAmI||[]).find(n=>n.id===t);if(!a)return;const i=String(e||"").trim().slice(0,120);i?a.text=i:c.profile.whoAmI=c.profile.whoAmI.filter(n=>n.id!==t),k()},moveWhoAmI(t,e){if(c.profile.locked)return;const a=c.profile.whoAmI||[],i=a.findIndex(o=>o.id===t),n=i+e;if(i<0||n<0||n>=a.length)return;const[s]=a.splice(i,1);a.splice(n,0,s),k()},removeWhoAmI(t){c.profile.locked||(c.profile.whoAmI=(c.profile.whoAmI||[]).filter(e=>e.id!==t),k())},addLifeArea(t){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const e=String(t||"").trim().slice(0,60);if(!e)return{ok:!1,reason:"Name the life area"};if((c.profile.lifeAreas||[]).length>=20)return{ok:!1,reason:"Max 20 areas"};const a={id:H("a"),title:e,description:""};return c.profile.lifeAreas.push(a),k(),{ok:!0,id:a.id}},updateLifeArea(t,e={}){if(c.profile.locked)return;const a=(c.profile.lifeAreas||[]).find(i=>i.id===t);a&&(e.title!=null&&(a.title=String(e.title).trim().slice(0,60)||a.title),e.description!=null&&(a.description=String(e.description).slice(0,1e3)),k())},moveLifeArea(t,e){if(c.profile.locked)return;const a=c.profile.lifeAreas||[],i=a.findIndex(o=>o.id===t),n=i+e;if(i<0||n<0||n>=a.length)return;const[s]=a.splice(i,1);a.splice(n,0,s),k()},removeLifeArea(t){c.profile.locked||(c.profile.lifeAreas=(c.profile.lifeAreas||[]).filter(e=>e.id!==t),k())},addProfileGoal(t,e,a){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const i=String(t||"").trim().slice(0,200);if(!i)return{ok:!1,reason:"Write your goal first"};const n=ua.includes(e)?e:"short",s=Xt[n],o=s.includes(a)?a:s[0];if((c.profile.pGoals||[]).length>=100)return{ok:!1,reason:"Too many goals (100)"};const r={id:H("g"),text:i,term:n,duration:o,createdAt:new Date().toISOString()};return c.profile.pGoals.push(r),k(),{ok:!0,id:r.id}},updateProfileGoal(t,e={}){if(c.profile.locked)return;const a=(c.profile.pGoals||[]).find(i=>i.id===t);if(a){if(e.text!=null&&(a.text=String(e.text).trim().slice(0,200)||a.text),e.term!=null&&ua.includes(e.term)){a.term=e.term;const i=Xt[a.term];i.includes(a.duration)||(a.duration=i[0])}e.duration!=null&&Xt[a.term].includes(e.duration)&&(a.duration=e.duration),k()}},removeProfileGoal(t){c.profile.locked||(c.profile.pGoals=(c.profile.pGoals||[]).filter(e=>e.id!==t),k())},addQuote(t,e){if(c.profile.locked)return{ok:!1,reason:"Profile is locked"};const a=String(t||"").trim().slice(0,500);if(!a)return{ok:!1,reason:"Write the quote first"};if((c.profile.quotes||[]).length>=200)return{ok:!1,reason:"Too many quotes (200)"};const i={id:H("q"),text:a,author:String(e||"").trim().slice(0,80),fav:!1,createdAt:new Date().toISOString()};return c.profile.quotes.push(i),k(),{ok:!0,id:i.id}},updateQuote(t,e={}){if(c.profile.locked)return;const a=(c.profile.quotes||[]).find(i=>i.id===t);a&&(e.text!=null&&(a.text=String(e.text).trim().slice(0,500)||a.text),e.author!=null&&(a.author=String(e.author).trim().slice(0,80)),k())},toggleQuoteFav(t){if(c.profile.locked)return;const e=(c.profile.quotes||[]).find(a=>a.id===t);e&&(e.fav=!e.fav,k())},removeQuote(t){c.profile.locked||(c.profile.quotes=(c.profile.quotes||[]).filter(e=>e.id!==t),k())},getCategories(){return ft().map(t=>({...t}))},getCustomCategories(){return Y.map(t=>({...t}))},addCategory(t){const e=String(t||"").trim().slice(0,30);if(!e)return{ok:!1,reason:"Type a category name"};if(ft().some(n=>n.label.toLowerCase()===e.toLowerCase()))return{ok:!1,reason:"That category already exists"};if(Y.length>=20)return{ok:!1,reason:"Too many categories (max 20 custom)"};let i=`c${Date.now().toString(36)}`;return ft().some(n=>n.id===i)&&(i=`c${Date.now().toString(36)}${Math.floor(Math.random()*99)}`),Y.push({id:i,label:e}),k(),{ok:!0,id:i}},renameCategory(t,e){const a=Y.find(s=>s.id===t);if(!a)return{ok:!1,reason:"Built-in categories can’t be renamed"};const i=String(e||"").trim().slice(0,30);return i?ft().some(s=>s.id!==t&&s.label.toLowerCase()===i.toLowerCase())?{ok:!1,reason:"That category already exists"}:(a.label=i,k(),{ok:!0}):{ok:!1,reason:"Type a category name"}},updateCategory(t,e={}){const a=Y.find(i=>i.id===t);if(!a){if(!le.find(s=>s.id===t))return{ok:!1,reason:"Category not found"};const n={...pt[t]||{}};return e.color!==void 0&&(n.color=String(e.color).slice(0,20)),e.goals!==void 0&&(n.goals=String(e.goals).slice(0,1e3)),pt[t]=n,c.categoryOverrides=pt,k(),{ok:!0}}return e.color!==void 0&&(a.color=String(e.color).slice(0,20)),e.goals!==void 0&&(a.goals=String(e.goals).slice(0,1e3)),k(),{ok:!0}},deleteCategory(t){const e=Y.findIndex(a=>a.id===t);return e<0?{ok:!1,reason:"Built-in categories can’t be deleted"}:(Y.splice(e,1),c.habits.forEach(a=>{a.category===t&&(a.category="mentally")}),(c.archivedHabits||[]).forEach(a=>{a.category===t&&(a.category="mentally")}),c.pinnedTasks.forEach(a=>{a.category===t&&(a.category="mentally")}),Object.values(c.days).forEach(a=>{(a.tasks||[]).forEach(i=>{i.category===t&&(i.category="mentally")})}),k(),{ok:!0})},getAllTags(){const t=new Map,e=a=>{M(a).forEach(i=>{t.set(i,(t.get(i)||0)+1)})};return c.habits.forEach(a=>e(a.tags)),(c.archivedHabits||[]).forEach(a=>e(a.tags)),c.pinnedTasks.forEach(a=>e(a.tags)),Object.values(c.days).forEach(a=>{(a.tasks||[]).forEach(i=>e(i.tags))}),[...t.entries()].map(([a,i])=>({tag:a,count:i})).sort((a,i)=>i.count-a.count||a.tag.localeCompare(i.tag))},renameTag(t,e){const a=String(t||"").trim(),i=M(e)[0]||"";if(!a||!i)return{ok:!1,reason:"Type a tag name"};if(a.toLowerCase()===i.toLowerCase()){const o=r=>M((r||[]).map(l=>String(l).toLowerCase()===a.toLowerCase()?i:l));return c.habits.forEach(r=>{r.tags=o(r.tags)}),(c.archivedHabits||[]).forEach(r=>{r.tags=o(r.tags)}),c.pinnedTasks.forEach(r=>{r.tags=o(r.tags)}),Object.values(c.days).forEach(r=>{(r.tasks||[]).forEach(l=>{l.tags=o(l.tags)})}),k(),{ok:!0}}const n=this.getAllTags().some(o=>o.tag.toLowerCase()===i.toLowerCase()),s=o=>{const r=(o||[]).map(l=>String(l).toLowerCase()===a.toLowerCase()?i:l);return M(r)};return c.habits.forEach(o=>{o.tags=s(o.tags)}),(c.archivedHabits||[]).forEach(o=>{o.tags=s(o.tags)}),c.pinnedTasks.forEach(o=>{o.tags=s(o.tags)}),Object.values(c.days).forEach(o=>{(o.tasks||[]).forEach(r=>{r.tags=s(r.tags)})}),k(),{ok:!0,merged:n}},deleteTag(t){const e=String(t||"").trim().toLowerCase();if(!e)return{ok:!1,reason:"Pick a tag first"};const a=i=>(i||[]).filter(n=>String(n).toLowerCase()!==e);return c.habits.forEach(i=>{i.tags=a(i.tags)}),(c.archivedHabits||[]).forEach(i=>{i.tags=a(i.tags)}),c.pinnedTasks.forEach(i=>{i.tags=a(i.tags)}),Object.values(c.days).forEach(i=>{(i.tasks||[]).forEach(n=>{n.tags=a(n.tags)})}),k(),{ok:!0}},addTagToHabit(t,e){const a=c.habits.find(n=>n.id===t);if(!a)return{ok:!1,reason:"Pick a habit first"};const i=M(e)[0]||"";return i?(a.tags=M([...a.tags||[],i]),k(),{ok:!0}):{ok:!1,reason:"Type a tag name"}},categoryChart(t,e){const a=["week","month","year"].includes(t)?t:"week",i=`${a}|${e}|${qn}`;return Ze.key===i?Ze.value:kt(()=>this._buildCategoryChart(a,e,i))},_buildCategoryChart(t,e,a){const i=ft(),n=[];if(t==="year"){const h=String(e).slice(0,4);for(let v=0;v<12;v++){const b=String(v+1).padStart(2,"0"),p=new Date(Number(h),v+1,0).getDate();n.push({label:new Date(Number(h),v,1).toLocaleDateString(void 0,{month:"short"}),title:new Date(Number(h),v,1).toLocaleDateString(void 0,{month:"long",year:"numeric"}),keys:this.rangeKeys(`${h}-${b}-01`,`${h}-${b}-${String(p).padStart(2,"0")}`)})}}else{const[h,v]=this.resolveRange(t,e);this.rangeKeys(h,v).forEach(b=>{const p=new Date(`${b}T00:00:00`);n.push({label:t==="week"?p.toLocaleDateString(void 0,{weekday:"narrow"}):String(p.getDate()),title:b,keys:[b]})})}const s={},o={};i.forEach(h=>{s[h.id]=n.map(()=>0),o[h.id]=0}),n.forEach((h,v)=>{h.keys.forEach(b=>{this.categoryBreakdown(b).forEach(p=>{p.id in s||(s[p.id]=n.map(()=>0),o[p.id]=0),s[p.id][v]+=p.earned||0,o[p.id]+=p.earned||0})})});const r=n.map((h,v)=>i.reduce((b,p)=>b+(s[p.id]?s[p.id][v]:0),0)),l=Math.max(1,...r),u={kind:t,labels:n.map(h=>h.label),titles:n.map(h=>h.title),cats:i.map(h=>({...h})),perCat:s,totals:o,max:l,grandTotal:r.reduce((h,v)=>h+v,0)};return Ze={key:a,value:u},u},getGoals(){return c.goals},getBadges(){return[...c.badges].sort((t,e)=>{const a=Ya(e.tier)-Ya(t.tier);return a!==0?a:String(e.earnedAt).localeCompare(String(t.earnedAt))})},topBadges(t=3){return this.getBadges().slice(0,t)},addGoal(t={}){const e=la({...t,id:st("g")});return c.goals.push(e),k(),this.checkGoals(G()),e},updateGoal(t,e={}){const a=c.goals.find(n=>n.id===t);if(!a)return;const i=la({...a,...e,id:t});Object.assign(a,i),k(),this.checkGoals(G())},removeGoal(t){c.goals=c.goals.filter(e=>e.id!==t),k()},findGoal(t){return c.goals.find(e=>e.id===t)||null},taskListGoals(){return c.goals.filter(t=>t.kind==="task-list")},openTaskListGoals(){return c.goals.filter(t=>t.kind==="task-list"&&!t.locked)},undoneDayTasks(t=60){const e=[],a=new Set;return Object.keys(c.days).sort().reverse().forEach(i=>{(c.days[i]&&c.days[i].tasks||[]).forEach(s=>{if(!s||s.done)return;const o=String(s.title||"").trim();if(!o)return;const r=o.toLowerCase();if(a.has(r))return;a.add(r);const l=s.sourcePinId?c.pinnedTasks.find(u=>u.id===s.sourcePinId):null;e.push({title:o,category:s.category,points:Number(s.points)||0,date:i,pinned:!!l,pinMode:l&&l.pin?l.pin.mode:null})})}),e.slice(0,t)},goalAttachCandidates(){const t=new Set,e=s=>{const o=String(s&&s.title||"").trim();if(!o)return null;const r=o.toLowerCase();return t.has(r)?null:(t.add(r),s)},a=(c.archivedTasks||[]).map(s=>e({title:s.title,category:s.category,date:s.originDate||""})).filter(Boolean),i=this.undoneDayTasks(200).filter(s=>!s.pinned).map(s=>e(s)).filter(Boolean),n=(c.pinnedTasks||[]).filter(s=>s.pin&&(s.pin.mode==="until"||s.pin.mode==="custom")).map(s=>e({title:s.title,category:"",date:`${ht(s.pin)} · +${Number(s.points)||0} pts`})).filter(Boolean);return{archived:a,unpinned:i,pinned:n}},addGoalItem(t,e,a){const i=c.goals.find(s=>s.id===t);if(!i||i.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(i.locked||i.terminated)return{ok:!1,reason:"This goal is locked — unlock it first"};const n=String(e||"").trim().slice(0,120);return n?i.tasks.length>=100?{ok:!1,reason:"Goal list is full (100 tasks)"}:(i.tasks.push({id:st("gt"),title:n,done:!1,doneAt:null,date:/^\d{4}-\d{2}-\d{2}$/.test(String(a||""))?String(a):"",checked:[]}),k(),{ok:!0}):{ok:!1,reason:"Type a task first"}},setGoalItemDate(t,e,a){const i=c.goals.find(s=>s.id===t);if(!i||i.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(i.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const n=i.tasks.find(s=>s.id===e);return n?(n.date=/^\d{4}-\d{2}-\d{2}$/.test(String(a||""))?String(a):"",k(),{ok:!0,date:n.date}):{ok:!1,reason:"No such task in the goal"}},setGoalSortMode(t,e){const a=c.goals.find(i=>i.id===t);!a||a.kind!=="task-list"||(a.sortMode=["manual","title","date","open"].includes(e)?e:"manual",k())},addGoalItems(t,e){const a=c.goals.find(s=>s.id===t);if(!a||a.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(a.locked||a.terminated)return{ok:!1,reason:"This goal is locked — unlock it first"};const i=new Set(a.tasks.map(s=>s.title.toLowerCase())),n=[];return(Array.isArray(e)?e:[]).forEach(s=>{const o=String(s||"").trim().slice(0,120);if(!o)return;const r=o.toLowerCase();i.has(r)||a.tasks.length>=100||(i.add(r),a.tasks.push({id:st("gt"),title:o,done:!1,doneAt:null}),n.push(o))}),k(),{ok:!0,added:n.length}},removeGoalItem(t,e){const a=c.goals.find(i=>i.id===t);return!a||a.kind!=="task-list"||a.locked?{ok:!1,reason:"Unlock the goal to edit its tasks"}:(a.tasks=a.tasks.filter(i=>i.id!==e),k(),{ok:!0})},goalTaskSchedule(t){return Wn(t)},goalTaskDone(t){const e=this.goalTaskSchedule(t);if(!e)return!!(t&&t.done);const a=t&&Array.isArray(t.checked)?t.checked:[];return e.slots.every(i=>a.includes(i.key))},_goalDoneCount(t){return(t.tasks||[]).filter(e=>this.goalTaskDone(e)).length},setGoalItemDone(t,e,a){const i=c.goals.find(u=>u.id===t);if(!i||i.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(i.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const n=i.tasks.find(u=>u.id===e);if(!n)return{ok:!1,reason:"No such task in the goal"};const s=this.goalTaskSchedule(n);if(s){if(a){const u=Array.isArray(n.checked)?n.checked:[];return{ok:!1,reason:`Tick every pinned day first: ${s.slots.filter(v=>!u.includes(v.key)).map(v=>v.label).join(", ")}`}}n.checked=[],n.done=!1,n.doneAt=null}else n.done=!!a,n.doneAt=a?new Date().toISOString():null;const o=this._refreshTaskListGoal(i),{awarded:r,revoked:l}=this.checkGoalsDetailed();return k(),{ok:!0,autoLocked:o,awarded:r,revoked:l}},setGoalItemSlot(t,e,a,i){const n=c.goals.find(v=>v.id===t);if(!n||n.kind!=="task-list")return{ok:!1,reason:"No such goal"};if(n.locked)return{ok:!1,reason:"Unlock the goal to edit its tasks"};const s=n.tasks.find(v=>v.id===e);if(!s)return{ok:!1,reason:"No such task in the goal"};const o=this.goalTaskSchedule(s);if(!o)return{ok:!1,reason:"This task has no repeat schedule"};if(!o.slots.some(v=>v.key===a))return{ok:!1,reason:"Not a day of this task"};const r=new Set(Array.isArray(s.checked)?s.checked:[]);i?r.add(a):r.delete(a),s.checked=[...r],s.done=o.slots.every(v=>s.checked.includes(v.key)),s.doneAt=s.done?s.doneAt||new Date().toISOString():null;const l=this._refreshTaskListGoal(n),{awarded:u,revoked:h}=this.checkGoalsDetailed();return k(),{ok:!0,autoLocked:l,done:s.done,awarded:u,revoked:h}},setGoalLocked(t,e){const a=c.goals.find(i=>i.id===t);return!a||a.kind!=="task-list"?{ok:!1,reason:"No such goal"}:(e?(a.locked=!0,a.tasks.length>0&&a.tasks.every(n=>this.goalTaskDone(n))||(a.terminated=!0)):a.locked=!1,k(),{ok:!0})},_refreshTaskListGoal(t){return t.tasks.length>0&&t.tasks.every(a=>this.goalTaskDone(a))&&!t.locked?(t.locked=!0,!0):!1},removeBadge(t){c.badges=c.badges.filter(e=>e.id!==t),k()},perfectDaysCount(){return kt(()=>Object.keys(c.days).filter(t=>{const e=this.scoreFor(t);return e.max>0&&e.percent===100}).length)},taskStreak(t,e){let a=e,i=0;(o=>{const r=c.days[o];return!r||!Array.isArray(r.tasks)?!1:r.tasks.some(l=>l.sourcePinId===t&&l.done)})(a)||(a=Yt(a));let s=0;for(;i<400;){i+=1;const o=c.days[a];if(!o||!Array.isArray(o.tasks))break;if(o.tasks.some(r=>r.sourcePinId===t&&r.done)){s+=1,a=Yt(a);continue}break}return s},goalProgress(t,e){const a=e||G();if(t.kind==="habit-streak"){const n=this.habitStreak(t.targetId,a);return{current:n,target:t.targetDays,done:n>=t.targetDays}}if(t.kind==="task-streak"){const n=this.taskStreak(t.targetId,a);return{current:n,target:t.targetDays,done:n>=t.targetDays}}if(t.kind==="task-list"){const n=t.tasks||[],s=this._goalDoneCount(t);return{current:s,target:Math.max(n.length,1),done:n.length>0&&s===n.length}}const i=this.perfectDaysCount();return{current:i,target:t.targetDays,done:i>=t.targetDays}},checkGoalsDetailed(t){const e=t||G(),a=[],i=[];return c.goals.forEach(n=>{const s=this.goalProgress(n,e),o=c.badges.find(r=>r.goalId===n.id);if(s.done){if(o)return;const r={id:st("b"),goalId:n.id,title:n.title,tier:n.tier,rewardTitle:n.rewardTitle,earnedAt:new Date().toISOString()};c.badges.push(r),a.push(r);return}o&&(c.badges=c.badges.filter(r=>r.goalId!==n.id),i.push(o))}),(a.length||i.length)&&k(),{awarded:a,revoked:i}},checkGoals(t){return this.checkGoalsDetailed(t).awarded},scoreFor(t){return kt(()=>this._scoreFor(t))},_scoreFor(t){const e=this.getDay(t),a=this.getHabits(t),i=this.isLocked(t),n=c.settings.showConscious!==!1,s=a.reduce((S,A)=>{const $=this.habitRating(t,A.id);return S+Math.round(rt(A,t)*$/5)},0),o=n?a.reduce((S,A)=>S+(this.habitRating(t,A.id)>0?Z(A.consciousPoints):0),0):0,r=e.tasks.reduce((S,A)=>S+(A.done?A.points:0),0),l=a.reduce((S,A)=>S+rt(A,t),0),u=n?a.reduce((S,A)=>S+Z(A.consciousPoints),0):0,h=e.tasks.reduce((S,A)=>S+A.points,0),v=s+o+r,b=l+u+h,p=a.filter(S=>e.habitMissed&&e.habitMissed[S.id]?!0:i&&this.habitRating(t,S.id)<=0).length,x=e.tasks.filter(S=>S.done?!1:S.missed===!0?!0:S.missed===!1?!1:i).length;return{earned:v,max:b,habitScore:s,consciousScore:o,maxConscious:u,taskScore:r,completedHabits:a.filter(S=>this.habitRating(t,S.id)>0).length,habitAvg:a.length?Math.round(a.reduce((S,A)=>S+this.habitRating(t,A.id),0)/a.length*10)/10:0,totalHabits:a.length,completedTasks:e.tasks.filter(S=>S.done).length,totalTasks:e.tasks.length,missedHabits:p,missedTasks:x,percent:b?Math.round(v/b*100):0,locked:i,submittedAt:e.submittedAt}},monthKeys(t){const e=String(t).slice(0,7);return Object.keys(c.days).filter(a=>a.startsWith(e)).sort()},rangeKeys(t,e){const a=[],i=new Date(`${t}T00:00:00`),n=new Date(`${e}T00:00:00`);let s=0;for(;i<=n&&s<732;)s+=1,a.push(G(i)),i.setDate(i.getDate()+1);return a},resolveRange(t,e){if(t==="day")return[e,e];if(t==="week"){const i=new Date(`${e}T00:00:00`),n=new Date(i);n.setDate(i.getDate()-(i.getDay()-this.getWeekStart()+7)%7);const s=new Date(n);return s.setDate(n.getDate()+6),[G(n),G(s)]}if(t==="month"){const[i,n]=e.split("-").map(Number),s=`${i}-${String(n).padStart(2,"0")}-01`,o=new Date(i,n,0).getDate(),r=`${i}-${String(n).padStart(2,"0")}-${String(o).padStart(2,"0")}`;return[s,r]}if(t==="year"){const i=e.slice(0,4);return[`${i}-01-01`,`${i}-12-31`]}const a=Object.keys(c.days).sort();return a.length?[a[0],a[a.length-1]>e?a[a.length-1]:e]:[e,e]},exportRows(t,e){return kt(()=>this._exportRows(t,e))},_exportRows(t,e){return this.rangeKeys(t,e).map(a=>{const i=this.getDay(a),n=this.getHabits(a),s=this.scoreFor(a),o=this.isLocked(a),r=(u,h)=>h>0?"done":o?"missed":"pending",l=u=>u.done?"done":o?"missed":"pending";return{date:a,earned:s.earned,max:s.max,percent:s.percent,habitScore:s.habitScore,consciousScore:s.consciousScore||0,taskScore:s.taskScore,locked:o,missedHabits:s.missedHabits||0,missedTasks:s.missedTasks||0,note:i.note||"",habits:n.map(u=>{const h=this.habitRating(a,u.id);return{name:u.name,description:String(u.description||""),category:yt(I(u.category)),tags:M(u.tags),points:rt(u,a),consciousPoints:this.consciousEnabled()?Z(u.consciousPoints):0,upgrade:this.habitUpgrade(u.id,a),upgradeType:(this.habitUpgradeEntry(u.id,a)||{}).type||null,rating:h,earned:Math.round(rt(u,a)*h/5)+(h>0&&this.consciousEnabled()?Z(u.consciousPoints):0),status:r(u.id,h)}}),tasks:i.tasks.map(u=>({title:u.title,category:yt(I(u.category)),tags:M(u.tags),points:u.points,rating:Math.max(0,Math.min(5,Number(u.rating)||0)),done:!!u.done,earned:u.done?u.points:0,status:u.forwardedFrom?`forwarded from ${u.forwardedFrom}`:l(u),forwardedFrom:u.forwardedFrom||"",forwardedTo:Array.isArray(u.forwardedTo)?u.forwardedTo:[],description:u.description||"",hasImage:!!u.image}))}})},history(t=14){return kt(()=>Object.keys(c.days).sort().reverse().slice(0,t).map(a=>({date:a,...this.scoreFor(a),note:c.days[a].note,locked:At(a),submittedAt:c.days[a].submittedAt})))},week(t){return kt(()=>{const e=new Date(t);return e.setDate(e.getDate()-(e.getDay()-this.getWeekStart()+7)%7),e.setHours(0,0,0,0),Array.from({length:7},(a,i)=>{const n=new Date(e);n.setDate(e.getDate()+i);const s=G(n),o=c.days[s];return{date:s,label:n.toLocaleDateString(void 0,{weekday:"short"}),dayOfMonth:n.getDate(),hasRecord:!!o,note:String(o&&o.note||""),locked:At(s),...this.scoreFor(s)}})})}};function Vn(t){return t>=90?"Excellent":t>=75?"Great day":t>=50?"Keep going":t>0?"Started":"No score yet"}function j(t){return new Date(`${t}T00:00:00`).toLocaleDateString(void 0,{weekday:"long",month:"short",day:"numeric"})}function ms(t){return t?new Date(t).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):""}function Re(t){return t>=5?"Excellent":t>=4?"Great":t>=3?"Good":t>=2?"Fair":t>=1?"Low":"Not rated"}const ea=document.getElementById("app"),Jn="daily-report-2026-12-15T20-32-56-mxp5rstz",rn=`v1.1 — Auto-update · Offline · Backup (${Jn.slice(-8)})`;let y=d.todayKey(),N="today",T=null,w=null,B=!1,ct=!1;const Te=new Set,se=new Set,oe=new Set,hs=[{id:"identity",title:"Identity"},{id:"whoami",title:"Who I am"},{id:"lifeareas",title:"Life Areas"},{id:"visionvalues",title:"Vision & Values"},{id:"ideas",title:"Personal Ideas"},{id:"goals",title:"Goals"},{id:"quotes",title:"Quotes"}];let Mt=!1,je=!1,Gt=null,$t=!1,Ge=!1,ba=null,wt="Idle.",nt="week",ot="all",tt=0,Be=null,J="month",_e=null,W=[],mt=0,Ot=null;const Tt=new Set,_t=new Map;let ee=!1,De="all",lt="short",qt="1 Week";const Kt=new Set;let Ce=null;const Pe=new Set,ae=new Set;let ya=null,Rt=null;window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),Gt=t});window.addEventListener("appinstalled",()=>{Gt=null,m("Second Mind installed"),g()});const bs=[["default","Default"],["points","Points"],["category","Category"],["tags","Tags"],["custom","Custom"]];function dn(t){const e=new Date(`${y}T00:00:00`);e.setDate(e.getDate()+t),y=d.todayKey(e)}let aa=d.todayKey();function ja(){const t=d.todayKey();if(t===aa)return!1;const e=aa;return aa=t,y===e&&(y=t),Be=null,_e=null,W=[],mt=0,tt=0,!0}function P(t){return{home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>',profile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',history:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="9"/></svg>',settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H8a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V8c.3.7.9 1.2 1.6 1.3H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1.7z"/></svg>',pin:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l-1 7 3 3v2H7v-2l3-3z" fill="currentColor" stroke="none"/><path d="M12 16v5"/></svg>',forward:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',swap:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/></svg>',undo:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/></svg>',habit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',archive:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18v4H3zM5 11v9h14v-9M9.5 15h5"/></svg>',trash:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',grip:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',cal:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',edit:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/></svg>',eye:'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',manage:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h10M18 8h2M4 16h4M12 16h8"/><circle cx="16" cy="8" r="2"/><circle cx="10" cy="16" r="2"/></svg>'}[t]}function Yn(t,e,a){return`
    <div class="stars" data-habit="${t}">
      ${[1,2,3,4,5].map(i=>`
            <button type="button" class="star ${i<=e?"on":""}" data-action="rate-habit" data-id="${t}" data-rating="${i}" ${a?"disabled":""} aria-label="${i} star">★</button>
          `).join("")}
    </div>
  `}function Qn(t,e,a){return`
    <div class="stars stars-small" data-task="${t}">
      ${[1,2,3,4,5].map(i=>`
            <button type="button" class="star small ${i<=e?"on":""}" data-action="rate-task" data-id="${t}" data-rating="${i}" ${a?"disabled":""} aria-label="${i} star">★</button>
          `).join("")}
    </div>
  `}function Xn(t){const e=Number(t)||0;return e?`<span class="conscious-badge">🧠 +${e}</span>`:'<span class="item-meta">No conscious pts</span>'}function qe(t,e){const a=d.habitUpgradeEntry(t,e);return a?a.type==="degree"?`<span class="upgrade-badge">🎯 ${f(a.value)}</span>`:`<span class="upgrade-badge">🎯 ${a.value}/day</span>`:""}const ys=["mentally","psychology","physically","spiritually","socially"];function Nt(t){const a=d.getCategories().find(s=>s.id===t),i=a&&a.color?a.color:U(t);return`<span class="cat-badge ${ys.includes(t)?`cat-${t}`:"cat-custom"}" style="background:${i}22;color:${i};box-shadow:inset 0 0 0 1px ${i}55">${f(yt(t))}</span>`}function Zn(t){const e=t||document,a=e.querySelector(".upgrade-points-preview");if(!a)return;const i=e.querySelector('input[name="points"]'),n=e.querySelector('input[name="upgradePointsDelta"]'),s=e.querySelector('input[name="upgradeDirection"]'),o=Math.max(1,Math.min(100,Number(i?i.value:0)||0)),r=Math.max(0,Math.min(100,Number(n?n.value:0)||0)),l=s&&s.value==="degrade",u=Math.max(1,Math.min(100,l?o-r:o+r));a.textContent=`Points from ${j(y)}: ${o} → ${u}`}document.addEventListener("input",t=>{t.target&&t.target.name==="upgradePointsDelta"&&Zn(t.target.closest(".sheet")||document)});function va(t){const e=String(t||"");if(!e)return"Deleted";const a=new Date(e);return Number.isNaN(a.getTime())?"Deleted":`Deleted ${a.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}`}const ln={mentally:"#5b8cff",psychology:"#a06bff",physically:"#22b07d",spiritually:"#e8a51c",socially:"#14b8a6"},cn=["#f472b6","#38bdf8","#fb923c","#a3e635","#facc15","#e879f9"];function U(t,e){const i=d.getCategories().find(n=>n.id===t);return i&&i.color?i.color:ln[t]?ln[t]:cn[(e??0)%cn.length]}function bt(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?`<div class="tag-row">${e.map(a=>`<span class="tag-chip">#${f(a)}</span>`).join("")}</div>`:""}function Kn(t){return!t||!t.image?"":`<button type="button" class="task-img-thumb" data-action="view-task-image" data-id="${t.id}" aria-label="View attached photo"><img src="${t.image}" alt="Task photo" loading="lazy" /></button>`}function ti(t){const e=String(t||"");if(!e.trim())return"";const a=e.split(`
`),i=/^\s*(?:•|-|[*])\s+(.*)$/,n=/^\s*\d+[.)]\s+(.*)$/;let s="",o=null;const r=()=>{o&&(s+=o==="ul"?"</ul>":"</ol>",o=null)};return a.forEach(l=>{const u=i.exec(l),h=!u&&n.exec(l);u?(o!=="ul"&&(r(),s+='<ul class="note-list">',o="ul"),s+=`<li>${f(u[1])||"&nbsp;"}</li>`):h?(o!=="ol"&&(r(),s+='<ol class="note-list">',o="ol"),s+=`<li>${f(h[1])||"&nbsp;"}</li>`):l.trim()?(r(),s+=`<p class="note-text">${f(l)}</p>`):(r(),s+='<p class="note-text">&nbsp;</p>')}),r(),s}function vs(t){const e=ti(t);return e?`<div class="note" style="margin-top:10px">${e}</div>`:""}function re(t){return String(t||"").split(`
`).map(e=>e.replace(/^\s*(?:•|-|\*|\d+[.)])\s*/,"").trim()).filter(Boolean)}function de(t){return t.map(e=>`• ${e}`).join(`
`)}function un(t,e){const a=String(t||"").split(`
`).map(i=>i.replace(/^\s*(?:•|-|\*)\s+/,"").trim()).filter(Boolean);return a.length?`<ul class="note-list idea-list">${a.map((i,n)=>`
        <li>
          <span>${f(i)}</span>
          ${e?"":`<button class="idea-remove" data-action="remove-idea" data-index="${n}" title="Remove idea" aria-label="Remove idea">✕</button>`}
        </li>`).join("")}</ul>`:""}function ei(t,e,a){if(!t||t.disabled)return;const i=t.value||"",n=i.split(`
`),s=i.slice(0,t.selectionStart).split(`
`).length-1,o=i.slice(0,t.selectionEnd).split(`
`).length-1,r=t.selectionStart!==t.selectionEnd,l=r?s:0,u=r?o:n.length-1;if(e==="bullets"){const h=n.slice(l,u+1).every(v=>/^\s*(?:•|-|[*])\s+/.test(v)||!v.trim());for(let v=l;v<=u;v++)n[v].trim()&&(h?n[v]=n[v].replace(/^\s*(?:•|-|[*])\s+/,""):/^\s*(?:•|-|[*])\s+/.test(n[v])||(n[v]=`• ${n[v].replace(/^\s*/,"")}`))}else{const h=n.slice(l,u+1).every(b=>/^\s*\d+[.)]\s+/.test(b)||!b.trim());let v=1;for(let b=l;b<=u;b++){if(!n[b].trim())continue;const p=n[b].replace(/^\s*(?:\d+[.)]|•|-|[*])\s+/,"").replace(/^\s*/,"");n[b]=h?p:`${v}. ${p}`,v+=1}}t.value=n.join(`
`),a&&a(t.value);try{t.focus()}catch{}}function pn(t){ei(document.getElementById("day-note"),t,e=>d.setNote(y,e))}function fn(t){ei(document.getElementById("profile-values"),t,e=>d.setProfileField("values",e))}function ks(t){return new Promise(e=>{if(!t||!String(t.type||"").startsWith("image/"))return e(null);const a=URL.createObjectURL(t),i=new Image,n=()=>{try{URL.revokeObjectURL(a)}catch{}},s=(o,r)=>new Promise(l=>{let u=i.naturalWidth||0,h=i.naturalHeight||0;if(!u||!h)return l(null);const v=Math.min(1,o/Math.max(u,h));u=Math.max(1,Math.round(u*v)),h=Math.max(1,Math.round(h*v));const b=document.createElement("canvas");b.width=u,b.height=h;try{b.getContext("2d").drawImage(i,0,0,u,h),l(b.toDataURL("image/jpeg",r))}catch{l(null)}});i.onload=async()=>{try{let o=await s(900,.72);o&&o.length>ke&&(o=await s(600,.62)),o&&o.length>ke&&(o=await s(400,.55)),n(),e(o&&o.length<=ke?o:null)}catch{n(),e(null)}},i.onerror=()=>{n(),e(null)},i.src=a})}function gn(t,e){return`
    <select class="sort-select" data-sort-kind="${t}" aria-label="Sort ${t}">
      ${bs.map(([a,i])=>`<option value="${a}" ${e===a?"selected":""}>${i}</option>`).join("")}
    </select>
  `}function $s(t){const e=d.getBadges(),a=d.topBadges(3),i=t.max>0&&t.percent===100,n=je?e:a;return`
    <section class="section rewards-section">
      <div class="section-head">
        <h2>Rewards</h2>
        ${e.length>3?`<button class="ghost-btn compact" data-action="toggle-badges">${je?"Show less":`More (${e.length}) ›`}</button>`:""}
      </div>
      ${i?`
        <div class="trophy-card">
          <div class="trophy-cup">🏆</div>
          <div>
            <div class="item-title">Gold Cup — Perfect day!</div>
            <div class="item-meta">100% of points on ${j(y)}</div>
          </div>
        </div>
      `:""}
      ${e.length?`
        <div class="rewards-grid">
          ${n.map(s=>`
            <article class="reward-card tier-${s.tier}">
              <div class="reward-medal">${Ne(s.tier)}</div>
              <div>
                <div class="item-title">${f(s.rewardTitle||s.title)}</div>
                <div class="item-meta">${f(s.title)} · ${In(s.tier)} · ${j((s.earnedAt||"").slice(0,10))}</div>
              </div>
            </article>
          `).join("")}
        </div>
      `:'<div class="empty">No rewards yet. Set a goal in Settings → Goals &amp; Rewards.</div>'}
    </section>
  `}function We(t){return`<span class="streak-badge">${t} day streak</span>`}function ai(t){return t?`<span class="forward-badge from">↩ Forwarded from ${f(t)}</span>`:""}function Ue(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?`<span class="forward-badge to">↪ Forwarded to ${f(e[e.length-1])}</span>`:""}function ni(t){return t?`<span class="forward-badge replace from">⇄ Replaced from ${f(t)}</span>`:""}function ws(t){const e=d.getAllHabits().map(a=>({habit:a,to:d.habitReplacedTo(y,a.id)})).filter(a=>a.to);return e.length?`
    <div class="replaced-away">
      ${e.map(({habit:a,to:i})=>`
        <button type="button" class="forward-badge replace undo" data-action="undo-replace-habit" data-id="${a.id}" data-from="${y}" data-to="${i}" ${t?"disabled":""} title="${t?"Unlock the day to undo this":`Put ${f(a.name)} back on ${f(y)}`}">
          ⇄ ${f(a.name)} → ${f(i)}
        </button>`).join("")}
    </div>
  `:""}function ii(t,e){if(e)return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" disabled title="Unlock the day to replace it">${P("swap")}</button>`;const a=d.habitReplaceDays(y,t);if(!a.allowed){const i=d.findHabit(t),n=i&&i.pin&&i.pin.mode==="forever"?"Pinned forever — no replace option":"No replace days before its next due day";return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" disabled title="${n}">${P("swap")}</button>`}return`<button class="mini-btn" data-action="open-replace-habit" data-id="${t}" title="Replace this day with one of the ${a.days.length} day${a.days.length===1?"":"s"} before ${a.next}">${P("swap")}</button>`}function Ss(t){const e=new Date(`${t}T00:00:00`);return e.setDate(e.getDate()+1),d.todayKey(e)}function si(){return`<button type="button" class="ghost-btn compact edit-toggle-btn ${B?"on":""}" data-action="toggle-edit" title="${B?"Done editing":"Edit Mode"}" aria-label="${B?"Done editing":"Edit Mode"}" aria-pressed="${B?"true":"false"}">${P("edit")}</button>`}function xs(t){return t?'<span class="lock-badge">Locked</span>':'<span class="open-badge">Open</span>'}function As(){d.checkGoals(y);const t=d.getDay(y),e=d.getSettings(),a=e.showConscious!==!1,i=d.getHabits(y),n=d.getTasks(y),s=d.scoreFor(y),o=Vn(s.percent),r=y===d.todayKey(),l=d.isLocked(y),u=d.getSectionCollapsed("habit"),h=d.getSectionCollapsed("task"),v=new Date(`${y}T00:00:00`).toLocaleDateString(void 0,{weekday:"long"}),b=new Date(`${y}T00:00:00`).toLocaleDateString(void 0,{month:"short",day:"numeric"});return`
    <div class="topbar">
      <div>
        <p class="kicker">${r?"Today":"Daily report"} · <span class="day-pill">${v}</span></p>
        <h1>${b}</h1>
      </div>
      <div class="date-nav">
        <button class="icon-btn" data-action="prev-day" aria-label="Previous day">‹</button>
        <button class="icon-btn" data-action="open-day-cal" aria-label="Jump to a day" title="Jump to a day">${P("cal")}</button>
        <button class="icon-btn" data-action="next-day" aria-label="Next day">›</button>
      </div>
    </div>

    ${r?"":`<div class="go-today-row"><button type="button" class="ghost-btn compact" data-action="go-today">Go to today</button><button type="button" class="ghost-btn compact" data-action="open-day-cal">Go to day ${P("cal")}</button></div>`}
    <section class="score-hero ${l?"is-locked":""}">
      <div class="score-row">
        <div>
          <div class="score-value">${s.earned}</div>
          <div class="score-unit">of ${s.max||0} points</div>
        </div>
        <div class="hero-side">
          ${xs(l)}
          <div class="grade-pill">${o}</div>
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
        ${l?`Submitted${t.submittedAt?` at ${ms(t.submittedAt)}`:""}.${(s.missedHabits||0)+(s.missedTasks||0)>0?` ${(s.missedHabits||0)+(s.missedTasks||0)} missed (${s.missedHabits||0} habits, ${s.missedTasks||0} tasks) — unchecked items count as missed.`:" Nothing missed — all done."} Unlock in Settings to edit.`:`Auto-locks at ${e.lockTime}. Submit when the day is done. Unchecked items will count as missed once locked.`}
      </p>
      ${l?'<button class="ghost-btn full" data-action="goto-settings">Unlock in Settings</button>':'<button class="primary-btn full" data-action="submit-day">Submit and lock report</button>'}
      <div class="export-row">
        <span class="muted">Export:</span>
        <button class="ghost-btn compact" data-action="open-export">Excel / JSON / PDF</button>
      </div>
    </section>

    ${$s(s)}

    ${Ls()}

    <div class="home-edit-row">${si()}</div>

    <section class="section ${u?"is-collapsed":""}">
      <div class="section-head">
        <div class="section-title">
          <button type="button" class="section-toggle" data-action="toggle-home-section" data-id="habit" aria-expanded="${u?"false":"true"}" title="${u?"Expand habits":"Collapse habits"}">${u?"▸":"▾"}</button>
          <h2>Habits</h2>
        </div>
        <div class="head-actions">
          ${gn("habit",e.habitSort||"default")}
          <button class="ghost-btn compact view-toggle" data-action="toggle-home-view" data-id="habit" title="Show titles only or full details for habits">${P("eye")} ${d.getHomeView("habit")==="full"?"Full":"Titles"}</button>
          <span class="points">+${s.habitScore}${a&&s.consciousScore?` +${s.consciousScore}🧠`:""} pts</span>
        </div>
      </div>
      ${u?"":`
      ${["default","custom"].includes(e.habitSort||"default")&&i.length>1?'<p class="muted tight">Hold the grip button on a card, then drag it to a new spot.</p>':""}
      <div class="list">
        ${i.length?i.map(p=>{const x=d.habitRating(y,p.id),S=x>0,A=!S&&l,$=d.habitStreak(p.id,y),D=a&&Number(p.consciousPoints)||0,O=d.getHomeView("habit"),vt=O==="full"||ae.has(`habit:${p.id}`),pi=vt||B;return`
                    <article class="item-card ${S?"done":""} ${A?"missed":""} ${l?"is-locked":""} ${vt?"":"is-compact"}" style="border-left:3px solid ${U(p.category)}" data-sortable="habit" data-id="${p.id}">
                      <button class="check" data-action="toggle-habit" data-id="${p.id}" ${l?"disabled":""}>✓</button>
                      <div class="item-body">
                        ${O==="compact"?`<button type="button" class="item-title-btn" data-action="toggle-home-card" data-id="habit:${p.id}" aria-expanded="${vt?"true":"false"}" title="${vt?"Hide details":"Show details"}">
                                <span class="item-title">${f(p.name)} ${A?'<span class="missed-badge">Missed</span>':""}</span>
                                <span class="home-card-chev" aria-hidden="true">${vt?"▾":"▸"}</span>
                              </button>`:`<div class="item-title">${f(p.name)} ${A?'<span class="missed-badge">Missed</span>':""}</div>`}
                        ${vt?`
                          <div class="item-meta">${Nt(p.category)} ${p.pin?ht(p.pin):"Not pinned"} · ${x?`${x}/5 ${Re(x)}`:l?"Missed":"Not rated"} ${qe(p,y)}</div>
                          ${p.description?`<p class="item-desc">${f(p.description)}</p>`:""}
                          ${a?`<div class="item-meta">${We($)} ${Xn(D)}</div>`:`<div class="item-meta">${We($)}</div>`}
                          ${Ue(d.habitForwardedTo(y,p.id))}
                          ${ni(d.habitReplacedFrom(y,p.id))}
                          ${bt(p.tags)}
                          ${Yn(p.id,x,l)}
                        `:`${qe(p,y)}`}
                      </div>
                      <div class="item-side">
                        <div class="points">+${d.habitPoints(p,y)}${D?` +${D}🧠`:""}</div>
                      </div>
                      ${pi?`
                      <div class="item-actions">
                        <button class="drag-handle" aria-label="Hold and drag to reorder" title="Hold and drag to reorder" ${l?"disabled":""}>${P("grip")}</button>
                        <div class="mini-actions">
                          ${B?`<button class="mini-btn" data-action="open-upgrade-habit" data-id="${p.id}" ${l?"disabled":""} title="Upgrade or Degrade" aria-label="Upgrade or Degrade ${f(p.name)}">▲</button>`:""}
                          ${B?`<button class="mini-btn on" data-action="open-edit-habit" data-id="${p.id}" ${l?"disabled":""}>Edit</button>`:""}
                          ${ii(p.id,l)}
                          <button class="mini-btn ${p.pin?"on":""}" data-action="open-pin-habit" data-id="${p.id}" ${l?"disabled":""} title="Pin habit">${P("pin")}</button>
                          <button class="mini-btn" data-action="archive-habit" data-id="${p.id}" ${l?"disabled":""} title="Archive habit" aria-label="Archive habit">${P("archive")}</button>
                        </div>
                      </div>
                        `:""}
                    </article>
                  `}).join(""):'<div class="empty">No habits for this day. Tap + to add one.</div>'}
      </div>
      ${ws(l)}
      `}
    </section>

    <section class="section ${h?"is-collapsed":""}">
      <div class="section-head">
        <div class="section-title">
          <button type="button" class="section-toggle" data-action="toggle-home-section" data-id="task" aria-expanded="${h?"false":"true"}" title="${h?"Expand tasks":"Collapse tasks"}">${h?"▸":"▾"}</button>
          <h2>Tasks</h2>
        </div>
        <div class="head-actions">
          ${gn("task",e.taskSort||"default")}
          <button class="ghost-btn compact view-toggle" data-action="toggle-home-view" data-id="task" title="Show titles only or full details for tasks">${P("eye")} ${d.getHomeView("task")==="full"?"Full":"Titles"}</button>
          <span class="points">+${s.taskScore} pts</span>
        </div>
      </div>
      ${h?"":`
      ${["default","custom"].includes(e.taskSort||"default")&&n.length>1?'<p class="muted tight">Hold the grip button on a card, then drag it to a new spot.</p>':""}
      <div class="list">
        ${n.length?n.map(p=>{const x=!!p.sourcePinId,S=x?d.findPinnedTask(p.sourcePinId):null,A=Math.max(0,Math.min(5,Number(p.rating)||0)),$=!p.done&&l,D=d.getHomeView("task"),O=D==="full"||ae.has(`task:${p.id}`),vt=O||B;return`
                    <article class="item-card ${p.done?"done":""} ${$?"missed":""} ${l?"is-locked":""} ${O?"":"is-compact"}" style="border-left:3px solid ${U(p.category)}" data-sortable="task" data-id="${p.id}">
                      <button class="check" data-action="toggle-task" data-id="${p.id}" ${l?"disabled":""}>✓</button>
                      <div class="item-body">
                        ${D==="compact"?`<button type="button" class="item-title-btn" data-action="toggle-home-card" data-id="task:${p.id}" aria-expanded="${O?"true":"false"}" title="${O?"Hide details":"Show details"}">
                                <span class="item-title">${f(p.title)} ${$?'<span class="missed-badge">Missed</span>':""}</span>
                                <span class="home-card-chev" aria-hidden="true">${O?"▾":"▸"}</span>
                              </button>`:`<div class="item-title">${f(p.title)} ${$?'<span class="missed-badge">Missed</span>':""}</div>`}
                        ${O?`
                          <div class="item-meta">${Nt(p.category)} ${S?ht(S.pin):"One-time task"} · ${p.done?"Done":l?"Missed":"Pending"} · ${A?`${A}/5 ${Re(A)}`:"No rating"}</div>
                          ${p.description?`<p class="item-desc">${f(p.description)}</p>`:""}
                          ${ai(p.forwardedFrom)}
                          ${Ue(p.forwardedTo)}
                          ${bt(p.tags)}
                          ${p.image?'<span class="task-img-badge">📷 Photo attached</span>':""}
                          ${Kn(p)}
                          ${Qn(p.id,A,l)}
                        `:""}
                      </div>
                      <div class="item-side">
                        <div class="points">+${p.points}</div>
                      </div>
                      ${vt?`
                      <div class="item-actions">
                        <button class="drag-handle" aria-label="Hold and drag to reorder" title="Hold and drag to reorder" ${l?"disabled":""}>${P("grip")}</button>
                        <div class="mini-actions">
                          ${B?`<button class="mini-btn on" data-action="open-edit-task" data-id="${p.id}" ${l?"disabled":""}>Edit</button>`:""}
                          <button class="mini-btn" data-action="open-forward-task" data-id="${p.id}" ${l?"disabled":""} title="Forward task to another day">${P("forward")}</button>
                          <button class="mini-btn ${x?"on":""}" data-action="open-pin-task" data-id="${p.id}" ${l?"disabled":""} title="Pin task">${P("pin")}</button>
                          <button class="mini-btn" data-action="archive-task" data-id="${p.id}" ${l?"disabled":""} title="Archive task" aria-label="Archive task">${P("archive")}</button>
                          ${B?`<button class="mini-btn danger" data-action="remove-task" data-id="${p.id}" ${l?"disabled":""} title="Delete task" aria-label="Delete task">${P("trash")}</button>`:""}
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

    ${Ts()}
  `}function Ts(){const t=d.getArchivedHabits(),e=d.getArchivedTasks(),a=t.length+e.length,i=[...e.map(n=>`
      <article class="manage-card archived" style="border-left:4px solid ${U(n.category)}">
        <div class="section-head">
          <div>
            <div class="item-title">${f(n.title)} <span class="archive-kind">Task</span></div>
            <div class="item-meta">${Nt(n.category)} · +${n.points} pts${n.fromDate?` · from ${f(n.fromDate)}`:""}${n.originDate&&n.originDate!==n.fromDate?` · created ${f(n.originDate)}`:""} · ${va(n.archivedAt)}</div>
            ${n.description?`<p class="item-desc">${f(n.description)}</p>`:""}
            ${bt(n.tags)}
          </div>
          <div class="mini-actions">
            <button class="mini-btn on" data-action="restore-task" data-id="${n.id}" title="Restore task to the selected day" aria-label="Restore task">${P("undo")}</button>
            ${B?`<button class="mini-btn danger" data-action="delete-archived-task" data-id="${n.id}" title="Delete permanently" aria-label="Delete permanently">${P("trash")}</button>`:""}
          </div>
        </div>
      </article>
    `),...t.map(n=>`
      <article class="manage-card archived" style="border-left:4px solid ${U(n.category)}">
        <div class="section-head">
          <div>
            <div class="item-title">${f(n.name)} <span class="archive-kind">Habit</span></div>
            <div class="item-meta">${Nt(n.category)} · +${d.habitPoints(n,(n.archivedAt||"").slice(0,10))} pts${n.pin?` · ${ht(n.pin)}`:" · Pin ended"} · ${va(n.archivedAt)}</div>
            ${n.description?`<p class="item-desc">${f(n.description)}</p>`:""}
            ${bt(n.tags)}
          </div>
          <div class="mini-actions">
            <button class="mini-btn on" data-action="restore-habit" data-id="${n.id}" title="Restore habit" aria-label="Restore habit">${P("undo")}</button>
            <button class="mini-btn danger" data-action="delete-archived-habit" data-id="${n.id}" title="Delete permanently" aria-label="Delete permanently">${P("trash")}</button>
          </div>
        </div>
      </article>
    `)];return`
    <section class="section archive-section">
      <button type="button" class="archive-head" data-action="toggle-archive" aria-expanded="${Mt}">
        <span class="archive-title">${P("archive")} Archive</span>
        <span class="archive-count">${a}</span>
        <span class="archive-chevron" aria-hidden="true">${Mt?"▾":"▸"}</span>
      </button>
      ${Mt?`<div class="archive-list">${a?i.join(""):'<div class="empty">Nothing archived yet. Use the archive button on a habit or task to set it aside here.</div>'}</div>`:""}
    </section>
  `}function Ee(t){return t==="short"?"#short":t==="medium"?"#medium":"#long"}function oi(){return[...d.getProfileLayout().order,...hs.map(a=>a.id),...d.getProfileCustomSections().map(a=>a.id)].filter((a,i,n)=>n.indexOf(a)===i)}function Ds(t){const e=d.isProfileLocked(),a=e?"disabled":"",i=`<div class="section-head"><div><h2>${f(t.title)}</h2></div><div class="mini-actions">${e?"":`<button type="button" class="mini-btn danger" data-action="remove-profile-section" data-id="${t.id}" title="Remove section" aria-label="Remove section">×</button>`}</div></div>`;return t.type==="list"?`<section class="manage-card custom-profile-sec" data-profile-sec="${t.id}">${i}
      <div class="habit-manage">
        ${(t.entries||[]).length?t.entries.map(n=>`<div class="custom-entry-row"><input data-custom-entry="${t.id}:${n.id}" maxlength="120" value="${f(n.text)}" ${a} aria-label="Entry" />${e?"":`<button type="button" class="mini-btn danger" data-action="remove-custom-entry" data-sec="${t.id}" data-id="${n.id}" aria-label="Remove entry">×</button>`}</div>`).join(""):'<div class="empty">No entries yet.</div>'}
      </div>
      ${e?"":`<div class="custom-entry-row"><input id="custom-entry-${t.id}" maxlength="120" placeholder="New entry..." aria-label="New entry" /><button type="button" class="primary-btn compact-btn" data-action="add-custom-entry" data-sec="${t.id}">Add</button></div>`}
    </section>`:t.type==="cards"?`<section class="manage-card custom-profile-sec" data-profile-sec="${t.id}">${i}
      <div class="habit-manage">
        ${(t.cards||[]).length?t.cards.map(n=>`<article class="manage-card custom-card-row-card"><div class="section-head"><span class="item-title">Card</span><div class="mini-actions">${e?"":`<button type="button" class="mini-btn danger" data-action="remove-custom-card" data-sec="${t.id}" data-id="${n.id}" aria-label="Remove card">×</button>`}</div></div><label>Title<input data-custom-card-title="${t.id}:${n.id}" maxlength="60" value="${f(n.title)}" ${a} /></label><label>Description<textarea data-custom-card-desc="${t.id}:${n.id}" maxlength="1000" ${a} placeholder="What is this about?">${f(n.description)}</textarea></label></article>`).join(""):'<div class="empty">No cards yet.</div>'}
      </div>
      ${e?"":`<button type="button" class="ghost-btn compact" style="margin-top:10px" data-action="add-custom-card" data-sec="${t.id}">Add card</button>`}
    </section>`:`<section class="manage-card custom-profile-sec" data-profile-sec="${t.id}">${i}
    <label>Text<textarea data-custom-sec-text="${t.id}" maxlength="2000" ${a} placeholder="Write here...">${f(t.text||"")}</textarea></label>
  </section>`}function Cs(t,e,a){return d.isProfileLocked()?"":`<section class="manage-card profile-customize-panel">
    <div class="section-head"><div><h2>Customize sections</h2><p class="item-meta">Reorder, hide or collapse profile sections — saved on this device.</p></div><button type="button" class="ghost-btn compact" data-action="reset-profile-layout">Reset</button></div>
    ${t.map((n,s)=>{const o=e.get(n);if(!o)return"";const r=a.hidden.includes(n),l=a.collapsed.includes(n);return`<div class="profile-sec-row">
      <span class="item-title">${f(o.title)}${r?' <span class="gstatus gstatus-term">Hidden</span>':""}${l?' <span class="gstatus gstatus-locked">Collapsed</span>':""}</span>
      <span class="mini-actions">
        <button type="button" class="mini-btn" data-action="profile-sec-move" data-id="${n}" data-dir="-1" ${s===0?"disabled":""} title="Move up" aria-label="Move ${f(o.title)} up">↑</button>
        <button type="button" class="mini-btn" data-action="profile-sec-move" data-id="${n}" data-dir="1" ${s===t.length-1?"disabled":""} title="Move down" aria-label="Move ${f(o.title)} down">↓</button>
        <button type="button" class="mini-btn ${r?"on":""}" data-action="profile-sec-toggle-hidden" data-id="${n}">${r?"Show":"Hide"}</button>
        <button type="button" class="mini-btn ${l?"on":""}" data-action="profile-sec-toggle-collapsed" data-id="${n}">${l?"Expand":"Collapse"}</button>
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
  </section>`}function Ps(t){const e=d.getProfileLayout(),a=new Map(t.map(o=>[o.id,o]));d.getProfileCustomSections().forEach(o=>{a.set(o.id,{id:o.id,title:o.title,html:Ds(o)})});const i=oi().filter(o=>a.has(o)),n=d.isProfileLocked(),s=i.filter(o=>!e.hidden.includes(o)).map(o=>{const r=a.get(o);return e.collapsed.includes(o)?`<section class="manage-card profile-sec-collapsed" data-profile-sec="${o}"><div class="section-head"><div><h2>${f(r.title)}</h2><p class="item-meta">Collapsed</p></div>${n?"":`<button type="button" class="ghost-btn compact" data-action="profile-sec-toggle-collapsed" data-id="${o}">Expand</button>`}</div></section>`:r.html}).join("");return Cs(i,a,e)+s}function ka(t,e){let a=0,i=0;if(t.kind==="habit"){const n=new Set(d.getHabits(e).map(s=>s.id));t.ids.filter(s=>n.has(s)).forEach(s=>{a+=1,d.habitRating(e,s)>0&&(i+=1)})}else{const n=new Set(t.ids),s=d.getTasks(e).filter(o=>o.sourcePinId&&n.has(o.sourcePinId));a=s.length,i=s.filter(o=>o.done).length}return{done:i,total:a,percent:a?Math.round(i/a*100):0}}function Es(t,e,a,i){const n=i.locked;if(t.kind==="habit")return i.dueHabits.has(e)?d.habitRating(a,e)>0?{label:"Done",cls:"done"}:n?{label:"Missed",cls:"missed"}:{label:"Pending",cls:"pending"}:{label:"Not due",cls:"none"};const s=i.dayTasks.find(o=>o.sourcePinId===e);return s?s.done?{label:"Done",cls:"done"}:n?{label:"Missed",cls:"missed"}:{label:"Pending",cls:"pending"}:{label:"Not today",cls:"none"}}function Ls(){const t=d.getManageGroups();if(!t.length)return"";const a={locked:d.isLocked(y),dueHabits:new Set(d.getHabits(y).map(n=>n.id)),dayTasks:d.getTasks(y)},i=(n,s)=>{if(n.kind==="habit"){const r=d.findHabit(s);return r?r.name:"(deleted habit)"}const o=d.findPinnedTask(s);return o?o.title:"(deleted task)"};return`<section class="section home-groups">
    <div class="section-head"><h2>Groups</h2><span class="item-meta">${j(y)}</span></div>
    <div class="habit-manage">
      ${t.map(n=>{const s=ka(n,y);return`<article class="manage-card home-group-card">
          <div class="section-head"><div><div class="item-title">${f(n.name)} <span class="gstatus ${s.percent===100&&s.total?"gstatus-done":"gstatus-open"}">${n.kind==="habit"?"Habits":"Pinned tasks"}</span></div><div class="item-meta">${s.total?`${s.done}/${s.total} done`:"None due today"}</div></div><span class="points">${s.percent}%</span></div>
          <div class="bar"><span style="width:${s.percent}%"></span></div>
          ${n.ids.length?`<div class="group-sublist">${n.ids.map(o=>{const r=Es(n,o,y,a);return`<div class="group-subitem"><span class="group-subitem-name">${f(i(n,o))}</span><span class="group-status ${r.cls}">${r.label}</span></div>`}).join("")}</div>`:'<p class="item-meta" style="margin-top:8px">No subtasks in this group yet.</p>'}
        </article>`}).join("")}
    </div>
  </section>`}function mn(t){const e=t==="habit",a=e?se:oe,i=d.getManageGroups().filter(o=>o.kind===t),n=o=>{if(e){const l=d.findHabit(o);return l?l.name:"(deleted habit)"}const r=d.findPinnedTask(o);return r?r.title:"(deleted task)"},s=o=>{if(e){const l=d.findHabit(o);return l?`+${d.habitPoints(l,y)} pts · ${l.pin?ht(l.pin):"Not pinned"}`:""}const r=d.findPinnedTask(o);return r?`+${r.points} pts · ${ht(r.pin)}`:""};return`<div class="manage-group-bar">
    <div class="item-meta">Selected: <b data-manage-count="${t}">${a.size}</b> — tick ${e?"habits":"pinned tasks"} below, then name and create a group.</div>
    <div class="manage-group-row">
      <input id="manage-group-name-${t}" maxlength="40" placeholder="Group name (e.g. Morning)" aria-label="Group name" />
      <button type="button" class="primary-btn compact-btn" data-action="create-manage-group" data-kind="${t}">Create group</button>
    </div>
    ${i.length?`<div class="manage-group-row"><select id="manage-group-target-${t}" aria-label="Add selected to existing group">${i.map(o=>`<option value="${o.id}">${f(o.name)}</option>`).join("")}</select><button type="button" class="ghost-btn compact" data-action="add-to-manage-group" data-kind="${t}">Add selected</button></div>`:""}
    ${i.length?`<div class="habit-manage" style="margin-top:8px">${i.map(o=>`<article class="manage-card manage-group-card"><div class="section-head"><div><div class="item-title">${f(o.name)}</div><div class="item-meta">${o.ids.length} subtask${o.ids.length===1?"":"s"} · ${ka(o,y).percent}% done today</div></div><div class="mini-actions"><button type="button" class="mini-btn danger" data-action="delete-manage-group" data-id="${o.id}" title="Delete group" aria-label="Delete group ${f(o.name)}">×</button></div></div><div class="bar"><span style="width:${ka(o,y).percent}%"></span></div><div class="group-sublist">${o.ids.length?o.ids.map(r=>`<div class="group-subitem"><button type="button" class="group-subitem-main" data-action="${e?"open-edit-habit":"open-edit-pinned-task"}" data-id="${r}" title="Edit ${f(n(r))}"><span class="group-subitem-name">${f(n(r))}</span>${s(r)?`<span class="item-meta">${f(s(r))}</span>`:""}</button><button type="button" class="mini-btn danger" data-action="remove-from-manage-group" data-group="${o.id}" data-item="${r}" aria-label="Remove from group" title="Remove from group">×</button></div>`).join(""):'<p class="item-meta">No subtasks in this group yet.</p>'}</div></article>`).join("")}</div>`:""}
  </div>`}function Ms(){const t=d.getProfile(),e=!!t.locked,a=e?"disabled":"",i=Array.isArray(t.whoAmI)?t.whoAmI:[],n=Array.isArray(t.lifeAreas)?t.lifeAreas:[],s=Array.isArray(t.pGoals)?t.pGoals:[],o=Array.isArray(t.quotes)?t.quotes:[],r=d.profileGoalDurations();r[lt].includes(qt)||(qt=r[lt][0]);const l=$=>s.filter(D=>D.term===$).length,u=(De==="all"?s:s.filter($=>$.term===De)).slice().sort(($,D)=>String($.createdAt).localeCompare(String(D.createdAt))),h=o.slice().sort(($,D)=>!!$.fav!=!!D.fav?$.fav?-1:1:String(D.createdAt).localeCompare(String($.createdAt))),v=h.slice(0,3),b=h.slice(3),p=String(t.name||"?").trim().slice(0,1).toUpperCase()||"?",S=String(t.ideas||"").split(`
`).map($=>$.replace(/^\s*(?:•|-|\*)\s+/,"").trim()).filter(Boolean).length,A=[{id:"identity",title:"Identity",html:`<section class="manage-card" style="margin-bottom:10px">
      <h2>Identity</h2>
      <p class="muted tight">Your display name and who you want to be.</p>
      <label>Name
        <input data-profile="name" maxlength="80" value="${f(t.name)}" placeholder="Your name…" ${a} />
      </label>
      <label>Want to be
        <textarea data-profile="wantToBe" maxlength="1000" placeholder="The person I want to be…" style="min-height:76px" ${a}>${f(t.wantToBe)}</textarea>
      </label>
    </section>`},{id:"whoami",title:"Who I am",html:`<section class="manage-card" style="margin-bottom:10px">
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
        ${i.length?i.map(($,D)=>`
          <article class="manage-card whoami-row">
            <span class="whoami-num">${D+1}</span>
            <input class="whoami-input" data-whoami="${$.id}" maxlength="120" value="${f($.text)}" ${a} aria-label="Who I am ${D+1}" />
            ${e?"":`
              <div class="mini-actions">
                <button class="mini-btn" data-action="move-whoami" data-id="${$.id}" data-dir="-1" ${D===0?"disabled":""} title="Move up">↑</button>
                <button class="mini-btn" data-action="move-whoami" data-id="${$.id}" data-dir="1" ${D===i.length-1?"disabled":""} title="Move down">↓</button>
                <button class="mini-btn" data-action="remove-whoami" data-id="${$.id}" title="Remove">✕</button>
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
          ${n.map(($,D)=>{const O=Ot===$.id;return`
              <article class="life-card ${O?"open":""}">
                <div class="life-head">
                  <button type="button" class="life-toggle" data-action="toggle-lifearea" data-id="${$.id}" aria-expanded="${O?"true":"false"}">
                    <b>${f($.title)}</b>
                    <span>${O?"▾":"▸"}</span>
                  </button>
                  ${e?"":`
                    <div class="mini-actions">
                      <button class="mini-btn" data-action="move-lifearea" data-id="${$.id}" data-dir="-1" ${D===0?"disabled":""} title="Move up">↑</button>
                      <button class="mini-btn" data-action="move-lifearea" data-id="${$.id}" data-dir="1" ${D===n.length-1?"disabled":""} title="Move down">↓</button>
                    </div>
                  `}
                </div>
                ${O?`
                  <div class="life-body">
                    ${e?$.description?`<p class="item-desc">${f($.description)}</p>`:'<p class="item-meta">No description yet.</p>':`
                      <label>Title
                        <input data-lifearea-title="${$.id}" maxlength="60" value="${f($.title)}" />
                      </label>
                      <label>Description
                        <textarea data-lifearea-desc="${$.id}" maxlength="1000" placeholder="What does this area mean to you? What is going well?" style="min-height:70px">${f($.description)}</textarea>
                      </label>
                      <button class="ghost-btn compact danger" data-action="remove-lifearea" data-id="${$.id}">Remove area</button>
                    `}
                  </div>
                `:$.description?`<p class="item-desc life-preview">${f($.description.slice(0,90))}${$.description.length>90?"…":""}</p>`:""}
              </article>
            `}).join("")}
        </div>
      `:'<div class="empty">No life areas yet — add Health, Family, Career, Faith…</div>'}
    </section>`},{id:"visionvalues",title:"Vision & Values",html:`<div class="profile-duo">
      <section class="manage-card">
        <h2>My Vision</h2>
        <p class="muted tight">The future you are working toward.</p>
        <textarea data-profile="vision" maxlength="1000" placeholder="Describe your vision…" style="min-height:110px" ${a}>${f(t.vision)}</textarea>
      </section>
      <section class="manage-card">
        <h2>Core &amp; Personal Values</h2>
        <p class="muted tight">The principles you live by — one per line.</p>
        ${e?t.values.trim()?`<div class="values-list">${ti(t.values)}</div>`:'<p class="item-meta">No values yet.</p>':`
            <div class="note-toolbar">
              <button type="button" class="ghost-btn compact" data-action="values-bullets" title="Bullet list (select lines or all values)">• Bullets</button>
              <button type="button" class="ghost-btn compact" data-action="values-numbered" title="Numbered list (select lines or all values)">1. Numbered</button>
            </div>
            <textarea id="profile-values" data-profile="values" maxlength="1000" placeholder="e.g.&#10;• Honesty&#10;• Discipline&#10;• Mercy" style="min-height:110px">${f(t.values)}</textarea>
          `}
      </section>
    </div>`},{id:"ideas",title:"Personal Ideas",html:`<section class="manage-card" style="margin-bottom:10px;margin-top:10px">
      <div class="section-head">
        <div>
          <h2>Personal Ideas</h2>
          <p class="muted tight">Write down ideas, one per line — they show as bullet points. Tap a bullet to delete it.</p>
        </div>
        <span class="item-meta">${S}</span>
      </div>
      ${e?S?un(t.ideas,!0):'<p class="item-meta">No ideas yet.</p>':`
          <div class="form" style="margin-bottom:10px">
            <label>New idea
              <input id="new-idea" maxlength="200" placeholder="e.g. Build a habit tracker app" />
            </label>
            <div style="display:flex;gap:8px">
              <button class="primary-btn compact-btn" data-action="add-idea">Add idea</button>
            </div>
          </div>
          ${S?`${un(t.ideas,!1)}
               <p class="item-meta">Edit the text below — it saves itself.</p>
               <textarea data-profile="ideas" maxlength="4000" placeholder="• Idea one&#10;• Idea two" style="min-height:110px">${f(t.ideas)}</textarea>`:'<p class="item-meta">Empty — add your first idea above.</p>'}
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
              ${["short","medium","long"].map($=>`<button type="button" class="chip hashtag-${$} ${lt===$?"on":""}" data-action="set-pgoal-term" data-term="${$}">${Ee($)}</button>`).join("")}
            </div>
          </div>
          <div class="row-2">
            <label>Timeframe
              <select id="new-pgoal-duration">
                ${r[lt].map($=>`<option value="${f($)}" ${qt===$?"selected":""}>${f($)}</option>`).join("")}
              </select>
            </label>
            <label style="justify-content:flex-end">&nbsp;
              <button class="primary-btn compact-btn" data-action="add-pgoal">Add goal</button>
            </label>
          </div>
          <p class="item-meta">${lt==="short"?"Short term → pick a week (1–4 weeks).":lt==="medium"?"Medium term → pick a month up to 3 months.":"Long term → a year or more."}</p>
        </div>
      `}
      <div class="chip-row" style="margin-bottom:10px">
        ${[["all",`All (${s.length})`],["short",`#short (${l("short")})`],["medium",`#medium (${l("medium")})`],["long",`#long (${l("long")})`]].map(([$,D])=>`<button type="button" class="chip ${De===$?"on":""}" data-action="set-pgoal-filter" data-filter="${$}">${D}</button>`).join("")}
      </div>
      <div class="habit-manage">
        ${u.length?u.map($=>`
          <article class="manage-card pgoal-card term-${$.term}">
            <div class="pgoal-top">
              <span class="hashtag hashtag-${$.term}">${Ee($.term)}</span>
              <span class="duration-pill">⏳ ${f($.duration)}</span>
              ${e?"":`<button class="mini-btn" data-action="remove-pgoal" data-id="${$.id}" title="Remove goal">✕</button>`}
            </div>
            ${e?`<div class="item-title" style="margin-top:6px">${f($.text)}</div>`:`
                <input data-pgoal-text="${$.id}" maxlength="200" value="${f($.text)}" style="margin-top:8px" aria-label="Goal text" />
                <div class="row-2" style="margin-top:8px">
                  <select data-pgoal-term="${$.id}" aria-label="Goal term">
                    ${["short","medium","long"].map(D=>`<option value="${D}" ${$.term===D?"selected":""}>${Ee(D)}</option>`).join("")}
                  </select>
                  <select data-pgoal-duration="${$.id}" aria-label="Goal duration">
                    ${r[$.term].map(D=>`<option value="${f(D)}" ${$.duration===D?"selected":""}>${f(D)}</option>`).join("")}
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
        <span class="item-meta">★ ${o.filter($=>$.fav).length} · ${o.length} total</span>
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
      ${h.length?`
        <div class="quote-fav-head"><span class="item-title">★ Top 3 favourites</span></div>
        <div class="habit-manage" style="margin-bottom:8px">
          ${v.map($=>hn($,e)).join("")}
        </div>
        ${b.length?`
          <button class="ghost-btn compact full" data-action="toggle-quotes">${ee?"Show less ▴":`More (${b.length}) — see the rest ▾`}</button>
          ${ee?`<div class="habit-manage" style="margin-top:8px">${b.map($=>hn($,e)).join("")}</div>`:""}
        `:ee&&!b.length?'<p class="item-meta">No more quotes — that is all of them.</p>':""}
      `:'<div class="empty">No quotes yet — add the words that move you.</div>'}
    </section>`}];return`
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
          <div class="item-meta">${i.length?`${i.length} identities`:"No identities yet"} · ${n.length} life areas · ${s.length} goals · ${o.length} quotes</div>
          ${t.wantToBe?`<p class="item-desc" style="margin-top:6px">“${f(t.wantToBe.slice(0,140))}${t.wantToBe.length>140?"…":""}”</p>`:""}
        </div>
      </div>
    </section>

    ${Ps(A)}

  `}function hn(t,e){return`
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
  `}function Ns(){document.querySelectorAll("[data-profile]").forEach(t=>{t.addEventListener("input",()=>{d.setProfileField(t.dataset.profile,t.value)||g()})}),document.querySelectorAll("[data-lifearea-title]").forEach(t=>{t.addEventListener("change",()=>{d.updateLifeArea(t.dataset.lifeareaTitle,{title:t.value}),g()})}),document.querySelectorAll("[data-lifearea-desc]").forEach(t=>{t.addEventListener("input",()=>{d.updateLifeArea(t.dataset.lifeareaDesc,{description:t.value})})}),document.querySelectorAll("[data-pgoal-text]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalText,{text:t.value}),g()})}),document.querySelectorAll("[data-pgoal-term]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalTerm,{term:t.value}),g()})}),document.querySelectorAll("[data-pgoal-duration]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileGoal(t.dataset.pgoalDuration,{duration:t.value}),g()})}),document.querySelectorAll("[data-custom-sec-text]").forEach(t=>{t.addEventListener("input",()=>{d.updateProfileCustomSection(t.dataset.customSecText,{text:t.value})})}),document.querySelectorAll("[data-custom-sec-title]").forEach(t=>{t.addEventListener("change",()=>{d.updateProfileCustomSection(t.dataset.customSecTitle,{title:t.value}),g()})}),document.querySelectorAll("[data-custom-entry]").forEach(t=>{t.addEventListener("input",()=>{const e=String(t.dataset.customEntry||"").split(":");d.updateCustomSectionEntry(e[0],e[1],t.value)})}),document.querySelectorAll("[data-custom-card-title]").forEach(t=>{t.addEventListener("input",()=>{const e=String(t.dataset.customCardTitle||"").split(":");d.updateCustomSectionCard(e[0],e[1],{title:t.value})})}),document.querySelectorAll("[data-custom-card-desc]").forEach(t=>{t.addEventListener("input",()=>{const e=String(t.dataset.customCardDesc||"").split(":");d.updateCustomSectionCard(e[0],e[1],{description:t.value})})})}function Hs(){const t=ri(y,tt*7),e=d.week(new Date(`${t}T00:00:00`)),a=e.reduce((s,o)=>s+o.earned,0),i=Math.round(a/7),n=tt===0?"This week":tt===-1?"1 week back":`${-tt} weeks back`;return`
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
            <div class="score-unit">points · ${n}</div>
          </div>
          <div class="grade-pill">Avg ${i} pts</div>
        </div>
        <p class="lock-hint week-range">Week starting <b>${j(e[0].date)}</b> · ${e[0].label} – ${e[6].label}, ${j(e[6].date)}</p>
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
  `}function Is(){const t=Be||_(y),e=ge(t),a=d.todayKey();return`
    <section class="section">
      <div class="section-head">
        <h2>Reports calendar</h2>
        <div class="date-nav">
          <button class="icon-btn" data-action="history-cal-nav" data-dir="-1" aria-label="Previous month">‹</button>
          <button class="icon-btn" data-action="history-cal-nav" data-dir="1" aria-label="Next month">›</button>
        </div>
      </div>
      <div class="pin-cal">
        <div class="pin-cal-head"><b>${It(t)}</b></div>
        <div class="pin-cal-grid pin-cal-week">
          ${fe().map(i=>`<span>${i.label.slice(0,1)}</span>`).join("")}
        </div>
        <div class="pin-cal-grid">
          ${e.map(i=>{if(!i)return"<span></span>";const n=d.scoreFor(i),s=i===y?"on-selected":n.percent>=100?"on-perfect":n.earned>0?"on":"",o=n.locked?'<i class="dot-lock"></i>':"";return`<button type="button" class="pin-cal-day hist-cal-day ${s} ${i===a?"is-today":""}" data-action="select-history-date" data-date="${i}" title="${f(i)}: ${n.earned}/${n.max} pts (${n.percent}%) — tap Go to open"><b>${Number(i.slice(8,10))}</b><span>${n.earned}</span>${o}</button>`}).join("")}
        </div>
      </div>
      <div class="hist-go-row"><span class="item-meta">${j(y)}</span><button type="button" class="primary-btn compact-btn" data-action="go-history-date">Go</button></div>
    </section>
  `}function Fs(t){const e=new Map((t||[]).map(s=>[s.date,s])),a=_e||_(y),i=ge(a),n=d.todayKey();return`
    <div class="pin-cal">
      <div class="pin-cal-head"><b>${It(a)}</b><span class="item-meta">${e.size} locked</span></div>
      <div class="pin-cal-grid pin-cal-week">
        ${fe().map(s=>`<span>${s.label.slice(0,1)}</span>`).join("")}
      </div>
      <div class="pin-cal-grid">
        ${i.map(s=>{if(!s)return"<span></span>";const o=e.get(s),r=!!o,l=W.includes(s)?"on-selected":r?"on-locked":"on-open",u=d.scoreFor(s),h=o?o.earned:u.earned;return`<button type="button" class="pin-cal-day hist-cal-day ${l} ${s===n?"is-today":""}" data-action="toggle-locked-day" data-date="${s}" title="${f(s)}: ${r?"Locked":"Open"} — ${h} pts"><b>${Number(s.slice(8,10))}</b><span>${h}</span></button>`}).join("")}
      </div>
    </div>
  `}function Os(){const t=ya||_(y),e=ge(t),a=d.todayKey(),i=new Set(d.notedDays(t)),s=Rt&&Rt.startsWith(`${t}-`)&&i.has(Rt)?Rt:[...i].sort().pop()||null;Rt=s;const o=s?d.noteFor(s):"";return`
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
        <div class="pin-cal-head"><b>${It(t)}</b><span class="item-meta">${i.size} noted</span></div>
        <div class="pin-cal-grid pin-cal-week">
          ${fe().map(r=>`<span>${r.label.slice(0,1)}</span>`).join("")}
        </div>
        <div class="pin-cal-grid">
          ${e.map(r=>{if(!r)return"<span></span>";const l=i.has(r),u=r===s?"on-selected":l?"on-noted":"",h=l?`${r}: note`:`${r}: no note`;return`<button type="button" class="pin-cal-day notes-cal-day ${u} ${r===a?"is-today":""}" data-action="show-day-note" data-date="${r}" ${l?"":"disabled"} title="${f(h)}"><b>${Number(r.slice(8,10))}</b><span class="note-dot ${l?"":"off"}">●</span></button>`}).join("")}
        </div>
      </div>
      <div class="notes-cal-note">
        ${s?`
              <div class="notes-cal-note-head">
                <span class="item-title">${j(s)}</span>
                <span class="badge">Note</span>
              </div>
              <p class="notes-cal-note-body">${f(o)}</p>
            `:`<p class="item-meta">No notes in ${It(t)} yet — write one on a day’s report and it will appear here.</p>`}
      </div>
    </section>
  `}function Rs(){return`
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
          <input id="histexp-date" type="date" value="${y}" />
        </label>
      `:""}
      ${J==="month"?`
        <label>Which month
          <input id="histexp-month" type="month" value="${y.slice(0,7)}" />
        </label>
      `:""}
      ${J==="year"?`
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
  `}function js(){const t=d.week(new Date(`${y}T00:00:00`)),e=d.todayKey(),a=`${j(t[0].date)} – ${j(t[6].date)}`,i=t.reduce((o,r)=>o+(r.earned||0),0),n=t.reduce((o,r)=>o+(r.max||0),0),s=t.filter(o=>o.hasRecord).length;return`
    <div class="topbar">
      <div>
        <p class="kicker">Archive</p>
        <h1>Past reports</h1>
      </div>
      <button class="ghost-btn compact" data-action="open-export">Export</button>
    </div>
    ${Is()}
    ${Hs()}
    <section class="section">
      <div class="section-head">
        <h2>Week</h2>
        <span class="item-meta">${a}</span>
      </div>
      <p class="item-meta">${s} of 7 days reported · ${i} of ${n} pts</p>
      <div class="history-list">
        ${t.map(o=>{const r=!o.hasRecord,l=(o.missedHabits||0)+(o.missedTasks||0),u=r?"No report":`${o.locked?"Locked":"Open"} · ${Vn(o.percent)} · ${o.earned}/${o.max} pts (${o.percent}%)${o.locked&&l>0?` · ❌ ${l} missed`:""}`;return`
              <article class="history-card ${r?"is-empty":""} ${o.date===e?"is-today":""} ${o.date===y?"is-selected":""}">
                <div class="section-head">
                  <div>
                    <div class="item-title">${f(o.label)} ${j(o.date)}</div>
                    <div class="item-meta">${f(u)}</div>
                  </div>
                  <button class="ghost-btn compact" data-action="pick-date" data-date="${o.date}">${r?"Add":"Open"}</button>
                </div>
                <div class="bar"><span style="width:${o.percent}%"></span></div>
                ${o.note?vs(o.note):`<p class="item-meta">${r?"Nothing recorded this day.":"No note."}</p>`}
              </article>
            `}).join("")}
      </div>
    </section>
  `}function ri(t,e){const a=new Date(`${t}T00:00:00`);return a.setDate(a.getDate()+e),d.todayKey(a)}function Gs(){return nt==="month"?`${jt(_(y),mt)}-15`:nt==="year"?`${Number(y.slice(0,4))+mt}-06-15`:ri(y,mt*7)}function Bs(t){const[e,a]=d.resolveRange(nt,t);return nt==="week"?`${j(e)} – ${j(a)}`:nt==="month"?It(e.slice(0,7)):e.slice(0,4)}function _s(){var u;const t=Gs(),e=d.categoryChart(nt,t);ot!=="all"&&!e.cats.some(h=>h.id===ot)&&(ot="all");const a=ot==="all"?e.cats:e.cats.filter(h=>h.id===ot),i=Math.max(1,...e.labels.map((h,v)=>a.reduce((b,p)=>b+(e.perCat[p.id]?e.perCat[p.id][v]:0),0))),n=a.reduce((h,v)=>h+(e.totals[v.id]||0),0),s=ot==="all"?"All categories":((u=e.cats.find(h=>h.id===ot))==null?void 0:u.label)||"",o=mt===0?nt==="week"?"This week":nt==="month"?"This month":"This year":Bs(t),r=e.labels.map((h,v)=>{const b=a.reduce((x,S)=>x+(e.perCat[S.id]?e.perCat[S.id][v]:0),0),p=a.map(x=>({cat:x,value:e.perCat[x.id]?e.perCat[x.id][v]:0})).filter(x=>x.value>0).map((x,S)=>`<span class="chart-seg" style="height:${Math.max(2,Math.round(x.value/i*100))}%;background:${U(x.cat.id,S)}" title="${f(x.cat.label)}: ${x.value} pts"></span>`).join("");return`
      <div class="chart-col" title="${f(e.titles[v])}: ${b} pts">
        <div class="chart-bar">${p||'<span class="chart-empty"></span>'}</div>
        <span class="chart-x">${f(h)}</span>
      </div>
    `}).join(""),l=a.map((h,v)=>`
      <span class="chart-legend-item"><i style="background:${U(h.id,v)}"></i>${f(h.label)} <b>${e.totals[h.id]||0}</b></span>
    `).join("");return`
    <section class="score-hero">
      <div class="section-head" style="margin-bottom:4px">
        <div>
          <div class="item-title">Progress chart</div>
          <div class="item-meta">${o} · ${n} pts total · ${f(s)}</div>
        </div>
      </div>
      <div class="chart-nav-row">
        <button type="button" class="mini-btn" data-action="chart-nav" data-dir="-1" aria-label="Previous ${nt}">‹</button>
        <div class="chip-row">
          ${["week","month","year"].map(h=>`<button type="button" class="chip ${nt===h?"on":""}" data-action="set-chart-range" data-range="${h}">${h[0].toUpperCase()}${h.slice(1)}</button>`).join("")}
        </div>
        <button type="button" class="mini-btn" data-action="chart-nav" data-dir="1" aria-label="Next ${nt}">›</button>
      </div>
      <div class="chip-row chart-cat-row">
        <button type="button" class="chip chart-cat-chip ${ot==="all"?"on":""}" data-action="set-chart-cat" data-cat="all">All categories</button>
        ${e.cats.map((h,v)=>`
            <button type="button" class="chip chart-cat-chip ${ot===h.id?"on":""}" data-action="set-chart-cat" data-cat="${h.id}">
              <i style="background:${U(h.id,v)}"></i>${f(h.label)}
            </button>
          `).join("")}
      </div>
      <div class="chart-wrap${e.labels.length>12?" scroll-x":""}">${r}</div>
      <div class="chart-legend">${l}</div>
    </section>
  `}function qs(t,e){const{locked:a,showC:i}=e,n=t.habits.map(o=>{const r=d.habitRating(y,o.id),l=!r&&a,u=d.habitStreak(o.id,y),h=i&&Number(o.consciousPoints)||0,v=r>0?h:0,b=d.habitPoints(o,y),p=Math.round(b*r/5)+v,x=b+h;return`
        <article class="item-card ${r?"done":""} ${l?"missed":""} ${a?"is-locked":""}" style="border-left:3px solid ${U(o.category)}">
          <button class="check" data-action="toggle-habit" data-id="${o.id}" ${a?"disabled":""}>✓</button>
          <div class="item-body">
            <div class="item-title">${f(o.name)} ${l?'<span class="missed-badge">Missed</span>':""}</div>
            <div class="item-meta">Habit · ${r?`${r}/5 ${Re(r)}`:a?"Missed":"Not rated"} · ${We(u)}${i?` ${Xn(h)}`:""} ${qe(o,y)}</div>
            ${o.description?`<p class="item-desc">${f(o.description)}</p>`:""}
            ${Ue(d.habitForwardedTo(y,o.id))}
            ${ni(d.habitReplacedFrom(y,o.id))}
            ${bt(o.tags)}
            ${Yn(o.id,r,a)}
          </div>
          <div class="item-side">
            <div class="points">${p}/${x}</div>
            <div class="mini-actions">
              ${B?`<button class="mini-btn" data-action="open-upgrade-habit" data-id="${o.id}" ${a?"disabled":""} title="Upgrade or Degrade" aria-label="Upgrade or Degrade ${f(o.name)}">▲</button>`:""}
              ${B?`<button class="mini-btn on" data-action="open-edit-habit" data-id="${o.id}" ${a?"disabled":""}>Edit</button>`:""}
              ${ii(o.id,a)}
            </div>
          </div>
        </article>
      `}).join(""),s=t.tasks.map(o=>{const r=Math.max(0,Math.min(5,Number(o.rating)||0)),l=!o.done&&a;return`
        <article class="item-card ${o.done?"done":""} ${l?"missed":""} ${a?"is-locked":""}" style="border-left:3px solid ${U(o.category)}">
          <button class="check" data-action="toggle-task" data-id="${o.id}" ${a?"disabled":""}>✓</button>
          <div class="item-body">
            <div class="item-title">${f(o.title)} ${l?'<span class="missed-badge">Missed</span>':""}</div>
            <div class="item-meta">Task · ${o.done?"Done":a?"Missed":"Pending"} · ${r?`${r}/5 ${Re(r)}`:"No rating"}${o.description?` · ${f(o.description)}`:""}</div>
            ${ai(o.forwardedFrom)}
            ${Ue(o.forwardedTo)}
            ${bt(o.tags)}
            ${o.image?'<span class="task-img-badge">📷 Photo attached</span>':""}
            ${Kn(o)}
            ${Qn(o.id,r,a)}
          </div>
          <div class="item-side">
            <div class="points">+${o.points}</div>
            <div class="mini-actions">
              ${B?`<button class="mini-btn on" data-action="open-edit-task" data-id="${o.id}" ${a?"disabled":""}>Edit</button>`:""}
              <button class="mini-btn" data-action="open-forward-task" data-id="${o.id}" ${a?"disabled":""} title="Forward task to another day">${P("forward")}</button>
            </div>
          </div>
        </article>
      `}).join("");return`${n}${s}`}function Ws(){d.getDay(y);const t=d.isLocked(y),e=d.consciousEnabled(),a=d.categoryBreakdown(y),i=a.reduce((s,o)=>s+o.earned,0),n=a.reduce((s,o)=>s+o.max,0);return`
    <div class="topbar">
      <div>
        <p class="kicker">Activities</p>
        <h1>By category</h1>
      </div>
      <div class="date-nav">
        ${si()}
        <button class="icon-btn" data-action="prev-day" aria-label="Previous day">‹</button>
        <button class="icon-btn" data-action="open-day-cal" aria-label="Jump to a day" title="Jump to a day">${P("cal")}</button>
        <button class="icon-btn" data-action="next-day" aria-label="Next day">›</button>
      </div>
    </div>
    <section class="score-hero">
      <div class="score-row">
        <div>
          <div class="score-value">${i}</div>
          <div class="score-unit">of ${n||0} category points</div>
        </div>
        <div class="grade-pill">${j(y)}</div>
      </div>
      <p class="lock-hint">Habits and tasks grouped by category.</p>
    </section>
    ${_s()}
    ${Os()}
    ${a.map(s=>{const o=s.max?Math.round(s.earned/s.max*100):0,r=U(s.id),l=Pe.has(s.id);return`
          <section class="section">
            <article class="manage-card cat-card cat-${s.id} ${l?"open":""}" style="border-left:4px solid ${r};background:linear-gradient(180deg, ${r}2e, ${r}14 55%, var(--card) 100%)">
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
                      <div class="bar"><span style="width:${o}%;background:${r}"></span></div>
                    </div>`:""}
            </article>
            ${l?`
            <div class="list" style="margin-top:10px">
              ${s.habits.length||s.tasks.length?qs(s,{locked:t,showC:e}):'<div class="empty">No activities in this category.</div>'}
            </div>
                `:""}
          </section>
        `}).join("")}
    <section class="section">
      <div class="section-head">
        <h2>🏅 Goals &amp; Rewards</h2>
        <span class="points">${d.getGoals().length} goals · ${d.getBadges().length} badges</span>
      </div>
      ${ho()}
    </section>
  `}function ze(t){return`${t||"second-mind-backup"}-${d.todayKey()}.json`}function Us(){const t=d.getInstalledAt(),e=String(t).slice(0,10),a=new Date(`${e}T00:00:00`),i=new Date(`${d.todayKey()}T00:00:00`),n=Number.isNaN(a.getTime())?1:Math.max(1,Math.round((i-a)/864e5)+1),s=String(Number(e.slice(8,10))).padStart(2,"0"),o=e.slice(5,7),r=e.slice(2,4),l=/^\d{4}-\d{2}-\d{2}$/.test(e)?`${s}/${o}/${r}`:e,u=Math.floor((n-1)/365)+1;return`Using Second Mind since ${l} · day ${n} · year ${u}`}function zs(){const t=d.autoSaveStatus(),e=d.folderStatus();return e==="boot"?"Checking how your data is saved…":t==="both"?"✅ Auto-save on (folder + device)":t==="device"?"✅ Auto-save on (this device)":t==="folder"?"✅ Auto-save on":e==="unsupported"?"⚠️ Browser storage only":"⚠️ Not connected"}function Vs(){const t=d.folderStatus(),e=d.autoSaveStatus(),a=d.lastDeviceSavedAt(),i=a?new Date(a).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"not yet";if(t==="boot")return"Checking for a connected data folder…";if(e==="device")return t==="unsupported"?`Saved automatically in this device's private storage — no permission needed, nothing to click · last saved ${i}. Use Export backup for a file you can keep.`:t==="prompt"||t==="denied"?`Auto-saving to this device's private storage (no permission needed) · last saved ${i}. Your folder is waiting for access — tap Allow to write <b>${d.folderFileName()}</b> there too.`:`Auto-saving to this device's private storage (no permission needed) · last saved ${i}.`;if(t==="unset")return"No data folder chosen yet — your data lives in this browser and in the device copy above.";if(t==="prompt")return"Tap Allow access so the app can keep saving to your folder.";if(t==="denied")return"Access was denied — choose the folder again.";if(t==="granted"){const n=d.lastFileSavedAt(),s=n?new Date(n).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"not yet",o=e==="both"?` · device copy ${i}`:"";return`Auto-saving to ${d.folderName()}/${d.folderFileName()} · last saved ${s}${o}`}return"Checking…"}function Js(){const t=d.folderStatus();return!d.getFolderHandle()||t!=="prompt"&&t!=="denied"?"":`
      <div class="reconnect-banner" role="status">
        <span>📁 Your folder needs access again to keep saving <b>${f(d.folderFileName())}</b> there.</span>
        <button type="button" class="primary-btn compact" data-action="grant-folder">Allow</button>
      </div>
    `}function Ys(){const t=d.driveStatus();return t==="needs-client"?"Not set up":t==="needs-signin"?"Tap Connect":t==="off"?"Turned off":t==="syncing"?"Syncing…":t==="ok"||t==="ready"?"✅ On":"⚠️ Error"}function Qs(){const t=d.driveStatus();if(t==="needs-client")return"Sync is off. Paste a Google OAuth Client ID below (one-time setup, exact steps underneath) and it turns on.";if(t==="off")return"Sync is turned off. Your data is still saved on this device — turn it back on whenever you like.";if(t==="needs-signin")return"Ready — tap Connect once to sign in to Google. After that it syncs by itself.";if(t==="syncing")return"Syncing with Google Drive…";if(t==="ok"||t==="ready"){const e=d.driveLastPushAt();return`Two-way sync on — every save uploads second-mind.json to a private Drive folder, and opening the app takes whichever copy is newer — Drive, your data folder or this browser · last pushed ${e?new Date(e).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):"not yet"}`}return t==="error"?`Sync hit a problem (${d.driveError()||"network"}) — your data is safe locally and it will retry on the next save.`:"Checking…"}function Xs(){const t=d.driveStatus(),e=d.driveConfigured(),a=t==="ok"||t==="ready";return`
      <p class="muted tight"><b>Automatic two-way sync.</b> Sign in once and every save is also uploaded to a hidden Google Drive folder; opening the app pulls whichever copy is newer — Drive, your data folder or this browser. Nothing to press afterwards, and it works across devices.</p>
      <p class="item-meta">${f(Qs())}</p>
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
    `}async function Zs(){const t=await d.chooseDataFolder();if(t.status==="unsupported"){m("Folder access needs Chrome or Edge"),g();return}if(t.cancelled){g();return}if(t.status!=="granted"){m("Couldn't open that folder"),g();return}t.corrupt?m("Folder connected — the old file was unreadable, a copy was saved aside"):t.replaced?m("Folder connected — data loaded from the file"):m("Data folder set — auto-save on"),g(),Vt()}async function Ks(){await d.forgetDataFolder(),m("Folder unlinked — data stays in the browser"),g(),Vt()}async function to(){const t=await d.grantFolderAccess();if(t.status!=="granted"){m("Access denied"),g();return}t.corrupt?m("Access granted — the old file was unreadable, a copy was saved aside"):t.replaced?m("Access granted — data loaded from the file"):m("Folder access granted — auto-save on"),g(),Vt()}async function eo(){const t=await d.connectDrive();if(t.status==="ok"||t.status==="syncing"){t.replaced?m("Google Drive data loaded — it was newer than this device"):t.corrupt?m("Connected — the Drive copy was unreadable, yours was uploaded instead"):t.seeded?m("Connected — your data was uploaded to Google Drive"):m("Google Drive connected — sync on"),t.replaced&&Ut(),g();return}if(t.status==="needs-client"){m("Save a Client ID first — the steps are in this section"),g();return}m(t.error==="popup_closed"?"Sign-in window was closed — try again":"Could not sign in to Google"),g()}async function ao(){m("Syncing with Google Drive…");const t=await d.syncDriveNow();if(t.status==="ok"){t.replaced?(Ut(),m("Google Drive data loaded — it was newer"),g()):t.corrupt?m("The Drive copy was unreadable — yours was uploaded instead"):t.pushed?m("Uploading to Google Drive…"):m("Everything is in sync"),t.replaced||g();return}m("Sync failed — will retry on the next save"),g()}async function no(){const t=d.exportBackup(),e=ze();if(d.folderStatus()==="granted"&&d.getFolderHandle())try{if((await d.writeFolderFile(e,t)).ok){m("Backup saved to your folder"),Vt();return}}catch{}zt(e,t,"application/json"),m("Backup downloaded")}async function io(){return d.listFolderBackups()}async function Vt(){const t=document.getElementById("folder-backup-list");if(!t)return;if(d.folderStatus()!=="granted"||!d.getFolderHandle()){t.innerHTML='<button class="ghost-btn compact" data-action="trigger-import">Import from a file instead</button>';return}t.innerHTML='<p class="item-meta">Loading backups…</p>';const e=await io();if(!document.getElementById("folder-backup-list"))return;e.length?t.innerHTML=e.map(i=>`
            <div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
              <span class="item-meta" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(i.name)}</span>
              <button class="ghost-btn compact" data-action="restore-backup" data-name="${f(i.name)}">Restore</button>
            </div>
          `).join(""):t.innerHTML='<p class="item-meta">Folder has no backups yet — press Export backup now to create one. The live data file is saved here automatically.</p>';const a=document.createElement("div");a.innerHTML='<button class="ghost-btn compact" data-action="trigger-import">Import from a file instead</button>',t.appendChild(a)}async function so(t){try{const e=await d.readFolderFile(t);if(e.missing||e.error||!e.raw){m("Couldn't read that backup");return}di(e.raw,t)}catch{m("Couldn't read that backup")}}function di(t,e){let a;try{a=JSON.parse(t)}catch{m("That file isn't valid JSON.");return}const i=d.backupKind(a);if(i==="ok"){if(!window.confirm(`Replace ALL app data with "${e}"?`))return;zt(ze("second-mind-pre-import"),d.exportBackup(),"application/json"),d.importBackup(a),m("Backup imported"),g();return}if(i==="report-export"){const n=d.previewReport(a);if(!n.days){m("That report file has no day rows to import.");return}if(!window.confirm(`Import ${n.days} day(s) (${n.start} → ${n.end}) from "${e}" as locked history?

${n.newHabits} new habit(s) will be added to your list.
Days already in the app on those dates will be overwritten.`))return;zt(ze("second-mind-pre-import"),d.exportBackup(),"application/json");const o=d.importReport(a);if(!o){m("That file doesn't look like a valid Second Mind backup.");return}m(`Imported ${o.days} day(s)${o.habits?` + ${o.habits} new habit(s)`:""}`),g();return}if(i==="wrong-app"){m("That backup belongs to another app (e.g. Iron Log) — it can’t be imported into Second Mind.");return}m("That file doesn't look like a valid Second Mind backup.")}async function oo(){if(!Gt){m("Use the browser menu: Install / Add to Home Screen");return}try{Gt.prompt();const t=await Gt.userChoice;t&&t.outcome==="accepted"&&m("Installing Second Mind…")}catch{}Gt=null,g()}async function ro(){const t=`./version.json?v=${Date.now()}`,e=await fetch(t,{cache:"no-store"});if(!e.ok)throw new Error(`http ${e.status}`);const a=await e.json(),i=a&&(a.version||a.v)||null;if(!i)throw new Error("no version field");return String(i)}async function lo(){$t=!0,Ge=!1,wt="Checking for updates… (needs internet)",g();try{if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistration){const e=await navigator.serviceWorker.getRegistration().catch(()=>null);e&&e.update&&e.update().catch(()=>{})}}catch{}if(typeof fetch>"u"){$t=!1,wt="This browser can’t check — but the app itself works offline. Use Export backup to protect your data.",g();return}const t=setTimeout(()=>{$t&&($t=!1,wt="Couldn't reach the server — offline? The app itself works offline; updating needs internet.",g())},15e3);try{const e=await ro();if(clearTimeout(t),$t=!1,ba=e,e&&e!==Jn){Ge=!0,wt="Update found — updating automatically…",g(),await li(!0);return}wt="You're on the latest version. The app works offline."}catch{clearTimeout(t),$t=!1,wt="Couldn't reach the server — offline, or this file wasn't opened from the installed/hosted app. The app itself works offline; updating needs internet."}g()}function bn(t){return new Promise(e=>{if(!("serviceWorker"in navigator))return e();const a=()=>e(),i=setTimeout(()=>{try{navigator.serviceWorker.removeEventListener("controllerchange",a)}catch{}e()},t||4e3),n=()=>{clearTimeout(i);try{navigator.serviceWorker.removeEventListener("controllerchange",n)}catch{}e()};try{navigator.serviceWorker.addEventListener("controllerchange",n)}catch{e()}})}async function li(t){var a;try{zt(ze("second-mind-pre-update"),d.exportBackup(),"application/json")}catch{}m("Backup saved — updating app…"),wt=`Backup saved — updating${ba?` to ${String(ba).slice(-8)}`:""}…`,g();const e=()=>{const i=window.location.href.includes("?")?"&":"?";try{window.location.replace(`${window.location.href.split("#")[0]}${i}v=${Date.now()}#updated`)}catch{window.location.reload()}setTimeout(()=>{try{window.location.reload()}catch{}},2500)};try{if("serviceWorker"in navigator&&navigator.serviceWorker.getRegistration){const i=await navigator.serviceWorker.getRegistration().catch(()=>null);if(i){const n=i.waiting;if(n){try{n.postMessage("SKIP_WAITING")}catch{try{i.waiting.postMessage({type:"SKIP_WAITING"})}catch{}}await bn(4e3),e();return}try{await i.update()}catch{}const s=await navigator.serviceWorker.getRegistration().catch(()=>i),o=(s||i).waiting||(s||i).installing;if(o){try{o.postMessage("SKIP_WAITING")}catch{}try{(a=(s||i).waiting)==null||a.postMessage("SKIP_WAITING")}catch{}await bn(5e3),e();return}try{const r=navigator.serviceWorker.controller;r&&r.postMessage({type:"CLEAR_APP_CACHES"})}catch{}try{if(typeof caches<"u"){const r=await caches.keys().catch(()=>[]);await Promise.all(r.filter(l=>l.startsWith("daily-report-")).map(l=>caches.delete(l).catch(()=>!1)))}}catch{}try{await fetch(`./index.html?v=${Date.now()}`,{cache:"reload"})}catch{}try{await fetch(`./version.json?v=${Date.now()}`,{cache:"reload"})}catch{}try{await(s||i).unregister()}catch{}e();return}}}catch{}try{await fetch(`./index.html?v=${Date.now()}`,{cache:"reload"})}catch{}setTimeout(e,600)}const co=[{id:"start",icon:"🚀",title:"Getting started",summary:"How the app works in one minute",steps:[["📱","The app has five tabs at the bottom: <b>Today</b>, <b>Profile</b>, <b>History</b>, <b>Activities</b> and <b>Settings</b> — tap a tab to switch."],["⭐","Every habit and task has a <b>points value</b>. Checking it earns those points for that day."],["🧠","Some habits also award <b>conscious points</b> (🧠) on top of their normal points."],["📈","The big card on Today shows your day as points, percent and a <b>letter grade</b>."],["🔒","At your lock time the day locks itself — press <b>Submit and lock report</b> while the day is open."],["💾","Everything is saved on this device only and works fully offline."]]},{id:"today",icon:"✅",title:"Track your day (Today tab)",summary:"Habits, tasks, stars, photos and the FAB",steps:[["☑️","Tap the <b>circle check</b> on a habit or task to mark it done and earn its points."],["⭐","Tap the <b>stars</b> (1–5) to rate how well it went — a rating also counts it as done."],["🟢","Done items turn green. Unchecked items turn red as <b>Missed</b> once the day is locked."],["📷","Tasks can carry a photo — tap the thumbnail to view it full size."],["➕","Tap the big <b>+</b> button to add a habit or task for this day."],["↔️","Use the <b>‹ ›</b> arrows in the top bar to move between days."]]},{id:"edit",icon:"✏️",title:"Edit, sort & reorder",summary:"Edit Mode, drag order and archiving",steps:[["✏️","Tap <b>Edit Mode</b> in a section header to reveal the <b>Edit</b> and delete buttons."],["✋","Hold a card’s <b>grip button</b> for a moment, then drag it to a new spot in the list."],["🔃","The <b>Sort</b> selector orders the list by Points, Category, Tags or your custom drag order."],["🗂️","The <b>archive</b> button sets a habit or task aside — its history is kept and you can restore it any time from the <b>Archive</b> panel at the bottom of Today."]]},{id:"forward",icon:"🔁",title:"Forward, Replace & Pin",summary:"Moving habits and tasks between days",steps:[["↪️","<b>Forward</b> an unfinished task (➟ button) to another day — it moves there with a badge showing where it came from."],["⇄","<b>Replace</b> moves a habit’s rating to a free day before its next due date."],["📌","<b>Pin</b> a habit or task to a repeat schedule — weekly days, month dates or a custom date list — so it appears automatically. Pin it <b>forever</b> for daily essentials."],["↩️","Badges on the card (↩ Forwarded from / ⇄ Replaced from) show what moved and where — tap a badge to undo it."]]},{id:"notes",icon:"📝",title:"Day notes",summary:"Bullet and numbered lists that save themselves",steps:[["📝","The <b>Day note</b> box at the bottom of Today records how the day went."],["•","Select lines and press <b>• Bullets</b> (or <b>1. Numbered</b>) to make a list — press it again to remove the list markers."],["💾","The note saves automatically with the day and is included in exports and backups."]]},{id:"profile",icon:"👤",title:"Profile tab",summary:"Identity, life areas, goals, quotes & locking",steps:[["🪪","<b>Identity</b> — your display name and the person you want to be."],["🧬","<b>Who I am</b> — a numbered list of your roles; reorder with ↑ ↓."],["🗺️","<b>Life Areas</b> — tap a card to open it, describe it, and reorder with ↑ ↓."],["🌅","<b>My Vision</b> and <b>Core & Personal Values</b> — one value per line as a bullet list."],["💡","<b>Personal Ideas</b> — one idea per line, shown as bullets."],["🎯","<b>Goals</b> — hashtag each one: <b>#short</b> = weeks, <b>#medium</b> = 1–3 months, <b>#long</b> = a year or more."],["💬","<b>Quotes</b> — save quotes you live by and star your top 3 favourites."],["🔒","<b>Lock</b> makes the whole profile read-only; Unlock to edit again."]]},{id:"history",icon:"🕘",title:"History tab",summary:"Calendar of past days and exporting",steps:[["🗓️","History shows a month calendar colour-coded by each day’s score."],["👆","Tap any day to jump straight into that day’s report."],["📤","<b>Select & Export</b> picks a date range and exports it as <b>Excel / JSON / PDF</b> — a later import adds it back as locked history."],["☰","The list below shows recent reports with their grades."]]},{id:"activities",icon:"📊",title:"Activities tab",summary:"Charts over a week, month or year",steps:[["📊","The Activities tab charts your weekly score and progress per category."],["🗓️","Switch between <b>Week / Month / Year</b> and use <b>‹ ›</b> to step back in time."],["📝","Below the chart, <b>Noted days</b> is a month calendar of every day that carries a note — marked days have a gold dot. Press one and its date and note appear right under the calendar; use ‹ › to move between months."],["🎨","Each category keeps its chosen colour everywhere — charts, badges and cards."]]},{id:"rewards",icon:"🏆",title:"Goals & Rewards",summary:"Streak goals, tiers and badges",steps:[["➕","In the <b>Activities</b> tab → <b>Goals &amp; Rewards</b> tap <b>Add goal</b>."],["🎯","Pick the target: a <b>habit or pinned-task streak of N days</b>, <b>N perfect (100%) days</b>, or a <b>List of tasks goal</b> (a checklist — no target needed)."],["📝","<b>List of tasks goal</b>: no target needed — in the goal form the <b>Attach tasks</b> picker lists <b>Archived</b> and <b>Undone</b> tasks to tick onto the goal. More can be added later from the task form’s <b>Select Goal</b>, <b>Attach to Goal List</b> when editing a task, or the goal card. When every task is done the goal shows <b>Done</b> and locks itself."],["🔁","A goal task whose title matches one of your <b>pinned tasks</b> shows that task’s <b>repeat times</b> — e.g. <b>↻ Mon, Wed, Fri · 3×/week</b> — and its days as chips. Tick <b>every pinned day</b> before the task counts as done; the row’s ✓ only clears it again."],["⛔","Locking a list goal manually before its tasks are finished <b>terminates</b> it — locked goals take no new tasks until you unlock."],["🥇","Choose the tier — <b>Iron, Bronze, Silver or Gold</b> — and write the reward title you’ll earn."],["🎁","Progress bars track each goal; earned rewards become <b>badges</b> on Today’s Rewards strip. A badge only exists while its goal is still complete — un-tick a task or break a streak and it drops back to <b>Not earned yet</b>, and returns when you earn it again."],["🏆","Any day that reaches 100% wins the <b>Gold Cup</b> on the spot."]]},{id:"cats",icon:"🗂️",title:"Categories & tags",summary:"Custom categories, colours, goals and tags",steps:[["🌈","Settings → <b>Categories</b>: add your own, tap one to open it, and pick its colour."],["📝","Type the category’s <b>goals</b> as bullet points and press Save — they reach forms, Activities and exports."],["🏷️","Tags group habits and tasks. From Settings → <b>Tags</b> you can rename or delete a tag everywhere at once."],["➕","New tags are added inside any habit or task form, or from the Tags section itself."]]},{id:"backup",icon:"💾",title:"Backup, updates & install",summary:"Keeping your data safe and the app fresh",steps:[["📁","Settings → <b>Data backup</b>: choose a folder once (desktop Chrome/Edge) and <b>Export backup now</b> saves a JSON straight into it."],["📥","<b>Import backup</b> accepts full backups (<b>second-mind-backup-*.json</b>) or month/week exports, which are added as locked history."],["🔄","<b>Check for updates</b> installs the newest version in place — a backup is saved first. Only this check needs internet."],["📲","<b>Install app</b> puts Second Mind on your home screen as a fullscreen offline app."]]},{id:"locking",icon:"🔐",title:"Locking & unlocking days",summary:"Auto-lock, submit and batch unlock",steps:[["⏰","Set the <b>auto-lock time</b> in Settings → Report lock; after that time today locks itself."],["🚫","A locked day is read-only, and anything unchecked already counted as <b>Missed</b> at lock time."],["📅","Settings → <b>Locked reports</b>: red days are locked, green days are open."],["☝️","Tap days to select them, then <b>Lock</b> or <b>Unlock</b> them all in one go."]]}];function uo(t){return`<div class="tut-steps">${t.map(e=>`
        <div class="tut-step">
          <span class="tut-step-ico" aria-hidden="true">${e[0]}</span>
          <p>${e[1]}</p>
        </div>`).join("")}</div>`}function po(){return`
    <div class="tut-grid">
      ${co.map(t=>{const e=Ce===t.id;return`
          <article class="tut-card ${e?"open":""}">
            <button type="button" class="tut-head" data-action="open-tutorial" data-id="${t.id}" aria-expanded="${e?"true":"false"}">
              <span class="tut-ico" aria-hidden="true">${t.icon}</span>
              <span class="tut-titles">
                <span class="tut-title">${f(t.title)}</span>
                <span class="tut-summary">${f(t.summary)}</span>
              </span>
              <span class="tut-chev" aria-hidden="true">${e?"▾":"▸"}</span>
            </button>
            ${e?`<div class="tut-body">${uo(t.steps)}</div>`:""}
          </article>
        `}).join("")}
    </div>
  `}function ci(t){if(!t||t.kind!=="task-list")return"";const e=t.tasks||[];return e.length>0&&e.every(i=>d.goalTaskDone(i))?`Done ✅${t.locked?" 🔒":""}`:t.terminated?`Terminated ⛔${t.locked?" 🔒":""}`:t.locked?`Locked${t.locked?" 🔒":""}`:"Open"}function fo(t){const{pin:e,slots:a}=t,i=a.map(n=>n.label);return e.mode==="forever"?"↻ Every day · 1×/day":e.mode==="until"?`↻ ${i.join(", ")}`:e.mode==="weekly"?`↻ ${i.join(", ")} · ${a.length}×/week`:e.mode==="monthly"?`↻ ${i.join(", ")} · ${a.length}×/month`:e.mode==="yearly"?`↻ ${i.join(", ")} · ${a.length}×/year`:`↻ ${i.join(", ")} · ${a.length} date${a.length===1?"":"s"}`}function go(t,e,a){const i=d.goalTaskDone(e),n=d.goalTaskSchedule(e),s=Array.isArray(e.checked)?e.checked:[],o=a?'disabled title="Unlock the goal to edit its tasks"':"";return`
    <div class="goal-task-row ${i?"done":""}">
      <div class="goal-task-head">
        <button type="button" class="goal-task-check ${i?"on":""}" data-action="toggle-goal-item" data-id="${t.id}" data-item="${e.id}" data-done="${i?"true":"false"}" ${o} aria-label="${i?"Mark not done":"Mark done"}">${i?"✓":""}</button>
        <span class="goal-task-title">${f(e.title)}</span>
        ${e.date?`<button type="button" class="goal-date-pill" data-action="pick-date" data-date="${f(e.date)}" title="Open ${f(e.date)}">${f(e.date)}</button>`:""}
        ${a?"":`<input type="date" class="goal-task-date" data-goal-date="${t.id}:${e.id}" value="${f(e.date||"")}" aria-label="Assigned day for ${f(e.title)}" title="Assign a day" />`}
        ${a?"":`<button class="mini-btn" data-action="remove-goal-item" data-id="${t.id}" data-item="${e.id}" title="Remove from goal" aria-label="Remove from goal">✕</button>`}
      </div>
      ${n?`
            <div class="goal-task-repeat">
              <span class="repeat-line">${fo(n)} — tick all ${n.slots.length} to finish</span>
              <div class="repeat-chips">
                ${n.slots.map(r=>{const l=s.includes(r.key);return`<button type="button" class="repeat-chip ${l?"on":""}" data-action="toggle-goal-slot" data-id="${t.id}" data-item="${e.id}" data-slot="${f(r.key)}" data-on="${l?"true":"false"}" aria-pressed="${l?"true":"false"}" ${o}>${l?"✓ ":""}${f(r.label)}</button>`}).join("")}
              </div>
            </div>
          `:""}
    </div>
  `}function mo(t){const e=t.tasks||[],a=e.filter(p=>d.goalTaskDone(p)).length,i=e.length>0&&a===e.length,n=!!t.locked,s=!!t.terminated,o=!n&&!s,r=ci(t),l=e.length?Math.round(a/e.length*100):0,u=i?"gstatus-done":s?"gstatus-term":n?"gstatus-locked":"gstatus-open",h=d.getBadges().some(p=>p.goalId===t.id),v=["manual","title","date","open"].includes(t.sortMode)?t.sortMode:"manual",b=[...e];return v==="title"?b.sort((p,x)=>p.title.localeCompare(x.title)):v==="date"?b.sort((p,x)=>(p.date||"9999").localeCompare(x.date||"9999")||p.title.localeCompare(x.title)):v==="open"&&b.sort((p,x)=>(d.goalTaskDone(p)?1:0)-(d.goalTaskDone(x)?1:0)||p.title.localeCompare(x.title)),`
    <article class="manage-card task-list-goal ${i?"goal-earned":""}">
      <div class="section-head">
        <div>
          <div class="item-title">${Ne(t.tier)} ${f(t.title)} <span class="gstatus ${u}">${r}</span></div>
          <div class="item-meta">“${f(t.rewardTitle)}” · ${a}/${e.length} tasks · ${h?"Badge earned ✓":"Not earned yet"}${i?" · All done ✓":s?" · list closed":""}</div>
          <div class="bar"><span style="width:${l}%"></span></div>
        </div>
        <div class="mini-actions">
          ${n?"":`<button class="mini-btn on" data-action="open-edit-goal" data-id="${t.id}">Edit</button>`}
          ${n?`<button class="mini-btn" data-action="unlock-goal" data-id="${t.id}" title="Unlock to edit the goal${s?" (terminated goals still take no new tasks)":""}">🔓 Unlock</button>`:`<button class="mini-btn" data-action="lock-goal" data-id="${t.id}"${e.length&&!i?' title="Lock now — an unfinished goal stays terminated"':""}>🔒 Lock</button>`}
          <button class="mini-btn" data-action="remove-goal" data-id="${t.id}">✕</button>
        </div>
      </div>
      <div class="goal-sort-row">
        <span class="item-meta">Sort tasks</span>
        <select class="goal-sort-select" data-goal-sort="${t.id}" aria-label="Sort tasks in ${f(t.title)}">
          ${[["manual","Manual"],["title","Title A-Z"],["date","By assigned day"],["open","Not done first"]].map(([p,x])=>`<option value="${p}" ${v===p?"selected":""}>${x}</option>`).join("")}
        </select>
      </div>
      <div class="goal-task-list">
        ${e.length?b.map(p=>go(t,p,n)).join(""):'<p class="item-meta">No tasks yet — add the first one below, or attach tasks from the task form (Select Goal).</p>'}
      </div>
      ${o?`
            <div class="goal-task-add">
              <input id="goal-item-input-${t.id}" maxlength="120" placeholder="New task for this goal…" aria-label="New task for ${f(t.title)}" />
              <input type="date" id="goal-item-date-${t.id}" class="goal-item-date" aria-label="Assigned day (optional)" title="Assign a day (optional)" />
              <button class="primary-btn compact-btn" data-action="add-goal-item" data-id="${t.id}">Add</button>
            </div>
          `:s?'<p class="item-meta">⛔ Terminated before the list was finished — no more tasks can be added, even after unlocking.</p>':'<p class="item-meta">🔒 Goal is done — unlock it to add or edit tasks.</p>'}
    </article>
  `}function et(t,{icon:e,title:a,hint:i},n){const s=Kt.has(t);return`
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
  `}function ho(){return`      <div class="section-head goals-intro">
        <p class="muted tight" style="max-width:270px">Do a habit / pinned task N days in a row, or collect N perfect (100%) days — earn an Iron, Bronze, Silver or Gold badge with your own title.</p>
        <button class="ghost-btn compact" data-action="open-goal">Add goal</button>
      </div>
      <div class="habit-manage">
        ${d.getGoals().length?d.getGoals().map(t=>{var n,s;if(t.kind==="task-list")return mo(t);const e=d.goalProgress(t,y),a=d.getBadges().some(o=>o.goalId===t.id),i=t.kind==="habit-streak"?((n=d.findHabit(t.targetId))==null?void 0:n.name)||"Deleted habit":t.kind==="task-streak"?((s=d.findPinnedTask(t.targetId))==null?void 0:s.title)||"Deleted task":"Any day at 100%";return`
                    <article class="manage-card goal-card ${a?"goal-earned":""}">
                      <div class="section-head">
                        <div>
                          <div class="item-title">${Ne(t.tier)} ${f(t.title)}</div>
                          <div class="item-meta">${In(t.tier)} · “${f(t.rewardTitle)}” · ${f(i)}</div>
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
                  <div class="reward-medal">${Ne(t.tier)}</div>
                  <div>
                    <div class="item-title">${f(t.rewardTitle||t.title)}</div>
                    <div class="item-meta">${f(t.title)} · ${j((t.earnedAt||"").slice(0,10))}</div>
                  </div>
                  <button class="mini-btn" data-action="remove-badge" data-id="${t.id}">✕</button>
                </article>
              `).join("")}
            </div>
          `:""}
`}function bo(){const t=d.getSettings(),e=d.getAllHabits();return[...d.getPinnedHabits(),...e.filter(i=>!i.pin)],d.getArchivedHabits(),d.getPinnedTasks(),d.lockedReports(),`
    <div class="topbar">
      <div>
        <p class="kicker">Admin rules</p>
        <h1>Settings</h1>
      </div>
      <button class="ghost-btn compact ${ct?"on":""}" data-action="toggle-settings-edit" aria-pressed="${ct}">${ct?"Done":"Edit Mode"}</button>
    </div>
    <p class="muted tight settings-sec-lead">Sections are closed by default — tap a title to open and edit it.</p>

    ${et("tutorials",{icon:"📚",title:"Tutorials",hint:"Illustrated guide to the app & its usage"},po())}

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
          ${[0,1,2,3,4,5,6].map(i=>{const n=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];return`<option value="${i}" ${d.getWeekStart()===i?"selected":""}>${n[i]}</option>`}).join("")}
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

    ${et("updates",{icon:"🔄",title:"App updates",hint:`${Ge?"Update ready":f(rn)}`},`
      <p class="muted tight">The app works fully offline. Only checking for updates needs internet. Tapping Check for updates installs the newest version automatically (a JSON backup of your data is saved first). Your data stays on this device.</p>
      <p class="item-meta">Version: ${f(rn)}</p>
      <p class="item-meta">📅 ${f(Us())}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button class="primary-btn" data-action="check-updates" ${$t?"disabled":""}>${$t?"Checking…":"Check for updates"}</button>
        ${Ge?'<button class="primary-btn" data-action="apply-update">Restart with update</button>':""}
      </div>
      <p class="item-meta">${f(wt)}</p>
    `)}

    ${et("backup",{icon:"💾",title:"Data backup",hint:zs()},`
      <p class="muted tight"><b>Auto-save:</b> pick a folder once (Chrome/Edge on desktop) and every change is written straight to <b>second-mind.json</b> inside it — your data lives on disk and no longer depends on browser storage. The browser keeps only a fast copy; if it is ever cleared, choose the same folder again and everything comes back. On phones no folder is available, so data stays in the browser — use Export backup there. Import accepts full backups (<b>second-mind-backup-*.json</b>) or month/week report exports, which are added as locked history.</p>
      <p class="item-meta">${f(Vs())}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        ${d.folderStatus()==="prompt"||d.folderStatus()==="denied"?'<button class="primary-btn" data-action="grant-folder">Allow access</button>':""}
        ${d.folderStatus()==="unsupported"?"":d.getFolderHandle()?'<button class="ghost-btn compact" data-action="choose-folder">Change folder</button><button class="ghost-btn compact" data-action="forget-folder">Unlink</button>':'<button class="primary-btn" data-action="choose-folder">Choose data folder</button>'}
        <button class="primary-btn" data-action="backup-now">Export backup now</button>
        <button class="ghost-btn compact" data-action="trigger-import">Import backup</button>
      </div>
      <input type="file" id="backup-file" accept="application/json,.json" hidden />
      <div id="folder-backup-list" style="margin-top:10px"></div>
    `)}

    ${et("drive",{icon:"☁️",title:"Google Drive sync",hint:Ys()},Xs())}


  `}function yo(){const t=d.getSettings(),e=d.getAllHabits(),a=d.getPinnedHabits(),i=[...a,...e.filter(r=>!r.pin)],n=d.getArchivedHabits(),s=d.getPinnedTasks(),o=d.lockedReports();return`
    <div class="topbar">
      <div>
        <p class="kicker">Manage</p>
        <h1>Manage</h1>
      </div>
      <button class="ghost-btn compact ${ct?"on":""}" data-action="toggle-settings-edit" aria-pressed="${ct}">${ct?"Done":"Edit Mode"}</button>
    </div>
    <p class="muted tight settings-sec-lead">Categories, tags, locked reports, habits and pinned tasks live here now. Tick habits or pinned tasks, then group them.</p>

    ${et("categories",{icon:"🗂️",title:"Categories",hint:`${d.getCategories().length}`},`
      <p class="muted tight">Add your own categories — they appear in forms, Activities and exports. Tap a category to open it, set its colour, then type its goals as bullet points and press Save.</p>
      <div class="cat-expand-row">
        <button class="mini-btn" data-action="expand-cats">Expand all</button>
        <button class="mini-btn" data-action="collapse-cats">Collapse all</button>
      </div>
      <div class="habit-manage">
        ${d.getCategories().map(r=>{const l=d.getCustomCategories().some(S=>S.id===r.id),u=r.color||U(r.id),h=r.goals||"",v=re(h),b=_t.has(r.id)?_t.get(r.id):h,p=de(re(b))!==de(v),x=Tt.has(r.id);return`
              <article class="manage-card cat-manage-card ${x?"open":""}">
                <div class="cat-manage-head">
                  <button type="button" class="cat-manage-toggle" data-action="toggle-cat" data-id="${r.id}" aria-expanded="${x?"true":"false"}" aria-controls="cat-editor-${r.id}">
                    <span class="cat-chevron" aria-hidden="true">${x?"▾":"▸"}</span>
                    <i class="cat-swatch" style="background:${f(u)}"></i>
                    <span class="cat-manage-name">${f(yt(r.id))}</span>
                    ${v.length?`<span class="cat-goal-flag">${v.length} goal${v.length===1?"":"s"}</span>`:""}
                  </button>
                  <div class="mini-actions">
                    ${l?`<button class="mini-btn on" data-action="rename-category" data-id="${r.id}">Rename</button>`:""}
                    ${l?`<button class="mini-btn" data-action="delete-category" data-id="${r.id}">✕</button>`:""}
                  </div>
                </div>
                ${x?`
                      <div class="cat-manage-body" id="cat-editor-${r.id}">
                        <div class="cat-manage-row">
                          <label>Colour
                            <input type="color" data-cat-color="${r.id}" value="${f(u)}" aria-label="Colour for ${f(r.label||yt(r.id))}" />
                          </label>
                          <div class="cat-goals-wrap">
                            <label>Goals — one per line
                              <textarea data-cat-goals="${r.id}" maxlength="1000" placeholder="• Goal one&#10;• Goal two&#10;• Goal three" style="min-height:90px">${f(b)}</textarea>
                            </label>
                            <div class="cat-save-row">
                              <button class="primary-btn compact-btn" data-action="save-cat-goals" data-id="${r.id}">${p?"Save goals":"Saved"}</button>
                              <button class="ghost-btn compact" data-action="reset-cat-goals" data-id="${r.id}" ${p?"":"hidden"}>Discard</button>
                            </div>
                            <p class="item-meta cat-goal-hint">${p?"Unsaved changes — press Save to keep them offline and in backups.":"Saved on this device and included in every backup."}</p>
                          </div>
                        </div>
                      </div>
                    `:v.length?`<ul class="note-list cat-goal-preview">${v.map(S=>`<li>${f(S)}</li>`).join("")}</ul>`:'<p class="item-meta">No goals yet — open this category to add some.</p>'}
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
        ${(()=>{const r=d.getAllTags();return r.length?r.map(({tag:l,count:u})=>`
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
          ${d.getAllHabits().map(r=>`<option value="${r.id}">${f(r.name)}</option>`).join("")}
        </select>
        <input id="new-tag" maxlength="20" placeholder="New tag…" style="flex:1;min-width:0" />
        <button class="primary-btn compact-btn" data-action="add-tag">Add</button>
      </div>
    `)}


    ${et("locked-reports",{icon:"📅",title:"Locked reports",hint:`${o.length} locked`},`
      <div class="section-head">
        <p class="muted tight" style="max-width:260px">Red = locked, green = open. Tap days to select them, then lock or unlock all at once.</p>
        <div class="date-nav">
          <button class="icon-btn" data-action="locked-cal-nav" data-dir="-1" aria-label="Previous month">‹</button>
          <button class="icon-btn" data-action="locked-cal-nav" data-dir="1" aria-label="Next month">›</button>
        </div>
      </div>
      ${Fs(o)}
      ${W.length?`
        <div class="chip-row" style="margin-top:10px">
          ${[...W].sort().map(r=>`<button type="button" class="chip on" data-action="toggle-locked-day" data-date="${r}" title="Tap to remove">${r} ✕</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px">
          <button class="primary-btn" style="flex:1" data-action="lock-selected">🔒 Lock ${W.length} day${W.length===1?"":"s"}</button>
          <button class="ghost-btn" style="flex:1" data-action="unlock-selected">🔓 Unlock ${W.length} day${W.length===1?"":"s"}</button>
        </div>
      `:""}
    `)}

    ${et("habits",{icon:"✅",title:"Habits",hint:`${i.length}`},`
      <div class="section-head">
        <p class="muted tight" style="max-width:280px">Tap a habit to see its activity. In Edit Mode, edit habits and reorder pinned habits.</p>
        <button class="ghost-btn compact" data-action="open-add-habit">Add</button>
      </div>
      ${mn("habit")}
      <div class="habit-manage">
        ${i.length?i.map(r=>{const l=Te.has(r.id),u=r.pin?a.findIndex(v=>v.id===r.id):-1,h=l?d.getHabitActivity(r.id,20):[];return`
                    <article class="manage-card setting-habit-card ${l?"open":""}" style="${r.pin?`border-left:4px solid ${U(r.category)}`:""}">
                      <div class="section-head">
                        <label class="manage-select"><input type="checkbox" data-manage-select="habit" data-id="${r.id}" ${se.has(r.id)?"checked":""} aria-label="Select habit for a group" /></label>
                        <button type="button" class="setting-habit-toggle" data-action="toggle-setting-habit" data-id="${r.id}" aria-expanded="${l?"true":"false"}">
                          <span class="setting-habit-chevron" aria-hidden="true">${l?"▾":"▸"}</span>
                          <span class="setting-habit-heading">
                            <span class="item-title">${f(r.name)}</span>
                            <span class="item-meta">${Nt(r.category)} · ${r.pin?ht(r.pin):"Not pinned"} · +${d.habitPoints(r,y)} pts ${t.showConscious!==!1?Number(r.consciousPoints)?`· 🧠 +${r.consciousPoints}`:"· No conscious pts":""} ${qe(r,y)} · ${We(d.habitStreak(r.id,y))}</span>
                          </span>
                        </button>
                        <div class="mini-actions">
                          ${ct?`
                            <button class="mini-btn on" data-action="open-edit-habit" data-id="${r.id}" aria-label="Edit ${f(r.name)}">Edit</button>
                            ${r.pin?`
                              <button class="mini-btn" data-action="move-pinned-habit" data-id="${r.id}" data-dir="-1" ${u===0?"disabled":""} aria-label="Move ${f(r.name)} up" title="Move up">↑</button>
                              <button class="mini-btn" data-action="move-pinned-habit" data-id="${r.id}" data-dir="1" ${u===a.length-1?"disabled":""} aria-label="Move ${f(r.name)} down" title="Move down">↓</button>
                            `:""}
                            <button class="mini-btn ${r.pin?"on":""}" data-action="open-pin-habit" data-id="${r.id}" aria-label="${r.pin?"Change pin schedule":"Pin habit"}">${P("pin")}</button>
                            <button class="mini-btn" data-action="remove-habit" data-id="${r.id}" aria-label="Remove ${f(r.name)}">✕</button>
                          `:""}
                        </div>
                      </div>
                      ${l?`
                        <div class="setting-habit-details">
                          ${r.description?`<p class="item-desc">${f(r.description)}</p>`:'<p class="item-meta">No description yet.</p>'}
                          ${bt(r.tags)}
                          <div class="setting-habit-activity">
                            <div class="item-title">Recent activity</div>
                            ${h.length?h.map(v=>`
                              <button type="button" class="setting-habit-activity-row" data-action="open-habit-activity-date" data-date="${v.date}">
                                <span>${j(v.date)}</span>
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

    ${n.length?et("deleted-habits",{icon:"🗑️",title:"Deleted habits",hint:`${n.length} — history kept`},`
      <p class="muted tight">Deleting a habit never erases history: days that already recorded it keep it and its points. Restore a habit to bring it back on future days.</p>
      <div class="habit-manage">
        ${n.map(r=>`
                    <article class="manage-card archived" style="border-left:4px solid ${U(r.category)}">
                      <div class="section-head">
                        <div>
                          <div class="item-title">${f(r.name)}</div>
                          <div class="item-meta">${Nt(r.category)} · +${d.habitPoints(r,(r.archivedAt||"").slice(0,10))} pts${r.pin?` · ${ht(r.pin)}`:" · Pin ended"} · ${va(r.archivedAt)}</div>
                          ${r.description?`<p class="item-desc">${f(r.description)}</p>`:""}
                          ${bt(r.tags)}
                        </div>
                        <div class="mini-actions">
                          <button class="mini-btn on" data-action="restore-habit" data-id="${r.id}">${P("undo")}</button>
                        </div>
                      </div>
                    </article>
                  `).join("")}
      </div>
    `):""}

    ${et("pinned-tasks",{icon:"📌",title:"Pinned tasks",hint:`${s.length}`},`
      <p class="muted tight">Pinned tasks appear automatically on matching days.</p>
      ${mn("pinnedTask")}
      <div class="habit-manage">
        ${s.length?s.map(r=>`
                    <article class="manage-card" style="border-left:4px solid ${U(r.category)}">
                      <div class="section-head">
                        <div>
                          <label class="manage-select"><input type="checkbox" data-manage-select="pinnedTask" data-id="${r.id}" ${oe.has(r.id)?"checked":""} aria-label="Select pinned task for a group" /></label>
                          <div class="item-title">${f(r.title)}</div>
                          <div class="item-meta">${Nt(r.category)} · ${ht(r.pin)} · +${r.points} pts</div>
                          ${r.description?`<p class="item-desc">${f(r.description)}</p>`:""}
                          ${bt(r.tags)}
                        </div>
                        <div class="mini-actions">
                          ${ct?`
                            <button class="mini-btn on" data-action="open-edit-pinned-task" data-id="${r.id}" aria-label="Edit ${f(r.title)}">Edit</button>
                            <button class="mini-btn" data-action="move-pinned-task" data-id="${r.id}" data-dir="-1" ${s.indexOf(r)===0?"disabled":""} aria-label="Move ${f(r.title)} up" title="Move up">↑</button>
                            <button class="mini-btn" data-action="move-pinned-task" data-id="${r.id}" data-dir="1" ${s.indexOf(r)===s.length-1?"disabled":""} aria-label="Move ${f(r.title)} down" title="Move down">↓</button>
                            <button class="mini-btn on" data-action="open-pin-template" data-id="${r.id}" aria-label="Change repeat schedule">${P("pin")}</button>
                            <button class="mini-btn" data-action="unpin-template" data-id="${r.id}" aria-label="Unpin ${f(r.title)}">✕</button>
                          `:""}
                        </div>
                      </div>
                    </article>
                  `).join(""):'<div class="empty">Pin a task from Today to repeat it.</div>'}
      </div>
    `)}
    ${Rs()}
  `}function _(t){if(/^\d{4}-\d{2}$/.test(String(t||"")))return String(t);if(/^\d{4}-\d{2}-\d{2}$/.test(String(t||"")))return String(t).slice(0,7);const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}`}function jt(t,e){const[a,i]=String(t).split("-").map(Number),n=new Date(a,(i||1)-1+e,1);return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`}function It(t){const[e,a]=String(t).split("-").map(Number);return new Date(e,(a||1)-1,1).toLocaleDateString(void 0,{month:"long",year:"numeric"})}function fe(){const t=d.getWeekStart(),e=Pt.findIndex(a=>a.value===t);return e<=0?Pt:[...Pt.slice(e),...Pt.slice(0,e)]}function ge(t){const[e,a]=String(t).split("-").map(Number),n=(new Date(e,a-1,1).getDay()-d.getWeekStart()+7)%7,s=new Date(e,a,0).getDate(),o=[];for(let r=0;r<n;r++)o.push(null);for(let r=1;r<=s;r++)o.push(`${e}-${String(a).padStart(2,"0")}-${String(r).padStart(2,"0")}`);return o}function yn(t,e,a){const i=new Set(a||[]),n=ge(e);return`
    <div class="pin-cal" data-cal="${t}">
      <div class="pin-cal-head">
        <button type="button" class="mini-btn" data-action="pin-cal-nav" data-target="${t}" data-dir="-1" aria-label="Previous month">‹</button>
        <b>${It(e)}</b>
        <button type="button" class="mini-btn" data-action="pin-cal-nav" data-target="${t}" data-dir="1" aria-label="Next month">›</button>
      </div>
      <div class="pin-cal-grid pin-cal-week">
        ${fe().map(s=>`<span>${s.label.slice(0,1)}</span>`).join("")}
      </div>
      <div class="pin-cal-grid">
        ${n.map(s=>s?`<button type="button" class="pin-cal-day ${i.has(s)?"on":""}" data-action="toggle-pin-date" data-target="${t}" data-date="${s}">${Number(s.slice(8,10))}</button>`:"<span></span>").join("")}
      </div>
    </div>
  `}function vo(t,e){const a=(t==null?void 0:t.mode)||"forever",i=(t==null?void 0:t.until)||"",n=((t==null?void 0:t.weekdays)||[]).map(Number),s=((t==null?void 0:t.monthDays)||[]).map(Number),o=Array.isArray(t==null?void 0:t.yearDays)?[...t.yearDays].sort():[],r=Array.isArray(t==null?void 0:t.customDates)?[...t.customDates].sort():[],l=Array.isArray(t==null?void 0:t.exceptDates)?[...t.exceptDates].sort():Array.isArray(t==null?void 0:t.exceptions)?[...t.exceptions].sort():[],u=e&&e._exceptCal||_(y),h=e&&e._customCal||_(y),v=e&&e._yearMonth||"01";return`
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
        ${Pt.map(b=>`
            <button type="button" class="chip weekday ${n.includes(b.value)?"on":""}" data-action="toggle-weekday" data-day="${b.value}">
              ${b.label}
            </button>
          `).join("")}
      </div>
    </div>
    <div class="pin-monthdays" style="${a==="monthly"?"":"display:none"}">
      <p class="item-meta">Repeat every month on day</p>
      <div class="chip-row">
        ${Array.from({length:31},(b,p)=>p+1).map(b=>`<button type="button" class="chip monthday ${s.includes(b)?"on":""}" data-action="toggle-monthday" data-day="${b}">${b}</button>`).join("")}
      </div>
    </div>
    <div class="pin-yeardays" style="${a==="yearly"?"":"display:none"}">
      <p class="item-meta">Repeat every year on (month + day)</p>
      <div class="row-2">
        <label>Month
          <select id="year-month-select">
            ${Array.from({length:12},(b,p)=>p+1).map(b=>`<option value="${String(b).padStart(2,"0")}" ${v===String(b).padStart(2,"0")?"selected":""}>${new Date(2e3,b-1,1).toLocaleDateString(void 0,{month:"long"})}</option>`).join("")}
          </select>
        </label>
        <label>Day
          <select id="year-day-select">
            ${Array.from({length:31},(b,p)=>p+1).map(b=>`<option value="${String(b).padStart(2,"0")}">${b}</option>`).join("")}
          </select>
        </label>
      </div>
      <button type="button" class="ghost-btn compact" data-action="add-year-day" style="margin-top:8px">Add yearly date</button>
      <div class="chip-row" style="margin-top:8px">
        ${o.length?o.map(b=>`<button type="button" class="chip on" data-action="remove-year-day" data-date="${b}" title="Tap to remove">${b} ✕</button>`).join(""):'<span class="item-meta">No yearly dates yet.</span>'}
      </div>
    </div>
    <div class="pin-customdays" style="margin-top:4px">
      <p class="item-meta"><b style="color:var(--text)">Extra custom dates</b> — also show on these days. Combines with Weekly / Monthly / Yearly; pick the <b style="color:var(--text)">Custom</b> mode to show <i>only</i> on these days. Tap days on the calendar.</p>
      ${yn("custom",h,r)}
      <div class="chip-row" style="margin-top:8px">
        ${r.length?r.map(b=>`<button type="button" class="chip on" data-action="toggle-pin-date" data-target="custom" data-date="${b}" title="Tap to remove">${b} ✕</button>`).join(""):'<span class="item-meta">No extra custom dates.</span>'}
      </div>
    </div>
    <div class="pin-exceptions" style="margin-top:4px">
      <p class="item-meta"><b style="color:var(--text)">Exceptions</b> — skip these days (tap days on the calendar). Applies to every repeat mode.</p>
      ${yn("except",u,l)}
      <div class="chip-row" style="margin-top:8px">
        ${l.length?l.map(b=>`<button type="button" class="chip on" data-action="toggle-pin-date" data-target="except" data-date="${b}" title="Tap to remove">${b} ✕</button>`).join(""):'<span class="item-meta">No exceptions.</span>'}
      </div>
    </div>
  `}function ko(){if(!T)return"";if(T==="day-cal"){const t=_(y),e=ge(t),a=d.todayKey();return`
      <div class="modal-backdrop open" data-action="close-modal">
        <div class="sheet day-cal">
          <div class="handle"></div>
          <h2>Jump to day</h2>
          <p class="item-meta">Tap a day to open its report.</p>
          <div class="pin-cal">
            <div class="pin-cal-head"><b>${It(t)}</b></div>
            <div class="pin-cal-grid pin-cal-week">
              ${fe().map(i=>`<span>${i.label.slice(0,1)}</span>`).join("")}
            </div>
            <div class="pin-cal-grid">
              ${e.map(i=>i?`<button type="button" class="pin-cal-day ${[i===y?"on":"",i===a?"is-today":""].filter(Boolean).join(" ")}" data-action="pick-day-cal" data-date="${i}" title="Open the report for ${f(i)}"><b>${Number(i.slice(8,10))}</b></button>`:"<span></span>").join("")}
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
    `;if(T==="habit"||T==="task"||T==="edit-habit"||T==="edit-task"||T==="edit-pinned-task"){const t=T==="habit"||T==="edit-habit",e=T.startsWith("edit-"),a=w||{},i=a.category||(t?"physically":"mentally"),n=Math.max(0,Math.min(5,Number(a.rating)||0)),s=Array.isArray(a.tags)?a.tags.join(", "):a.tags||"",o=a.consciousPoints!=null?Number(a.consciousPoints):a.conscious!=null?Number(a.conscious):0,r=t?d.habitUpgradeEntry(a.id||"",y):null,l=a.upgradeType||(r?r.type:"count"),u=a.upgradeValue!==void 0&&a.upgradeValue!==""?a.upgradeValue:r?r.value:"",h=a._upgradeDirection||"upgrade",v=!!a._upgradePanel,b=Number(a.points)||(t?10:5);return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="${T}" data-id="${a.id||""}">
          <div class="handle"></div>
          <h2>${e?"Edit":"New"} ${t?"habit":"task"}</h2>
          <div class="form" style="margin-top:14px">
            <label>
              ${t?"Habit name":"Task name"}
              <input name="title" required maxlength="60" value="${f(a.title||a.name||"")}" placeholder="${t?"Meditate":"Finish report"}" />
            </label>
            ${(()=>{const p=T==="edit-task";if(t||!(T==="task"||p)||!d.taskListGoals().length)return"";const x=p?d.openTaskListGoals():d.taskListGoals(),S=p?"Attach to Goal List":"Select Goal",A=p?"Not attached to a goal":"No goal — add to today's task list",$=p?"Picking a goal adds this task to that goal’s list as well (open goals only).":"A goal attached here puts the task on that goal’s list instead of today’s list.";return`
                <div>
                  <p class="item-meta">${S}</p>
                  ${p&&!x.length?'<p class="item-meta">No open list-of-tasks goals — unlock a goal first to attach to it.</p>':`
                  <label style="margin-top:6px">
                    Attach this task to a list-of-tasks goal (optional)
                    <select name="goalTarget">
                      <option value="">${A}</option>
                      ${x.map(D=>{const O=!D.locked;return`<option value="${D.id}" ${O?"":"disabled"}>${f(D.title)} — ${ci(D)}</option>`}).join("")}
                    </select>
                  </label>`}
                  <p class="item-meta">${$}</p>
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
                  <p class="item-meta">The level / count or degree you aim for each day. Changing it applies from ${f(j(y))} onward — earlier days keep their old target. Leave blank for no target.</p>
                  ${e?`
                        <button type="button" class="ghost-btn" data-action="toggle-upgrade-panel" aria-expanded="${v?"true":"false"}">↗ Upgrade or Degrade</button>
                        <div class="upgrade-panel" ${v?"":"hidden"}>
                          <p class="item-meta">Choose one, then add the updated value above. Afterwards you are asked about points: Upgrade adds, Degrade subtracts.</p>
                          <div class="chip-row upgrade-dir-row">
                            <button type="button" class="chip ${h==="upgrade"?"on":""}" data-action="set-upgrade-direction" data-direction="upgrade">↗ Upgrade</button>
                            <button type="button" class="chip ${h==="degrade"?"on":""}" data-action="set-upgrade-direction" data-direction="degrade">↘ Degrade</button>
                          </div>
                          <input type="hidden" name="upgradeDirection" value="${h}" />
                          <label style="margin-top:8px">
                            Change points? Type how many to ${h==="degrade"?"subtract":"add"} (blank = keep ${b} pts)
                            <input name="upgradePointsDelta" type="number" min="0" max="100" step="1" inputmode="numeric" placeholder="0" />
                          </label>
                          <p class="item-meta upgrade-points-preview">Points from ${f(j(y))}: ${b} → ${b}</p>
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
                            <button type="button" class="chip ${o===p?"on":""}" data-action="set-conscious" data-conscious="${p}">${p===0?"Never":`+${p}🧠`}</button>
                          `).join("")}
                    </div>
                    <label style="margin-top:8px">
                      Custom conscious points
                      <input name="consciousPoints" type="number" min="0" max="100" value="${o||0}" />
                    </label>
                  </div>
                `:""}
            <button class="primary-btn" type="submit">Save ${t?"habit":"task"}</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(T==="export"){const t=w&&w.range||"day";return`
      <div class="modal-backdrop open" data-action="close-modal">
        <div class="sheet">
          <div class="handle"></div>
          <h2>Export report</h2>
          <p class="muted tight">Date: ${j(y)}. Pick a range, then a format.</p>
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
    `}if(T==="goal"||T==="edit-goal"){const t=T==="edit-goal",e=w||{},a=e.kind||"habit-streak",i=d.getAllHabits(),n=d.getPinnedTasks(),s=e.targetId||"",o=a==="task-list"?(e.tasks||[]).filter(l=>!d.goalTaskDone(l)).length:0,r=a==="task-list"?d.goalAttachCandidates():{archived:[],unpinned:[],pinned:[]};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="${T}" data-id="${e.id||""}">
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
                ${Hn.map(l=>`<button type="button" class="chip ${a===l.id?"on":""}" data-action="set-goal-kind" data-kind="${l.id}">${l.label}</button>`).join("")}
              </div>
              <input type="hidden" name="kind" value="${a}" />
              ${a==="task-list"?'<p class="item-meta">No target needed — pick the tasks to attach below. You can add more later from the task form (Select Goal) or inside Goals &amp; Rewards.</p>':""}
            </div>
            <div class="goal-attach" style="${a==="task-list"?"":"display:none"}">
              <p class="item-meta"><b style="color:var(--text)">Attach tasks</b> — tick the tasks that belong to this goal's list${o?` · already on the goal: ${o} unfinished`:""}.</p>
              ${(()=>{const l=(u,h,v)=>{const b=h.map(p=>{const x=String(p.title||"").trim();if(!x)return"";const S=p.category?`${p.category.charAt(0).toUpperCase()}${p.category.slice(1)}${p.date?` · ${p.date}`:""}`:p.date||"";return`
                        <label class="goal-attach-row">
                          <input type="checkbox" name="attachTask" value="${f(x)}" />
                          <span class="goal-attach-title">${f(x)}</span>
                          ${S?`<span class="goal-attach-meta">${f(S)}</span>`:""}
                        </label>
                      `}).filter(Boolean);return`
                    <div class="goal-attach-group">
                      <p class="goal-attach-heading">${u}</p>
                      ${b.length?b.join(""):`<p class="item-meta">${v}</p>`}
                    </div>
                  `};return`${l("Archived tasks",r.archived,"No archived tasks yet.")}${l("Unpinned tasks",r.unpinned,"No unpinned undone tasks.")}${l("Pinned tasks · Until / Custom only",r.pinned,"No pinned tasks with an Until or Custom schedule.")}`})()}
            </div>
            <label class="goal-target-habit" style="${a==="habit-streak"?"":"display:none"}">
              Habit
              <select name="habitTarget">
                ${i.map(l=>`<option value="${l.id}" ${s===l.id?"selected":""}>${f(l.name)}</option>`).join("")}
              </select>
            </label>
            <label class="goal-target-task" style="${a==="task-streak"?"":"display:none"}">
              Pinned task
              <select name="taskTarget">
                ${n.length?n.map(l=>`<option value="${l.id}" ${s===l.id?"selected":""}>${f(l.title)}</option>`).join(""):'<option value="">No pinned tasks yet</option>'}
              </select>
            </label>
            <label class="goal-target-days" style="${a==="task-list"?"display:none":""}">
              Number of days
              <input name="targetDays" type="number" min="1" max="365" value="${e.targetDays||7}" />
            </label>
            <div>
              <p class="item-meta">Badge</p>
              <div class="chip-row goal-tier-row">
                ${ce.map(l=>`<button type="button" class="chip ${(e.tier||"bronze")===l.id?"on":""}" data-action="set-goal-tier" data-tier="${l.id}">${l.medal} ${l.label}</button>`).join("")}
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
    `}if(T==="pin"){const{kind:t,id:e,title:a,pin:i}=w||{};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet sheet-wide" data-form="pin" data-kind="${t}" data-id="${e}">
          <div class="handle"></div>
          <h2>Pin ${t==="habit"?"habit":"task"}</h2>
          <p class="muted tight">${f(a||"")}</p>
          <div class="form" style="margin-top:14px">
            ${vo(i,w)}
            <button class="primary-btn" type="submit">Save pin</button>
            ${i?'<button class="ghost-btn danger" type="button" data-action="clear-pin">Unpin</button>':""}
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(T==="forward"){const{kind:t,id:e,title:a,from:i}=w||{};return`
      <div class="modal-backdrop open" data-action="close-modal">
        <form class="sheet" data-form="forward" data-kind="${t}" data-id="${e}">
          <div class="handle"></div>
          <h2>Forward task</h2>
          <p class="muted tight">${f(a||"")}</p>
          <p class="item-meta">From ${f(i||y)} — a copy will be created on the day you pick, marked “↩ Forwarded from ${f(i||y)}”.</p>
          <div class="form" style="margin-top:14px">
            <label>
              Forward to day
              <input name="targetDate" type="date" required value="${Ss(i||y)}" />
            </label>
            <button class="primary-btn" type="submit">Forward task →</button>
            <button class="ghost-btn" type="button" data-action="close-modal">Cancel</button>
          </div>
        </form>
      </div>
    `}if(T==="replace"){const{id:t,title:e,from:a,info:i}=w||{},n=i&&i.days||[];return`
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
    `}if(T==="image"){const{image:t,title:e}=w||{};return t?`
      <div class="lightbox-backdrop" data-action="close-modal">
        <img src="${t}" alt="${f(e||"Task photo")}" />
        <button type="button" class="ghost-btn compact lightbox-close" data-action="close-modal">✕ Close</button>
      </div>
    `:""}return""}function g(){if(ea){ja();try{const t=d.isLocked(y);ea.innerHTML=`
    <div class="app-shell">
      ${Js()}
      <main class="screen active${N==="today"?" home-screen":N==="habits"?" activities-screen":""}">
        ${N==="today"?As():""}
        ${N==="profile"?Ms():""}
        ${N==="history"?js():""}
        ${N==="habits"?Ws():""}
        ${N==="manage"?yo():""}
        ${N==="settings"?bo():""}
      </main>
      ${N==="today"&&!t?'<button class="fab" data-action="open-add" aria-label="Add">+</button>':""}
      ${N==="settings"||N==="manage"?'<button class="fab" data-action="open-add-habit" aria-label="Add habit">+</button>':""}
      <nav class="tabbar tabs-6">
        <button class="tab ${N==="today"?"active":""}" data-screen="today">${P("home")}Today</button>
        <button class="tab ${N==="habits"?"active":""}" data-screen="habits">${P("habit")}Activities</button>
        <button class="tab ${N==="history"?"active":""}" data-screen="history">${P("history")}History</button>
        <button class="tab ${N==="manage"?"active":""}" data-screen="manage">${P("manage")}Manage</button>
        <button class="tab ${N==="profile"?"active":""}" data-screen="profile">${P("profile")}Profile</button>
        <button class="tab ${N==="settings"?"active":""}" data-screen="settings">${P("settings")}Settings</button>
      </nav>
    </div>
    ${ko()}
    <div class="toast" id="toast"></div>
  `,So(),Ns(),Do(),To(),wo(),Vt(),$o()}catch(t){const e=t&&t.stack?String(t.stack).slice(0,400):t&&t.message?t.message:"Unknown error";ea.innerHTML=`<div class="app-shell"><section class="manage-card"><h2>Could not load (Error B)</h2><p class="muted tight">${f(e)}</p><button class="primary-btn full" data-action="reload-app">Reload</button></section></div>`}}}function $o(){if(T!=="habit"&&T!=="task")return;const t=document.querySelector(".sheet");t&&(t.scrollTop=0);const e=document.querySelector('.sheet input[name="title"]');if(e)try{e.focus({preventScroll:!0})}catch{try{e.focus()}catch{}}}function wo(){document.querySelectorAll("[data-goal-date]").forEach(t=>{t.addEventListener("change",()=>{const e=String(t.dataset.goalDate||"").split(":"),a=d.setGoalItemDate(e[0],e[1],t.value);a.ok||m(a.reason||"Couldn't assign day"),g()})})}function So(){const t=document.getElementById("day-note");t&&t.addEventListener("input",()=>{d.isLocked(y)||d.setNote(y,t.value)})}const xo=3e3,Ao=180,vn=10,C={list:null,card:null,timer:null,startX:0,startY:0,dragging:!1,order0:"",swallowClick:!1,fromHandle:!1,bound:!1};function $a(){C.timer&&(clearTimeout(C.timer),C.timer=null),C.card=null,C.fromHandle=!1}function ui(t,e){return[...t.querySelectorAll(".item-card[data-sortable]")].filter(a=>a.dataset.sortable===e).map(a=>a.dataset.id)}function kn(t){const e=C.card,a=C.list;if($a(),C.list=null,C.dragging=!1,!e||(e.classList.remove("is-dragging"),a&&a.classList.remove("is-reordering"),document.body.classList.remove("is-reordering-body"),!t))return;const i=e.dataset.sortable,n=ui(a,i);n.join("|")!==C.order0&&(C.swallowClick=!0,setTimeout(()=>{C.swallowClick=!1},400),i==="habit"?(d.setHabitOrder(n),d.setHabitSort("custom")):i==="task"&&(d.setTaskOrder(y,n),d.setTaskSort("custom")),g(),m("Order saved"))}function To(){C.bound||(C.bound=!0,document.addEventListener("pointerdown",t=>{if(t.button!=null&&t.button!==0||t.target.closest("input, textarea, select, img, video, .stars, .mini-btn, .check, .fab, .tabbar"))return;const e=t.target.closest(".item-card[data-sortable]");if(!e)return;const a=e.closest(".list");if(!a||d.isLocked(y))return;const i=e.dataset.sortable,n=d.getSettings(),s=(i==="habit"?n.habitSort:n.taskSort)||"default";s!=="default"&&s!=="custom"&&(i==="habit"?d.setHabitSort("custom"):d.setTaskSort("custom"),m("Switched to Custom order so your drag sticks"));const o=t.target.closest(".drag-handle");o&&t.preventDefault(),$a(),C.list=a,C.card=e,C.fromHandle=!!o,C.startX=t.clientX,C.startY=t.clientY,C.order0=ui(a,i).join("|"),C.timer=setTimeout(()=>{C.timer=null,!(!C.card||!C.card.isConnected)&&(C.dragging=!0,navigator.vibrate&&navigator.vibrate(15),C.card.classList.add("is-dragging"),C.list.classList.add("is-reordering"),document.body.classList.add("is-reordering-body"),m("Drag to reorder, lift to drop"))},o?Ao:xo)},!0),document.addEventListener("pointermove",t=>{if(C.timer&&C.card&&!C.fromHandle&&(Math.abs(t.clientX-C.startX)>vn||Math.abs(t.clientY-C.startY)>vn)){$a(),C.list=null;return}if(!C.dragging||!C.card)return;t.preventDefault();const e=C.card,a=C.list;if(!a)return;const i=t.clientY,n=e.dataset.sortable,s=[...a.querySelectorAll(".item-card[data-sortable]")].filter(r=>r!==e&&r.dataset.sortable===n);let o=!1;for(const r of s){const l=r.getBoundingClientRect();if(i<l.top+l.height/2){a.insertBefore(e,r),o=!0;break}}o||a.appendChild(e)},{passive:!1}),document.addEventListener("pointerup",()=>kn(C.dragging)),document.addEventListener("pointercancel",()=>kn(!1)),document.addEventListener("contextmenu",t=>{(C.dragging||C.card)&&t.preventDefault()}),document.addEventListener("touchmove",t=>{C.dragging&&t.preventDefault()},{passive:!1}),document.addEventListener("click",t=>{C.swallowClick&&(t.stopPropagation(),t.preventDefault())},!0))}function Do(){const t=document.getElementById("lock-time"),e=document.getElementById("auto-lock");t&&t.addEventListener("change",()=>{d.setLockTime(t.value),m(`Lock time set to ${t.value}`),g()}),e&&e.addEventListener("change",()=>{d.setAutoLock(e.checked),m(e.checked?"Auto-lock on":"Auto-lock off"),g()}),document.querySelectorAll("[data-cat-color]").forEach(i=>{i.addEventListener("input",()=>{var s;d.updateCategory(i.dataset.catColor,{color:i.value});const n=(s=i.closest(".cat-manage-card"))==null?void 0:s.querySelector(".cat-swatch");n&&(n.style.background=i.value)})}),document.querySelectorAll("[data-cat-goals]").forEach(i=>{const n=()=>{const s=i.dataset.catGoals,o=i.closest(".cat-manage-card");if(!o)return;const r=re((d.getCategories().find(b=>b.id===s)||{}).goals||""),l=de(re(i.value))!==de(r),u=o.querySelector('[data-action="save-cat-goals"]');u&&(u.textContent=l?"Save goals":"Saved");const h=o.querySelector('[data-action="reset-cat-goals"]');h&&(h.hidden=!l);const v=o.querySelector(".cat-goal-hint");v&&(v.textContent=l?"Unsaved changes — press Save to keep them offline and in backups.":"Saved on this device and included in every backup.")};i.addEventListener("input",()=>{_t.set(i.dataset.catGoals,i.value),n()}),i.addEventListener("change",n)});const a=document.getElementById("backup-file");a&&a.addEventListener("change",()=>{const i=a.files[0];if(!i)return;const n=new FileReader;n.onload=()=>{di(String(n.result||""),i.name),a.value=""},n.onerror=()=>{m("Couldn't read that file."),a.value=""},n.readAsText(i)})}function m(t){const e=document.getElementById("toast");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800))}function Ut(){const t=d.getTheme();document.documentElement.dataset.theme=t;const e=document.querySelector('meta[name="theme-color"]');e&&(e.content=t==="light"?"#f3f1ea":"#0e1116")}function f(t){return String(t||"").split("&").join("&amp;").split("<").join("&lt;").split(">").join("&gt;").split('"').join("&quot;")}function q(){return d.isLocked(y)?(m("This report is locked. Unlock it in Settings."),!0):!1}function Ga(t){return{mode:(t==null?void 0:t.mode)||"forever",until:(t==null?void 0:t.until)||"",weekdays:Array.isArray(t==null?void 0:t.weekdays)?t.weekdays.map(Number):[],monthDays:Array.isArray(t==null?void 0:t.monthDays)?t.monthDays.map(Number):[],yearDays:Array.isArray(t==null?void 0:t.yearDays)?[...t.yearDays]:[],customDates:Array.isArray(t==null?void 0:t.customDates)?[...t.customDates]:[],exceptDates:Array.isArray(t==null?void 0:t.exceptDates)?[...t.exceptDates]:Array.isArray(t==null?void 0:t.exceptions)?[...t.exceptions]:[]}}function Co(t){const e=d.findHabit(t);e&&(T="pin",w={kind:"habit",id:t,title:e.name,pin:e.pin?Ga(e.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:_(y),_customCal:_(y),_yearMonth:"01"})}function Po(t){const e=d.findTask(y,t);if(!e)return;const a=e.sourcePinId?d.findPinnedTask(e.sourcePinId):null;T="pin",w={kind:"task",id:t,title:e.title,pin:a!=null&&a.pin?Ga(a.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:_(y),_customCal:_(y),_yearMonth:"01"}}function Eo(t){const e=d.findPinnedTask(t);e&&(T="pin",w={kind:"template",id:t,title:e.title,pin:e.pin?Ga(e.pin):{mode:"forever",until:"",weekdays:[],monthDays:[],yearDays:[],customDates:[],exceptDates:[]},_exceptCal:_(y),_customCal:_(y),_yearMonth:"01"})}function Lo(t){var u;const e=t.querySelector('input[name="mode"]').value,a=((u=t.querySelector('input[name="until"]'))==null?void 0:u.value)||"",i=[...t.querySelectorAll(".weekday.on")].map(h=>Number(h.dataset.day)),n=[...t.querySelectorAll(".monthday.on")].map(h=>Number(h.dataset.day)),s=w&&w.pin||{},o=Array.isArray(s.yearDays)?s.yearDays:[],r=Array.isArray(s.customDates)?s.customDates:[],l=Array.isArray(s.exceptDates)?s.exceptDates:[];return e==="until"&&!a?(m("Pick an until date"),null):e==="weekly"&&!i.length?(m("Pick at least one weekday"),null):e==="monthly"&&!n.length?(m("Pick at least one day of month"),null):e==="yearly"&&!o.length?(m("Add at least one yearly date"),null):e==="custom"&&!r.length?(m("Pick at least one custom date"),null):{mode:e,until:a,weekdays:i,monthDays:n,yearDays:o,customDates:r,exceptDates:l}}function zt(t,e,a){const i=e instanceof Blob?e:new Blob([e],{type:a||"text/plain;charset=utf-8"}),n=URL.createObjectURL(i),s=document.createElement("a");s.href=n,s.download=t,document.body.appendChild(s),s.click(),setTimeout(()=>{document.body.removeChild(s),URL.revokeObjectURL(n)},500)}function Qt(t){const e=String(t??"");return/[",\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function Ba(t,e){const[a,i]=d.resolveRange(t,e||y);return{range:t,start:a,end:i,rows:d.exportRows(a,i)}}function $n(t,e){const a=t||w&&w.range||"day",{start:i,end:n,rows:s}=Ba(a,e),o=[];o.push(["Second Mind export",`${i} to ${n}`].map(Qt).join(",")),o.push(["Date","Type","Name","Category","Tags","Points","Rating","Earned","ConsciousPts","Status","Note/Description"].map(Qt).join(",")),s.forEach(r=>{r.habits.forEach(l=>{o.push([r.date,"Habit",l.name,l.category,(l.tags||[]).join("|"),l.points,l.rating,l.earned,l.consciousPoints,l.status||(l.rating>0?"done":r.locked?"missed":"pending"),l.description||""].map(Qt).join(","))}),r.tasks.forEach(l=>{o.push([r.date,"Task",l.hasImage?`${l.title} [photo]`:l.title,l.category,(l.tags||[]).join("|"),l.points,l.rating||"",l.earned,"",l.status||(l.done?"done":r.locked?"missed":"pending"),l.description||""].map(Qt).join(","))}),o.push([r.date,"Summary",`Earned ${r.earned}/${r.max} (${r.percent}%)`,"","","","","","",r.locked?"locked":"open",r.note||""].map(Qt).join(","))}),zt(`second-mind-${a}-${i}-to-${n}.csv`,"\uFEFF"+o.join(`
`),"text/csv;charset=utf-8"),m("Excel (CSV) exported")}function wn(t,e){const a=t||w&&w.range||"day",{start:i,end:n,rows:s}=Ba(a,e),o={app:"Second Mind",exportedAt:new Date().toISOString(),range:a,start:i,end:n,days:s};zt(`second-mind-${a}-${i}-to-${n}.json`,JSON.stringify(o,null,2),"application/json"),m("JSON exported")}function Sn(t,e){const a=t||w&&w.range||"day",{start:i,end:n,rows:s}=Ba(a,e),o=s.map(l=>`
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
      `).join(""),r=window.open("","_blank");if(!r){m("Popup blocked — allow popups to export PDF");return}r.document.write(`<!DOCTYPE html><html><head><title>Second Mind ${i} to ${n}</title></head><body style="font-family:sans-serif;padding:24px"><h1>Second Mind — ${i} to ${n}</h1>${o}<script>window.onload=function(){window.print()}<\/script></body></html>`),r.document.close(),m("PDF print view opened")}document.addEventListener("click",t=>{const e=t.target.closest("[data-screen]");if(e){N=e.dataset.screen,g();return}const a=t.target.closest("[data-action]");if(!a)return;const i=a.dataset.action;if(i==="close-modal"){if(T==="image"){T=null,w=null,g();return}(t.target.classList.contains("modal-backdrop")||a.classList.contains("ghost-btn"))&&(T=null,w=null,g());return}if(i==="note-bullets"){pn("bullets");return}if(i==="note-numbered"){pn("numbered");return}if(i==="values-bullets"){fn("bullets");return}if(i==="values-numbered"){fn("numbered");return}if(i==="pick-task-image"){const n=document.getElementById("task-image-input");n?n.click():m("Photo picking needs a browser file picker");return}if(i==="remove-task-image"){w&&(w._image="",g(),m("Photo removed — save to apply"));return}if(i==="view-task-image"){const n=d.findTask(y,a.dataset.id),s=n&&n.image?n.image:w&&(w._image||w.image)||"";if(!s){m("No photo on this task");return}T="image",w={image:s,title:n&&n.title||"Task photo"},g();return}if(i==="prev-day"&&dn(-1),i==="next-day"&&dn(1),i==="open-day-cal"&&(T="day-cal",w=null),i==="pick-day-cal"){T=null,w=null;const n=a.dataset.date;n&&/^\d{4}-\d{2}-\d{2}$/.test(String(n))&&(y=n)}if(i==="reload-app"){window.location.reload();return}if(i==="set-theme"){const n=a.dataset.theme==="light"?"light":"dark";d.setTheme(n),Ut(),m(n==="light"?"Light mode on":"Dark mode on")}if(i==="install-app"){oo();return}if(i==="check-updates"){lo();return}if(i==="apply-update"){li();return}if(i==="backup-now"){no();return}if(i==="trigger-import"){const n=document.getElementById("backup-file");n&&n.click();return}if(i==="choose-folder"){Zs();return}if(i==="grant-folder"){to();return}if(i==="forget-folder"){Ks();return}if(i==="drive-save-id"){const n=document.getElementById("drive-client-id"),s=d.setDriveClientId(n?n.value:"");m(s?"Client ID saved — press Connect to turn sync on":"That does not look like a Client ID"),g();return}if(i==="drive-clear-id"){d.setDriveClientId(""),m("Client ID cleared — sync is off"),g();return}if(i==="drive-connect"){eo();return}if(i==="drive-disconnect"){d.disconnectDrive(),m("Drive sync turned off — your data stays where it is"),g();return}if(i==="drive-enable"){d.resumeDriveSetup(),g();return}if(i==="drive-sync-now"){ao();return}if(i==="restore-backup"){so(a.dataset.name);return}if(i==="goto-settings"&&(N="settings"),i==="open-add-habit"&&(T="habit",w=null),i==="open-add-task"){if(q())return;T="task",w={category:"mentally"}}if(i==="open-add"){if(q())return;T="choose",w={category:"mentally"}}if(i==="toggle-edit"&&(B=!B),i==="toggle-settings-edit"){ct=!ct,g();return}if(i==="toggle-setting-habit"){const n=a.dataset.id;Te.has(n)?Te.delete(n):Te.add(n),g();return}if(i==="toggle-settings-section"){const n=a.dataset.id;Kt.has(n)?Kt.delete(n):Kt.add(n),n==="tutorials"&&!Kt.has("tutorials")&&(Ce=null),g();return}if(i==="open-tutorial"){Ce=Ce===a.dataset.id?null:a.dataset.id,g();return}if(i==="toggle-activity-cat"){const n=a.dataset.id;Pe.has(n)?Pe.delete(n):Pe.add(n),g();return}if(i==="toggle-home-view"){const n=a.dataset.id==="task"?"task":"habit";d.setHomeView(n,d.getHomeView(n)==="full"?"compact":"full"),g();return}if(i==="toggle-home-section"){const n=a.dataset.id==="task"?"task":"habit";d.setSectionCollapsed(n,!d.getSectionCollapsed(n)),g();return}if(i==="toggle-home-card"){const n=a.dataset.id;ae.has(n)?ae.delete(n):ae.add(n),g();return}if(i==="add-goal-item"){const n=a.dataset.id,s=document.getElementById(`goal-item-input-${n}`),o=document.getElementById(`goal-item-date-${n}`),r=d.addGoalItem(n,s?s.value:"",o?o.value:"");r.ok?m("Task added to goal"):m(r.reason||"Could not add a task"),g();return}if(i==="toggle-goal-item"){const{id:n,item:s,done:o}=a.dataset,r=d.setGoalItemDone(n,s,o!=="true");if(!r.ok){m(r.reason||"Could not update the task"),g();return}const l=r.awarded&&r.awarded.length?r.awarded:d.checkGoals(y);l.length?m(`🏅 Reward earned: ${l[0].rewardTitle}!`):r.revoked&&r.revoked.length?m("Badge returned — not earned yet"):r.autoLocked&&m("All tasks done — goal completed and locked 🔒"),g();return}if(i==="toggle-goal-slot"){const{id:n,item:s,slot:o,on:r}=a.dataset,l=d.setGoalItemSlot(n,s,o,r!=="true");if(!l.ok){m(l.reason||"Could not update the day"),g();return}const u=l.awarded||[];u.length?m(`🏅 Reward earned: ${u[0].rewardTitle}!`):l.autoLocked?m("All days ticked — goal completed and locked 🔒"):l.revoked&&l.revoked.length?m("Badge returned — not earned yet"):l.done&&m("Task complete ✓ — every pinned day ticked"),g();return}if(i==="remove-goal-item"){const n=d.findGoal(a.dataset.id),s=n?(n.tasks||[]).find(r=>r.id===a.dataset.item):null;if(s&&!window.confirm(`Remove task "${s.title}" from this goal?`))return;const o=d.removeGoalItem(a.dataset.id,a.dataset.item);m(o.ok?"Task removed from goal":o.reason||"Could not remove"),g();return}if(i==="lock-goal"){const n=d.findGoal(a.dataset.id),s=d.setGoalLocked(a.dataset.id,!0),o=n&&s.ok&&n.tasks.length>0&&!n.tasks.every(r=>d.goalTaskDone(r));s.ok?m(o?"Goal locked and terminated ⛔":"Goal locked 🔒"):m(s.reason||"Could not lock"),g();return}if(i==="unlock-goal"){const n=d.setGoalLocked(a.dataset.id,!1);m(n.ok?"Goal unlocked":n.reason||"Could not unlock"),g();return}if(i==="move-pinned-habit"){const n=d.getPinnedHabits(),s=n.findIndex(r=>r.id===a.dataset.id),o=s+(Number(a.dataset.dir)||0);if(s>=0&&o>=0&&o<n.length){const r=n[s];n[s]=n[o],n[o]=r,d.setPinnedHabitOrder(n.map(l=>l.id))}g();return}if(i==="move-pinned-task"){const n=d.getPinnedTasks(),s=n.findIndex(r=>r.id===a.dataset.id),o=s+(Number(a.dataset.dir)||0);if(s>=0&&o>=0&&o<n.length){const r=n[s];n[s]=n[o],n[o]=r,d.setPinnedTaskOrder(n.map(l=>l.id))}g();return}if(i==="open-habit-activity-date"){y=a.dataset.date,N="today",g();return}if(i==="open-edit-habit"){const n=d.findHabit(a.dataset.id);if(!n)return;T="edit-habit";const s=d.habitUpgradeEntry(n.id,y);w={id:n.id,name:n.name,description:n.description||"",points:d.habitPoints(n.id,y),category:n.category,tags:n.tags||[],consciousPoints:Number(n.consciousPoints)||0,upgradeType:s?s.type:"count",upgradeValue:s?s.value:"",_upgradeDirection:"upgrade",_upgradePanel:!1}}if(i==="open-upgrade-habit"){const n=d.findHabit(a.dataset.id);if(!n)return;T="edit-habit";const s=d.habitUpgradeEntry(n.id,y);w={id:n.id,name:n.name,description:n.description||"",points:d.habitPoints(n.id,y),category:n.category,tags:n.tags||[],consciousPoints:Number(n.consciousPoints)||0,upgradeType:s?s.type:"count",upgradeValue:s?s.value:"",_upgradeDirection:"upgrade",_upgradePanel:!0}}if(i==="open-edit-task"){if(q())return;const n=d.findTask(y,a.dataset.id);if(!n)return;T="edit-task",w={id:n.id,title:n.title,points:n.points,description:n.description,category:n.category,tags:n.tags||[],rating:Number(n.rating)||0,image:n.image||"",_image:void 0}}if(i==="open-edit-pinned-task"){const n=d.findPinnedTask(a.dataset.id);if(!n)return;T="edit-pinned-task",w={id:n.id,title:n.title,points:n.points,description:n.description||"",category:n.category,tags:n.tags||[],rating:0,image:n.image||"",_image:void 0}}if(i==="toggle-badges"&&(je=!je),i==="open-goal"&&(T="goal",w={kind:"habit-streak",targetDays:7,tier:"bronze"}),i==="open-edit-goal"){const n=d.getGoals().find(s=>s.id===a.dataset.id);if(!n)return;T="edit-goal",w={...n}}if(i==="remove-goal"&&(d.removeGoal(a.dataset.id),m("Goal removed")),i==="remove-badge"&&(d.removeBadge(a.dataset.id),m("Badge removed")),i==="rate-habit"){if(q())return;const s=d.habitRating(y,a.dataset.id)===Number(a.dataset.rating)?0:Number(a.dataset.rating);d.setHabitRating(y,a.dataset.id,s)}if(i==="rate-task"){if(q())return;const n=d.findTask(y,a.dataset.id);if(!n)return;const o=(Number(n.rating)||0)===Number(a.dataset.rating)?0:Number(a.dataset.rating);d.setTaskRating(y,a.dataset.id,o)}if(i==="open-export"&&(T="export",w={range:w&&w.range||"day"}),i==="set-export-range"){T="export",w={range:a.dataset.range||"day"},g();return}if(i==="do-export"){const n=a.dataset.format,s=w&&w.range||"day";n==="csv"&&$n(s,y),n==="json"&&wn(s,y),n==="pdf"&&Sn(s,y),T=null,w=null}if(i==="set-histexp-range"){J=["day","week","month","year"].includes(a.dataset.range)?a.dataset.range:"day",g();return}if(i==="histexp-do"){const n=a.dataset.format;let s=y;if(J==="day"||J==="week"){const o=document.getElementById("histexp-date");o&&/^\d{4}-\d{2}-\d{2}$/.test(o.value)&&(s=o.value)}else if(J==="month"){const o=document.getElementById("histexp-month");o&&/^\d{4}-\d{2}$/.test(o.value)&&(s=`${o.value}-15`)}else if(J==="year"){const o=document.getElementById("histexp-year"),r=Number(o&&o.value);Number.isInteger(r)&&r>=2e3&&r<=2100&&(s=`${String(r)}-06-15`)}n==="csv"&&$n(J,s),n==="json"&&wn(J,s),n==="pdf"&&Sn(J,s);return}if(i==="history-cal-nav"){const n=Be||_(y);Be=jt(n,Number(a.dataset.dir)||0),g();return}if(i==="locked-cal-nav"){const n=_e||_(y);_e=jt(n,Number(a.dataset.dir)||0),g();return}if(i==="notes-cal-nav"){const n=ya||_(y);ya=jt(n,Number(a.dataset.dir)||0),g();return}if(i==="show-day-note"){const n=a.dataset.date;if(!d.noteFor(n))return;Rt=n,g();return}if(i==="toggle-locked-day"){const n=a.dataset.date,s=W.indexOf(n);s>=0?W.splice(s,1):W.push(n),g();return}if(i==="lock-selected"){const n=[...W].sort();if(!n.length)return;const s=d.lockDays(n);W=[],m(s===1?`Locked ${s} day`:`Locked ${s} days`),g();return}if(i==="unlock-selected"){const n=[...W].sort();if(!n.length)return;const s=d.unlockDays(n);W=[],m(s===1?`Unlocked ${s} day`:`Unlocked ${s} days`),g();return}if(i==="submit-day"&&(d.submitDay(y),m("Report submitted and locked")),i==="unlock-day"&&(d.unlockDay(a.dataset.date),m("Report unlocked")),i==="toggle-habit"){if(q())return;d.toggleHabit(y,a.dataset.id),g()}if(i==="toggle-task"){if(q())return;d.toggleTask(y,a.dataset.id),g()}if(i==="remove-task"){if(!B||q())return;const n=d.findTask(y,a.dataset.id);if(n&&!window.confirm(`Delete task "${n.title}"? This cannot be undone.`))return;d.removeTask(y,a.dataset.id),g()}if(i==="remove-habit"){const n=d.findHabit(a.dataset.id);if(n&&!window.confirm(`Delete habit "${n.name}"? It will be archived and can be restored from Manage; recorded days keep their history.`))return;d.removeHabit(a.dataset.id),m("Habit deleted"),g()}if(i==="restore-habit"){const n=d.restoreHabit(a.dataset.id);n.ok&&d.setSectionCollapsed("habit",!1),m(n.ok?"Habit restored":n.reason||"Could not restore that habit"),g()}if(i==="toggle-archive"){Mt=!Mt,g();return}if(i==="archive-habit"){const n=d.findHabit(a.dataset.id);if(n&&!window.confirm(`Archive habit "${n.name}"? It leaves the active list but can be restored from Manage.`))return;d.removeHabit(a.dataset.id),Mt=!0,m("Habit archived — restore it from the Archive"),g();return}if(i==="archive-task"){if(q())return;const n=d.archiveTask(y,a.dataset.id);if(!n.ok){m(n.reason||"Could not archive that task");return}Mt=!0,m("Task archived — restore it from the Archive"),g();return}if(i==="restore-task"){const n=d.isLocked(y)?d.todayKey():y,s=d.restoreTask(a.dataset.id,n);s.ok?(d.setSectionCollapsed("task",!1),m(s.from&&s.from!==n?`Task restored to ${n} — forwarded from ${s.from}`:`Task restored to ${n}`)):m(s.reason||"Could not restore that task"),n!==y&&(y=n),g();return}if(i==="delete-archived-task"){if(!B||!window.confirm("Delete this archived task permanently? This cannot be undone."))return;const n=d.deleteArchivedTask(a.dataset.id);m(n.ok?"Task deleted permanently":n.reason||"Could not delete"),g();return}if(i==="delete-archived-habit"){if(!window.confirm("Delete this archived habit permanently? This cannot be undone."))return;const n=d.deleteArchivedHabit(a.dataset.id);m(n.ok?"Habit deleted permanently":n.reason||"Could not delete"),g();return}if(i==="open-pin-habit"&&Co(a.dataset.id),i==="open-replace-habit"){if(q())return;const n=d.findHabit(a.dataset.id);if(!n)return;const s=d.habitReplaceDays(y,n.id);T="replace",w={id:n.id,title:n.name,from:y,info:s};return}if(i==="pick-replace-day"){const n=document.querySelector('.sheet input[name="targetDate"]');n&&(n.value=a.dataset.date),document.querySelectorAll(".replace-day-chip").forEach(s=>{s.classList.toggle("on",s.dataset.date===a.dataset.date)});return}if(i==="undo-replace-habit"){if(q())return;const n=d.undoReplaceHabit(a.dataset.id,a.dataset.from,a.dataset.to);m(n.ok?"Habit is due on this day again":n.reason||"Could not undo that"),g();return}if(i==="open-forward-task"){if(q())return;const n=d.findTask(y,a.dataset.id);if(!n)return;T="forward",w={kind:"task",id:n.id,title:n.title,from:y}}if(i==="open-pin-task"){if(q())return;Po(a.dataset.id)}if(i==="open-pin-template"&&Eo(a.dataset.id),i==="unpin-template"){const n=d.findPinnedTask(a.dataset.id);if(n&&!window.confirm(`Unpin "${n.title}"? This deletes the pinned task and removes it from today and all upcoming days.`))return;d.unpinTaskTemplate(a.dataset.id),m("Task unpinned — removed from today and all upcoming days")}if(i==="pick-date"&&(y=a.dataset.date,tt=0,N="today"),i==="set-chart-range"){nt=["week","month","year"].includes(a.dataset.range)?a.dataset.range:"week",mt=0,g();return}if(i==="set-chart-cat"){ot=a.dataset.cat||"all",g();return}if(i==="week-nav"){tt+=Number(a.dataset.dir)||0,tt>0&&(tt=0),g();return}if(i==="chart-nav"){mt+=Number(a.dataset.dir)||0,mt>0&&(mt=0),g();return}if(i==="add-category"){const n=document.getElementById("new-category"),s=d.addCategory(n?n.value:"");m(s.ok?"Category added":s.reason||"Couldn't add category"),g();return}if(i==="rename-category"){const n=d.getCustomCategories().find(r=>r.id===a.dataset.id),s=window.prompt("Rename category",n?n.label:"");if(s==null)return;const o=d.renameCategory(a.dataset.id,s);m(o.ok?"Category renamed":o.reason||"Couldn't rename"),g();return}if(i==="delete-category"){if(!window.confirm("Delete this category? Its habits and tasks move to Mentally."))return;const n=d.deleteCategory(a.dataset.id);n.ok&&Tt.delete(a.dataset.id),m(n.ok?"Category deleted":n.reason||"Couldn't delete"),g();return}if(i==="rename-tag"){const n=window.prompt("Rename tag everywhere",a.dataset.tag||"");if(n==null)return;const s=d.renameTag(a.dataset.tag,n);m(s.ok?s.merged?"Tags merged":"Tag renamed everywhere":s.reason||"Couldn't rename"),g();return}if(i==="delete-tag"){if(!window.confirm(`Delete tag "#${a.dataset.tag}" from all habits and tasks?`))return;d.deleteTag(a.dataset.tag),m("Tag deleted everywhere"),g();return}if(i==="add-tag"){const n=document.getElementById("tag-habit-pick"),s=document.getElementById("new-tag"),o=d.addTagToHabit(n?n.value:"",s?s.value:"");m(o.ok?"Tag added to habit":o.reason||"Couldn't add tag"),g();return}if(i==="set-points"){const n=document.querySelector('input[name="points"]');n&&(n.value=a.dataset.points),document.querySelectorAll(".chip-row .chip[data-points]").forEach(s=>s.classList.remove("on")),a.classList.add("on");return}if(i==="set-category"){const n=a.closest("form")||a.closest(".sheet"),s=n.querySelector('input[name="category"]');s&&(s.value=a.dataset.category),n.querySelectorAll(".cat-row .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on");return}if(i==="set-rating"){const n=a.closest(".sheet")||a.closest("form")||document,s=n.querySelector('input[name="rating"]');s&&(s.value=a.dataset.rating),n.querySelectorAll(".rating-row .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on");return}if(i==="set-conscious"){const n=a.closest(".sheet")||a.closest("form")||document,s=n.querySelector('input[name="consciousPoints"]');s&&(s.value=a.dataset.conscious),n.querySelectorAll(".conscious-row .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on");return}if(i==="set-upgrade-type"){const n=a.closest(".sheet")||a.closest("form")||document,s=a.dataset.type==="degree"?"degree":"count",o=n.querySelector('input[name="upgradeType"]');o&&(o.value=s),n.querySelectorAll(".upgrade-type-row .chip").forEach(l=>l.classList.remove("on")),a.classList.add("on");const r=n.querySelector('input[name="upgrade"]');r&&(r.type=s==="degree"?"text":"number",r.placeholder=s==="degree"?"e.g. Advanced":"e.g. 20",s==="degree"?(r.removeAttribute("min"),r.removeAttribute("max"),r.removeAttribute("step"),r.removeAttribute("inputmode"),r.maxLength=40):(r.min="1",r.max="9999",r.step="1",r.inputMode="numeric",r.removeAttribute("maxlength")));return}if(i==="toggle-upgrade-panel"){const s=(a.closest(".sheet")||a.closest("form")||document).querySelector(".upgrade-panel");s&&(s.hidden=!s.hidden,a.setAttribute("aria-expanded",s.hidden?"false":"true"));return}if(i==="set-upgrade-direction"){const n=a.closest(".sheet")||a.closest("form")||document,s=a.dataset.direction==="degrade"?"degrade":"upgrade",o=n.querySelector('input[name="upgradeDirection"]');o&&(o.value=s),n.querySelectorAll(".upgrade-dir-row .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on"),Zn(n);return}if(i==="set-goal-kind"){const n=a.closest(".sheet")||document,s=n.querySelector('input[name="kind"]');s&&(s.value=a.dataset.kind),n.querySelectorAll(".goal-kind-row .chip").forEach(h=>h.classList.remove("on")),a.classList.add("on");const o=a.dataset.kind,r=n.querySelector(".goal-target-habit"),l=n.querySelectorAll(".goal-target-task, .goal-target-days"),u=n.querySelector(".goal-attach");r&&(r.style.display=o==="habit-streak"?"":"none"),l.forEach(h=>{h.style.display=o==="task-streak"||o==="perfect-days"?"":"none"}),u&&(u.style.display=o==="task-list"?"":"none"),w&&(w.kind=o);return}if(i==="set-goal-tier"){const n=a.closest(".sheet")||document,s=n.querySelector('input[name="tier"]');s&&(s.value=a.dataset.tier),n.querySelectorAll(".goal-tier-row .chip").forEach(o=>o.classList.remove("on")),a.classList.add("on");return}if(i==="pin-mode"){const n=a.closest("form"),s=a.dataset.mode;n.querySelector('input[name="mode"]').value=s,n.querySelectorAll(".pin-modes .chip").forEach(r=>r.classList.remove("on")),a.classList.add("on");const o=(r,l)=>{const u=n.querySelector(r);u&&(u.style.display=l?"":"none")};o(".pin-until",s==="until"),o(".pin-weekdays",s==="weekly"),o(".pin-monthdays",s==="monthly"),o(".pin-yeardays",s==="yearly"),w&&w.pin&&(w.pin.mode=s);return}if(i==="toggle-weekday"){a.classList.toggle("on");return}if(i==="toggle-monthday"){a.classList.toggle("on");return}if(i==="pin-cal-nav"){if(!w)return;const n=a.dataset.target,s=Number(a.dataset.dir)||0;n==="except"?w._exceptCal=jt(w._exceptCal||_(y),s):w._customCal=jt(w._customCal||_(y),s),g();return}if(i==="toggle-pin-date"){if(!w||!w.pin)return;const n=a.dataset.target,s=a.dataset.date,o=n==="custom"?"customDates":"exceptDates",r=Array.isArray(w.pin[o])?[...w.pin[o]]:[],l=r.indexOf(s);l>=0?r.splice(l,1):(r.push(s),r.length>365&&r.shift()),w.pin[o]=r.sort(),g();return}if(i==="add-year-day"){if(!w||!w.pin)return;const n=a.closest("form")||document,s=n.querySelector("#year-month-select"),o=n.querySelector("#year-day-select");s&&(w._yearMonth=s.value);const r=`${s?s.value:"01"}-${o?o.value:"01"}`,l=Array.isArray(w.pin.yearDays)?[...w.pin.yearDays]:[];l.includes(r)||l.push(r),w.pin.yearDays=l.sort(),g();return}if(i==="remove-year-day"){if(!w||!w.pin)return;const n=a.dataset.date;w.pin.yearDays=(w.pin.yearDays||[]).filter(s=>s!==n),g();return}if(i==="clear-pin"){const n=a.closest("form"),s=n.dataset.kind,o=n.dataset.id;let r=!1;if(s==="habit"&&d.unpinHabit(o),s==="task"){const l=d.findTask(y,o);l!=null&&l.sourcePinId&&(d.unpinTaskTemplate(l.sourcePinId),r=!0)}s==="template"&&(d.unpinTaskTemplate(o),r=!0),T=null,w=null,m(r?"Task unpinned — removed from today and all upcoming days":"Unpinned"),g();return}if(i==="lock-profile"){d.setProfileLocked(!0),m("Profile locked — read only"),g();return}if(i==="unlock-profile"){d.setProfileLocked(!1),m("Profile unlocked"),g();return}if(i==="add-whoami"){const n=document.getElementById("new-whoami"),s=d.addWhoAmI(n?n.value:"");m(s.ok?"Added":s.reason||"Couldn't add"),g();return}if(i==="move-whoami"){d.moveWhoAmI(a.dataset.id,Number(a.dataset.dir)||0),g();return}if(i==="remove-whoami"){d.removeWhoAmI(a.dataset.id),m("Removed"),g();return}if(i==="add-lifearea"){const n=document.getElementById("new-lifearea"),s=d.addLifeArea(n?n.value:"");s.ok?(Ot=s.id,m("Life area added")):m(s.reason||"Couldn't add"),g();return}if(i==="toggle-lifearea"){const n=a.dataset.id;Ot=Ot===n?null:n,g();return}if(i==="move-lifearea"){d.moveLifeArea(a.dataset.id,Number(a.dataset.dir)||0),g();return}if(i==="toggle-cat"){const n=a.dataset.id;Tt.has(n)?Tt.delete(n):Tt.add(n),g();const s=document.querySelector(`[data-action="toggle-cat"][data-id="${CSS.escape(n)}"]`);s&&s.focus({preventScroll:!0});return}if(i==="expand-cats"){d.getCategories().forEach(n=>Tt.add(n.id)),g();return}if(i==="collapse-cats"){Tt.clear(),g();return}if(i==="save-cat-goals"){const n=a.dataset.id,s=document.querySelector(`[data-cat-goals="${CSS.escape(n)}"]`),o=s?s.value:_t.get(n)||"",r=re(o);d.updateCategory(n,{goals:de(r)}),_t.delete(n),m(r.length?`Saved ${r.length} goal${r.length===1?"":"s"} for ${yt(n)}`:`Cleared goals for ${yt(n)}`),g();return}if(i==="reset-cat-goals"){const n=a.dataset.id;_t.delete(n),g();return}if(i==="remove-lifearea"){d.removeLifeArea(a.dataset.id),Ot===a.dataset.id&&(Ot=null),m("Life area removed"),g();return}if(i==="set-pgoal-term"){lt=["short","medium","long"].includes(a.dataset.term)?a.dataset.term:"short",qt=d.profileGoalDurations()[lt][0],g();return}if(i==="set-pgoal-filter"){De=["all","short","medium","long"].includes(a.dataset.filter)?a.dataset.filter:"all",g();return}if(i==="add-pgoal"){const n=document.getElementById("new-pgoal"),s=document.getElementById("new-pgoal-duration"),o=d.addProfileGoal(n?n.value:"",lt,s?s.value:qt);m(o.ok?`Goal added ${Ee(lt)}`:o.reason||"Couldn't add"),g();return}if(i==="remove-pgoal"){d.removeProfileGoal(a.dataset.id),m("Goal removed"),g();return}if(i==="add-idea"){const n=document.getElementById("new-idea"),s=String(n?n.value:"").trim().slice(0,200);if(!s){m("Write an idea first");return}if(d.isProfileLocked()){m("Profile is locked");return}const o=String(d.getProfile().ideas||"").split(`
`).map(r=>r.trim()).filter(Boolean);o.push(`• ${s}`),d.setProfileField("ideas",o.join(`
`)),m("Idea added"),g();return}if(i==="remove-idea"){if(d.isProfileLocked())return;const n=Number(a.dataset.index),s=String(d.getProfile().ideas||"").split(`
`).filter(o=>o.trim());if(!Number.isInteger(n)||n<0||n>=s.length)return;s.splice(n,1),d.setProfileField("ideas",s.join(`
`)),m("Idea removed"),g();return}if(i==="add-quote"){const n=document.getElementById("new-quote"),s=document.getElementById("new-quote-author"),o=d.addQuote(n?n.value:"",s?s.value:"");m(o.ok?"Quote added":o.reason||"Couldn't add"),g();return}if(i==="toggle-quote-fav"){d.toggleQuoteFav(a.dataset.id),g();return}if(i==="remove-quote"){d.removeQuote(a.dataset.id),m("Quote removed"),g();return}if(i==="toggle-quotes"){ee=!ee,g();return}if(i==="go-today"){y=d.todayKey(),tt=0,N="today",g();return}if(i==="select-history-date"){y=a.dataset.date,tt=0,g();return}if(i==="go-history-date"){N="today",tt=0,g();return}if(i==="profile-sec-move"){const n=oi(),s=n.indexOf(a.dataset.id),o=s+(Number(a.dataset.dir)||0);if(s>=0&&o>=0&&o<n.length){const r=n[s];n[s]=n[o],n[o]=r,d.setProfileSectionOrder(n)}g();return}if(i==="profile-sec-toggle-hidden"){d.toggleProfileSectionHidden(a.dataset.id),g();return}if(i==="profile-sec-toggle-collapsed"){d.toggleProfileSectionCollapsed(a.dataset.id),g();return}if(i==="reset-profile-layout"){d.resetProfileLayout(),m("Profile layout reset"),g();return}if(i==="add-profile-section"){const n=document.getElementById("new-profile-section-title"),s=document.getElementById("new-profile-section-type"),o=d.addProfileCustomSection(n?n.value:"",s?s.value:"text");m(o.ok?"Section added":o.reason||"Couldn't add"),g();return}if(i==="remove-profile-section"){if(!window.confirm("Remove this custom section?"))return;d.removeProfileCustomSection(a.dataset.id),m("Section removed"),g();return}if(i==="add-custom-entry"){const n=a.dataset.sec,s=document.getElementById("custom-entry-"+n),o=d.addCustomSectionEntry(n,s?s.value:"");m(o.ok?"Entry added":o.reason||"Couldn't add"),g();return}if(i==="remove-custom-entry"){d.removeCustomSectionEntry(a.dataset.sec,a.dataset.id),g();return}if(i==="add-custom-card"){const n=d.addCustomSectionCard(a.dataset.sec);n.ok||m(n.reason||"Couldn't add"),g();return}if(i==="remove-custom-card"){d.removeCustomSectionCard(a.dataset.sec,a.dataset.id),g();return}if(i==="create-manage-group"){const n=a.dataset.kind==="pinnedTask"?"pinnedTask":"habit",s=document.getElementById("manage-group-name-"+n),o=n==="pinnedTask"?oe:se,r=d.createManageGroup(s?s.value:"",n,[...o]);if(!r.ok){m(r.reason||"Couldn't create group");return}o.clear(),m(r.merged?"Added to existing group":"Group created"),g();return}if(i==="add-to-manage-group"){const n=a.dataset.kind==="pinnedTask"?"pinnedTask":"habit",s=document.getElementById("manage-group-target-"+n),o=n==="pinnedTask"?oe:se,r=d.addToManageGroup(s?s.value:"",[...o]);if(!r.ok){m(r.reason||"Couldn't add to group");return}o.clear(),m("Added to group"),g();return}if(i==="delete-manage-group"){if(!window.confirm("Delete this group? The habits/tasks themselves are not deleted."))return;d.deleteManageGroup(a.dataset.id),m("Group deleted"),g();return}if(i==="remove-from-manage-group"){d.removeFromManageGroup(a.dataset.group,a.dataset.item),g();return}g()});document.addEventListener("submit",t=>{const e=t.target.closest("[data-form]");if(!e)return;t.preventDefault();const a=e.dataset.form;if(a==="habit"||a==="task"||a==="edit-habit"||a==="edit-task"||a==="edit-pinned-task"){const i=new FormData(e),n=String(i.get("title")||""),s=Number(i.get("points")||0),o=String(i.get("category")||"mentally"),r=String(i.get("description")||""),l=String(i.get("tags")||""),u=Math.max(0,Math.min(5,Number(i.get("rating")||0))),h=Math.max(0,Math.min(100,Number(i.get("consciousPoints")||0))),v=i.get("upgradeType")==="degree"?"degree":"count",b=String(i.get("upgrade")||"").trim(),p=b===""?null:v==="degree"?{type:"degree",value:b.slice(0,40)}:{type:"count",value:Math.max(1,Math.min(9999,Math.round(Number(b)||0)))||null},x=i.get("upgradeDirection")==="degrade"?"degrade":"upgrade",S=Math.max(0,Math.min(100,Number(i.get("upgradePointsDelta")||0)||0));if(!n.trim())return;const A=w&&w._image!==void 0?Q(w._image):Q(w&&w.image);if(a==="habit")d.addHabit(n,s,{description:r,category:o,consciousPoints:h,upgrade:p,tags:l,startFrom:y}),d.setSectionCollapsed("habit",!1),m("Habit added");else if(a==="task"){const $=String(i.get("goalTarget")||"");if($){const D=d.addGoalItem($,n);if(!D.ok){m(D.reason||"Could not add the task to the goal");return}const O=d.findGoal($);m(`Added to goal “${O?O.title:n}”`)}else{if(q())return;d.addTask(y,n,s,{description:r,category:o,rating:u,tags:l,image:A}),d.setSectionCollapsed("task",!1),m("Task added")}}else if(a==="edit-habit"){const $={name:n,description:r,category:o,consciousPoints:h,upgrade:p,tags:l};if(S>0){const D=d.habitPoints(e.dataset.id,y);$.points=Math.max(1,Math.min(100,x==="degrade"?D-S:D+S))}d.updateHabit(e.dataset.id,$,y),m(S>0?`Habit updated — points ${x==="degrade"?"decreased":"increased"} to ${$.points}`:"Habit updated")}else if(a==="edit-pinned-task")d.updatePinnedTaskDetails(e.dataset.id,{title:n,description:r,points:s,category:o,tags:l,image:A}),m("Pinned task updated");else{if(q())return;d.updateTask(y,e.dataset.id,{title:n,points:s,description:r,category:o,rating:u,tags:l,image:A}),m("Task updated");const $=String(i.get("goalTarget")||"");if($){const D=d.addGoalItems($,[n]);D.ok&&D.added?m(`Attached to goal “${(d.findGoal($)||{}).title}”`):D.ok?m("Already on that goal’s list"):m(D.reason||"Could not attach to the goal")}}T=null,w=null,g();return}if(a==="pin"){const i=Lo(e);if(!i)return;const n=e.dataset.kind,s=e.dataset.id;n==="habit"&&d.pinHabit(s,i),n==="task"&&d.pinTask(y,s,i),n==="template"&&d.updatePinnedTask(s,i),T=null,w=null,m("Pin saved"),g();return}if(a==="replace"){const i=new FormData(e),n=String(i.get("targetDate")||""),s=e.dataset.id,o=w&&w.from||y,r=d.replaceHabit(o,s,n);if(!r.ok){m(r.reason||"Could not replace that habit day");return}T=null,w=null,m(`Habit moved from ${r.from} to ${r.to}`),g();return}if(a==="goal"||a==="edit-goal"){const i=new FormData(e),n=String(i.get("title")||"").trim(),s=String(i.get("kind")||"habit-streak"),o=String(i.get("tier")||"bronze"),r=String(i.get("rewardTitle")||"").trim(),l=Math.max(1,Math.min(365,Number(i.get("targetDays")||7)));if(!n||!r){m("Goal title and reward title are required");return}let u="";if(s==="habit-streak"&&(u=String(i.get("habitTarget")||"")),s==="task-streak"&&(u=String(i.get("taskTarget")||"")),(s==="habit-streak"||s==="task-streak")&&!u){m(s==="habit-streak"?"Pick a habit":"Pin a task first, then pick it");return}if(a==="goal"){const v=d.addGoal({title:n,kind:s,targetId:u,targetDays:l,tier:o,rewardTitle:r});if(s==="task-list"){const b=Array.from(e.querySelectorAll('input[name="attachTask"]:checked')).map(x=>x.value),p=d.addGoalItems(v.id,b);m(p.added?`Goal added with ${p.added} task(s)`:"Goal added")}else m("Goal added")}else if(d.updateGoal(e.dataset.id,{title:n,kind:s,targetId:u,targetDays:l,tier:o,rewardTitle:r}),s==="task-list"){const v=Array.from(e.querySelectorAll('input[name="attachTask"]:checked')).map(p=>p.value),b=d.addGoalItems(e.dataset.id,v);m(b.added?`Goal updated — ${b.added} task(s) attached`:"Goal updated")}else m("Goal updated");const h=d.checkGoals(y);h.length&&m(`🏅 Reward earned: ${h[0].rewardTitle}!`),T=null,w=null,g()}});document.addEventListener("change",t=>{if(t.target&&t.target.matches&&t.target.matches("[data-manage-select]")){const a=t.target.dataset.manageSelect==="pinnedTask"?oe:se;t.target.checked?a.add(t.target.dataset.id):a.delete(t.target.dataset.id);const i=document.querySelector('[data-manage-count="'+t.target.dataset.manageSelect+'"]');i&&(i.textContent=String(a.size));return}if(t.target&&t.target.matches&&t.target.matches("[data-goal-sort]")){d.setGoalSortMode(t.target.dataset.goalSort,t.target.value),g();return}const e=t.target.closest(".sort-select");if(e){const a=e.dataset.sortKind;a==="habit"&&d.setHabitSort(e.value),a==="task"&&d.setTaskSort(e.value),g()}if(t.target&&t.target.id==="show-conscious"&&(d.setShowConscious(t.target.checked),m(t.target.checked?"Conscious points on":"Conscious points hidden"),g()),t.target&&t.target.id==="week-start"&&(d.setWeekStart(Number(t.target.value)),m("Week starts on "+t.target.selectedOptions[0].textContent),g()),t.target&&t.target.id==="new-pgoal-duration"){qt=t.target.value;return}if(t.target&&t.target.id==="year-month-select"&&w&&(w._yearMonth=t.target.value),t.target&&t.target.id==="task-image-input"){const a=t.target.files&&t.target.files[0];if(!a)return;if(!String(a.type||"").startsWith("image/")){m("Please pick an image file"),t.target.value="";return}m("Processing photo…"),ks(a).then(i=>{if(t.target.value="",!i){m("Photo too large or unreadable — try a smaller one");return}w&&(w._image=i,g(),m("Photo attached — save to apply"))})}});function Mo(){const t=window.visualViewport;if(!t)return;const e=document.documentElement,a=()=>{e.style.setProperty("--vvh",`${Math.max(0,Math.round(t.height))}px`);const i=window.innerHeight-t.height>120;e.classList.toggle("vk-open",i)};t.addEventListener("resize",a),t.addEventListener("scroll",a),a()}Mo();if("serviceWorker"in navigator){window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});let t=!1;try{const e=Number(sessionStorage.getItem("dr-reload-at")||0);Date.now()-e<8e3&&(t=!0)}catch{}navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!t){t=!0;try{sessionStorage.setItem("dr-reload-at",String(Date.now()))}catch{}window.location.reload()}})}function No(){const t=document.getElementById("boot-error");t&&(t.style.display="none")}No();Ut();g();d.initFolderSync().then(t=>{if(t)return t.replaced&&(Ut(),m(t.status==="granted"?"Data loaded from your data folder":"Data restored from this device")),t.corrupt&&m("The data file was unreadable — a copy was saved aside, the newest good copy is in use"),Vt(),(N==="settings"||t.replaced||t.corrupt)&&g(),d.initDriveSync().then(e=>{e&&(e.replaced?(Ut(),m("Google Drive had newer data — it has been loaded"),g()):N==="settings"&&g())})}).catch(()=>{});window.addEventListener("pagehide",()=>{d.flushFolderWrite().catch(()=>{}),d.flushDriveWrite().catch(()=>{})});document.addEventListener("visibilitychange",()=>{document.hidden&&(d.flushFolderWrite().catch(()=>{}),d.flushDriveWrite().catch(()=>{}))});setInterval(()=>{!document.hidden&&ja()&&g()},6e4);document.addEventListener("visibilitychange",()=>{!document.hidden&&ja()&&g()});
