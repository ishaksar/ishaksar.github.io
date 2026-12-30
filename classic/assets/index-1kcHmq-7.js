const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jszip-Hf1ulTvX.js","assets/rolldown-runtime-BCiCTKAo.js","assets/pdf-wmIov5Jj.js","assets/mammoth-DOOkmFxJ.js","assets/html-to-image-DcdQK4_X.js"])))=>i.map(i=>d[i]);
import{o as e,t}from"./rolldown-runtime-BCiCTKAo.js";import{a as n,c as r,i,n as a,o,r as s,s as c,t as l}from"./lit-BMqGZ28D.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=new class{constructor(){this.ctx=null,this.ambientSource=null,this.ambientGain=null,this.noiseBuffers=new Map,this.isMuted=!1,this.currentNoiseType=`none`}get isMutedState(){return this.isMuted}toggleMute(){return this.isMuted=!this.isMuted,this.isMuted&&this.stopAmbientNoise(),window.dispatchEvent(new CustomEvent(`speeedy:sound-mute-change`,{detail:{muted:this.isMuted}})),this.isMuted}getContext(){if(typeof window>`u`)return null;if(this.ctx?.state===`closed`&&(this.ctx=null),this.ctx)return this.ctx;try{return this.ctx=new(window.AudioContext||window.webkitAudioContext),this.ctx}catch{return null}}initOnInteraction(){if(typeof window>`u`)return;let e=()=>{if(this.ctx&&this.ctx.state!==`closed`){let e=this.ctx.state;(e===`suspended`||e===`interrupted`)&&this.ctx.resume().catch(()=>this.resetCtx())}};document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&e()}),window.addEventListener(`pageshow`,e),window.addEventListener(`focus`,e),e()}resetCtx(){if(this.ctx&&this.ctx.state!==`closed`)try{this.ctx.close()}catch{}this.ctx=null}ensureResumed(e){let t=this.getContext();if(!t)return;let n=t.state;n===`suspended`||n===`interrupted`?t.resume().then(e).catch(()=>this.resetCtx()):e()}playTick(e=`tick`,t=1){if(this.isMuted)return;let n=this.getContext();n&&this.ensureResumed(()=>{try{let r=n.currentTime,i=n.createOscillator(),a=n.createGain();i.connect(a),a.connect(n.destination);let o=(e===`sentence`?660:e===`comma`?780:880)*t;i.type=`sine`,i.frequency.setValueAtTime(o,r);let s=e===`sentence`?.015:e===`comma`?.01:.008,c=e===`sentence`?.04:e===`comma`?.03:.035;a.gain.setValueAtTime(c,r),a.gain.exponentialRampToValueAtTime(.001,r+s),i.start(r),i.stop(r+s)}catch{}})}playHover(){if(this.isMuted)return;let e=this.getContext();e&&this.ensureResumed(()=>{try{let t=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type=`sine`,n.frequency.setValueAtTime(1200,t),r.gain.setValueAtTime(.02,t),r.gain.exponentialRampToValueAtTime(.001,t+.015),n.start(t),n.stop(t+.015)}catch{}})}playClick(){if(this.isMuted)return;let e=this.getContext();e&&this.ensureResumed(()=>{try{let t=e.currentTime;[880,1100].forEach((n,r)=>{let i=t+r*.01,a=e.createOscillator(),o=e.createGain();a.connect(o),o.connect(e.destination),a.type=`sine`,a.frequency.setValueAtTime(n,i),o.gain.setValueAtTime(.025,i),o.gain.exponentialRampToValueAtTime(.001,i+.012),a.start(i),a.stop(i+.012)})}catch{}})}playOpen(){if(this.isMuted)return;let e=this.getContext();e&&this.ensureResumed(()=>{try{let t=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type=`sine`,n.frequency.setValueAtTime(440,t),n.frequency.exponentialRampToValueAtTime(660,t+.04),r.gain.setValueAtTime(.055,t),r.gain.exponentialRampToValueAtTime(.001,t+.06),n.start(t),n.stop(t+.06)}catch{}})}playClose(){if(this.isMuted)return;let e=this.getContext();e&&this.ensureResumed(()=>{try{let t=e.currentTime,n=e.createOscillator(),r=e.createGain();n.connect(r),r.connect(e.destination),n.type=`sine`,n.frequency.setValueAtTime(660,t),n.frequency.exponentialRampToValueAtTime(440,t+.04),r.gain.setValueAtTime(.055,t),r.gain.exponentialRampToValueAtTime(.001,t+.06),n.start(t),n.stop(t+.06)}catch{}})}async getNoiseBuffer(e){let t=this.getContext();if(!t)return null;if(this.noiseBuffers.has(e))return this.noiseBuffers.get(e)??null;let n=t.sampleRate*10,r=t.createBuffer(1,n,t.sampleRate),i=r.getChannelData(0);if(e===`white`)for(let e=0;e<n;e++)i[e]=Math.random()*2-1;else if(e===`pink`){let e=0,t=0,r=0,a=0,o=0,s=0,c=0;for(let l=0;l<n;l++){let n=Math.random()*2-1;e=.99886*e+n*.0555179,t=.99332*t+n*.0750759,r=.969*r+n*.153852,a=.8665*a+n*.3104856,o=.55*o+n*.5329522,s=-.7616*s-n*.016898,i[l]=e+t+r+a+o+s+c+n*.5362,i[l]*=.13,c=n*.115926}}else if(e===`brown`){let e=0;for(let t=0;t<n;t++){let n=Math.random()*2-1;i[t]=(e+.02*n)/1.02,e=i[t],i[t]*=5.5}}let a=t.sampleRate*.5;for(let e=0;e<a;e++){let t=e/a;i[e]=i[e]*t+i[n-a+e]*(1-t)}return this.noiseBuffers.set(e,r),r}setAmbientNoise(e,t){if(this.isMuted||e===`none`){this.stopAmbientNoise(),this.currentNoiseType=`none`;return}let n=this.getContext();if(n){if(this.currentNoiseType===e&&this.ambientGain){let e=n.currentTime;this.ambientGain.gain.linearRampToValueAtTime(this.ambientGain.gain.value,e),this.ambientGain.gain.linearRampToValueAtTime(t*.05,e+.05)}else this.ensureResumed(async()=>{let r=await this.getNoiseBuffer(e);if(!r)return;this.currentNoiseType=e;let i=n.currentTime,a=this.ambientSource,o=this.ambientGain,s=n.createBufferSource(),c=n.createGain();s.buffer=r,s.loop=!0,s.connect(c),c.connect(n.destination),c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(t*.05,i+.8),s.start(i),a&&o&&(o.gain.linearRampToValueAtTime(o.gain.value,i),o.gain.linearRampToValueAtTime(0,i+.8),a.stop(i+.8)),this.ambientSource=s,this.ambientGain=c})}}playChime(e){if(this.isMuted)return;let t=this.getContext();t&&this.ensureResumed(()=>{try{let n=t.currentTime;(e===`focus`?[523.25,659.25,783.99]:e===`longbreak`?[261.63,392,523.25]:[783.99,659.25,523.25]).forEach((e,r)=>{let i=n+r*.18,a=t.createOscillator(),o=t.createGain();a.connect(o),o.connect(t.destination),a.type=`sine`,a.frequency.setValueAtTime(e,i),o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.08,i+.03),o.gain.exponentialRampToValueAtTime(.001,i+.35),a.start(i),a.stop(i+.36)})}catch{}})}stopAmbientNoise(){if(this.ambientSource&&this.ambientGain){let e=this.getContext();if(e){let t=e.currentTime;this.ambientGain.gain.linearRampToValueAtTime(0,t+.5),this.ambientSource.stop(t+.5)}else this.ambientSource.stop();this.ambientSource=null,this.ambientGain=null}}},d=(e,t)=>t.some(t=>e instanceof t),f,p;function m(){return f||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function h(){return p||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}var g=new WeakMap,_=new WeakMap,v=new WeakMap;function y(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(w(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return v.set(t,e),t}function b(e){if(g.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});g.set(e,t)}var x={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return g.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return w(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function S(e){x=e(x)}function C(e){return h().includes(e)?function(...t){return e.apply(te(this),t),w(this.request)}:function(...t){return w(e.apply(te(this),t))}}function ee(e){return typeof e==`function`?C(e):(e instanceof IDBTransaction&&b(e),d(e,m())?new Proxy(e,x):e)}function w(e){if(e instanceof IDBRequest)return y(e);if(_.has(e))return _.get(e);let t=ee(e);return t!==e&&(_.set(e,t),v.set(t,e)),t}var te=e=>v.get(e);function ne(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=w(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(w(o.result),e.oldVersion,e.newVersion,w(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}var re=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],ie=[`put`,`add`,`delete`,`clear`],ae=new Map;function oe(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(ae.get(t))return ae.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=ie.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||re.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return ae.set(t,a),a}S(e=>({...e,get:(t,n,r)=>oe(t,n)||e.get(t,n,r),has:(t,n)=>!!oe(t,n)||e.has(t,n)}));var se=[`continue`,`continuePrimaryKey`,`advance`],ce={},le=new WeakMap,ue=new WeakMap,de={get(e,t){if(!se.includes(t))return e[t];let n=ce[t];return n||=ce[t]=function(...e){le.set(this,ue.get(this)[t](...e))},n}};async function*fe(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,de);for(ue.set(n,t),v.set(n,te(t));t;)yield n,t=await(le.get(n)||t.continue()),le.delete(n)}function pe(e,t){return t===Symbol.asyncIterator&&d(e,[IDBIndex,IDBObjectStore,IDBCursor])||t===`iterate`&&d(e,[IDBIndex,IDBObjectStore])}S(e=>({...e,get(t,n,r){return pe(t,n)?fe:e.get(t,n,r)},has(t,n){return pe(t,n)||e.has(t,n)}}));function me(){return typeof window>`u`?80:window.innerWidth<768?48:80}function he(){return typeof window>`u`?-10:window.innerWidth<768?-20:-10}var ge={wpm:300,fontSize:me(),fontFamily:`JetBrains Mono`,highlightColor:`#e63946`,letterSpacing:0,focusPosition:`center`,pivotOffset:he(),sentencePauseMultiplier:2,showProgress:!0,focusModeEnabled:!1,theme:`system`,chunkSize:1,bionicMode:!1,smartSpeed:!1,speedRampEnabled:!1,speedRampTarget:500,dyslexiaMode:!1,peripheralContext:!0,peripheralContextCount:1,showOrpGuides:!0,hidePunctuationInDisplay:!1,paragraphPauseMultiplier:1.8,contextPauseOnClose:!0,colorizeQuotes:!0,colorizeParens:!0,commaAsPause:!1,rewindStep:5,bionicFocusPosition:`balanced`,countdownEnabled:!1,clickSoundEnabled:!0,clickSoundPitch:1,ambientNoise:`none`,ambientVolume:.5,irlenMode:`none`,irlenOpacity:.18,fontWeight:400,pauseView:`focus`,quoteHighlightColor:`#a8dadc`,parenHighlightColor:`#457b9d`,pomodoroReadMinutes:25,pomodoroBreakMinutes:5,pomodoroLongBreakMinutes:20,pomodoroSessionsBeforeLongBreak:4,removeCitations:!1,tickerMode:!1},_e=[`📚`,`🦉`,`🐉`,`🌙`,`⚡`,`🎯`,`🧠`,`🦔`,`🔮`,`🌸`,`🍀`,`🦋`,`🔥`,`❄️`,`🎭`],ve=`speeedy-db`,ye=2,be=`profile`,xe=`user-profile`,T=`documents`,Se=20,Ce=null;async function we(){return Ce||(Ce=await ne(ve,ye,{upgrade(e,t){try{e.objectStoreNames.contains(be)||e.createObjectStore(be),t<2&&!e.objectStoreNames.contains(T)&&e.createObjectStore(T,{keyPath:`id`})}catch(e){console.error(`[speeedy] IndexedDB upgrade failed:`,e)}},blocked(){console.warn(`[speeedy] Database upgrade blocked by another tab.`)},blocking(){Ce?.close(),Ce=null}}),Ce)}function Te(){return{id:crypto.randomUUID(),displayName:`Reader`,avatarEmoji:`📚`,avatarImage:null,createdAt:new Date().toISOString(),goals:{type:`words`,target:1e4},totalWordsRead:0,totalTimeMs:0,currentStreak:0,bestStreak:0,lastReadDate:null,sessions:[],settings:{...ge,fontSize:me()},baselineWpm:null,baselineComprehension:null,onboardingSeen:!1}}async function Ee(){let e=await we(),t=await e.get(be,xe);if(t)return t;let n=Te();return await e.put(be,n,xe),n}async function E(e){await(await we()).put(be,e,xe)}function De(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&t.id.length>0&&typeof t.title==`string`&&typeof t.text==`string`&&typeof t.savedAt==`string`&&typeof t.wordCount==`number`}async function Oe(e){try{let t=e.transaction(T,`readwrite`),n=await t.store.openCursor();for(;n;)De(n.value)||await n.delete(),n=await n.continue();await t.done}catch(e){console.error(`[speeedy] Failed to repair document library:`,e)}}async function ke(e){await Oe(e);let t=await e.getAll(T);return(Array.isArray(t)?t:[]).filter(De).sort((e,t)=>t.savedAt.localeCompare(e.savedAt))}async function Ae(){try{return await ke(await we())}catch(e){return console.error(`[speeedy] Failed to load saved documents:`,e),[]}}async function je(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e));return Array.from(new Uint8Array(t)).map(e=>e.toString(16).padStart(2,`0`)).join(``)}async function Me(e){let t=await we(),n=await je(e.text),r=await ke(t);for(let e of r)if((e.contentHash??await je(e.text))===n){let n={...e,savedAt:new Date().toISOString()};return await t.put(T,n),n}let i={...e,id:crypto.randomUUID(),savedAt:new Date().toISOString(),contentHash:n};return await t.put(T,i),await Fe(t),i}async function Ne(e,t,n){let r=await we(),i=await r.get(T,e);i&&await r.put(T,{...i,resumeWordIndex:t,completionPercent:n})}async function Pe(e){await(await we()).delete(T,e)}async function Fe(e){let t=await ke(e);if(t.length>Se){let n=t.slice(Se);for(let t of n)await e.delete(T,t.id)}}function Ie(e){return e.trim().split(/\s+/).filter(e=>e.length>0).length}function D(e){if(!e.trim())return 0;if(typeof Intl<`u`&&`Segmenter`in Intl)try{let t=new Intl.Segmenter(void 0,{granularity:`word`});if(typeof t.segment!=`function`)return Ie(e);let n=0;for(let r of t.segment(e))r.isWordLike&&n++;return n}catch{return Ie(e)}return Ie(e)}function Le(e,t){if(e<=0||t<=0)return`0`;let n=e/t*60*1.3/60;return n<1?`<1 min`:`${Math.ceil(n)} min`}function Re(e){if(!e)return``;let t=new DOMParser().parseFromString(e,`text/html`).body,n=``;function r(e){if(e.nodeType===Node.TEXT_NODE)n+=e.textContent;else if(e.nodeType===Node.ELEMENT_NODE){let t=e,i=t.tagName.toUpperCase(),a=/^(P|DIV|H1|H2|H3|H4|H5|H6|LI|BLOCKQUOTE|SECTION|ARTICLE|HEADER|FOOTER)$/.test(i);a&&n&&!n.endsWith(`

`)&&(n+=n.endsWith(`
`)?`
`:`

`),i===`BR`&&(n+=`
`);for(let e of Array.from(t.childNodes))r(e);a&&!n.endsWith(`

`)&&(n+=`

`)}}return r(t),n.trim()}function ze(e){return e.replace(/\[\s*\d[\d,;\s\u2013-]*\]/g,``).replace(/\(\s*[A-Z][A-Za-z''\u2019.&\s]+(?:et\s+al\.?)?,?\s*\d{4}[a-z]?(?:\s*[;,]\s*[A-Z][A-Za-z''\u2019.&\s]+(?:et\s+al\.?)?,?\s*\d{4}[a-z]?)*\s*\)/g,``).replace(/ {2,}/g,` `).trim()}var Be=`modulepreload`,Ve=function(e){return`/classic/`+e},He={},Ue=function(e){return e.pathname.endsWith(`.css`)},We=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Ge=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ve(t,n);let r=s(t),i=Ue(r);return We(He,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Be,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function Ke(){let t=await Ge(()=>import(`./jszip-Hf1ulTvX.js`).then(t=>e(t.t(),1)),__vite__mapDeps([0,1])),n=t.default??t.t??t;if(typeof n?.loadAsync!=`function`)throw Error(`Could not load the file parser. Please refresh the page and try again.`);return n}function qe(e,t){let n=e.getElementsByTagNameNS(`*`,t);return n.length>0?Array.from(n):Array.from(e.getElementsByTagName(t))}function Je(e){let t=e.split(`/`),n=[];for(let e of t)e!==`.`&&e&&(e===`..`?n.pop():n.push(e));return n.join(`/`)}function Ye(e){let t=e.indexOf(`#`);return t>=0?e.slice(0,t):e}function Xe(e,t){let n=new Set,r=e=>{e&&(n.add(e),n.add(Je(e)))};r(t);try{r(decodeURIComponent(t))}catch{}for(let t of n){let n=e.file(t);if(n)return n}let i=Je(t).toLowerCase(),a=null;return e.forEach((e,t)=>{a||Je(e).toLowerCase()===i&&(a=t)}),a}async function Ze(e){let t=e.name.split(`.`).pop()?.toLowerCase();if(t===`pdf`)return $e(e);if(t===`docx`)return et(e);if(t===`doc`)return tt(e);if(t===`txt`||t===`md`)return Qe(e);if(t===`rtf`)return nt(e);if(t===`html`||t===`htm`)return rt(e);if(t===`csv`)return at(e);if(t===`odt`)return ot(e);if(t===`epub`||t===`zip`)try{return await st(e)}catch(e){throw t===`zip`?Error(`Unsupported ZIP content. Only EPUB books in ZIP format are supported.`):e}try{let t=await e.text();if(t.trim().length>0)return{title:e.name.replace(/\.[^.]+$/,``),text:O(t),wordCount:D(t)}}catch{}throw Error(`Unsupported file type: .${t??`unknown`}. Supported formats: PDF, DOCX, DOC, TXT, MD, EPUB, RTF, HTML, ODT, CSV.`)}async function Qe(e){let t=await e.text();return{title:e.name.replace(/\.[^.]+$/,``),text:O(t),wordCount:D(t)}}async function $e(e){let{getDocument:t,GlobalWorkerOptions:n}=await Ge(async()=>{let{getDocument:e,GlobalWorkerOptions:t}=await import(`./pdf-wmIov5Jj.js`).then(e=>e.n);return{getDocument:e,GlobalWorkerOptions:t}},__vite__mapDeps([2,1]));n.workerSrc=(await Ge(()=>import(`./pdf-wmIov5Jj.js`).then(e=>e.t),__vite__mapDeps([2,1]))).default;let r=await t({data:await e.arrayBuffer()}).promise,i=[];for(let e=1;e<=r.numPages;e++){let t=await(await r.getPage(e)).getTextContent(),n=null,a=null,o=[],s=[];for(let e of t.items){if(!(`str`in e))continue;let t=e.str;if(!t)continue;let r=e.transform,i=r?.[4]??0,c=r?.[5]??0,l=r?.[0]??12;if(n!==null&&Math.abs(c-n)>l*.5)o.length>0&&(s.push(o.join(``)),o.length=0);else if(a!==null&&i-a>l*.3&&o.length>0){let e=o[o.length-1];e&&!e.endsWith(` `)&&o.push(` `)}o.push(t),n=c,a=i+t.length*l*.5}o.length>0&&s.push(o.join(``)),i.push(s.join(`
`))}let a=O(i.join(`

`));return{title:e.name.replace(/\.pdf$/i,``),text:a,wordCount:D(a)}}async function et(t){let n=await Ge(()=>import(`./mammoth-DOOkmFxJ.js`).then(t=>e(t.t(),1)),__vite__mapDeps([3,1,0])),r=await t.arrayBuffer(),i=O((await n.extractRawText({arrayBuffer:r})).value);return{title:t.name.replace(/\.docx$/i,``),text:i,wordCount:D(i)}}async function tt(t){try{let n=await Ge(()=>import(`./mammoth-DOOkmFxJ.js`).then(t=>e(t.t(),1)),__vite__mapDeps([3,1,0])),r=await t.arrayBuffer(),i=await n.extractRawText({arrayBuffer:r});if(i.value.trim().length>0){let e=O(i.value);return{title:t.name.replace(/\.doc$/i,``),text:e,wordCount:D(e)}}}catch{}let n=await t.arrayBuffer(),r=new Uint8Array(n),i=[];for(let e=0;e<r.length;e++){let t=r[e];t>=32&&t<127?i.push(String.fromCharCode(t)):(t===10||t===13)&&i.push(`
`)}let a=O(i.join(``).replace(/[^\x20-\x7e\n]{3,}/g,` `));if(a.trim().length<50)throw Error(`Could not extract text from this .doc file. Try saving it as .docx or .txt first.`);return{title:t.name.replace(/\.doc$/i,``),text:a,wordCount:D(a)}}async function nt(e){let t=(await e.text()).replace(/\{[^{}]*\}/g,` `).replace(/\\[a-z]+\d*\s?/gi,``).replace(/\\\*/g,``).replace(/[{}\\]/g,``).replace(/\r\n|\r/g,`
`);if(t=O(t),t.trim().length<10)throw Error(`Could not extract text from this RTF file. Try saving it as .txt or .docx.`);return{title:e.name.replace(/\.rtf$/i,``),text:t,wordCount:D(t)}}async function rt(e){let t=await e.text(),n=O(Re(t));return{title:t.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim()??e.name.replace(/\.html?$/i,``),text:n,wordCount:D(n)}}function it(e){let t=[],n=``,r=!1;for(let i=0;i<e.length;i++){let a=e[i];a===`"`?r&&e[i+1]===`"`?(n+=`"`,i++):r=!r:a===`,`&&!r?(t.push(n.trim()),n=``):n+=a}return t.push(n.trim()),t}async function at(e){let t=O((await e.text()).split(/\r?\n/).map(e=>it(e).filter(Boolean).join(` `)).filter(Boolean).join(`
`));return{title:e.name.replace(/\.csv$/i,``),text:t,wordCount:D(t)}}async function ot(e){let t=await Ke(),n;try{n=await t.loadAsync(await e.arrayBuffer())}catch{throw Error(`Could not open ODT file as a valid archive.`)}let r=n.file(`content.xml`);if(!r)throw Error(`Invalid ODT: content.xml not found.`);let i=O(Re(await r.async(`string`)));return{title:e.name.replace(/\.odt$/i,``),text:i,wordCount:D(i)}}async function st(e){let t=await Ke(),n;try{n=await t.loadAsync(await e.arrayBuffer())}catch{throw Error(`Could not open file as a valid archive.`)}let r=await ct(n);if(!r)throw Error(`Invalid EPUB: No content manifest (OPF) found.`);let i=await r.async(`string`),a=new DOMParser().parseFromString(i,`text/xml`),o=ut(a),s=lt(a),c=r.name.includes(`/`)?r.name.substring(0,r.name.lastIndexOf(`/`)+1):``,l=[];for(let e of o){let t=Ye(s[e]);if(!t)continue;let r=c+t,i=Xe(n,r)??Xe(n,t);if(!i)continue;let a=await i.async(`string`);l.push(Re(a))}if(l.length===0)throw Error(`EPUB appears to be empty or encrypted (DRM protected).`);let u=O(l.join(`

`));return{title:dt(a)??e.name.replace(/\.(epub|zip)$/i,``),text:u,wordCount:D(u)}}async function ct(e){let t=Xe(e,`META-INF/container.xml`);if(!t)return null;let n=await t.async(`string`),r=new DOMParser().parseFromString(n,`text/xml`),i=(r.querySelector(`rootfile`)??qe(r,`rootfile`)[0]??null)?.getAttribute(`full-path`);return i?Xe(e,i):null}function lt(e){let t={};for(let n of qe(e,`item`)){let e=n.getAttribute(`id`),r=n.getAttribute(`href`);e&&r&&(t[e]=r)}return t}function ut(e){let t=[];for(let n of qe(e,`itemref`)){let e=n.getAttribute(`idref`);e&&t.push(e)}return t}function dt(e){let t=qe(e,`title`);return(t.find(e=>e.namespaceURI===`http://purl.org/dc/elements/1.1/`)??t[0])?.textContent?.trim()??null}function O(e){return e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).replace(/\n{3,}/g,`

`).replace(/[ \t]{2,}/g,` `).trim()}function ft(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function pt(e){return e.split(` `).map(e=>{let t=e.replace(/[^\p{L}\p{N}]/gu,``);if(t.length===0)return ft(e);let n=(e.match(/^[^\p{L}\p{N}]*/u)?.[0]??``).length+Math.max(1,Math.ceil(t.length*.4));return`<b>${ft(e.slice(0,n))}</b>${ft(e.slice(n))}`}).join(` `)}function mt(e,t=`Untitled`){let n=O(e);return{title:t,text:n,wordCount:D(n)}}var ht=typeof window<`u`?window.matchMedia(`(prefers-color-scheme: dark)`):null,gt=null;function _t(){return ht?ht.matches?`dark`:`light`:`dark`}var vt=[{name:`system`,label:`💻  System`,daisyTheme:`dark`},{name:`dark`,label:`🌙  Dark`,daisyTheme:`dark`},{name:`light`,label:`☀️  Light`,daisyTheme:`light`}];function yt(e){if(e===`system`){let e=_t();document.documentElement.setAttribute(`data-theme`,e),ht&&!gt&&(gt=()=>yt(`system`),ht.addEventListener(`change`,gt));return}gt&&ht&&(ht.removeEventListener(`change`,gt),gt=null);let t=vt.find(t=>t.name===e)??vt[0];document.documentElement.setAttribute(`data-theme`,t.daisyTheme)}function bt(e){return e===`system`?_t():e}var xt=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],St=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],Ct=[[`path`,{d:`M12 7v14`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`}]],wt=[[`path`,{d:`M12 20v-9`}],[`path`,{d:`M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z`}],[`path`,{d:`M14.12 3.88 16 2`}],[`path`,{d:`M21 21a4 4 0 0 0-3.81-4`}],[`path`,{d:`M21 5a4 4 0 0 1-3.55 3.97`}],[`path`,{d:`M22 13h-4`}],[`path`,{d:`M3 21a4 4 0 0 1 3.81-4`}],[`path`,{d:`M3 5a4 4 0 0 0 3.55 3.97`}],[`path`,{d:`M6 13H2`}],[`path`,{d:`m8 2 1.88 1.88`}],[`path`,{d:`M9 7.13V6a3 3 0 1 1 6 0v1.13`}]],Tt=[[`path`,{d:`M20 6 9 17l-5-5`}]],Et=[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`}]],Dt=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],Ot=[[`path`,{d:`M10 2v2`}],[`path`,{d:`M14 2v2`}],[`path`,{d:`M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1`}],[`path`,{d:`M6 2v2`}]],kt=[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`}]],At=[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`}]],jt=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],Mt=[[`path`,{d:`M15 3h6v6`}],[`path`,{d:`M10 14 21 3`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}]],Nt=[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`}]],Pt=[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`}]],Ft=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]],It=[[`path`,{d:`M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71`}],[`path`,{d:`M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71`}]],Lt=[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`}]],Rt=[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`}]],zt=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],Bt=[[`path`,{d:`M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`}],[`path`,{d:`M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09`}],[`path`,{d:`M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z`}],[`path`,{d:`M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05`}]],Vt=[[`circle`,{cx:`18`,cy:`5`,r:`3`}],[`circle`,{cx:`6`,cy:`12`,r:`3`}],[`circle`,{cx:`18`,cy:`19`,r:`3`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`}]],Ht=[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`}]],Ut=[[`path`,{d:`M10 11v6`}],[`path`,{d:`M14 11v6`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`}],[`path`,{d:`M3 6h18`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`}]],Wt=[[`path`,{d:`M16 7h6v6`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`}]],Gt=[[`path`,{d:`M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978`}],[`path`,{d:`M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978`}],[`path`,{d:`M18 9h1.5a1 1 0 0 0 0-5H18`}],[`path`,{d:`M4 22h16`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`}],[`path`,{d:`M6 9H4.5a1 1 0 0 1 0-5H6`}]],Kt=[[`path`,{d:`M12 3v12`}],[`path`,{d:`m17 8-5-5-5 5`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}]],qt=[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Jt=[[`path`,{d:`M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z`}]],Yt=new Set(`the.a.an.is.it.in.on.at.to.of.and.or.but.for.nor.so.yet.as.if.be.do.go.by.up.my.we.he.she.they.i.w.z.na.jest.się.nie.że.do.od.a.o.dla.co.jak.ale.za.ze.tego.tej.ten.ta.to.a.v.na.je.se.že.s.z.do.o.ale.za.co.jak.ve.pro.k.ze.ve.ten.ta.to.a.v.na.je.sa.že.s.z.do.o.ale.za.čo.ako.ve.pre.k.ze.ten.tá.to.i.u.se.na.je.za.sa.kao.a.o.od.do.što.ali.iz.pa.čak.te.će.ovo.он.она.оно.и.у.се.на.је.je.v.in.se.na.za.s.z.ki.od.do.pa.toda.ali.kaj.kot.kako.ta.to.tega.и.в.на.се.е.да.с.за.не.от.като.а.о.това.тази.този.което.който.която`.split(`.`)),Xt=class{constructor(){this._tokens=[],this.state=this.emptyState(),this.timerId=null,this.listeners=new Map}get tokens(){return this._tokens}emptyState(){return{playing:!1,wordIndex:0,displayWordIndex:0,totalWords:0,currentTokens:[],currentOrp:null,elapsedMs:0,startTime:null,baseWpm:300,currentWpm:300}}load(e,t){this.stop(),this._tokens=Qt(e,t),this.state={...this.emptyState(),totalWords:this._tokens.length,baseWpm:t.wpm},this.updateCurrentDisplay(),this.emit(`stateChange`,this.state)}play(e){this.state.wordIndex>=this.tokens.length&&(this.state.wordIndex=0),this.state.playing=!0,this.state.startTime||(this.state.startTime=Date.now()-this.state.elapsedMs),this.state.baseWpm=e.wpm,this.emit(`stateChange`,this.state),this.scheduleNext(e)}pause(){this.clearTimer(),this.state.playing=!1,this.state.wordIndex=this.state.displayWordIndex,this.state.startTime&&(this.state.elapsedMs=Date.now()-this.state.startTime,this.state.startTime=null),this.updateCurrentDisplay(),this.emit(`stateChange`,this.state)}stop(){this.clearTimer(),this.state={...this.emptyState(),totalWords:this.tokens.length,baseWpm:this.state.baseWpm},this.emit(`stateChange`,this.state)}seekBy(e){let t=Math.max(0,Math.min(this.tokens.length-1,this.state.wordIndex+e));this.state.wordIndex=t,this.state.playing||this.updateCurrentDisplay(),this.emit(`stateChange`,this.state)}seekToWord(e){this.state.wordIndex=Math.max(0,Math.min(this.tokens.length-1,e)),this.state.playing||this.updateCurrentDisplay(),this.emit(`stateChange`,this.state)}setWpm(e){this.state.baseWpm=e.wpm,this.state.playing&&(this.clearTimer(),this.scheduleNext(e,!0))}getState(){return{...this.state}}on(e,t){let n=this.listeners.get(e)??[];this.listeners.set(e,[...n,t])}off(e,t){let n=this.listeners.get(e)??[];this.listeners.set(e,n.filter(e=>e!==t))}getProgressPercent(){return this.tokens.length===0?0:this.state.wordIndex/this.tokens.length*100}getEstimatedRemainingMs(e){let t=this.tokens.length,n=this.state.wordIndex;if(t===0||n>=t)return 0;let r=this.tokens.slice(n),i=0,a=e.smartSpeed,o=e.speedRampEnabled,s=e.speedRampTarget,c=e.sentencePauseMultiplier,l=e.paragraphPauseMultiplier??1,u=e.contextPauseOnClose?1.15:1,d=e.chunkSize||1,f=Math.min(r.length,2e3);for(let p=0;p<f;p+=d){let f=n+p,m=r.slice(p,p+d);if(m.length===0)break;let h=m[0],g=m[m.length-1],_=e.wpm;o&&(_=cn(e.wpm,s,f,t)),a&&(_=on(_,h.text));let v=6e4/_*m.length*(1+(g.pauseMultiplier-1)*c);l>1&&h.context?.paragraphStart&&(v*=l),g.context?.closesAside&&(v*=u),i+=v}if(r.length>f){let e=i/f;i+=e*(r.length-f)}return i}scheduleNext(e,t=!1){if(!this.state.playing||this.state.wordIndex>=this.tokens.length){this.state.wordIndex>=this.tokens.length&&this.handleComplete();return}let n=Math.min(this.state.wordIndex+e.chunkSize,this.tokens.length),r=this.tokens.slice(this.state.wordIndex,n),i=r[r.length-1];this.state.currentTokens=r,this.state.displayWordIndex=this.state.wordIndex,this.state.currentOrp=rn(r.map(e=>e.text).join(` `),e.bionicFocusPosition),t||(this.emit(`word`,this.state),this.emit(`progress`,this.state));let a=e.speedRampEnabled?cn(e.wpm,e.speedRampTarget,this.state.wordIndex,this.tokens.length):e.wpm,o=e.smartSpeed?on(a,r[0].text):a;this.state.currentWpm=Math.round(o);let s=6e4/o*r.length*(1+(i.pauseMultiplier-1)*e.sentencePauseMultiplier),c=r[0],l=e.paragraphPauseMultiplier??1;l>1&&c.context?.paragraphStart&&(s*=l),e.contextPauseOnClose&&i.context?.closesAside&&(s*=1.15),t||(this.state.wordIndex+=e.chunkSize),this.timerId=setTimeout(()=>{this.scheduleNext(e)},s)}handleComplete(){this.state.playing=!1,this.state.startTime&&(this.state.elapsedMs=Date.now()-this.state.startTime,this.state.startTime=null),this.emit(`complete`,this.state),this.emit(`stateChange`,this.state)}clearTimer(){this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null)}updateCurrentDisplay(){if(this.tokens.length===0)return;let e=this.tokens[this.state.wordIndex];this.state.currentTokens=[e],this.state.displayWordIndex=this.state.wordIndex,this.state.currentOrp=rn(e.text),this.emit(`word`,this.state)}emit(e,t){let n=this.listeners.get(e)??[];for(let e of n)e({...t})}};function Zt(e){if(typeof Intl<`u`&&`Segmenter`in Intl){let t=new Intl.Segmenter(navigator.language||`en`,{granularity:`word`}),n=Array.from(t.segment(e)),r=[];for(let e of n)if(e.isWordLike)r.push(e.segment);else if(r.length>0){let t=e.segment.trim();t.length>0&&(r[r.length-1]+=t)}return r.filter(e=>e.length>0)}return e.split(/\s+/).filter(e=>e.length>0)}function Qt(e,t){let n=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).replace(/\n{3,}/g,`

`).trim().split(/\n\n+/).map(e=>e.trim()).filter(Boolean);if(n.length===0)return[];let r=[],i=!0;for(let e of n){let n=Zt(e);for(let e=0;e<n.length;e++){let a=n[e],o={};!i&&e===0&&(o.paragraphStart=!0),r.push({text:a,pauseMultiplier:tn(a,t?.commaAsPause),context:Object.keys(o).length>0?o:void 0})}i=!1}return $t(r,n),r}function $t(e,t){let n=t.join(`

`),r=0,i=!1,a=!1,o=!1,s=0,c=0;for(let t=0;t<n.length;t++){let l=n[t];if(l===` `||l===`
`)i&&r<e.length&&(en(e[r]),r++),i=!1;else{if(l===`"`)a=!a;else if(l===`„`||l===`”`||l===`«`||l===`»`)a=!a;else if(l===`'`){let e=t>0?n[t-1]:``,r=t<n.length-1?n[t+1]:``,i=/[\p{L}\p{N}]/u.test(e),a=/[\p{L}\p{N}]/u.test(r);i&&!a?o=!1:!i&&a&&(o=!0)}else l===`‹`||l===`›`?o=!o:l===`(`?s++:l===`)`?s--:l===`[`?c++:l===`]`&&c--;if(!i&&r<e.length){let t=e[r];t.context=t.context??{},(a||o)&&(t.context.inQuotes=!0),s>0&&(t.context.inParens=!0),c>0&&(t.context.inBrackets=!0)}i=!0}}i&&r<e.length&&en(e[r])}function en(e){let t=e.text.trim(),n=`”„»«›‹`;(/[)"'\]]$/.test(t)||RegExp(`[)"']][${n}]$`).test(t)||/[)"'\]][,.;!?]$/.test(t)||RegExp(`[)"']][${n}][,.;!?]$`).test(t))&&(e.context=e.context??{},e.context.closesAside=!0)}function tn(e,t=!1){let n=e[e.length-1];return n===`.`||n===`!`||n===`?`?2:n===`,`||n===`;`?t?2:1.4:n===`:`?1.4:n===`„`||n===`”`||n===`»`||n===`›`||n===`。`||n===`！`||n===`？`?2:n===`，`||n===`；`?t?2:1.4:n===`：`?1.4:n===`؟`?2:1}var nn=/[\p{L}\p{N}]/u;function rn(e,t=`balanced`){let n=e.match(/^[^\p{L}\p{N}]+/u),r=e.match(/[^\p{L}\p{N}]+$/u),i=n?n[0]:``,a=r?r[0]:``;if(i===e)return{before:``,pivot:e,after:``};let o=i.length,s=e.length-a.length,c=e.slice(o,s),l=c.replace(/[^\p{L}\p{N}]/gu,``).length,u;u=l<=1?0:l<=5?1:l<=9?2:3,t===`early`&&u>0?u--:t===`late`&&u<Math.min(l-1,4)&&u++;let d=an(c,u),f=d+String.fromCodePoint(c.codePointAt(d)??0).length;for(;f<c.length;){let e=String.fromCodePoint(c.codePointAt(f)??0);if(/^\p{M}$/u.test(e))f+=e.length;else break}return{before:i+c.slice(0,d),pivot:c.slice(d,f),after:c.slice(f)+a}}function an(e,t){let n=0;for(let r=0;r<e.length;){let i=e.codePointAt(r)??0,a=String.fromCodePoint(i);if(nn.test(a)){if(n===t)return r;n++}r+=a.length}return 0}function on(e,t){let n=t.replace(/[^\p{L}\p{N}]/gu,``),r=n.length;return Yt.has(n.toLowerCase())||r<=3?Math.min(e*1.3,1600):r>=8?Math.max(e*.75,50):r>=6?Math.max(e*.9,50):e}var sn=30;function cn(e,t,n,r){if(n>=sn)return t;let i=n/sn;return e+(t-e)*i}function k(e,t){try{if(!window.umami)return;t?window.umami.track(e,t):window.umami.track(e)}catch{}}function ln(e,t){try{if(!window.umami)return;window.umami.track(n=>({...n,url:e,...t?{title:t}:{}}))}catch{}}function un(e){return e<100?`<100`:e<200?`100-199`:e<300?`200-299`:e<400?`300-399`:e<500?`400-499`:e<600?`500-599`:`600+`}function dn(e){return e<50?`<50%`:e<70?`50-69%`:e<90?`70-89%`:`90-100%`}function A(e,t,n,r){window.dispatchEvent(new CustomEvent(`speeedy:navigate`,{detail:{route:e,doc:t,savedDocId:n,resumeWordIndex:r}}))}function j(e){window.dispatchEvent(new CustomEvent(`speeedy:profile-updated`,{detail:{profile:e}}))}function fn(e,t=`info`){window.dispatchEvent(new CustomEvent(`speeedy:toast`,{detail:{message:e,type:t}}))}function pn(){window.dispatchEvent(new CustomEvent(`speeedy:open-feedback`))}function mn([e,t]){return`<${e} ${Object.entries(t).filter(([,e])=>e!==void 0).map(([e,t])=>`${e}="${t}"`).join(` `)}/>`}function M(e,t=`w-4 h-4`,n=1.5){let r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" class="${t}">${e.map(mn).join(``)}</svg>`;return l(r)}function hn(e,t){let n={...t,id:crypto.randomUUID()},r=[...e.sessions,n].slice(-500),i=new Date().toISOString().split(`T`)[0],a=gn(e,i),o=e.totalWordsRead+t.wordsRead,s=e.totalTimeMs+t.durationMs,c={...e,sessions:r,totalWordsRead:o,totalTimeMs:s,currentStreak:a,bestStreak:Math.max(e.bestStreak,a),lastReadDate:i};return E(c),c}function gn(e,t){let n=e.lastReadDate;if(!n)return 1;if(n===t)return e.currentStreak;let r=new Date(`${n}T00:00:00`),i=new Date(`${t}T00:00:00`);return Math.round((i.getTime()-r.getTime())/864e5)===1?e.currentStreak+1:1}function _n(e){let t=e.sessions.filter(e=>e.wpm>0);if(t.length===0)return 0;let n=t.reduce((e,t)=>e+t.wpm,0);return Math.round(n/t.length)}function vn(e,t=30){let n=new Map,r=new Date;r.setDate(r.getDate()-t);for(let t of e.sessions){let e=t.date.split(`T`)[0];new Date(e)<r||n.set(e,(n.get(e)??0)+t.wordsRead)}let i=[];for(let e=t-1;e>=0;e--){let t=new Date;t.setDate(t.getDate()-e);let r=t.toISOString().split(`T`)[0];i.push({date:r,words:n.get(r)??0})}return i}function yn(e,t=20){return e.sessions.filter(e=>e.wpm>0).slice(-t).map(e=>e.wpm)}function bn(e){let t=new Date().toISOString().split(`T`)[0];return e.sessions.filter(e=>e.date.startsWith(t)).reduce((e,t)=>e+t.wordsRead,0)}var xn=238;function Sn(e){if(e.totalWordsRead<=0)return 0;let t=e.totalWordsRead/xn*6e4;return Math.max(0,t-e.totalTimeMs)}function Cn(e){let t=Math.floor(e/1e3),n=Math.floor(t/60),r=Math.floor(n/60);return r>0?`${r}h ${n%60}m`:n>0?`${n}m ${t%60}s`:`${t}s`}function wn(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}K`:e.toString()}function N(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var Tn=2,En=14,Dn=8,On=6e5,kn=class extends n{constructor(...e){super(...e),this.visible=!1,this.dismiss=()=>{this.visible=!1;let e={...this.profile,donationNudgeDismissedAt:new Date().toISOString(),donationNudgeDismissedAtSessionCount:this.profile?.sessions?.length??0};E(e),j(e)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.visible=this.shouldShow()}shouldShow(){let e=this.profile?.sessions?.length??0;if(e<Tn)return!1;let t=this.profile?.donationNudgeDismissedAt;if(!t)return!0;let n=(Date.now()-new Date(t).getTime())/864e5,r=e-(this.profile?.donationNudgeDismissedAtSessionCount??0);return n>=En||r>=Dn}get message(){let e=this.profile?Sn(this.profile):0;return e>=On?`You've saved ~${Cn(e)} reading with Speeedy. Support the dev →`:`Speeedy is built solo, ad-free. Support the dev →`}render(){return this.visible?c`
      <div class="border-b border-base-200/80 bg-base-200/30 px-6 py-2.5">
        <div class="max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">

          <div class="flex items-center gap-2.5 min-w-0">
            ${M(Pt,`w-3 h-3 text-error shrink-0`)}
            <p class="text-[0.7rem] uppercase tracking-wider text-base-content/50 font-medium">
              ${this.message}
            </p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <a
              href="#/donate"
              class="btn btn-xs btn-outline border-error/30 text-error hover:bg-error hover:text-error-content hover:border-error gap-1.5 px-3"
              data-umami-event="donation-banner-click"
            >
              ${M(Pt,`w-2.5 h-2.5`)}
              Support
            </a>
            <button
              class="btn btn-xs btn-ghost text-base-content/30 hover:text-base-content/60 btn-circle"
              aria-label="Dismiss"
              data-umami-event="donation-banner-dismiss"
              @click=${this.dismiss}
            >
              ${M(qt,`w-3 h-3`)}
            </button>
          </div>

        </div>
      </div>
    `:c``}};N([s({type:Object})],kn.prototype,`profile`,void 0),N([a()],kn.prototype,`visible`,void 0),kn=N([i(`donation-banner`)],kn);var P=`https://github.com/sami-29/speeedy`,An=`https://ko-fi.com/speeedy`,jn=`https://buy.stripe.com/6oU7sK6ol6SucSGdnWaIM00`,Mn=class extends n{constructor(...e){super(...e),this.visible=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.visible=this.shouldShow()}shouldShow(){if(this.profile?.githubStarPromptDismissed)return!1;let e=this.profile?.sessions?.length??0,t=this.profile?.baselineWpm!=null&&(this.profile?.baselineComprehension??0)>=70;return e>=5||t}dismiss(){this.visible=!1;let e={...this.profile,githubStarPromptDismissed:!0};E(e),j(e)}render(){return this.visible?c`
      <div
        class="border-b border-base-200/80 bg-amber-500/5 px-6 py-2.5"
        data-umami-event="github-star-prompt-shown"
      >
        <div class="max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">

          <div class="flex items-center gap-2.5 min-w-0">
            ${M(Ht,`w-3 h-3 text-amber-400 shrink-0`)}
            <p class="text-[0.7rem] uppercase tracking-wider text-base-content/50 font-medium">
              Liking Speeedy? Star us on GitHub — it helps people find it.
            </p>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <a
              href=${P}
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-xs btn-outline border-amber-400/30 text-amber-400 hover:bg-amber-400/10 hover:border-amber-400 gap-1.5 px-3"
              data-umami-event="github-star-prompt-click"
              @click=${this.dismiss}
            >
              ${M(Ht,`w-2.5 h-2.5`)}
              Star
            </a>
            <button
              class="btn btn-xs btn-ghost text-base-content/30 hover:text-base-content/60 btn-circle"
              aria-label="Dismiss"
              data-umami-event="github-star-prompt-dismiss"
              @click=${this.dismiss}
            >
              ${M(qt,`w-3 h-3`)}
            </button>
          </div>

        </div>
      </div>
    `:c``}};N([s({type:Object})],Mn.prototype,`profile`,void 0),N([a()],Mn.prototype,`visible`,void 0),Mn=N([i(`github-star-prompt`)],Mn);var Nn=class extends n{constructor(...e){super(...e),this.open=!1,this.dismissible=!0,this._previouslyFocused=null,this._handleKeyDown=e=>{if(this.open){if(e.key===`Escape`)this.dismissible&&(e.preventDefault(),this._requestClose());else if(e.key===`Tab`){let t=this._getFocusable();if(t.length===0){e.preventDefault();return}let n=t[0],r=t[t.length-1];e.shiftKey?document.activeElement===n&&(e.preventDefault(),r.focus()):document.activeElement===r&&(e.preventDefault(),n.focus())}}},this._handleBackdropClick=e=>{e.target===e.currentTarget&&this.dismissible&&this._requestClose()}}connectedCallback(){super.connectedCallback(),this._adoptDocumentStyles()}_adoptDocumentStyles(){let e=this.shadowRoot;if(!e)return;let t=Array.from(document.styleSheets).filter(e=>{try{return e.cssRules!==null}catch{return!1}});try{e.adoptedStyleSheets=t;return}catch{}try{e.adoptedStyleSheets=t.map(e=>{let t=new CSSStyleSheet;return t.replaceSync(Array.from(e.cssRules).map(e=>e.cssText).join(`
`)),t})}catch{Array.from(document.styleSheets).forEach(t=>{if(t.href){let n=document.createElement(`link`);n.rel=`stylesheet`,n.href=t.href,e.appendChild(n)}})}}updated(e){e.has(`open`)&&(this.open?this._onOpen():this._onClose())}disconnectedCallback(){super.disconnectedCallback(),this._removeListeners(),this._unlockScroll()}_onOpen(){this._previouslyFocused=document.activeElement,this._lockScroll(),this._addListeners(),requestAnimationFrame(()=>{let e=this._getFocusable();e.length>0?e[0].focus():this.shadowRoot?.querySelector(`[role="dialog"]`)?.focus()})}_onClose(){this._removeListeners(),this._unlockScroll(),this._previouslyFocused&&typeof this._previouslyFocused.focus==`function`&&this._previouslyFocused.focus(),this._previouslyFocused=null}_addListeners(){document.addEventListener(`keydown`,this._handleKeyDown)}_removeListeners(){document.removeEventListener(`keydown`,this._handleKeyDown)}_lockScroll(){let e=window.innerWidth-document.documentElement.clientWidth;document.body.style.overflow=`hidden`,e>0&&(document.body.style.paddingRight=`${e}px`)}_unlockScroll(){document.body.style.overflow=``,document.body.style.paddingRight=``}_getFocusable(){return Array.from(this.querySelectorAll(`a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])`))}_requestClose(){this.dispatchEvent(new CustomEvent(`speeedy-dialog-close`,{bubbles:!0,composed:!0}))}render(){return this.open?c`
      <style>:host { display: contents; }</style>
      <div
        class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none"
      >
        <div
          class="absolute inset-0 bg-base-300/60 backdrop-blur-md pointer-events-auto"
          @click=${this._handleBackdropClick}
        ></div>

        <div
          role="dialog"
          aria-modal="true"
          class="relative pointer-events-auto"
          tabindex="-1"
          @click=${e=>e.stopPropagation()}
        >
          <slot></slot>
        </div>
      </div>
    `:c``}};N([s({type:Boolean,reflect:!0})],Nn.prototype,`open`,void 0),N([s({type:Boolean})],Nn.prototype,`dismissible`,void 0),Nn=N([i(`speeedy-dialog`)],Nn);function Pn(e){let t=e.replace(/\r\n/g,`
`).replace(/\r/g,`
`).replace(/\n{3,}/g,`

`).trim();if(!t)return[];let n=t.split(/\n\n+/).map(e=>e.trim()).filter(Boolean),r=0;return n.map(e=>{let t=Qt(e).length,n={text:e,startWordIndex:r,wordCount:t};return r+=t,n})}var Fn=class extends n{constructor(...e){super(...e),this.open=!1,this.title=``,this.text=``,this.selectedStartIndex=0,this.paragraphs=[],this.totalWords=0,this.close=()=>{this.dispatchEvent(new CustomEvent(`preview-close`,{bubbles:!0,composed:!0}))}}createRenderRoot(){return this}updated(e){(e.has(`text`)||e.has(`open`)&&this.open)&&(this.paragraphs=Pn(this.text),this.totalWords=this.paragraphs.reduce((e,t)=>e+t.wordCount,0),this.selectedStartIndex=0)}selectParagraph(e){this.selectedStartIndex=e}startFrom(e){this.dispatchEvent(new CustomEvent(`preview-start`,{detail:{startWordIndex:e},bubbles:!0,composed:!0}))}snippet(e,t=220){let n=e.replace(/\s+/g,` `).trim();return n.length<=t?n:`${n.slice(0,t).trimEnd()}…`}render(){let e=this.paragraphs.find(e=>e.startWordIndex===this.selectedStartIndex),t=this.totalWords>0?Math.max(0,this.totalWords-this.selectedStartIndex):0;return c`
      <speeedy-dialog
        .open=${this.open}
        @speeedy-dialog-close=${this.close}
      >
        <div
          class="bg-base-100 rounded-2xl w-[min(40rem,calc(100vw-1.5rem))] max-h-[min(85vh,720px)] shadow-2xl border border-base-200 flex flex-col overflow-hidden"
          role="document"
        >
          <header class="flex items-start justify-between gap-3 px-5 py-4 border-b border-base-200 shrink-0">
            <div class="min-w-0">
              <h2 class="text-base font-semibold text-base-content truncate">
                ${this.title.trim()||`Choose where to start`}
              </h2>
              <p class="text-xs text-ui-muted font-light mt-0.5">
                Scroll past copyright and front matter, then click the paragraph where the book starts.
              </p>
            </div>
            <button
              type="button"
              class="btn btn-ghost btn-sm btn-circle shrink-0"
              aria-label="Close preview"
              @click=${this.close}
            >
              ${M(qt,`w-4 h-4`)}
            </button>
          </header>

          <div
            class="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-2 scrollbar-thin"
            role="listbox"
            aria-label="Document paragraphs"
          >
            ${this.paragraphs.length===0?c`<p class="text-sm text-ui-muted text-center py-8">No text to preview.</p>`:this.paragraphs.map((e,t)=>c`
                  <button
                    type="button"
                    role="option"
                    aria-selected=${e.startWordIndex===this.selectedStartIndex}
                    class="w-full text-left rounded-xl px-3.5 py-3 transition-colors border touch-manipulation
                      ${e.startWordIndex===this.selectedStartIndex?`bg-primary/10 border-primary/40`:`bg-transparent border-transparent hover:bg-base-200/80 hover:border-base-300`}"
                    @click=${()=>this.selectParagraph(e.startWordIndex)}
                  >
                    <div class="flex items-baseline justify-between gap-2 mb-1">
                      <span class="text-[10px] uppercase tracking-wider text-ui-muted-subtle font-medium">
                        ¶ ${t+1}
                      </span>
                      <span class="text-[10px] font-mono text-ui-muted-subtle">
                        word ${e.startWordIndex.toLocaleString()}
                      </span>
                    </div>
                    <p class="text-sm text-base-content/80 font-light leading-relaxed whitespace-pre-wrap">
                      ${this.snippet(e.text)}
                    </p>
                  </button>
                `)}
          </div>

          <footer class="shrink-0 border-t border-base-200 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <p class="text-xs text-ui-muted font-mono">
              ${this.selectedStartIndex===0?`Start at beginning · ${this.totalWords.toLocaleString()} words`:`From word ${this.selectedStartIndex.toLocaleString()} · ${t.toLocaleString()} left`}
              ${e&&this.selectedStartIndex>0?c`<span class="text-ui-muted-subtle"> · ¶ ${this.paragraphs.indexOf(e)+1}</span>`:``}
            </p>
            <div class="flex gap-2 justify-end">
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                @click=${()=>this.startFrom(0)}
              >From beginning</button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-umami-event="preview-start"
                ?disabled=${this.paragraphs.length===0}
                @click=${()=>this.startFrom(this.selectedStartIndex)}
              >Start from here</button>
            </div>
          </footer>
        </div>
      </speeedy-dialog>
    `}};N([s({type:Boolean})],Fn.prototype,`open`,void 0),N([s({type:String})],Fn.prototype,`title`,void 0),N([s({type:String})],Fn.prototype,`text`,void 0),N([a()],Fn.prototype,`selectedStartIndex`,void 0),N([a()],Fn.prototype,`paragraphs`,void 0),N([a()],Fn.prototype,`totalWords`,void 0),Fn=N([i(`start-preview-dialog`)],Fn);var In,Ln=class extends n{static{In=this}constructor(...e){super(...e),this.label=`Drop a file, or click to browse`,this.hint=`PDF · DOCX · TXT · EPUB · and more · up to 50 MB`,this.maxBytes=52428800,this.compact=!1,this.disabled=!1,this.zoneClass=``,this.isDragging=!1,this.loading=!1,this._uid=Math.random().toString(36).slice(2,7),this.handleDrop=e=>{if(e.preventDefault(),this.isDragging=!1,this.disabled||this.loading)return;let t=e.dataTransfer?.files;t?.length&&this.handleFiles(t)},this.handleDragOver=e=>{e.preventDefault(),!this.disabled&&!this.loading&&(this.isDragging=!0)},this.handleDragLeave=()=>{this.isDragging=!1},this.handleFileInput=e=>{let t=e.target;t.files?.length&&this.handleFiles(t.files)},this.handleClick=()=>{this.disabled||this.loading||this.renderRoot.querySelector(`#${this.inputId}`)?.click()},this.handleKeyDown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.handleClick())}}createRenderRoot(){return this}static{this.ACCEPT=`.pdf,.docx,.doc,.txt,.md,.epub,.zip,.rtf,.html,.htm,.odt,.csv`}get inputId(){return`speeedy-file-input-${this._uid}`}async handleFiles(e){let t=e[0];if(t){if(t.size>this.maxBytes){let e=`That file is ${(t.size/1024/1024).toFixed(1)} MB — just over the ${(this.maxBytes/1024/1024).toFixed(0)} MB limit. Try a smaller file or paste the text directly.`;this._emitError(e)}else{this.loading=!0,this._emitLoading(!0);try{let e=await Ze(t);this.dispatchEvent(new CustomEvent(`file-parsed`,{detail:{doc:e},bubbles:!0,composed:!0}))}catch(e){let t=e instanceof Error?e.message:`We couldn't read that file. Try a different format or paste the text instead.`;this._emitError(t)}finally{this.loading=!1,this._emitLoading(!1);let e=this.renderRoot.querySelector(`#${this.inputId}`);e&&(e.value=``)}}}}_emitError(e){this.dispatchEvent(new CustomEvent(`file-error`,{detail:{message:e},bubbles:!0,composed:!0}))}_emitLoading(e){this.dispatchEvent(new CustomEvent(`file-loading`,{detail:{loading:e},bubbles:!0,composed:!0}))}render(){let e=this.isDragging,t=`
      border-2 border-dashed rounded-xl ${this.compact?`p-4`:`p-7`} text-center cursor-pointer
      transition-all duration-200 select-none outline-none
      focus-visible:ring-2 focus-visible:ring-primary/40
    `,n=this.disabled||this.loading?`border-base-300 opacity-60 cursor-not-allowed`:e?`border-primary bg-primary/5 scale-[1.01]`:`border-base-300 hover:border-base-content/40 hover:bg-base-200/40`;return c`
      <div
        class="${t} ${n} ${this.zoneClass}"
        role="button"
        tabindex="${this.disabled?-1:0}"
        aria-label="${this.label}"
        aria-disabled="${this.disabled}"
        @dragover=${this.handleDragOver}
        @dragleave=${this.handleDragLeave}
        @drop=${this.handleDrop}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <input
          id="${this.inputId}"
          type="file"
          accept="${In.ACCEPT}"
          class="hidden"
          ?disabled=${this.disabled}
          @change=${this.handleFileInput}
        />
        ${this.loading?this._renderLoading():this._renderIdle()}
      </div>
    `}_renderLoading(){return c`
      <div class="flex flex-col items-center gap-3">
        <span class="loading loading-spinner loading-md text-primary"></span>
        <p class="text-xs text-ui-muted-subtle">Extracting text…</p>
      </div>
    `}_renderIdle(){return this.compact?c`
        <div class="flex items-center justify-center gap-2">
          <svg class="w-4 h-4 text-ui-muted-subtle shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
          </svg>
          <div class="text-left">
            <p class="text-sm font-medium text-base-content">${this.label}</p>
            ${this.hint?c`<p class="text-xs text-ui-muted-subtle mt-0.5">${this.hint}</p>`:``}
          </div>
        </div>
      `:c`
      <div class="flex flex-col items-center gap-3">
        <svg class="w-8 h-8 text-ui-muted-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
        </svg>
        <div>
          <p class="text-sm font-medium text-base-content">${this.label}</p>
          ${this.hint?c`<p class="text-xs text-ui-muted-subtle mt-1">${this.hint}</p>`:``}
        </div>
      </div>
    `}};N([s({type:String})],Ln.prototype,`label`,void 0),N([s({type:String})],Ln.prototype,`hint`,void 0),N([s({type:Number,attribute:`max-bytes`})],Ln.prototype,`maxBytes`,void 0),N([s({type:Boolean})],Ln.prototype,`compact`,void 0),N([s({type:Boolean})],Ln.prototype,`disabled`,void 0),N([s({type:String,attribute:`zone-class`})],Ln.prototype,`zoneClass`,void 0),N([a()],Ln.prototype,`isDragging`,void 0),N([a()],Ln.prototype,`loading`,void 0),Ln=In=N([i(`speeedy-file-uploader`)],Ln);var F=class extends n{constructor(...e){super(...e),this.label=``,this.value=``,this.placeholder=``,this.type=`text`,this.hint=``,this.error=``,this.disabled=!1,this.readonly=!1,this.size=`md`,this.id=``,this.inputClass=``}createRenderRoot(){return this}handleInput(e){let t=e.target.value;this.value=t,this.dispatchEvent(new CustomEvent(`change`,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.id||`speeedy-input-${Math.random().toString(36).slice(2,7)}`,t=this.size===`sm`?`h-8 text-xs px-2.5`:`h-9 text-sm px-3`,n=this.error?`border-error/60 focus:border-error focus:ring-error/20`:`border-base-content/15 focus:border-primary/60 focus:ring-primary/15`;return c`
      <div class="flex flex-col gap-1.5">
        ${this.label?c`
          <label
            for=${e}
            class="text-xs font-medium text-ui-muted tracking-wide select-none"
          >${this.label}</label>
        `:``}
        <input
          id=${e}
          type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          @input=${this.handleInput}
          class="
            w-full rounded-lg border bg-base-100
            ${t} ${n} ${this.inputClass}
            font-light text-base-content placeholder:text-base-content/30
            transition-[border-color,box-shadow] duration-150
            focus:outline-none focus:ring-2
            disabled:opacity-50 disabled:cursor-not-allowed
            read-only:bg-base-200/50 read-only:cursor-default
          "
        />
        ${this.error?c`
          <p class="text-xs text-error">${this.error}</p>
        `:this.hint?c`
          <p class="text-xs text-ui-muted-subtle">${this.hint}</p>
        `:``}
      </div>
    `}};N([s({type:String})],F.prototype,`label`,void 0),N([s({type:String})],F.prototype,`value`,void 0),N([s({type:String})],F.prototype,`placeholder`,void 0),N([s({type:String})],F.prototype,`type`,void 0),N([s({type:String})],F.prototype,`hint`,void 0),N([s({type:String})],F.prototype,`error`,void 0),N([s({type:Boolean})],F.prototype,`disabled`,void 0),N([s({type:Boolean})],F.prototype,`readonly`,void 0),N([s({type:String})],F.prototype,`size`,void 0),N([s({type:String})],F.prototype,`id`,void 0),N([s({type:String,attribute:`input-class`})],F.prototype,`inputClass`,void 0),F=N([i(`speeedy-input`)],F);var I=class extends n{constructor(...e){super(...e),this.label=``,this.value=``,this.placeholder=``,this.hint=``,this.error=``,this.disabled=!1,this.readonly=!1,this.id=``,this.minHeight=`7rem`,this.maxHeight=`14rem`,this.textareaClass=``}createRenderRoot(){return this}handleInput(e){let t=e.target.value;this.value=t,this.dispatchEvent(new CustomEvent(`change`,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.id||`speeedy-textarea-${Math.random().toString(36).slice(2,7)}`,t=this.error?`border-error/60 focus:border-error focus:ring-error/20`:`border-base-content/15 focus:border-primary/60 focus:ring-primary/15`;return c`
      <div class="flex flex-col gap-1.5">
        ${this.label?c`
          <label
            for=${e}
            class="text-xs font-medium text-ui-muted tracking-wide select-none"
          >${this.label}</label>
        `:``}
        <textarea
          id=${e}
          .value=${this.value}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          @input=${this.handleInput}
          style="min-height: ${this.minHeight}; max-height: ${this.maxHeight};"
          class="
            w-full rounded-lg border bg-base-100
            px-3 py-2.5 text-sm ${t} ${this.textareaClass}
            font-light text-base-content placeholder:text-base-content/30
            leading-relaxed
            transition-[border-color,box-shadow] duration-150
            focus:outline-none focus:ring-2
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        ></textarea>
        ${this.error?c`
          <p class="text-xs text-error">${this.error}</p>
        `:this.hint?c`
          <p class="text-xs text-ui-muted-subtle">${this.hint}</p>
        `:``}
      </div>
    `}};N([s({type:String})],I.prototype,`label`,void 0),N([s({type:String})],I.prototype,`value`,void 0),N([s({type:String})],I.prototype,`placeholder`,void 0),N([s({type:String})],I.prototype,`hint`,void 0),N([s({type:String})],I.prototype,`error`,void 0),N([s({type:Boolean})],I.prototype,`disabled`,void 0),N([s({type:Boolean})],I.prototype,`readonly`,void 0),N([s({type:String})],I.prototype,`id`,void 0),N([s({type:String})],I.prototype,`minHeight`,void 0),N([s({type:String})],I.prototype,`maxHeight`,void 0),N([s({type:String,attribute:`textarea-class`})],I.prototype,`textareaClass`,void 0),I=N([i(`speeedy-textarea`)],I);var Rn,L=class extends n{static{Rn=this}constructor(...e){super(...e),this.pastedText=``,this.error=``,this.inputTab=`file`,this.loadedDocTitle=``,this.loadedDocText=``,this.customTitle=``,this.savedDocs=[],this.welcomeDismissed=!1,this.recentMinimized=!1,this.previewOpen=!1,this.handleGlobalPaste=e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;let t=e.clipboardData?.getData(`text/plain`)?.trim();t&&(this.pastedText=t,this.loadedDocTitle=``,this.loadedDocText=``,this.customTitle=``,this.inputTab=`text`,this.error=``,fn(`Text loaded from clipboard ✓`,`success`),k(`clipboard-paste`,{words:t.split(/\s+/).length}))},this.pasteFromClipboard=async()=>{try{let e=await navigator.clipboard.readText();if(!e.trim()){fn(`Clipboard is empty`,`error`);return}this.pastedText=e.trim(),this.loadedDocTitle=``,this.loadedDocText=``,this.customTitle=``,this.error=``,fn(`Clipboard loaded ✓`,`success`),k(`clipboard-paste`,{words:e.trim().split(/\s+/).length})}catch{fn(`Could not read clipboard — try Ctrl+V instead`,`error`)}},this.handleFileParsed=e=>{let t=e.detail.doc;this.pastedText=t.text,this.loadedDocTitle=t.title,this.loadedDocText=t.text,this.customTitle=t.title,this.error=``,this.inputTab=`text`,k(`file-uploaded`,{type:t.title.includes(`.`)?t.title.split(`.`).pop()?.toLowerCase()??`unknown`:`unknown`,words:t.wordCount}),t.wordCount>=Rn.PREVIEW_AUTO_OPEN_WORDS&&(this.previewOpen=!0,k(`preview-opened`,{source:`auto-upload`,words:t.wordCount}))},this.handleFileError=e=>{this.error=e.detail.message,fn(e.detail.message,`error`)},this.openPreview=()=>{this.pastedText.trim()?(this.error=``,this.previewOpen=!0,k(`preview-opened`,{source:`manual`,words:D(this.pastedText)})):this.error=`Nothing to preview yet. Paste some text or load a file first.`},this.handleStartReading=async(e=0)=>{let t=this.pastedText.trim();if(!t){this.error=`Nothing to read yet. Paste some text or load a file first.`;return}let n=D(t),r=Qt(t).length,i=Math.max(0,Math.min(e,Math.max(0,r-1))),a=this.customTitle.trim()||this.loadedDocTitle||`Pasted Text`,o=this.loadedDocText.length>0&&t!==this.loadedDocText?`${a} – modified`:a,s=n>0?Math.round(i/n*100):0,c;try{c=await Me({title:o,text:t,wordCount:n,resumeWordIndex:i,completionPercent:s})}catch(e){console.error(`[speeedy] Failed to save document:`,e),this.error=`Could not save this document. Try again, or paste a shorter text.`,fn(this.error,`error`);return}k(`reader-opened`,{source:this.loadedDocTitle?`file`:`paste`,words:n,startWordIndex:i}),this.previewOpen=!1,this.loadedDocTitle=``,this.loadedDocText=``,this.customTitle=``,this.pastedText=``,A(`reader`,{title:c.title,text:c.text,wordCount:c.wordCount},c.id,c.resumeWordIndex)}}createRenderRoot(){return this}static{this.WELCOME_DISMISSED_KEY=`speeedy:welcome-dismissed`}static{this.RECENT_MINIMIZED_KEY=`speeedy:recent-minimized`}static{this.PREVIEW_AUTO_OPEN_WORDS=400}async connectedCallback(){super.connectedCallback(),this.welcomeDismissed=localStorage.getItem(Rn.WELCOME_DISMISSED_KEY)!==null,this.recentMinimized=localStorage.getItem(Rn.RECENT_MINIMIZED_KEY)===`1`,this.savedDocs=await Ae(),(this.profile?.sessions?.length??0)===0&&this.savedDocs.length===0&&(this.pastedText=zn,this.loadedDocTitle=`Demo: The Science of Speed Reading`,this.loadedDocText=zn,this.customTitle=`Demo: The Science of Speed Reading`,this.inputTab=`text`),document.addEventListener(`paste`,this.handleGlobalPaste)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`paste`,this.handleGlobalPaste)}dismissWelcome(){localStorage.setItem(Rn.WELCOME_DISMISSED_KEY,`1`),this.welcomeDismissed=!0}cycleTheme(){let e=this.profile?.settings?.theme??`system`,t=(e===`system`?bt(e):e)===`light`?`dark`:`light`;yt(t);let n={...this.profile,settings:{...this.profile.settings,theme:t}};E(n),j(n)}themeIcon(e){return(e===`system`?bt(e):e)===`dark`?c`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
              </svg>`:c`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                d="M12 3v2m0 14v2M3 12H1m22 0h-2M4.929 4.929l1.414 1.414m11.314 11.314l1.414 1.414M4.929 19.071l1.414-1.414m11.314-11.314l1.414-1.414M12 8a4 4 0 100 8 4 4 0 000-8z"/>
            </svg>`}render(){let e=this.profile?.settings?.theme??`system`,t=(e===`system`?bt(e):e)===`dark`?`Theme: Dark — click for light`:`Theme: Light — click for dark`;return c`
      <div class="h-screen flex flex-col bg-base-100 overflow-hidden relative">

        <nav class="px-4 md:px-10 py-3 md:py-4 flex items-center justify-between shrink-0 gap-2 min-h-[48px]">
          <div class="flex items-center gap-2 md:gap-3 min-w-0">
            <a href="#/" class="btn btn-ghost btn-sm text-ui-muted gap-2 hover:text-base-content min-h-[44px] touch-manipulation">
              <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
              </svg>
              <span class="hidden sm:inline">Landing Page</span>
            </a>
            <span class="text-ui-muted-subtle text-sm select-none hidden sm:inline" aria-hidden="true">/</span>
            <span class="text-sm md:text-base tracking-[0.2em] md:tracking-[0.25em] font-light text-base-content select-none truncate">speeedy</span>
          </div>
          <div class="flex items-center gap-0.5 sm:gap-1 shrink-0">
            <button type="button" class="btn btn-ghost btn-sm gap-1.5 min-h-[44px] min-w-[44px] touch-manipulation" @click=${()=>A(`profile`)}>
              ${this.profile?.avatarImage?c`<img src=${this.profile.avatarImage} alt="Profile" class="w-6 h-6 rounded-full object-cover shrink-0" />`:c`<span class="text-base leading-none">${this.profile?.avatarEmoji??`📚`}</span>`}
              <span class="hidden sm:inline">${this.profile?.displayName??`Profile`}</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm gap-2 min-h-[44px] min-w-[44px] touch-manipulation" @click=${()=>A(`stats`)}>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              <span class="hidden sm:inline">Stats</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm gap-2 min-h-[44px] min-w-[44px] touch-manipulation" @click=${pn}>
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
              </svg>
              <span class="hidden sm:inline">Feedback</span>
            </button>
            <button
              type="button"
              class="btn btn-ghost btn-sm btn-circle min-h-[44px] min-w-[44px] touch-manipulation"
              title="${t}"
              aria-label="${t}"
              @click=${this.cycleTheme}
            >
              ${this.themeIcon(e)}
            </button>
          </div>
        </nav>

        <github-star-prompt .profile=${this.profile}></github-star-prompt>
        <donation-banner .profile=${this.profile}></donation-banner>

        <main class="flex-1 flex flex-col items-center justify-center px-4 min-h-0 overflow-auto">

          <div class="mb-5 md:mb-6 text-center select-none">
            <h1 class="text-2xl sm:text-3xl font-extralight tracking-tight text-base-content leading-tight mb-1">
              What are you reading <span class="font-semibold">today?</span>
            </h1>
            ${(this.profile?.sessions?.length??0)>0?c`
              <p class="text-xs text-ui-muted-subtle font-light">
                Your avg: <span class="font-mono text-ui-muted">${Math.round((this.profile?.sessions?.reduce((e,t)=>e+t.wpm,0)??0)/Math.max(this.profile?.sessions?.length??1,1))} WPM</span>
              </p>`:c`
              <p class="text-xs text-ui-muted-subtle font-light">
                Drop a file or paste text to start reading
              </p>`}
          </div>

          ${this.profile?.onboardingSeen&&(this.profile?.sessions?.length??0)===0?c`
            <div class="welcome-banner w-full max-w-xl mb-4 ${this.welcomeDismissed?`dismissed`:``}">
              <div class="rounded-xl bg-primary/8 border border-primary/20 px-4 py-3 flex items-start gap-3 relative">
                <div class="text-sm text-ui-muted font-light leading-relaxed pr-8">
                  A demo is loaded — hit <strong class="font-medium text-base-content">Begin Reading</strong> to try RSVP,
                  or paste your own text. <a href="#/benchmark" class="text-primary hover:underline underline-offset-2">Find your WPM →</a>
                </div>
                <button
                  type="button"
                  class="btn btn-ghost btn-xs btn-circle absolute top-2 right-2 text-ui-muted-subtle hover:text-base-content"
                  aria-label="Dismiss hint"
                  @click=${this.dismissWelcome}
                >
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            </div>
          `:``}

          <div class="w-full max-w-xl">
            <div class="bg-base-100 border border-base-200 rounded-xl md:rounded-2xl shadow-sm overflow-hidden">
              <div class="flex border-b border-base-200">
                ${[`file`,`text`].map(e=>c`
                  <button
                    type="button"
                    class="flex-1 py-3.5 md:py-3 text-sm transition-colors min-h-[44px] touch-manipulation
                      ${this.inputTab===e?`text-base-content font-medium border-b-2 border-primary -mb-px`:`text-ui-muted hover:text-base-content`}"
                    @click=${()=>{this.inputTab=e,this.error=``}}
                  >${e.charAt(0).toUpperCase()+e.slice(1)}</button>
                `)}
              </div>

              <div class="p-4 md:p-6">
                ${this.inputTab===`file`?this.renderFileTab():``}
                ${this.inputTab===`text`?this.renderTextTab():``}
              </div>

              ${this.error?c`
                <div class="mx-5 mb-4 flex items-center gap-2 text-error text-sm">
                  <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  ${this.error}
                </div>`:``}
            </div>
          </div>
        </main>

        ${this.savedDocs.length>0?this.renderLibrary():``}

        <start-preview-dialog
          .open=${this.previewOpen}
          .title=${this.customTitle.trim()||this.loadedDocTitle||`Choose where to start`}
          .text=${this.pastedText}
          @preview-close=${()=>{this.previewOpen=!1}}
          @preview-start=${e=>{this.handleStartReading(e.detail.startWordIndex)}}
        ></start-preview-dialog>

        <footer class="shrink-0 px-4 md:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-base-200/60">
          <span class="text-xs tracking-[0.3em] text-ui-muted-subtle font-light">speeedy</span>
          <div class="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs">
            <a href="#/learn" class="text-ui-muted hover:text-base-content transition-colors">Learn more about RSVP</a>
            <a href="#/promote" class="text-ui-muted hover:text-base-content transition-colors underline decoration-primary/30 underline-offset-4">Speeedy for Bloggers</a>
            <a href="#/privacy" class="text-ui-muted hover:text-base-content transition-colors">Privacy</a>
            <a href="#/terms" class="text-ui-muted hover:text-base-content transition-colors">Terms</a>
          </div>
        </footer>
      </div>
    `}renderFileTab(){return c`
      <speeedy-file-uploader
        label="Drop a file, or click to browse"
        hint="PDF · DOCX · DOC · TXT · EPUB · RTF · HTML · ODT · and more · up to 50 MB"
        @file-parsed=${this.handleFileParsed}
        @file-error=${this.handleFileError}
      ></speeedy-file-uploader>
    `}loadDemoText(){this.pastedText=zn,this.loadedDocTitle=`Demo: The Science of Speed Reading`,this.loadedDocText=zn,this.customTitle=`Demo: The Science of Speed Reading`,k(`demo-loaded`)}renderTextTab(){let e=D(this.pastedText),t=this.profile?.settings.wpm??300,n=e>0?Le(e,t):``,r=n?` · ~${n} at ${t} WPM`:``;return c`
      <div class="flex flex-col gap-4">
        ${this.loadedDocTitle?c`
          <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/8 border border-primary/15">
            <svg class="w-3.5 h-3.5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <span class="text-xs text-primary font-medium truncate">${this.loadedDocTitle}</span>
            <span class="text-xs text-ui-muted ml-auto shrink-0">extracted ✓</span>
          </div>
        `:``}
        ${this.pastedText?``:c`
          <div class="flex gap-2">
            <button
              class="btn btn-outline btn-sm flex-1 gap-2 border-dashed"
              @click=${this.loadDemoText}
            >
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
              Try a demo
            </button>
            <button
              class="btn btn-outline btn-sm gap-2 border-dashed"
              title="Load text from clipboard"
              @click=${()=>void this.pasteFromClipboard()}
            >
              ${M(Et,`w-3.5 h-3.5`)}
              Paste clipboard
            </button>
          </div>
        `}
        <speeedy-input
          id="doc-title-input"
          label="Title"
          placeholder="Pasted Text"
          .value=${this.customTitle}
          @change=${e=>{this.customTitle=e.detail.value}}
        ></speeedy-input>
        <speeedy-textarea
          id="doc-text-input"
          label="Text to read"
          placeholder="Paste your text here…"
          .value=${this.pastedText}
          min-height="7rem"
          max-height="14rem"
          @change=${e=>{this.pastedText=e.detail.value}}
        ></speeedy-textarea>
        ${e>=Rn.PREVIEW_AUTO_OPEN_WORDS?c`
          <p class="text-xs text-ui-muted font-light leading-relaxed -mt-1">
            Long document — use <span class="text-base-content/80">Preview</span> to skip copyright / front matter and start where the book begins.
          </p>
        `:``}
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs text-ui-muted font-mono">
            ${e>0?`${e.toLocaleString()} words${r}`:``}
          </span>
          <div class="flex gap-2 flex-wrap justify-end">
            ${this.pastedText?c`
              <button class="btn btn-ghost btn-sm" @click=${()=>{this.pastedText=``,this.loadedDocTitle=``,this.loadedDocText=``,this.customTitle=``}}>Clear</button>
            `:``}
            <button
              class="btn btn-outline btn-sm"
              data-umami-event="open-preview"
              ?disabled=${!this.pastedText.trim()}
              @click=${this.openPreview}
            >Preview</button>
            <button
              class="btn btn-primary btn-sm"
              data-umami-event="begin-reading"
              ?disabled=${!this.pastedText.trim()}
              @click=${()=>void this.handleStartReading()}
            >Begin Reading</button>
          </div>
        </div>
      </div>
    `}renderLibrary(){return c`
      <div class="w-full max-w-xl mt-4 mb-4 px-4 md:ml-4">
        <div class="flex items-center justify-between mb-3 px-1">
          <div class="flex items-center gap-2">
            ${M(Ct,`w-3.5 h-3.5 text-ui-muted-subtle`)}
            <span class="text-xs uppercase tracking-widest text-ui-muted-subtle font-medium">Recent</span>
          <button
              class="btn btn-ghost btn-xs btn-circle ml-1"
              title="${this.recentMinimized?`Show all`:`Minimize`}"
              aria-label="${this.recentMinimized?`Show recent documents`:`Minimize recent documents`}"
              aria-expanded="${!this.recentMinimized}"
              @click=${()=>{this.recentMinimized=!this.recentMinimized,localStorage.setItem(Rn.RECENT_MINIMIZED_KEY,this.recentMinimized?`1`:`0`)}}
            >
              <svg class="w-3.5 h-3.5 transition-transform duration-200 ${this.recentMinimized?`rotate-180`:``}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
          </div>
          ${this.savedDocs.length>3&&!this.recentMinimized?c`
            <button class="btn btn-ghost btn-xs text-xs text-ui-muted" @click=${()=>{sessionStorage.setItem(`speeedy:profile-tab`,`library`),A(`profile`)}}>View All →</button>
          `:``}
        </div>

        <div
          class="flex flex-col gap-1.5 overflow-y-auto pr-2 scrollbar-thin transition-all duration-300 ease-out"
          style="max-height: ${this.recentMinimized?`0px`:`220px`}; opacity: ${this.recentMinimized?`0`:`1`}; margin-top: ${this.recentMinimized?`-1rem`:`0`}"
        >
          ${this.savedDocs.length>0?this.savedDocs.slice(0,15).map(e=>this.renderDocCard(e)):``}
        </div>
      </div>
    `}renderDocCard(e){let t=e.completionPercent,n=t>=98?`Read again`:t>0?`Resume ${t}%`:`Start`,r=new Date(e.savedAt).toLocaleDateString(void 0,{month:`short`,day:`numeric`});return c`
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-base-200 hover:border-primary/30 transition-colors group">
        <div class="flex-1 min-w-0">
          <div class="text-sm font-medium text-base-content truncate">${e.title}</div>
          <div class="flex items-center gap-2 mt-0.5">
            ${M(Dt,`w-3 h-3 text-ui-muted-subtle`)}
            <span class="text-xs text-ui-muted-subtle font-light">${r} · ${e.wordCount.toLocaleString()} words</span>
          </div>
          ${t>0&&t<98?c`
            <div class="w-full h-0.5 bg-base-300 rounded-full mt-1.5 overflow-hidden">
              <div class="h-full bg-primary/50 rounded-full" style="width: ${t}%"></div>
            </div>
          `:``}
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button
            class="btn btn-ghost btn-xs btn-circle opacity-0 group-hover:opacity-100 transition-opacity text-ui-muted hover:text-base-content"
            title="Edit"
            aria-label="Edit ${e.title}"
            @click=${()=>{this.customTitle=e.title,this.pastedText=e.text,this.loadedDocTitle=e.title,this.loadedDocText=e.text,this.inputTab=`text`,window.scrollTo({top:0,behavior:`smooth`})}}
          >
            ${M(Rt,`w-3.5 h-3.5`)}
          </button>
          <button
            class="btn btn-ghost btn-xs btn-circle opacity-0 group-hover:opacity-100 transition-opacity text-error/60 hover:text-error"
            title="Remove"
            aria-label="Remove ${e.title}"
            @click=${async()=>{await Pe(e.id),this.savedDocs=await Ae()}}
          >
            ${M(Ut,`w-3.5 h-3.5`)}
          </button>
          <button
            class="btn btn-primary btn-xs gap-1.5 rounded-lg ml-1"
            data-umami-event="library-resume"
            @click=${()=>{let n=t>=98?0:e.resumeWordIndex;k(`reader-opened`,{source:`library`,words:e.wordCount}),A(`reader`,{title:e.title,text:e.text,wordCount:e.wordCount},e.id,n)}}
          >
            ${M(zt,`w-3 h-3`)} ${n}
          </button>
        </div>
      </div>
    `}};N([s({type:Object})],L.prototype,`profile`,void 0),N([a()],L.prototype,`pastedText`,void 0),N([a()],L.prototype,`error`,void 0),N([a()],L.prototype,`inputTab`,void 0),N([a()],L.prototype,`loadedDocTitle`,void 0),N([a()],L.prototype,`loadedDocText`,void 0),N([a()],L.prototype,`customTitle`,void 0),N([a()],L.prototype,`savedDocs`,void 0),N([a()],L.prototype,`welcomeDismissed`,void 0),N([a()],L.prototype,`recentMinimized`,void 0),N([a()],L.prototype,`previewOpen`,void 0),L=Rn=N([i(`app-page`)],L);var zn=`Every time you read a line of text, your eyes don't move smoothly, they jump. These rapid jumps are called saccades, and they happen three to four times per second. During each jump, you read nothing at all. That dead time adds up to roughly ten percent of every reading session, wasted on pure eye movement.

Rapid Serial Visual Presentation, or RSVP, eliminates saccades entirely. Instead of your eyes chasing words across a page, the words come to you, one at a time, at a fixed point on the screen. Your gaze stays perfectly still. The result is a significant reduction in the mechanical overhead of reading, which means more of your attention goes to understanding rather than scanning.

There is a second insight built into this app: the Optimal Recognition Point. Research by O'Regan and Jacobs showed that every word has a sweet spot, typically the letter just to the left of center, where the brain identifies the word fastest. Speeedy aligns every single word to this exact position. Your eye lands on the pivot, and recognition happens at peak efficiency, flash after flash.

Speed without comprehension is useless. That is why automatic pauses are inserted after punctuation, giving your working memory the fraction of a second it needs to consolidate each clause before the next one arrives. Combined with a gentle slow-start ramp at the beginning of each session, the experience is surprisingly comfortable even at speeds well above your normal reading pace.

The average adult reads at around two hundred and thirty-eight words per minute. With practice on RSVP, many readers comfortably reach four hundred words per minute while maintaining strong comprehension. You just experienced a small sample. Hit play on your own text and see what your number is.`,Bn=[`own`,`demo`,`share`],Vn=[`web`,`pwa`,`twa`,`share-link`],Hn=[`hn`,`x`,`reddit-speedreading`,`reddit-opensource`,`reddit-sideproject`,`reddit-studytips`,`ph`,`alternativeto`,`chrome-store`,`edge-store`,`amo`,`play`,`github`,`newsletter`,`changelog`,`readme`,`twa`,`other`],Un=[`0`,`1-6`,`7-29`,`30-89`,`90-plus`],Wn=[`1`,`2-5`,`6-20`,`21-plus`],Gn=[`txt`,`markdown`,`csv`,`html`,`docx`,`epub`,`odt`,`rtf`,`doc`,`pdf`,`mobi`,`azw3`,`fb2`,`other`],Kn=[`drm`,`scanned-pdf`,`unsupported`,`empty`,`encoding-suspect`,`too-big`],qn=`$exception`,Jn=[`unhandled_error`,`unhandled_rejection`,`render_error`,`parser_error`,`storage_error`,`audio_error`],Yn={frames:20,file:80,function:80,maxLine:1e7,maxCol:1e7,perVisit:5},Xn=`external`,Zn=5e4,Qn=400,$n=/^\/_app\/immutable\/(?:(?:chunks\/[A-Za-z0-9_-]{8}|entry\/(?:app|start|payload)\.[A-Za-z0-9_-]{8}|nodes\/[0-9]{1,3}\.[A-Za-z0-9_-]{8}|workers\/(?:kokoro\.)?worker-[A-Za-z0-9_-]{8}|workers\/chunks\/[A-Za-z0-9_-]{8})\.js|workers\/assets\/pdf\.worker\.min-[A-Za-z0-9_-]{8}\.mjs|assets\/pdf\.worker\.min\.[A-Za-z0-9_-]{8}\.mjs)$/,er=/^[A-Za-z_$][A-Za-z0-9_$]{0,39}(?:\.[A-Za-z_$][A-Za-z0-9_$]{0,39}){0,3}$/,tr=/^[a-z][a-z0-9+.-]*:\/\/[^/?#]*/i;function nr(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function rr(e){return e===`external`||typeof e==`string`&&e.length<=Yn.file&&$n.test(e)}function ir(e){return e===`?`||typeof e==`string`&&e.length<=Yn.function&&er.test(e)}function ar(e,t){return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=t}function or(){let e=globalThis.location?.origin;return typeof e==`string`&&e!==`null`?e:void 0}function sr(e){let t=tr.exec(e)?.[0],n=or();if(t!==void 0&&n!==void 0&&t!==n)return Xn;let r=e.replace(tr,``).split(/[?#]/,1)[0];return rr(r)?r:Xn}function cr(e){let t=e.replace(/^(?:async|new)\s+/,``).trim();return ir(t)?t:`?`}var lr=/^at (?:(.+?) \()?(.+?):(\d+):(\d+)\)?$/,ur=/^(.*?)@(.+?):(\d+):(\d+)$/;function dr(e){let t=e.trim(),n=t.startsWith(`at `)?lr.exec(t):ur.exec(t);if(!n)return null;let[,r,i,a,o]=n,s=Number(a),c=Number(o);if(!ar(s,Yn.maxLine)||!ar(c,Yn.maxCol))return null;let l=sr(i);return l===`external`?{file:l,line:0,col:0,function:`?`}:{file:l,line:s,col:c,function:cr(r??``)}}function fr(e,t){try{let n=e[t];return typeof n==`string`?n:``}catch{return``}}function pr(e,t){if(t===``)return e;let n=e.indexOf(t);if(n<0)return e;let r=e.slice(0,n),i=e.slice(n+t.length),a=r===``||/^[^\n]*: ?$/.test(r),o=i===``||i.startsWith(`
`);return a&&o?i:e}function mr(e){if(typeof e!=`object`||!e)return[];let t=fr(e,`stack`).slice(0,Zn);if(t===``)return[];let n=pr(t,fr(e,`message`)).split(`
`,Qn),r=[];for(let e of n){let t=dr(e);if(t&&r.push(t),r.length===Yn.frames)break}return r}function hr(e,t){return{event:qn,properties:{code:t,frames:mr(e)}}}var gr=[`file`,`line`,`col`,`function`];function _r(e){return nr(e)?Object.keys(e).some(e=>!gr.includes(e))?`unknown_property`:gr.some(t=>!Object.hasOwn(e,t))?`missing_property`:!rr(e.file)||!ar(e.line,Yn.maxLine)||!ar(e.col,Yn.maxCol)||!ir(e.function)||e.file===`external`&&(e.line!==0||e.col!==0||e.function!==`?`)?`bad_property_value`:null:`bad_property_value`}function vr(e){if(!nr(e))return{ok:!1,reason:`bad_properties`};if(Object.keys(e).some(e=>e!==`code`&&e!==`frames`))return{ok:!1,reason:`unknown_property`};if(!Object.hasOwn(e,`code`)||!Object.hasOwn(e,`frames`))return{ok:!1,reason:`missing_property`};let{code:t,frames:n}=e;if(typeof t!=`string`||!Jn.includes(t)||!Array.isArray(n)||n.length>Yn.frames)return{ok:!1,reason:`bad_property_value`};let r=[];for(let e of n){let t=_r(e);if(t)return{ok:!1,reason:t};let{file:n,line:i,col:a,function:o}=e;r.push({file:n,line:i,col:a,function:o})}return{ok:!0,properties:{code:t,frames:r}}}var yr=[`1-5`,`6-10`,`11-20`,`21-30`,`31-60`,`61-plus`],br=[`1`,`2-3`,`4-7`,`8-14`,`15-30`,`31-plus`],xr={pipeline_check:{description:`Proves flags work end to end. No feature reads it; delete it once a real flag is declared.`,variants:[`off`,`on`],fallback:`off`}};function Sr(e){return Object.fromEntries(Object.entries(e).map(([e,t])=>[`exp_${e}`,{kind:`enum`,optional:!0,values:t.variants}]))}var Cr=`en.es.fr.de.it.pt.nl.sv.da.no.fi.pl.cs.sk.sl.hr.sr.ru.uk.bg.tr.el.hu.ro.ar.he.hi.ja.ko.zh.other`.split(`.`),wr=[`speeedy`,`speeedy_building`],Tr=[`home`,`stats`,`account`,`support`,`plus`,`about`,`changelog`,`other`],Er=`feedback_sent`,Dr=2e3,Or={google:`Google`,ai:`ChatGPT or another AI`,reddit:`Reddit`,school:`School or teacher`,friend:`Friend`,other:`Other`},kr={study:`Study`,work:`Work`,leisure:`Leisure`,training:`Training to read faster`},Ar={very:`Very disappointed`,somewhat:`Somewhat disappointed`,not:`Not disappointed`},jr={good:`Good`,ok:`OK`,bad:`Bad`},Mr={ai:`AI summaries and quizzes`,languages:`More languages`,voices:`More voices`,other:`Something else`,nothing:`Nothing`},Nr={bug:`A bug`,idea:`An idea`,praise:`Praise`,other:`Something else`},Pr={reading:`Reading`,files:`Opening files`,listen:`Listen`,library:`Library and stats`,other:`Something else`};function Fr(e){return Object.keys(e)}var Ir=e=>`00000000-0000-4000-8000-${String(e).padStart(12,`0`)}`;function Lr(e,t,n){return{surveyId:Ir(e),questions:[{prop:`answer`,questionId:Ir(100+e),question:t,choices:n}]}}Lr(1,`How did you find Speeedy?`,Or),Lr(2,`What are you mainly reading?`,kr),Lr(3,`How would you feel if Speeedy disappeared?`,Ar),Lr(4,`How does the on-device voice sound?`,jr),Lr(5,`What should Speeedy add next?`,Mr),Ir(6),Ir(106),Ir(107),Ir(108);var Rr=`/./reader./library./stats./training./training/course./training/course/[lesson]./training/sprints./training/chunk-width./s./account/[page]./reading-speed-test./pdf-speed-reader./epub-speed-reader./adhd-reading-tool./text-to-speech-reader./spreeder-alternative./learn./learn/[slug]./share-link./support./plus./privacy./privacy/events./terms./changelog./classic.other`.split(`.`),R={kind:`bool`,optional:!0};function zr(e,t){return{origin:`client`,kind:`survey`,schemaVersion:1,description:e,props:{answer:{kind:`enum`,values:t}}}}var Br={$pageview:{origin:`client`,kind:`product`,schemaVersion:1,description:`A page or screen was opened. Carries the route pattern only: no query, no hash, no title.`,props:{route:{kind:`enum`,values:Rr}}},feature_survey_answered:{origin:`client`,kind:`survey`,schemaVersion:1,description:`One answer sheet of the feature survey: a yes or no per idea, what the reader reads, and an optional own idea in free text.`,props:{idea_listen_voices:R,idea_sync:R,idea_browser_button:R,idea_speed_training:R,idea_comprehension_check:R,idea_photo_to_text:R,idea_read_later:R,idea_focus_settings:R,idea_classroom:R,idea_bilingual:R,idea_ai_help:R,own_idea:{kind:`text`,max:500,optional:!0},reads:{kind:`enum`,optional:!0,values:[`articles`,`books`,`papers`,`documents`,`fiction`,`news`,`other`]}}},survey_found:zr(`The answer to the one-question survey 'How did you find Speeedy?', asked once after a first minute of reading. One fixed choice.`,Fr(Or)),survey_reading:zr(`The answer to the one-question survey 'What are you mainly reading?', asked once after the third Session. One fixed choice.`,Fr(kr)),survey_disappointment:zr(`The answer to the one-question survey 'How would you feel if Speeedy disappeared?', asked once after the fifth Session. One fixed choice.`,Fr(Ar)),survey_voice_rating:zr(`A rating of the on-device voice, asked once after the reader has listened to it. One fixed choice.`,Fr(jr)),survey_next:zr(`The answer to the one-question survey 'What should Speeedy add next?', asked once, after the tenth Session or of a Plus subscriber. One fixed choice.`,Fr(Mr)),feedback_sent:{origin:`client`,kind:`survey`,schemaVersion:1,description:`A feedback message a reader typed and sent: what it is about, which part of Speeedy, the message itself, and the app version, route and surface it was sent from. No email address, and no document text unless the reader typed it in.`,props:{topic:{kind:`enum`,values:Fr(Nr)},area:{kind:`enum`,values:Fr(Pr)},message:{kind:`text`,max:Dr},app_version:{kind:`text`,max:32},route:{kind:`enum`,values:Rr},surface:{kind:`enum`,values:Vn}}},daily_goal_met:{origin:`client`,kind:`product`,schemaVersion:1,description:`A reader's reading for the day reached their Daily Goal. Carries the goal and the Streak as buckets only, never exact numbers, a date or any text.`,props:{goal_minutes:{kind:`enum`,values:yr},streak_days:{kind:`enum`,values:br}}},lesson_started:{origin:`client`,kind:`product`,schemaVersion:1,description:`A reader started a Lesson. Only the Lesson number is sent.`,props:{lesson:{kind:`int`,min:1,max:7}}},lesson_finished:{origin:`client`,kind:`product`,schemaVersion:1,description:`A reader finished a Lesson. Only the Lesson number is sent.`,props:{lesson:{kind:`int`,min:1,max:7}}},check_shown:{origin:`client`,kind:`product`,schemaVersion:1,description:`The Check yourself button was offered, counted once for each part read. Nothing else is sent.`,props:{}},check_opened:{origin:`client`,kind:`product`,schemaVersion:1,description:`A reader opened Check yourself, counted once for each part read. Nothing else is sent.`,props:{}},check_finished:{origin:`client`,kind:`product`,schemaVersion:1,description:`A reader showed the text again in Check yourself, counted once for each part read. Carries which way they chose (typing, filling in blanks or just thinking) and nothing about what they wrote, how much, or how it compared.`,props:{way:{kind:`enum`,values:[`type`,`blanks`,`think`]}}},listen_start:{origin:`client`,kind:`product`,schemaVersion:1,description:"A reader started Listen on a text. Carries the text's language as one of a fixed list (`other` for the rest) and nothing else: no voice, no title, no text.",props:{document_language:{kind:`enum`,values:Cr}}},session_started:{origin:`client`,kind:`product`,schemaVersion:1,description:"A reading Session started. Carries where the text came from, the surface Speeedy runs on, the launch channel from the first address (only from a fixed list, otherwise `other`, and left out when there was none), whether this is the first month of reading this device has not yet counted, and two buckets the device works out from its own Sessions: days since the first Session and lifetime Sessions. No date, no count, no text.",props:{source:{kind:`enum`,values:Bn},surface:{kind:`enum`,values:Vn},ref:{kind:`enum`,values:Hn,optional:!0},first_this_month:{kind:`bool`},days_since_first:{kind:`enum`,values:Un},lifetime_sessions:{kind:`enum`,values:Wn}}},theme_editor_opened:{origin:`client`,kind:`product`,schemaVersion:1,description:`A reader opened the Custom Theme editor, to make a theme or edit one. A count only: no colour, no name and no starting Theme.`,props:{}},theme_saved:{origin:`client`,kind:`product`,schemaVersion:1,description:`A Custom Theme was saved. Sent only when the save worked. A count only: no colour, no name and no starting Theme.`,props:{}},file_uploaded:{origin:`client`,kind:`product`,schemaVersion:1,description:"A file was opened and read. Carries its format as one of a fixed list (`other` for the rest): no name, no size, no word count, no text.",props:{format:{kind:`enum`,values:Gn}}},parse_failed:{origin:`client`,kind:`product`,schemaVersion:1,description:`A file could not be read. Carries the reason as one of a fixed list: no name, no message, no text.`,props:{reason:{kind:`enum`,values:Kn}}},checkout_started:{origin:`server`,kind:`product`,schemaVersion:1,description:`The Worker opened a hosted checkout for the Plus plan, which offers annual and monthly. Carries only whether the launch price was offered.`,props:{offer:{kind:`enum`,values:[`launch`,`standard`]}}},newsletter_signup:{origin:`server`,kind:`product`,schemaVersion:1,description:`A reader asked to join the newsletter and the signup was passed on for confirmation. Carries the topic and the page of the form only, never the address.`,props:{topic:{kind:`enum`,values:wr},page:{kind:`enum`,values:Tr}}},voice_request:{origin:`server`,kind:`product`,schemaVersion:1,description:`A Server Voice request handled by the Worker. Carries only its outcome enum, never the sentence text, the voice or the Account.`,props:{outcome:{kind:`enum`,values:[`ok`,`warm`,`budget_paused`,`quota_exceeded`,`too_many_in_flight`,`rate_limited`,`timeout`,`upstream_error`,`bad_request`]}}}};function Vr(e,t){let n=Sr(t);return Object.fromEntries(Object.entries(e).map(([e,t])=>[e,t.origin===`client`?{...t,props:{...t.props,...n}}:t]))}var Hr=Vr(Br,xr);function Ur(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function Wr(e,t){switch(e.kind){case`enum`:return typeof t==`string`&&e.values.includes(t);case`int`:return typeof t==`number`&&Number.isInteger(t)&&t>=e.min&&t<=e.max;case`bool`:return typeof t==`boolean`;case`text`:return typeof t==`string`&&Array.from(t).length<=e.max}}function Gr(e,t,n){if(!Object.hasOwn(e,t))return{ok:!1,reason:`unknown_event`};let r=e[t],i=n??{};if(!Ur(i))return{ok:!1,reason:`bad_properties`};let a={};for(let[e,t]of Object.entries(i)){if(!Object.hasOwn(r.props,e))return{ok:!1,reason:`unknown_property`};if(!Wr(r.props[e],t))return{ok:!1,reason:`bad_property_value`};a[e]=t}for(let[e,t]of Object.entries(r.props))if(!t.optional&&!Object.hasOwn(a,e))return{ok:!1,reason:`missing_property`};return{ok:!0,schemaVersion:r.schemaVersion,properties:a}}function Kr(e,t){return Object.fromEntries(Object.entries(e).filter(([,e])=>e.origin===t))}function qr(e){return Kr(e,`client`)}function Jr(e){let t=e.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/?#]*/i,``);return t=t.split(/[?#]/,1)[0],t.startsWith(`/`)||(t=`/${t}`),t.length>1&&(t=t.replace(/\/+$/,``)),{event:`$pageview`,properties:{route:Yr(t)}}}function Yr(e){let t=Rr.filter(e=>e!==`other`),n=t.find(t=>t===e);if(n)return n;let r=e.split(`/`);return t.find(e=>{let t=e.split(`/`);return t.length===r.length&&t.every((e,t)=>e.startsWith(`[`)&&r[t]!==``||e===r[t])})??`other`}var Xr=2e3;function Zr(e={}){let t=e.endpoint??`/api/e`,n=e.fetch??((...e)=>globalThis.fetch(...e)),r=e.schedule??(e=>void setTimeout(e,Xr)),i=(e.randomUUID??(()=>crypto.randomUUID()))(),a=qr(Hr),o=[],s=!1,c=e=>n(t,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(e),credentials:`omit`,referrerPolicy:`no-referrer`,keepalive:!0});async function l(){s=!1;let e=[];for(let t=0;t<o.length;t+=20)e.push(o.slice(t,t+20));o=[];for(let t of e)try{await c({visit:i,events:t})}catch{}}function u(e){o.push(e),s||(s=!0,r(()=>void l()))}function d(t,n){let r=typeof n==`object`&&n&&!Array.isArray(n)?{...n,...e.experiments?.()}:n;return Gr(a,t,r)}function f(e,t){if(e===`feedback_sent`)return!1;let n=d(e,t);return n.ok?(u({event:e,properties:n.properties}),!0):!1}let p=new Set;function m(e,t){if(p.size>=Yn.perVisit)return!1;let n=vr(hr(e,t).properties);if(!n.ok)return!1;let[r]=n.properties.frames,i=r?`${t}|${r.file}|${r.line}|${r.col}|${r.function}`:`${t}|`;return!p.has(i)&&(p.add(i),u({event:qn,properties:{...n.properties}}),!0)}return{visitId:i,track:(e,t)=>f(e,t),trackPageview(e){let t=Jr(e);return f(t.event,t.properties)},trackError:m,async sendFeedback(e,t){let n=d(Er,e);if(!n.ok)return`failed`;try{let e=await c({visit:i,website:t,events:[{event:Er,properties:n.properties}]});return e.status===202?`sent`:e.status===429?`rate_limited`:`failed`}catch{return`failed`}},flush:l}}Object.freeze({deleted:!0}),{title:300,url:2048,language:35,blocks:5e4,characters:5e6,spans:2e5,href:2048}.href*4;var Qr=`/classic/`,$r=()=>typeof matchMedia==`function`&&matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0;function ei(e={}){let t=Zr({fetch:e.fetch,schedule:e.schedule,randomUUID:e.randomUUID}),n=e.standalone??$r,r=!1;return{trackPageview(){r||(r=!0,t.trackPageview(Qr))},async sendMissing(e,r){let i=e.trim().slice(0,Dr);return i===``?`failed`:t.sendFeedback({topic:`idea`,area:`other`,message:i,app_version:`classic`,route:`/classic`,surface:n()?`pwa`:`web`},r)}}}var ti;function ni(){return ti??=ei(),ti}var ri=`classic-retirement-date`;function ii(e){if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return``;let t=new Date(e);return Number.isFinite(t.getTime())&&t.toISOString().slice(0,10)===e?e:``}var ai=2592e6,oi=new Intl.DateTimeFormat(`en`,{dateStyle:`long`,timeZone:`UTC`}),si=class extends n{constructor(...e){super(...e),this.open=!1,this.message=``,this.status=`idle`,this.opener=null,this.show=e=>{e.preventDefault(),this.opener=e.currentTarget,this.open=!0,this.message=``,this.status=`idle`,requestAnimationFrame(()=>this.querySelector(`textarea`)?.focus())},this.hide=()=>{this.open=!1,this.opener?.focus()},this.submit=async e=>{if(e.preventDefault(),!this.message.trim()||this.status===`sending`)return;let t=this.querySelector(`input[name="website"]`)?.value??``;this.status=`sending`,this.status=await ni().sendMissing(this.message,t).catch(()=>`failed`)}}createRenderRoot(){return this}renderDialog(){if(!this.open)return o;let e=this.status===`sending`;return c`
      <speeedy-dialog open @speeedy-dialog-close=${this.hide}>
        <div class="w-[min(28rem,calc(100vw-2rem))] bg-base-100 rounded-2xl shadow-2xl border border-base-200">
          <div class="p-6">
            <div class="flex justify-between items-center mb-4">
              <h3 class="font-semibold text-lg" id="classic-missing-title">What is missing from 2.0?</h3>
              <button type="button" class="btn btn-ghost btn-circle btn-sm" aria-label="Close" @click=${this.hide}>
                ${M(qt,`w-4 h-4`)}
              </button>
            </div>
            ${this.status===`sent`?c`
                <div class="py-6" role="status">
                  <p class="font-medium text-lg">Thank you.</p>
                  <p class="text-ui-muted mt-1">Every message is read, and it helps decide what 2.0 gets next.</p>
                  <button type="button" class="btn btn-ghost mt-6" @click=${this.hide}>Close</button>
                </div>
              `:c`
                <form class="flex flex-col gap-4" aria-labelledby="classic-missing-title" @submit=${this.submit}>
                  <label class="flex flex-col gap-1.5">
                    <span class="text-sm text-ui-muted">What did you use in Classic that 2.0 does not do yet?</span>
                    <textarea
                      name="message"
                      class="textarea textarea-bordered w-full min-h-32"
                      maxlength=${Dr}
                      .value=${this.message}
                      @input=${e=>{this.message=e.target.value}}
                    ></textarea>
                  </label>
                  <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden">
                    <label>Website <input type="text" name="website" tabindex="-1" autocomplete="off" /></label>
                  </div>
                  <p class="text-ui-muted text-sm">
                    Only this message is sent: no email, no account. Please leave out anything personal.
                  </p>
                  ${this.status===`failed`?c`<p class="text-error text-sm" role="alert">Could not send. Try again in a moment.</p>`:o}
                  ${this.status===`rate_limited`?c`<p class="text-error text-sm" role="alert">Too many messages just now. Wait a minute and try again.</p>`:o}
                  <button type="submit" class="btn btn-primary" ?disabled=${!this.message.trim()||e}>
                    ${e?`Sending…`:`Send`}
                  </button>
                </form>
              `}
          </div>
        </div>
      </speeedy-dialog>
    `}renderRetirementNotice(){let e=ii(document.querySelector(`meta[name="${ri}"]`)?.content);if(!e)return o;let t=Date.parse(e),n=new Date,r=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());return t<=r||t>r+ai?o:c`<p>Speeedy Classic will retire on <time datetime=${e}>${oi.format(t)}</time>.</p>`}render(){return c`
      <div class="border-b border-base-200/80 bg-base-200/30 px-4 py-1.5 text-center text-sm" role="region" aria-label="Speeedy Classic">
        <p>
          <a href="/library" class="underline underline-offset-2">Back to Speeedy 2.0</a>
          <span aria-hidden="true">·</span>
          <a href="#classic-missing-title" class="underline underline-offset-2" aria-haspopup="dialog" @click=${this.show}>Tell us what's missing</a>
        </p>
        ${this.renderRetirementNotice()}
      </div>
      ${this.renderDialog()}
    `}};N([a()],si.prototype,`open`,void 0),N([a()],si.prototype,`message`,void 0),N([a()],si.prototype,`status`,void 0),si=N([i(`classic-banner`)],si);var ci=[{id:`deep-ocean`,title:`The Deep Ocean`,wordCount:311,text:`The deep ocean covers more than sixty percent of Earth's surface, yet until the twentieth century humans knew almost nothing about it. For most of history the sea floor was a mystery: too dark, too cold, and too deep to explore. That changed when technology allowed scientists to descend beyond the reach of sunlight.

The first systematic surveys of the deep sea began in the 1870s, when the British research vessel HMS Challenger spent four years crossing the world's oceans. The crew dropped weighted lines to measure depths and dragged nets along the bottom to collect specimens. They found that the ocean floor was not flat and featureless as many had assumed, but marked by vast mountain ranges, wide plains, and very deep trenches.

Modern ocean science uses very different tools. Sonar maps the sea floor by emitting sound pulses and measuring how long they take to return. Remotely operated vehicles, or ROVs, carry cameras and robotic arms to depths of several kilometres. These machines have revealed entire ecosystems clustered around hydrothermal vents — cracks in the ocean floor where superheated water rich in minerals escapes from within the Earth. Communities of tube worms, shrimp, and crabs thrive there without any sunlight at all, drawing energy from chemicals rather than from the sun.

The deepest point in the ocean is the Challenger Deep, located in the western Pacific at the southern end of the Mariana Trench. It reaches approximately eleven kilometres below the surface, making it deeper than Mount Everest is tall. Only a handful of crewed submersibles have ever reached the bottom. The pressure there is more than a thousand times the pressure at sea level.

Scientists think the deep ocean may hold clues about the origins of life on Earth and possibly about conditions on other worlds where liquid water exists beneath frozen surfaces.`,questions:[{q:`What fraction of Earth's surface is covered by the deep ocean?`,options:[`About 30%`,`About 40%`,`More than 60%`,`About 80%`],correct:2},{q:`What was the name of the British research vessel that conducted the first systematic deep-sea surveys in the 1870s?`,options:[`HMS Discovery`,`HMS Challenger`,`HMS Endeavour`,`HMS Beagle`],correct:1},{q:`What did early scientists discover about the ocean floor?`,options:[`It was completely flat and featureless`,`It was covered entirely in sand`,`It had mountain ranges, plains, and deep trenches`,`It was too deep to measure`],correct:2},{q:`How does sonar map the sea floor?`,options:[`By taking photographs from satellites`,`By sending down divers with cameras`,`By emitting sound pulses and measuring return time`,`By dragging weighted nets along the bottom`],correct:2},{q:`What are hydrothermal vents?`,options:[`Underwater volcanoes that erupt lava`,`Cracks where superheated mineral-rich water escapes from within the Earth`,`Tunnels dug by deep-sea creatures`,`Cold water springs on the ocean floor`],correct:1},{q:`How do creatures living near hydrothermal vents obtain energy?`,options:[`From sunlight filtered through deep water`,`From chemicals, not sunlight`,`By feeding on fish that sink from above`,`From heat radiation alone`],correct:1},{q:`Where is the Challenger Deep located?`,options:[`In the Atlantic Ocean near the Azores`,`In the Indian Ocean south of Sri Lanka`,`In the western Pacific at the southern end of the Mariana Trench`,`In the Arctic Ocean near Greenland`],correct:2},{q:`How deep is the Challenger Deep approximately?`,options:[`About 5 kilometres`,`About 8 kilometres`,`About 11 kilometres`,`About 15 kilometres`],correct:2},{q:`How does the pressure at the Challenger Deep compare to sea-level pressure?`,options:[`About 10 times greater`,`About 100 times greater`,`More than 1,000 times greater`,`About 500 times greater`],correct:2},{q:`What do scientists think the deep ocean might provide clues about?`,options:[`The age of the universe`,`The origins of life on Earth and conditions on other worlds with liquid water`,`The causes of earthquakes and volcanic eruptions only`,`The composition of Earth's atmosphere millions of years ago`],correct:1}]},{id:`sleep-science`,title:`The Science of Sleep`,wordCount:308,text:`Sleep occupies roughly a third of a human life, yet for centuries it was thought to be little more than a passive state of rest. Modern neuroscience has overturned that view. Sleep is now understood as a period of intense biological activity, essential for memory, immune function, emotional regulation, and the clearance of metabolic waste from the brain.

During sleep, the brain cycles through several distinct stages. The earliest stages show slow, synchronised electrical activity as the body relaxes and temperature drops. After about ninety minutes, the brain enters REM, or rapid eye movement sleep, when brain activity resembles wakefulness. Most vivid dreaming happens in REM. A typical night has four to six of these cycles, with REM periods growing longer toward morning.

A major discovery of recent decades is a system called the glymphatic network. During sleep, channels around the brain's blood vessels widen, allowing cerebrospinal fluid to flush through brain tissue and clear away proteins that build up during waking hours. One of these proteins is amyloid-beta, which is linked to Alzheimer's disease when it accumulates. Poor sleep over many years may increase the risk of neurodegenerative conditions.

Memory consolidation also happens in sleep. While people are awake, the hippocampus records new experiences in a fast but temporary form. During deep sleep, those memories are replayed and transferred to the cortex for long-term storage. Students who sleep well after studying remember more than those who stay awake.

Sleep needs vary with age. Newborns require up to seventeen hours, adolescents around nine, and most adults between seven and nine hours per night. Chronic sleep restriction, even by just one or two hours a night, accumulates into what researchers call a sleep debt that impairs cognition and mood significantly.`,questions:[{q:`How did scientists historically view sleep?`,options:[`As a period of intense brain activity`,`As a passive state of rest`,`As essential for memory only`,`As a state similar to being awake`],correct:1},{q:`What is REM sleep?`,options:[`The earliest stage with slow brain activity`,`A phase where the body temperature rises rapidly`,`A phase of brain activity resembling wakefulness where most vivid dreaming occurs`,`A stage unique to children`],correct:2},{q:`How long does a typical sleep cycle last before the first REM phase?`,options:[`About 30 minutes`,`About 60 minutes`,`About 90 minutes`,`About 120 minutes`],correct:2},{q:`What is the glymphatic network?`,options:[`A system of neurons responsible for dreaming`,`Channels around brain blood vessels that flush away metabolic waste during sleep`,`The part of the brain that controls REM cycles`,`A hormone system that regulates sleep timing`],correct:1},{q:`Which protein is associated with Alzheimer's disease when it builds up?`,options:[`Serotonin`,`Dopamine`,`Amyloid-beta`,`Cortisol`],correct:2},{q:`Where does the brain initially store new experiences during wakefulness?`,options:[`The cortex`,`The cerebellum`,`The hippocampus`,`The amygdala`],correct:2},{q:`What happens to memories during deep sleep?`,options:[`They are erased to free up space`,`They are replayed and transferred from the hippocampus to the cortex`,`They are locked in the hippocampus permanently`,`They are converted to dreams`],correct:1},{q:`How many sleep cycles does a typical night contain?`,options:[`One to two`,`Two to three`,`Four to six`,`Eight to ten`],correct:2},{q:`How many hours of sleep do most adults need per night?`,options:[`5–6 hours`,`6–7 hours`,`7–9 hours`,`10–12 hours`],correct:2},{q:`What did research show about students who sleep well after studying?`,options:[`They perform worse on tests due to reduced alertness`,`They remember more than those who stay awake`,`They experience more vivid dreams about the material`,`Sleep has no significant effect on memory retention`],correct:1}]},{id:`urban-forests`,title:`Urban Forests`,wordCount:302,text:`Cities are often seen as hostile to nature: expanses of concrete, glass, and steel with little room for living things. Research shows that trees in urban settings provide such clear benefits that many planners now treat them as essential infrastructure, on a par with roads and water pipes.

The most immediate effect of urban trees is thermal. A single mature tree can transpire hundreds of litres of water per day, cooling the surrounding air through evaporation in much the same way that sweating cools the human body. In dense cities, where asphalt and dark rooftops absorb and re-radiate heat, this effect can reduce local temperatures by several degrees. As global temperatures rise, planners in many cities now treat tree canopy coverage as a formal target, measuring it alongside indicators like air quality and flood risk.

Trees also intercept rainfall. Their leaves and branches slow the descent of water, giving soil time to absorb it rather than allowing it to run off directly into drains. A mature oak can intercept tens of thousands of litres of rainfall per year, reducing the burden on sewer systems during heavy storms — a problem that becomes more acute as precipitation events grow more intense with climate change.

The psychological effects are less obvious but have been studied. Work using satellite imagery and self-reported wellbeing data has found consistent links between street tree density and lower rates of depression, anxiety, and stress. Proximity to greenery appears to restore attention and reduce physiological markers of tension, even in brief exposures.

Despite these benefits, urban trees are expensive to plant and maintain, and many cities in lower-income regions lack the budgets to establish meaningful canopy cover. Researchers argue that closing this gap is both an environmental and a public health equity issue.`,questions:[{q:`How do urban trees help cool cities?`,options:[`By blocking sunlight with their canopies alone`,`By transpiring water which cools the surrounding air through evaporation`,`By absorbing heat into their trunks`,`By creating wind tunnels between buildings`],correct:1},{q:`What happens to heat in dense cities with lots of asphalt?`,options:[`It is reflected back into space`,`It is absorbed by the ground and dissipates overnight`,`It is absorbed and re-radiated by asphalt and dark rooftops`,`It has no effect on local temperature`],correct:2},{q:`How do urban trees help manage rainfall?`,options:[`They pump water underground into aquifers`,`Their leaves and branches slow water's descent, giving soil time to absorb it`,`They channel rainwater directly into rivers`,`They have no significant effect on water management`],correct:1},{q:`Approximately how much rainfall can a mature oak intercept per year?`,options:[`Hundreds of litres`,`Thousands of litres`,`Tens of thousands of litres`,`Hundreds of thousands of litres`],correct:2},{q:`What psychological benefits have been linked to street trees?`,options:[`Improved mathematical performance`,`Lower rates of depression, anxiety, and stress`,`Better sleep quality only`,`Increased social aggression`],correct:1},{q:`What data did researchers use to study trees and wellbeing?`,options:[`Hospital records and pollution sensors`,`Satellite imagery and self-reported wellbeing data`,`Soil samples and air quality monitors`,`Traffic data and crime statistics`],correct:1},{q:`How are urban trees now being regarded by city planners?`,options:[`As decorative features with limited practical value`,`As essential infrastructure on a par with roads and water pipes`,`As an obstacle to urban development`,`As a luxury only wealthy cities can afford`],correct:1},{q:`What makes rainfall events worse with climate change, according to the passage?`,options:[`Cities get more snow instead of rain`,`Drainage systems are being removed`,`Precipitation events grow more intense`,`Soil becomes permanently saturated`],correct:2},{q:`What is described as a barrier to urban tree planting in some regions?`,options:[`Lack of suitable tree species`,`Opposition from residents`,`Limited budgets in lower-income cities`,`Soil that cannot support large trees`],correct:2},{q:`What does the passage argue about the gap in urban tree coverage?`,options:[`It is mainly an aesthetic problem`,`It is not worth addressing given the cost`,`It is an issue of public health equity, not just environment`,`It only matters in tropical climates`],correct:2}]},{id:`invention-writing`,title:`The Invention of Writing`,wordCount:305,text:`Writing is so central to modern life that it is easy to forget how recently it was invented. For the vast majority of human history, knowledge was transmitted orally — through story, song, and memory. The earliest writing systems emerged only around five thousand years ago, and their invention appears to have been driven not by a desire to record literature or preserve history, but by the mundane demands of trade and administration.

The oldest known writing comes from ancient Mesopotamia, the region between the Tigris and Euphrates rivers in what is now Iraq. Archaeologists have excavated clay tablets inscribed with small pictograms representing goods and numbers. These early records were essentially receipts — lists of grain deliveries, livestock counts, and temple revenues. The system that produced them, called cuneiform, evolved over several centuries from simple pictures into abstract wedge-shaped marks pressed into wet clay with a reed stylus.

A similar story unfolded in ancient Egypt, where hieroglyphics developed as an independent writing system around the same period. Egyptian writing combined pictorial symbols representing objects with phonetic signs representing sounds, allowing scribes to transcribe names and spoken language more precisely. A third independent writing system emerged in China, and possibly a fourth in Mesoamerica, suggesting that the invention of writing, while rare, is something that human societies under sufficient organisational pressure tend to discover.

The spread of writing transformed societies. It allowed laws to be codified and applied consistently, contracts to be enforced across time and distance, and knowledge to accumulate beyond what any single memory could hold. Literate civilisations could coordinate larger populations, sustain more complex institutions, and preserve what they learned across generations.

Yet writing also created new inequalities. Literacy required training and access to materials, which meant that for most of human history, only a small elite could read and write.`,questions:[{q:`What primarily drove the invention of writing, according to the passage?`,options:[`A desire to record poetry and literature`,`Religious ceremonies requiring sacred texts`,`Trade and administrative demands`,`The wish to preserve historical events`],correct:2},{q:`Where did the oldest known writing originate?`,options:[`Ancient Egypt`,`Ancient China`,`Ancient Mesopotamia`,`Ancient Mesoamerica`],correct:2},{q:`What were the earliest clay tablets mainly used to record?`,options:[`Military strategies and battle plans`,`Religious texts and prayers`,`Receipts like grain deliveries and livestock counts`,`Poetry and folk songs`],correct:2},{q:`What tool was used to press cuneiform marks into clay?`,options:[`A bone stylus`,`A reed stylus`,`A metal engraving tool`,`A wooden stamp`],correct:1},{q:`How did Egyptian hieroglyphics differ from early Mesopotamian cuneiform?`,options:[`Hieroglyphics used only pictorial symbols with no phonetic component`,`Hieroglyphics combined pictorial symbols with phonetic signs representing sounds`,`Hieroglyphics were carved in stone only, never written`,`Hieroglyphics developed much later than cuneiform`],correct:1},{q:`How many fully independent writing systems does the passage mention?`,options:[`Two`,`Three`,`At least three, possibly four`,`Five or more`],correct:2},{q:`What does the emergence of writing in multiple cultures suggest?`,options:[`Writing was invented once and spread through trade`,`Writing is something societies under sufficient organisational pressure tend to discover`,`Writing only developed where there was contact between civilisations`,`Writing was always invented by religious leaders`],correct:1},{q:`Which of the following was a benefit of writing mentioned in the passage?`,options:[`It eliminated the need for oral tradition`,`It made all people equally literate`,`It allowed laws to be codified and applied consistently`,`It reduced the complexity of institutions`],correct:2},{q:`What inequality did writing create?`,options:[`Wealthy traders could write faster than farmers`,`Only men were allowed to become scribes`,`Only a small elite had access to literacy`,`Written laws favoured one region over another`],correct:2},{q:`Approximately how long ago did the earliest writing systems emerge?`,options:[`About 1,000 years ago`,`About 3,000 years ago`,`About 5,000 years ago`,`About 10,000 years ago`],correct:2}]},{id:`microbiome`,title:`The Human Microbiome`,wordCount:299,text:`The human body contains trillions of microorganisms (bacteria, fungi, viruses, and other microscopic life) that collectively form the microbiome. These are not passive hitchhikers; they are deeply integrated into human physiology. Research over the past two decades has shown that the microbiome affects digestion, immune function, and even mental health, and has changed how scientists think about the body.

Most of the body's microorganisms live in the gut, particularly in the large intestine. Here, communities of bacteria ferment dietary fibre that human digestive enzymes cannot break down, producing short-chain fatty acids that nourish the cells lining the intestine. These same bacteria synthesise vitamins, including certain B vitamins and vitamin K, that the body cannot make on its own. Disrupting the gut microbiome — through illness, poor diet, or antibiotic use — has been associated with conditions ranging from inflammatory bowel disease to metabolic disorders.

The link between the gut microbiome and the brain has received a lot of research attention. A pathway called the gut-brain axis connects the intestinal nervous system to the central nervous system via the vagus nerve. Studies in animals and humans have found that changes in gut bacteria can influence mood, anxiety, and behaviour. Germ-free mice, raised without any microbiome, show elevated stress responses and abnormal social behaviour that can be partly reversed by reintroducing specific bacterial strains.

The composition of an individual's microbiome is shaped by diet, geography, early-life exposures, and genetics. Babies born vaginally acquire their initial microbiome from their mother during birth, while those delivered by caesarean section have a different early microbial profile. Breastfeeding further shapes the infant gut, introducing specialised bacteria that help digest milk sugars.

Understanding the microbiome is leading to new medical options, including probiotics, faecal transplants, and personalised diet interventions.`,questions:[{q:`Where do most of the body's microorganisms live?`,options:[`The skin surface`,`The lungs`,`The large intestine`,`The bloodstream`],correct:2},{q:`What do gut bacteria produce by fermenting dietary fibre?`,options:[`Simple sugars and glucose`,`Short-chain fatty acids that nourish intestinal cells`,`Proteins used by the immune system`,`Bile acids needed for fat digestion`],correct:1},{q:`Which vitamins do gut bacteria help synthesise?`,options:[`Vitamins A and C`,`Vitamins D and E`,`Certain B vitamins and vitamin K`,`Vitamins C and D only`],correct:2},{q:`What is the gut-brain axis?`,options:[`A region of the brain that controls digestion`,`A pathway connecting the intestinal nervous system to the brain via the vagus nerve`,`A type of gut bacteria that produces neurotransmitters`,`A surgical procedure linking gut and brain signals`],correct:1},{q:`What behaviour did germ-free mice (without a microbiome) show?`,options:[`They were more social and curious than normal mice`,`They showed no differences from normal mice`,`They showed elevated stress responses and abnormal social behaviour`,`They were healthier and lived longer`],correct:2},{q:`How can the behaviour of germ-free mice be partially reversed?`,options:[`By giving them antibiotic treatments`,`By reintroducing specific bacterial strains`,`By feeding them a high-fibre diet`,`By stimulating the vagus nerve electrically`],correct:1},{q:`How do babies born vaginally acquire their initial microbiome?`,options:[`From the hospital environment after birth`,`From breast milk only`,`From their mother during birth`,`From the air they first breathe`],correct:2},{q:`Which of the following was NOT listed as a factor shaping the microbiome?`,options:[`Diet`,`Geography`,`Blood type`,`Early-life exposures`],correct:2},{q:`What is one medical application mentioned that uses microbiome knowledge?`,options:[`Gene therapy targeting gut DNA`,`Faecal transplants`,`Surgical removal of harmful bacteria`,`Hormone replacement therapy`],correct:1},{q:`What happens to the microbiome when antibiotics are used?`,options:[`The microbiome strengthens and diversifies`,`Antibiotics only affect harmful bacteria, leaving beneficial ones untouched`,`Disruption of the microbiome is associated with conditions like inflammatory bowel disease`,`The gut bacteria multiply rapidly to compensate`],correct:2}]}];function li(e){let t=e?ci.filter(t=>t.id!==e):ci;return t[Math.floor(Math.random()*t.length)]}var ui=class extends n{constructor(...e){super(...e),this.label=``,this.backRoute=`app`,this.backHref=``,this.sticky=!1}createRenderRoot(){return this}handleBack(){A(this.backRoute)}render(){let e=this.sticky?`sticky top-0 bg-base-100/90 backdrop-blur-md z-10`:``,t=this.backHref?c`<a href=${this.backHref} class="btn btn-ghost btn-sm btn-circle" aria-label="Go back">${M(xt,`w-4 h-4`)}</a>`:c`<button class="btn btn-ghost btn-sm btn-circle" @click=${this.handleBack} aria-label="Go back">${M(xt,`w-4 h-4`)}</button>`;return c`
      <nav class="px-6 py-4 flex items-center gap-3 border-b border-base-200 ${e}">
        ${t}
        <span class="text-sm text-ui-muted tracking-widest uppercase">${this.label}</span>
        <slot></slot>
      </nav>
    `}};N([s({type:String})],ui.prototype,`label`,void 0),N([s({type:String,attribute:`back-route`})],ui.prototype,`backRoute`,void 0),N([s({type:String,attribute:`back-href`})],ui.prototype,`backHref`,void 0),N([s({type:Boolean})],ui.prototype,`sticky`,void 0),ui=N([i(`speeedy-page-nav`)],ui);var di=class extends n{constructor(...e){super(...e),this.phase=`intro`,this.passage=li(),this.readingStartTime=0,this.answers=[],this.resultWpm=0,this.resultComprehension=0}createRenderRoot(){return this}startReading(){this.answers=Array(this.passage.questions.length).fill(null),this.phase=`reading`,this.readingStartTime=0}beginTimer(){this.readingStartTime=Date.now()}finishReading(){let e=(Date.now()-this.readingStartTime)/6e4;this.resultWpm=Math.round(this.passage.wordCount/Math.max(e,.1)),this.phase=`quiz`}setAnswer(e,t){this.answers=this.answers.map((n,r)=>r===e?t:n)}submitQuiz(){let e=this.answers.filter((e,t)=>e===this.passage.questions[t].correct).length;this.resultComprehension=Math.round(e/this.passage.questions.length*100),this.phase=`results`,this.saveResults(),k(`benchmark-completed`,{wpm_bracket:un(this.resultWpm),comprehension_bracket:dn(this.resultComprehension)})}reset(){this.passage=li(this.passage.id),this.phase=`intro`,this.readingStartTime=0,this.answers=[],this.resultWpm=0,this.resultComprehension=0}saveResults(){let e={...this.profile,baselineWpm:this.resultWpm,baselineComprehension:this.resultComprehension,settings:{...this.profile.settings,wpm:this.resultWpm}};E(e),j(e)}render(){switch(this.phase){case`intro`:return this.renderIntro();case`reading`:return this.renderReading();case`quiz`:return this.renderQuiz();case`results`:return this.renderResults()}}renderIntro(){return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <speeedy-page-nav label="Reading Baseline Test" back-href="#/"></speeedy-page-nav>

        <main class="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div class="max-w-md w-full flex flex-col gap-8">
            <div>
              <h1 class="text-3xl font-light text-base-content mb-3">Find your reading speed</h1>
              <p class="text-ui-muted text-sm font-light leading-relaxed">
                You'll read a short passage at your own pace.
                Press <strong class="font-medium text-base-content">Start</strong> when you're ready to begin,
                and <strong class="font-medium text-base-content">Done</strong> when you finish.
                Then answer 10 questions about what you read.
              </p>
            </div>

            <div class="grid grid-cols-3 gap-3">
              ${this.chip(`${this.passage.wordCount} words`,`passage length`)}
              ${this.chip(`Your pace`,`no time pressure`)}
              ${this.chip(`10 Qs`,`comprehension quiz`)}
            </div>

            <p class="text-xs text-ui-muted-subtle -mt-2">Passage: <span class="text-ui-muted">${this.passage.title}</span></p>

            <button class="btn btn-primary btn-lg rounded-full w-full" data-umami-event="benchmark-start" @click=${this.startReading}>
              Start reading
            </button>
          </div>
        </main>
      </div>
    `}chip(e,t){return c`
      <div class="rounded-xl border border-base-200 py-4 text-center">
        <div class="text-sm font-light text-base-content">${e}</div>
        <div class="text-xs text-ui-muted mt-0.5">${t}</div>
      </div>
    `}renderReading(){let e=this.readingStartTime>0;return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <div class="shrink-0 px-6 py-3 border-b border-base-200 flex items-center justify-between">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 text-primary text-xs font-medium tracking-wide">
            Reading Test
          </span>
          <span class="text-xs text-ui-muted">${this.passage.wordCount} words · ${this.passage.title}</span>
        </div>

        <main class="flex-1 max-w-2xl mx-auto w-full px-6 py-6">

          ${e?``:c`
            <div class="flex flex-col items-center gap-2 mb-8">
              <button class="btn btn-primary btn-lg rounded-full px-14" @click=${this.beginTimer}>
                Start reading
              </button>
              <p class="text-xs text-ui-muted">The timer begins when you press this</p>
            </div>
          `}

          <div class="prose prose-sm max-w-none leading-[1.95] text-base-content font-light text-[1.05rem] whitespace-pre-line select-none">
            ${this.passage.text}
          </div>

          ${e?c`
            <div class="flex flex-col items-center gap-2 mt-10 pb-8">
              <button class="btn btn-primary btn-lg rounded-full px-14" @click=${this.finishReading}>
                Done reading
              </button>
              <p class="text-xs text-ui-muted">The quiz starts next — 10 short questions</p>
            </div>
          `:``}

        </main>
      </div>
    `}renderQuiz(){let e=this.answers.filter(e=>e!==null).length;return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <div class="shrink-0 px-6 py-3 border-b border-base-200 flex items-center justify-between">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium tracking-wide">
            Comprehension Quiz
          </span>
          <span class="text-xs text-ui-muted font-mono">${e} / ${this.passage.questions.length}</span>
        </div>

        <main class="flex-1 max-w-xl mx-auto w-full px-6 py-10 flex flex-col gap-10">
          ${this.passage.questions.map((e,t)=>this.renderQuestion(e,t))}

          <div class="pb-16">
            <button
              class="btn btn-primary btn-lg w-full rounded-xl"
              data-umami-event="benchmark-submit"
              ?disabled=${this.answers.some(e=>e===null)}
              @click=${this.submitQuiz}
            >
              Submit answers
            </button>
            ${e<this.passage.questions.length?c`
              <p class="text-xs text-center text-ui-muted mt-3">
                ${this.passage.questions.length-e} question${this.passage.questions.length-e>1?`s`:``} left
              </p>
            `:``}
          </div>
        </main>
      </div>
    `}renderQuestion(e,t){return c`
      <div class="flex flex-col gap-3">
        <p class="text-sm font-medium text-base-content leading-snug">
          <span class="text-ui-muted mr-2 font-mono">${t+1}.</span>${e.q}
        </p>
        <div class="flex flex-col gap-2">
          ${e.options.map((e,n)=>{let r=this.answers[t]===n;return c`
              <button
                class="text-left px-4 py-3 rounded-xl border text-sm transition-all
                  ${r?`border-primary bg-primary/8 text-base-content font-medium`:`border-base-200 text-base-content hover:border-base-content/40`}"
                @click=${()=>this.setAnswer(t,n)}
              >
                <span class="text-ui-muted font-mono text-xs mr-2">${String.fromCharCode(65+n)}.</span>${e}
              </button>
            `})}
        </div>
      </div>
    `}renderResults(){let e=this.answers.filter((e,t)=>e===this.passage.questions[t].correct).length,t=this.resultWpm<200?`below average`:this.resultWpm<300?`average`:this.resultWpm<450?`above average`:`excellent`,n=this.resultComprehension<50?`needs work`:this.resultComprehension<70?`fair`:this.resultComprehension<90?`good`:`excellent`;return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <nav class="px-6 py-4 border-b border-base-200 flex items-center justify-between">
          <span class="text-xs tracking-[0.4em] uppercase text-ui-muted">Your Results</span>
        </nav>

        <main class="flex-1 max-w-lg mx-auto w-full px-6 py-12 flex flex-col gap-10">

          <div class="grid grid-cols-2 gap-4">
            <div class="rounded-2xl border border-base-200 bg-base-200/30 p-6 text-center">
              <div class="text-4xl font-light text-base-content mb-1">${this.resultWpm}</div>
              <div class="text-xs text-ui-muted-subtle mb-2">WPM</div>
              <span class="inline-block px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">${t}</span>
            </div>
            <div class="rounded-2xl border border-base-200 bg-base-200/30 p-6 text-center">
              <div class="text-4xl font-light text-base-content mb-1">${this.resultComprehension}%</div>
              <div class="text-xs text-ui-muted-subtle mb-2">Comprehension</div>
              <span class="inline-block px-2 py-0.5 rounded-full bg-secondary/10 text-secondary text-xs">${n}</span>
            </div>
          </div>

          <div class="rounded-xl border border-base-200 p-5 flex flex-col gap-3">
            <p class="text-xs uppercase tracking-widest text-ui-muted">How you compare</p>
            <div class="flex items-center justify-between text-sm">
              <span class="text-ui-muted font-light">Average adult</span>
              <span class="font-mono text-base-content">238 WPM</span>
            </div>
            <div class="flex items-center justify-between text-sm border-t border-base-200 pt-3">
              <span class="text-base-content font-medium">Your baseline</span>
              <span class="font-mono text-base-content font-semibold">${this.resultWpm} WPM</span>
            </div>
            <div class="flex items-center justify-between text-sm">
              <span class="text-ui-muted font-light">RSVP-trained ceiling</span>
              <span class="font-mono text-base-content">600+ WPM</span>
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <p class="text-xs uppercase tracking-widest text-ui-muted">${e} / ${this.passage.questions.length} correct</p>
            <div class="flex gap-1.5 flex-wrap">
              ${this.passage.questions.map((e,t)=>{let n=this.answers[t]===this.passage.questions[t].correct;return c`
                  <span class="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono
                    ${n?`bg-success/15 text-success`:`bg-error/15 text-error`}">
                    ${t+1}
                  </span>`})}
            </div>
          </div>

          <p class="text-xs text-ui-muted font-light leading-relaxed">
            Your baseline WPM has been saved to your profile and set as your starting speed in the app.
          </p>

          <div class="rounded-xl border border-base-200/60 bg-base-200/20 px-5 py-4 flex flex-col gap-2.5">
            <p class="text-sm font-light text-ui-muted leading-relaxed">
              You just measured <strong class="text-base-content font-medium">${this.resultWpm} WPM</strong> with <strong class="text-base-content font-medium">${this.resultComprehension}% comprehension</strong>.
              Speeedy is 100% free, no ads, no tracking. If it helped you today, consider supporting it.
            </p>
            <a
              href="#/donate"
              class="btn btn-outline border-error/30 text-error hover:bg-error/10 hover:border-error btn-sm w-fit gap-1.5"
              data-umami-event="benchmark-donate-nudge-click"
            >
              ${M(Pt,`w-3.5 h-3.5`)}
              Support Speeedy
            </a>
          </div>

          <div class="flex flex-col gap-3 pb-8">
            <a href="#/app" class="btn btn-primary btn-lg rounded-xl">Start reading →</a>
            <div class="flex gap-3">
              <button class="btn btn-ghost btn-sm flex-1" @click=${()=>A(`profile`)}>View profile</button>
              <button class="btn btn-ghost btn-sm flex-1" @click=${this.reset}>Retest (new passage)</button>
            </div>
          </div>

        </main>
      </div>
    `}};N([s({type:Object})],di.prototype,`profile`,void 0),N([a()],di.prototype,`phase`,void 0),N([a()],di.prototype,`passage`,void 0),N([a()],di.prototype,`readingStartTime`,void 0),N([a()],di.prototype,`answers`,void 0),N([a()],di.prototype,`resultWpm`,void 0),N([a()],di.prototype,`resultComprehension`,void 0),di=N([i(`benchmark-test`)],di);var fi=[{version:`1.3.0`,date:`2026-06-26`,sections:[{title:`Added`,items:[`Words per flash control — configure how many words appear in each RSVP flash (1–5). Find it in Settings under "Words per flash".`,`West and South Slavic language support — improved smart speed timing and punctuation detection for Polish, Czech, Slovak, Serbo-Croatian, Slovene, and Bulgarian text.`]}]},{version:`1.2.0`,date:`2026-05-30`,sections:[{title:`Added`,items:[`Clipboard auto-load — paste text (Ctrl+V / Cmd+V) anywhere on the app to instantly load it into the reader. In the main page, it populates the text field; in the active reader, it stops playback and loads a new document.`,`"Paste clipboard" button — one-click button in the text input tab to pull text directly using the browser's Clipboard API.`]}]},{version:`1.1.0`,date:`2026-05-06`,sections:[{title:`Added`,items:[`Ticker mode — alternative to RSVP flash: text scrolls horizontally at your WPM pace. Speed, pause, and seek all work as normal. Toggle in Settings under "Ticker mode"`,`Remove citations toggle — strips inline references like [1], [1-3], and (Smith et al., 2020) from text for distraction-free academic reading`,`Donate page: feature bounty section — roadmap items (cloud sync, browser extension, mobile wrapper) that contributions help fund`]}]},{version:`1.0.0`,date:`2026-03-27`,sections:[{title:`Added`,items:[`RSVP reader with Optimal Recognition Point (ORP) alignment`,`Smart speed that adapts timing based on word complexity`,`Speed ramp to ease readers into faster sessions`,`Bionic reading mode`,`CJK & RTL support (Arabic, Hebrew) with ligature-aware rendering`,`File support: PDF, DOCX, EPUB, TXT, Markdown, HTML, CSV, ODT, RTF`,`Peripheral context ghost words for spatial awareness`,`Pause view modes: focus, context, and full-text with click-to-seek`,`Seekable progress bar — click or drag to jump to any position`,`Font size, font family, letter spacing, font weight, and pivot offset controls`,`ORP guide markers`,`Quote and aside colorization`,`Countdown before playback`,`Ambient white, pink, and brown noise with crossfade looping`,`Click-synchronized reading sounds with pitch control`,`Dyslexia mode with OpenDyslexic-style presentation and adjusted spacing`,`Irlen syndrome overlays (peach, mint, parchment) with adjustable opacity`,`Pomodoro timer with focus, break, and long-break phases`,`Pomodoro break overlay with session progress, skip, and extend-by-5-min controls`,`Pomodoro progress ring showing phase completion`,`20-20-20 eye rest reminder during long focus sessions`,`Reader auto-pauses when a break starts and auto-resumes when it ends`,`Reading speed benchmark test with 10-question comprehension quiz`,`Session history with WPM, words read, duration, and source title`,`Daily word counts and 14-day activity chart`,`Current streak and best streak tracking`,`Reading goals and daily progress bar`,`WPM trend sparkline chart`,`Local-first profile with IndexedDB storage — no account, no server`,`Profile export and import as .speeedy backup files`,`Shareable public reading profile links with privacy opt-in`,`Share cards for stats and self-promotion`,`Local document library with resume support and deduplication`,`Resume from saved progress with lookback context`,`Optional focus mode for the RSVP reader (off by default): enable in Settings or press F. While playing or during the countdown, it hides the header, progress bar, bottom controls, and settings. Pausing shows the full UI again; the setting persists until you turn it off`,`Keyboard-first controls: Space, F (focus mode), Arrows, R, Escape, ?`,`PWA support — installable and offline-capable`,`Learn page explaining RSVP, ORP, and reading science with interactive demos`,`Donation and support page with crypto wallets, QR codes, and supporters wall`,`In-app changelog`]}]}],pi=class extends n{createRenderRoot(){return this}render(){return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <nav class="px-6 py-4 flex items-center gap-3 border-b border-base-200">
          <button
            type="button"
            class="btn btn-ghost btn-sm btn-circle"
            aria-label="Go back"
            @click=${()=>A(`landing`)}
          >
            ${M(xt,`w-4 h-4`)}
          </button>
          <span class="text-sm text-ui-muted tracking-widest uppercase">Changelog</span>
        </nav>

        <main class="flex-1 max-w-2xl mx-auto w-full px-6 py-10">
          <div class="flex items-start justify-between mb-10">
            <div>
              <h1 class="text-2xl font-light text-base-content mb-1">What's new</h1>
              <p class="text-sm text-ui-muted font-light">
                Full history on
                <a
                  href="${P}/releases"
                  target="_blank"
                  rel="noopener"
                  class="text-ui-muted hover:text-base-content underline underline-offset-2 transition-colors"
                >
                  GitHub Releases
                </a>
              </p>
            </div>
          </div>

          <div class="flex flex-col gap-12">
            ${fi.map(e=>this.renderRelease(e))}
          </div>
        </main>
      </div>
    `}renderRelease(e){return c`
      <div>
        <div class="flex items-baseline gap-4 mb-6">
          <span class="text-lg font-medium text-base-content font-mono">v${e.version}</span>
          <span class="text-sm text-ui-muted-subtle font-light">${e.date}</span>
        </div>

        ${e.sections.map(e=>c`
          <div class="mb-6">
            <h3 class="text-xs tracking-widest uppercase text-ui-muted-subtle font-medium mb-3">${e.title}</h3>
            <ul class="flex flex-col gap-2">
              ${e.items.map(e=>c`
                <li class="flex items-start gap-3 text-sm text-ui-muted font-light leading-relaxed">
                  <span class="text-ui-muted-subtle mt-1 shrink-0" aria-hidden="true">—</span>
                  <span>${e}</span>
                </li>
              `)}
            </ul>
          </div>
        `)}
      </div>
    `}};pi=N([i(`changelog-page`)],pi);var mi=t(((e,t)=>{t.exports=function(){return typeof Promise==`function`&&Promise.prototype&&Promise.prototype.then}})),hi=t((e=>{var t,n=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];e.getSymbolSize=function(e){if(!e)throw Error(`"version" cannot be null or undefined`);if(e<1||e>40)throw Error(`"version" should be in range from 1 to 40`);return e*4+17},e.getSymbolTotalCodewords=function(e){return n[e]},e.getBCHDigit=function(e){let t=0;for(;e!==0;)t++,e>>>=1;return t},e.setToSJISFunction=function(e){if(typeof e!=`function`)throw Error(`"toSJISFunc" is not a valid function.`);t=e},e.isKanjiModeEnabled=function(){return t!==void 0},e.toSJIS=function(e){return t(e)}})),gi=t((e=>{e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`l`:case`low`:return e.L;case`m`:case`medium`:return e.M;case`q`:case`quartile`:return e.Q;case`h`:case`high`:return e.H;default:throw Error(`Unknown EC Level: `+t)}}e.isValid=function(e){return e&&e.bit!==void 0&&e.bit>=0&&e.bit<4},e.from=function(n,r){if(e.isValid(n))return n;try{return t(n)}catch{return r}}})),_i=t(((e,t)=>{function n(){this.buffer=[],this.length=0}n.prototype={get:function(e){let t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)==1},put:function(e,t){for(let n=0;n<t;n++)this.putBit((e>>>t-n-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(e){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},t.exports=n})),vi=t(((e,t)=>{function n(e){if(!e||e<1)throw Error(`BitMatrix size must be defined and greater than 0`);this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}n.prototype.set=function(e,t,n,r){let i=e*this.size+t;this.data[i]=n,r&&(this.reservedBit[i]=!0)},n.prototype.get=function(e,t){return this.data[e*this.size+t]},n.prototype.xor=function(e,t,n){this.data[e*this.size+t]^=n},n.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},t.exports=n})),yi=t((e=>{var t=hi().getSymbolSize;e.getRowColCoords=function(e){if(e===1)return[];let n=Math.floor(e/7)+2,r=t(e),i=r===145?26:Math.ceil((r-13)/(2*n-2))*2,a=[r-7];for(let e=1;e<n-1;e++)a[e]=a[e-1]-i;return a.push(6),a.reverse()},e.getPositions=function(t){let n=[],r=e.getRowColCoords(t),i=r.length;for(let e=0;e<i;e++)for(let t=0;t<i;t++)e===0&&t===0||e===0&&t===i-1||e===i-1&&t===0||n.push([r[e],r[t]]);return n}})),bi=t((e=>{var t=hi().getSymbolSize,n=7;e.getPositions=function(e){let r=t(e);return[[0,0],[r-n,0],[0,r-n]]}})),xi=t((e=>{e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(e){return e!=null&&e!==``&&!isNaN(e)&&e>=0&&e<=7},e.from=function(t){return e.isValid(t)?parseInt(t,10):void 0},e.getPenaltyN1=function(e){let n=e.size,r=0,i=0,a=0,o=null,s=null;for(let c=0;c<n;c++){i=a=0,o=s=null;for(let l=0;l<n;l++){let n=e.get(c,l);n===o?i++:(i>=5&&(r+=t.N1+(i-5)),o=n,i=1),n=e.get(l,c),n===s?a++:(a>=5&&(r+=t.N1+(a-5)),s=n,a=1)}i>=5&&(r+=t.N1+(i-5)),a>=5&&(r+=t.N1+(a-5))}return r},e.getPenaltyN2=function(e){let n=e.size,r=0;for(let t=0;t<n-1;t++)for(let i=0;i<n-1;i++){let n=e.get(t,i)+e.get(t,i+1)+e.get(t+1,i)+e.get(t+1,i+1);(n===4||n===0)&&r++}return r*t.N2},e.getPenaltyN3=function(e){let n=e.size,r=0,i=0,a=0;for(let t=0;t<n;t++){i=a=0;for(let o=0;o<n;o++)i=i<<1&2047|e.get(t,o),o>=10&&(i===1488||i===93)&&r++,a=a<<1&2047|e.get(o,t),o>=10&&(a===1488||a===93)&&r++}return r*t.N3},e.getPenaltyN4=function(e){let n=0,r=e.data.length;for(let t=0;t<r;t++)n+=e.data[t];return Math.abs(Math.ceil(n*100/r/5)-10)*t.N4};function n(t,n,r){switch(t){case e.Patterns.PATTERN000:return(n+r)%2==0;case e.Patterns.PATTERN001:return n%2==0;case e.Patterns.PATTERN010:return r%3==0;case e.Patterns.PATTERN011:return(n+r)%3==0;case e.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(r/3))%2==0;case e.Patterns.PATTERN101:return n*r%2+n*r%3==0;case e.Patterns.PATTERN110:return(n*r%2+n*r%3)%2==0;case e.Patterns.PATTERN111:return(n*r%3+(n+r)%2)%2==0;default:throw Error(`bad maskPattern:`+t)}}e.applyMask=function(e,t){let r=t.size;for(let i=0;i<r;i++)for(let a=0;a<r;a++)t.isReserved(a,i)||t.xor(a,i,n(e,a,i))},e.getBestMask=function(t,n){let r=Object.keys(e.Patterns).length,i=0,a=1/0;for(let o=0;o<r;o++){n(o),e.applyMask(o,t);let r=e.getPenaltyN1(t)+e.getPenaltyN2(t)+e.getPenaltyN3(t)+e.getPenaltyN4(t);e.applyMask(o,t),r<a&&(a=r,i=o)}return i}})),Si=t((e=>{var t=gi(),n=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],r=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];e.getBlocksCount=function(e,r){switch(r){case t.L:return n[(e-1)*4+0];case t.M:return n[(e-1)*4+1];case t.Q:return n[(e-1)*4+2];case t.H:return n[(e-1)*4+3];default:return}},e.getTotalCodewordsCount=function(e,n){switch(n){case t.L:return r[(e-1)*4+0];case t.M:return r[(e-1)*4+1];case t.Q:return r[(e-1)*4+2];case t.H:return r[(e-1)*4+3];default:return}}})),Ci=t((e=>{var t=new Uint8Array(512),n=new Uint8Array(256);(function(){let e=1;for(let r=0;r<255;r++)t[r]=e,n[e]=r,e<<=1,e&256&&(e^=285);for(let e=255;e<512;e++)t[e]=t[e-255]})(),e.log=function(e){if(e<1)throw Error(`log(`+e+`)`);return n[e]},e.exp=function(e){return t[e]},e.mul=function(e,r){return e===0||r===0?0:t[n[e]+n[r]]}})),wi=t((e=>{var t=Ci();e.mul=function(e,n){let r=new Uint8Array(e.length+n.length-1);for(let i=0;i<e.length;i++)for(let a=0;a<n.length;a++)r[i+a]^=t.mul(e[i],n[a]);return r},e.mod=function(e,n){let r=new Uint8Array(e);for(;r.length-n.length>=0;){let e=r[0];for(let i=0;i<n.length;i++)r[i]^=t.mul(n[i],e);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r},e.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let i=0;i<n;i++)r=e.mul(r,new Uint8Array([1,t.exp(i)]));return r}})),Ti=t(((e,t)=>{var n=wi();function r(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}r.prototype.initialize=function(e){this.degree=e,this.genPoly=n.generateECPolynomial(this.degree)},r.prototype.encode=function(e){if(!this.genPoly)throw Error(`Encoder not initialized`);let t=new Uint8Array(e.length+this.degree);t.set(e);let r=n.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let e=new Uint8Array(this.degree);return e.set(r,i),e}return r},t.exports=r})),Ei=t((e=>{e.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}})),Di=t((e=>{var t=`[0-9]+`,n=`[A-Z $%*+\\-./:]+`,r=`(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+`;r=r.replace(/u/g,`\\u`);var i=`(?:(?![A-Z0-9 $%*+\\-./:]|`+r+`)(?:.|[\r
]))+`;e.KANJI=new RegExp(r,`g`),e.BYTE_KANJI=RegExp(`[^A-Z0-9 $%*+\\-./:]+`,`g`),e.BYTE=new RegExp(i,`g`),e.NUMERIC=new RegExp(t,`g`),e.ALPHANUMERIC=new RegExp(n,`g`);var a=RegExp(`^`+r+`$`),o=RegExp(`^[0-9]+$`),s=RegExp(`^[A-Z0-9 $%*+\\-./:]+$`);e.testKanji=function(e){return a.test(e)},e.testNumeric=function(e){return o.test(e)},e.testAlphanumeric=function(e){return s.test(e)}})),Oi=t((e=>{var t=Ei(),n=Di();e.NUMERIC={id:`Numeric`,bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:`Alphanumeric`,bit:2,ccBits:[9,11,13]},e.BYTE={id:`Byte`,bit:4,ccBits:[8,16,16]},e.KANJI={id:`Kanji`,bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(e,n){if(!e.ccBits)throw Error(`Invalid mode: `+e);if(!t.isValid(n))throw Error(`Invalid version: `+n);return n>=1&&n<10?e.ccBits[0]:n<27?e.ccBits[1]:e.ccBits[2]},e.getBestModeForData=function(t){return n.testNumeric(t)?e.NUMERIC:n.testAlphanumeric(t)?e.ALPHANUMERIC:n.testKanji(t)?e.KANJI:e.BYTE},e.toString=function(e){if(e&&e.id)return e.id;throw Error(`Invalid mode`)},e.isValid=function(e){return e&&e.bit&&e.ccBits};function r(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`numeric`:return e.NUMERIC;case`alphanumeric`:return e.ALPHANUMERIC;case`kanji`:return e.KANJI;case`byte`:return e.BYTE;default:throw Error(`Unknown mode: `+t)}}e.from=function(t,n){if(e.isValid(t))return t;try{return r(t)}catch{return n}}})),ki=t((e=>{var t=hi(),n=Si(),r=gi(),i=Oi(),a=Ei(),o=7973,s=t.getBCHDigit(o);function c(t,n,r){for(let i=1;i<=40;i++)if(n<=e.getCapacity(i,r,t))return i}function l(e,t){return i.getCharCountIndicator(e,t)+4}function u(e,t){let n=0;return e.forEach(function(e){let r=l(e.mode,t);n+=r+e.getBitsLength()}),n}function d(t,n){for(let r=1;r<=40;r++)if(u(t,r)<=e.getCapacity(r,n,i.MIXED))return r}e.from=function(e,t){return a.isValid(e)?parseInt(e,10):t},e.getCapacity=function(e,r,o){if(!a.isValid(e))throw Error(`Invalid QR Code version`);o===void 0&&(o=i.BYTE);let s=(t.getSymbolTotalCodewords(e)-n.getTotalCodewordsCount(e,r))*8;if(o===i.MIXED)return s;let c=s-l(o,e);switch(o){case i.NUMERIC:return Math.floor(c/10*3);case i.ALPHANUMERIC:return Math.floor(c/11*2);case i.KANJI:return Math.floor(c/13);case i.BYTE:default:return Math.floor(c/8)}},e.getBestVersionForData=function(e,t){let n,i=r.from(t,r.M);if(Array.isArray(e)){if(e.length>1)return d(e,i);if(e.length===0)return 1;n=e[0]}else n=e;return c(n.mode,n.getLength(),i)},e.getEncodedBits=function(e){if(!a.isValid(e)||e<7)throw Error(`Invalid QR Code version`);let n=e<<12;for(;t.getBCHDigit(n)-s>=0;)n^=o<<t.getBCHDigit(n)-s;return e<<12|n}})),Ai=t((e=>{var t=hi(),n=1335,r=21522,i=t.getBCHDigit(n);e.getEncodedBits=function(e,a){let o=e.bit<<3|a,s=o<<10;for(;t.getBCHDigit(s)-i>=0;)s^=n<<t.getBCHDigit(s)-i;return(o<<10|s)^r}})),ji=t(((e,t)=>{var n=Oi();function r(e){this.mode=n.NUMERIC,this.data=e.toString()}r.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);let i=this.data.length-t;i>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,i*3+1))},t.exports=r})),Mi=t(((e,t)=>{var n=Oi(),r=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`.split(``);function i(e){this.mode=n.ALPHANUMERIC,this.data=e}i.getBitsLength=function(e){return 11*Math.floor(e/2)+e%2*6},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t+2<=this.data.length;t+=2){let n=r.indexOf(this.data[t])*45;n+=r.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(r.indexOf(this.data[t]),6)},t.exports=i})),Ni=t(((e,t)=>{var n=Oi();function r(e){this.mode=n.BYTE,this.data=typeof e==`string`?new TextEncoder().encode(e):new Uint8Array(e)}r.getBitsLength=function(e){return e*8},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){for(let t=0,n=this.data.length;t<n;t++)e.put(this.data[t],8)},t.exports=r})),Pi=t(((e,t)=>{var n=Oi(),r=hi();function i(e){this.mode=n.KANJI,this.data=e}i.getBitsLength=function(e){return e*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t<this.data.length;t++){let n=r.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw Error(`Invalid SJIS character: `+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},t.exports=i})),Fi=t(((e,t)=>{var n={single_source_shortest_paths:function(e,t,r){var i={},a={};a[t]=0;var o=n.PriorityQueue.make();o.push(t,0);for(var s,c,l,u,d,f,p,m,h;!o.empty();)for(l in s=o.pop(),c=s.value,u=s.cost,d=e[c]||{},d)d.hasOwnProperty(l)&&(f=d[l],p=u+f,m=a[l],h=a[l]===void 0,(h||m>p)&&(a[l]=p,o.push(l,p),i[l]=c));if(r!==void 0&&a[r]===void 0){var g=[`Could not find a path from `,t,` to `,r,`.`].join(``);throw Error(g)}return i},extract_shortest_path_from_predecessor_list:function(e,t){for(var n=[],r=t;r;)n.push(r),e[r],r=e[r];return n.reverse(),n},find_path:function(e,t,r){var i=n.single_source_shortest_paths(e,t,r);return n.extract_shortest_path_from_predecessor_list(i,r)},PriorityQueue:{make:function(e){var t=n.PriorityQueue,r={},i;for(i in e||={},t)t.hasOwnProperty(i)&&(r[i]=t[i]);return r.queue=[],r.sorter=e.sorter||t.default_sorter,r},default_sorter:function(e,t){return e.cost-t.cost},push:function(e,t){var n={value:e,cost:t};this.queue.push(n),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};t!==void 0&&(t.exports=n)})),Ii=t((e=>{var t=Oi(),n=ji(),r=Mi(),i=Ni(),a=Pi(),o=Di(),s=hi(),c=Fi();function l(e){return unescape(encodeURIComponent(e)).length}function u(e,t,n){let r=[],i;for(;(i=e.exec(n))!==null;)r.push({data:i[0],index:i.index,mode:t,length:i[0].length});return r}function d(e){let n=u(o.NUMERIC,t.NUMERIC,e),r=u(o.ALPHANUMERIC,t.ALPHANUMERIC,e),i,a;return s.isKanjiModeEnabled()?(i=u(o.BYTE,t.BYTE,e),a=u(o.KANJI,t.KANJI,e)):(i=u(o.BYTE_KANJI,t.BYTE,e),a=[]),n.concat(r,i,a).sort(function(e,t){return e.index-t.index}).map(function(e){return{data:e.data,mode:e.mode,length:e.length}})}function f(e,o){switch(o){case t.NUMERIC:return n.getBitsLength(e);case t.ALPHANUMERIC:return r.getBitsLength(e);case t.KANJI:return a.getBitsLength(e);case t.BYTE:return i.getBitsLength(e)}}function p(e){return e.reduce(function(e,t){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===t.mode?(e[e.length-1].data+=t.data,e):(e.push(t),e)},[])}function m(e){let n=[];for(let r=0;r<e.length;r++){let i=e[r];switch(i.mode){case t.NUMERIC:n.push([i,{data:i.data,mode:t.ALPHANUMERIC,length:i.length},{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.ALPHANUMERIC:n.push([i,{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.KANJI:n.push([i,{data:i.data,mode:t.BYTE,length:l(i.data)}]);break;case t.BYTE:n.push([{data:i.data,mode:t.BYTE,length:l(i.data)}])}}return n}function h(e,n){let r={},i={start:{}},a=[`start`];for(let o=0;o<e.length;o++){let s=e[o],c=[];for(let e=0;e<s.length;e++){let l=s[e],u=``+o+e;c.push(u),r[u]={node:l,lastCount:0},i[u]={};for(let e=0;e<a.length;e++){let o=a[e];r[o]&&r[o].node.mode===l.mode?(i[o][u]=f(r[o].lastCount+l.length,l.mode)-f(r[o].lastCount,l.mode),r[o].lastCount+=l.length):(r[o]&&(r[o].lastCount=l.length),i[o][u]=f(l.length,l.mode)+4+t.getCharCountIndicator(l.mode,n))}}a=c}for(let e=0;e<a.length;e++)i[a[e]].end=0;return{map:i,table:r}}function g(e,o){let c,l=t.getBestModeForData(e);if(c=t.from(o,l),c!==t.BYTE&&c.bit<l.bit)throw Error(`"`+e+`" cannot be encoded with mode `+t.toString(c)+`.
 Suggested mode is: `+t.toString(l));switch(c===t.KANJI&&!s.isKanjiModeEnabled()&&(c=t.BYTE),c){case t.NUMERIC:return new n(e);case t.ALPHANUMERIC:return new r(e);case t.KANJI:return new a(e);case t.BYTE:return new i(e)}}e.fromArray=function(e){return e.reduce(function(e,t){return typeof t==`string`?e.push(g(t,null)):t.data&&e.push(g(t.data,t.mode)),e},[])},e.fromString=function(t,n){let r=h(m(d(t,s.isKanjiModeEnabled())),n),i=c.find_path(r.map,`start`,`end`),a=[];for(let e=1;e<i.length-1;e++)a.push(r.table[i[e]].node);return e.fromArray(p(a))},e.rawSplit=function(t){return e.fromArray(d(t,s.isKanjiModeEnabled()))}})),Li=t((e=>{var t=hi(),n=gi(),r=_i(),i=vi(),a=yi(),o=bi(),s=xi(),c=Si(),l=Ti(),u=ki(),d=Ai(),f=Oi(),p=Ii();function m(e,t){let n=e.size,r=o.getPositions(t);for(let t=0;t<r.length;t++){let i=r[t][0],a=r[t][1];for(let t=-1;t<=7;t++)if(!(i+t<=-1||n<=i+t))for(let r=-1;r<=7;r++)a+r<=-1||n<=a+r||(t>=0&&t<=6&&(r===0||r===6)||r>=0&&r<=6&&(t===0||t===6)||t>=2&&t<=4&&r>=2&&r<=4?e.set(i+t,a+r,!0,!0):e.set(i+t,a+r,!1,!0))}}function h(e){let t=e.size;for(let n=8;n<t-8;n++){let t=n%2==0;e.set(n,6,t,!0),e.set(6,n,t,!0)}}function g(e,t){let n=a.getPositions(t);for(let t=0;t<n.length;t++){let r=n[t][0],i=n[t][1];for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)t===-2||t===2||n===-2||n===2||t===0&&n===0?e.set(r+t,i+n,!0,!0):e.set(r+t,i+n,!1,!0)}}function _(e,t){let n=e.size,r=u.getEncodedBits(t),i,a,o;for(let t=0;t<18;t++)i=Math.floor(t/3),a=t%3+n-8-3,o=(r>>t&1)==1,e.set(i,a,o,!0),e.set(a,i,o,!0)}function v(e,t,n){let r=e.size,i=d.getEncodedBits(t,n),a,o;for(a=0;a<15;a++)o=(i>>a&1)==1,a<6?e.set(a,8,o,!0):a<8?e.set(a+1,8,o,!0):e.set(r-15+a,8,o,!0),a<8?e.set(8,r-a-1,o,!0):a<9?e.set(8,15-a-1+1,o,!0):e.set(8,15-a-1,o,!0);e.set(r-8,8,1,!0)}function y(e,t){let n=e.size,r=-1,i=n-1,a=7,o=0;for(let s=n-1;s>0;s-=2)for(s===6&&s--;;){for(let n=0;n<2;n++)if(!e.isReserved(i,s-n)){let r=!1;o<t.length&&(r=(t[o]>>>a&1)==1),e.set(i,s-n,r),a--,a===-1&&(o++,a=7)}if(i+=r,i<0||n<=i){i-=r,r=-r;break}}}function b(e,n,i){let a=new r;i.forEach(function(t){a.put(t.mode.bit,4),a.put(t.getLength(),f.getCharCountIndicator(t.mode,e)),t.write(a)});let o=(t.getSymbolTotalCodewords(e)-c.getTotalCodewordsCount(e,n))*8;for(a.getLengthInBits()+4<=o&&a.put(0,4);a.getLengthInBits()%8!=0;)a.putBit(0);let s=(o-a.getLengthInBits())/8;for(let e=0;e<s;e++)a.put(e%2?17:236,8);return x(a,e,n)}function x(e,n,r){let i=t.getSymbolTotalCodewords(n),a=i-c.getTotalCodewordsCount(n,r),o=c.getBlocksCount(n,r),s=o-i%o,u=Math.floor(i/o),d=Math.floor(a/o),f=d+1,p=u-d,m=new l(p),h=0,g=Array(o),_=Array(o),v=0,y=new Uint8Array(e.buffer);for(let e=0;e<o;e++){let t=e<s?d:f;g[e]=y.slice(h,h+t),_[e]=m.encode(g[e]),h+=t,v=Math.max(v,t)}let b=new Uint8Array(i),x=0,S,C;for(S=0;S<v;S++)for(C=0;C<o;C++)S<g[C].length&&(b[x++]=g[C][S]);for(S=0;S<p;S++)for(C=0;C<o;C++)b[x++]=_[C][S];return b}function S(e,n,r,a){let o;if(Array.isArray(e))o=p.fromArray(e);else if(typeof e==`string`){let t=n;if(!t){let n=p.rawSplit(e);t=u.getBestVersionForData(n,r)}o=p.fromString(e,t||40)}else throw Error(`Invalid data`);let c=u.getBestVersionForData(o,r);if(!c)throw Error(`The amount of data is too big to be stored in a QR Code`);if(!n)n=c;else if(n<c)throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+c+`.
`);let l=b(n,r,o),d=new i(t.getSymbolSize(n));return m(d,n),h(d),g(d,n),v(d,r,0),n>=7&&_(d,n),y(d,l),isNaN(a)&&(a=s.getBestMask(d,v.bind(null,d,r))),s.applyMask(a,d),v(d,r,a),{modules:d,version:n,errorCorrectionLevel:r,maskPattern:a,segments:o}}e.create=function(e,r){if(e===void 0||e===``)throw Error(`No input text`);let i=n.M,a,o;return r!==void 0&&(i=n.from(r.errorCorrectionLevel,n.M),a=u.from(r.version),o=s.from(r.maskPattern),r.toSJISFunc&&t.setToSJISFunction(r.toSJISFunc)),S(e,a,i,o)}})),Ri=t((e=>{function t(e){if(typeof e==`number`&&(e=e.toString()),typeof e!=`string`)throw Error(`Color should be defined as hex string`);let t=e.slice().replace(`#`,``).split(``);if(t.length<3||t.length===5||t.length>8)throw Error(`Invalid hex color: `+e);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(e){return[e,e]}))),t.length===6&&t.push(`F`,`F`);let n=parseInt(t.join(``),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:`#`+t.slice(0,6).join(``)}}e.getOptions=function(e){e||={},e.color||(e.color={});let n=e.margin===void 0||e.margin===null||e.margin<0?4:e.margin,r=e.width&&e.width>=21?e.width:void 0,i=e.scale||4;return{width:r,scale:r?4:i,margin:n,color:{dark:t(e.color.dark||`#000000ff`),light:t(e.color.light||`#ffffffff`)},type:e.type,rendererOpts:e.rendererOpts||{}}},e.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},e.getImageWidth=function(t,n){let r=e.getScale(t,n);return Math.floor((t+n.margin*2)*r)},e.qrToImageData=function(t,n,r){let i=n.modules.size,a=n.modules.data,o=e.getScale(i,r),s=Math.floor((i+r.margin*2)*o),c=r.margin*o,l=[r.color.light,r.color.dark];for(let e=0;e<s;e++)for(let n=0;n<s;n++){let u=(e*s+n)*4,d=r.color.light;if(e>=c&&n>=c&&e<s-c&&n<s-c){let t=Math.floor((e-c)/o),r=Math.floor((n-c)/o);d=l[+!!a[t*i+r]]}t[u++]=d.r,t[u++]=d.g,t[u++]=d.b,t[u]=d.a}}})),zi=t((e=>{var t=Ri();function n(e,t,n){e.clearRect(0,0,t.width,t.height),t.style||={},t.height=n,t.width=n,t.style.height=n+`px`,t.style.width=n+`px`}function r(){try{return document.createElement(`canvas`)}catch{throw Error(`You need to specify a canvas element`)}}e.render=function(e,i,a){let o=a,s=i;o!==void 0||i&&i.getContext||(o=i,i=void 0),i||(s=r()),o=t.getOptions(o);let c=t.getImageWidth(e.modules.size,o),l=s.getContext(`2d`),u=l.createImageData(c,c);return t.qrToImageData(u.data,e,o),n(l,s,c),l.putImageData(u,0,0),s},e.renderToDataURL=function(t,n,r){let i=r;i!==void 0||n&&n.getContext||(i=n,n=void 0),i||={};let a=e.render(t,n,i),o=i.type||`image/png`,s=i.rendererOpts||{};return a.toDataURL(o,s.quality)}})),Bi=t((e=>{var t=Ri();function n(e,t){let n=e.a/255,r=t+`="`+e.hex+`"`;return n<1?r+` `+t+`-opacity="`+n.toFixed(2).slice(1)+`"`:r}function r(e,t,n){let r=e+t;return n!==void 0&&(r+=` `+n),r}function i(e,t,n){let i=``,a=0,o=!1,s=0;for(let c=0;c<e.length;c++){let l=Math.floor(c%t),u=Math.floor(c/t);!l&&!o&&(o=!0),e[c]?(s++,c>0&&l>0&&e[c-1]||(i+=o?r(`M`,l+n,.5+u+n):r(`m`,a,0),a=0,o=!1),l+1<t&&e[c+1]||(i+=r(`h`,s),s=0)):a++}return i}e.render=function(e,r,a){let o=t.getOptions(r),s=e.modules.size,c=e.modules.data,l=s+o.margin*2,u=o.color.light.a?`<path `+n(o.color.light,`fill`)+` d="M0 0h`+l+`v`+l+`H0z"/>`:``,d=`<path `+n(o.color.dark,`stroke`)+` d="`+i(c,s,o.margin)+`"/>`,f=`viewBox="0 0 `+l+` `+l+`"`,p=`<svg xmlns="http://www.w3.org/2000/svg" `+(o.width?`width="`+o.width+`" height="`+o.width+`" `:``)+f+` shape-rendering="crispEdges">`+u+d+`</svg>
`;return typeof a==`function`&&a(null,p),p}})),Vi=e(t((e=>{var t=mi(),n=Li(),r=zi(),i=Bi();function a(e,r,i,a,o){let s=[].slice.call(arguments,1),c=s.length,l=typeof s[c-1]==`function`;if(!l&&!t())throw Error(`Callback required as last argument`);if(l){if(c<2)throw Error(`Too few arguments provided`);c===2?(o=i,i=r,r=a=void 0):c===3&&(r.getContext&&o===void 0?(o=a,a=void 0):(o=a,a=i,i=r,r=void 0))}else{if(c<1)throw Error(`Too few arguments provided`);return c===1?(i=r,r=a=void 0):c===2&&!r.getContext&&(a=i,i=r,r=void 0),new Promise(function(t,o){try{t(e(n.create(i,a),r,a))}catch(e){o(e)}})}try{let t=n.create(i,a);o(null,e(t,r,a))}catch(e){o(e)}}e.create=n.create,e.toCanvas=a.bind(null,r.render),e.toDataURL=a.bind(null,r.renderToDataURL),e.toString=a.bind(null,function(e,t,n){return i.render(e,n)})}))(),1),Hi=[{id:`kofi`,label:`Ko-fi`,description:`One-time or monthly, card & Apple/Google Pay`,url:An,icon:`Coffee`},{id:`stripe`,label:`Card via Stripe`,description:`Direct card checkout, no third-party account`,url:jn,icon:`CreditCard`}],Ui=[{chain:`ETH`,label:`Ethereum`,symbol:`ETH`,address:`0xbf76261d8ce29c511ed31ca63b4a82454e4e2a47`,explorerUrl:`https://etherscan.io/address/0xbf76261d8ce29c511ed31ca63b4a82454e4e2a47`},{chain:`BNB`,label:`USDT (BNB Smart Chain - BEP20)`,symbol:`USDT`,address:`0xbf76261d8ce29c511ed31ca63b4a82454e4e2a47`,explorerUrl:`https://bscscan.com/address/0xbf76261d8ce29c511ed31ca63b4a82454e4e2a47`},{chain:`BNB`,label:`USDC (BNB Smart Chain - BEP20)`,symbol:`USDC`,address:`0xbf76261d8ce29c511ed31ca63b4a82454e4e2a47`,explorerUrl:`https://bscscan.com/address/0xbf76261d8ce29c511ed31ca63b4a82454e4e2a47`},{chain:`SOL`,label:`Solana`,symbol:`SOL`,address:`FxdrWE9QLy4V1rjbcAmqnhNafuUFqsDC2ytbAKXjRimU`,explorerUrl:`https://solscan.io/account/FxdrWE9QLy4V1rjbcAmqnhNafuUFqsDC2ytbAKXjRimU`},{chain:`BTC`,label:`Bitcoin`,symbol:`BTC`,address:`1Lwgn5bYNMHm1x3ACx5oLPk1GEnLVZhAi7`,explorerUrl:`https://mempool.space/address/1Lwgn5bYNMHm1x3ACx5oLPk1GEnLVZhAi7`}],Wi=[{name:`Steven C. Matthews`,amount:`$50`,chain:`Wise`,date:`2026-05-24`,avatar:`https://lh3.googleusercontent.com/a-/ALV-UjXvrsvcSU_8qGJpRtYzPYgMguSmfd_SimfGWrEgO2g6_TCt1H8=s40-p`}],Gi={Coffee:Ot,CreditCard:At},Ki=[{title:`Cloud library sync`,desc:`Sync reading progress and library across devices via a self-hostable backend or Obsidian.`,effort:`Large`},{title:`Browser extension`,desc:`Select any text on any webpage and read it in Speeedy RSVP mode.`,effort:`Medium`},{title:`Mobile app wrapper`,desc:`A proper PWA-native mobile shell for iOS and Android with share integration.`,effort:`Large`}],qi=class extends n{constructor(...e){super(...e),this.copiedAddress=``,this.qrDataUrls={}}createRenderRoot(){return this}async connectedCallback(){super.connectedCallback(),await this.generateQrCodes()}async generateQrCodes(){let e={};for(let t of Ui)try{let n=await Vi.toDataURL(t.address,{width:140,margin:1});e[t.address]=n}catch{}this.qrDataUrls=e}async copyAddress(e){await navigator.clipboard.writeText(e),this.copiedAddress=e,setTimeout(()=>{this.copiedAddress=``},2e3)}render(){return c`
      <div class="min-h-screen bg-base-100">
        <!-- Nav -->
        <speeedy-page-nav label="Support Speeedy" back-href="#/" sticky></speeedy-page-nav>

        <main class="max-w-2xl mx-auto px-6 py-14 flex flex-col gap-14">

          <!-- Hero -->
          <div class="flex flex-col gap-4">
            <p class="text-xs tracking-[0.5em] uppercase text-ui-muted-subtle font-medium">Open source · Free forever</p>
            <h1 class="text-3xl md:text-4xl font-extralight text-base-content leading-tight">
              Speeedy is built in the open.<br/>
              <span class="font-semibold">Your support keeps it that way.</span>
            </h1>
            <p class="text-ui-muted text-sm font-light leading-relaxed max-w-lg">
              No subscriptions. No ads. No cookies. Every feature is free and the source code is public.
              If Speeedy has saved you time or made reading more comfortable, any contribution is appreciated.
            </p>
          </div>

          <div class="flex flex-col gap-3">
            <p class="text-xs tracking-[0.5em] uppercase text-ui-muted-subtle font-medium">Quick support</p>
            <div class="grid sm:grid-cols-3 gap-3">
              ${Hi.map(e=>this.renderDonationLink(e))}
            </div>
          </div>

          <!-- Crypto donations (primary, open) -->
          <div class="flex flex-col gap-3">
            <p class="text-xs tracking-[0.5em] uppercase text-ui-muted-subtle font-medium">Crypto donation</p>
            <div class="border border-base-200 rounded-xl p-5 flex flex-col gap-4">
              <p class="text-xs text-ui-muted font-light">Instant and onchain. Copy an address or scan the QR code.</p>
              <div class="flex flex-col gap-3">
                ${Ui.map(e=>this.renderWallet(e))}
              </div>
            </div>
          </div>

          <!-- Bank / Other -->
          <div class="border border-base-200 rounded-xl p-5 flex flex-col gap-3">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-base-content">Bank transfer or other</span>
              <span class="text-xs text-ui-muted-subtle font-light">Get in touch</span>
            </div>
            <p class="text-sm text-ui-muted font-light leading-relaxed">
              Prefer a bank transfer or another method not listed above? Send an email and we can sort it out.
            </p>
            <a
              href="mailto:sami.bentaleb.dev@gmail.com?subject=Speeedy%20Support"
              class="btn btn-outline btn-sm w-fit gap-2"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              sami.bentaleb.dev@gmail.com
            </a>
          </div>

          <!-- Other ways to contribute -->
          <div class="border border-base-200 rounded-xl p-5 flex flex-col gap-3">
            <span class="text-sm font-medium text-base-content">Other ways to contribute</span>
            <ul class="flex flex-col gap-2">
              ${[`Star the repo on GitHub so more people can find it.`,`Report bugs or suggest features. Every piece of feedback shapes the next release.`,`Share your reading progress in ADHD, study, or productivity communities.`,`Contribute code. Pull requests are welcome.`].map(e=>c`
                  <li class="flex items-start gap-2.5 text-sm text-ui-muted font-light leading-relaxed">
                    <span class="text-primary mt-0.5 shrink-0">+</span>
                    <span>${e}</span>
                  </li>
                `)}
            </ul>
          </div>

          <!-- Feature Bounties -->
          ${this.renderBounties()}

          ${this.renderSupportersWall()}

          <div class="border border-base-200/60 rounded-xl p-5 flex flex-col gap-3 bg-base-200/20">
            <p class="text-xs tracking-[0.4em] uppercase text-ui-muted-subtle font-medium">Appear on the supporters wall</p>
            <ol class="flex flex-col gap-2.5">
              ${[`Send any amount to one of the crypto addresses above, or via bank transfer.`,`Email sami.bentaleb.dev@gmail.com with your preferred display name after contributing.`].map((e,t)=>c`
                <li class="flex items-start gap-3 text-sm text-ui-muted font-light leading-relaxed">
                  <span class="font-mono text-xs text-ui-muted-subtle mt-0.5 shrink-0 w-4">${t+1}.</span>
                  <span>${e}</span>
                </li>
              `)}
            </ol>
          </div>

        </main>
      </div>
    `}renderBounties(){return c`
      <div class="flex flex-col gap-4">
        <div>
          <p class="text-xs tracking-[0.5em] uppercase text-ui-muted-subtle font-medium mb-1">Fund future features</p>
          <p class="text-sm text-ui-muted font-light leading-relaxed">
            These are features on the roadmap. Contributions help fund the time needed to build them.
          </p>
        </div>
        <div class="flex flex-col gap-3">
          ${Ki.map(e=>c`
            <div class="rounded-xl border border-base-200 px-4 py-3 flex items-start justify-between gap-4">
              <div class="flex flex-col gap-0.5 min-w-0">
                <div class="flex items-center gap-2">
                  ${M(Ht,`w-3 h-3 text-warning shrink-0`)}
                  <span class="text-sm font-medium text-base-content">${e.title}</span>
                </div>
                <p class="text-xs text-ui-muted font-light leading-relaxed">${e.desc}</p>
              </div>
              <span class="text-[0.65rem] uppercase tracking-wider font-medium px-2 py-0.5 rounded-full border border-base-200 text-ui-muted-subtle shrink-0 whitespace-nowrap">${e.effort}</span>
            </div>
          `)}
        </div>
        <a
          href="mailto:sami.bentaleb.dev@gmail.com?subject=Speeedy%20feature%20bounty"
          class="btn btn-primary btn-sm rounded-full w-fit gap-2 self-start"
          data-umami-event="donate-bounty-cta-click"
        >
          ${M(Pt,`w-3.5 h-3.5`)} Email about funding a feature
        </a>
      </div>
    `}renderDonationLink(e){return c`
      <a
        href="${e.url}"
        target="_blank"
        rel="noopener noreferrer"
        class="border border-base-200 rounded-xl p-4 flex flex-col gap-2 hover:border-primary/40 hover:bg-base-200/30 transition-colors"
        data-umami-event="donate-quick-link-click"
        data-umami-event-platform="${e.id}"
      >
        <div class="flex items-center gap-2">
          ${M(Gi[e.icon],`w-4 h-4 text-primary shrink-0`)}
          <span class="text-sm font-medium text-base-content">${e.label}</span>
        </div>
        <p class="text-xs text-ui-muted font-light leading-relaxed">${e.description}</p>
      </a>
    `}renderWallet(e){let t=this.copiedAddress===e.address,n=this.qrDataUrls[e.address];return c`
      <div class="flex flex-col gap-2 border-t border-base-200/60 pt-3 first:border-t-0 first:pt-0">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="font-mono text-sm font-semibold text-base-content">${e.symbol}</span>
            <span class="text-xs text-ui-muted-subtle font-light">${e.label}</span>
          </div>
          <a
            href="${e.explorerUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-ghost btn-xs gap-1 text-ui-muted"
            aria-label="View ${e.symbol} wallet on explorer"
          >
            ${M(Mt,`w-3 h-3`)}
          </a>
        </div>
        <div class="flex items-start gap-3">
          ${n?c`
            <div class="shrink-0 p-1.5 bg-white rounded-md border border-base-200">
              <img src="${n}" alt="QR code for ${e.symbol} address" class="w-[72px] h-[72px]" />
            </div>
          `:``}
          <div class="flex-1 flex flex-col gap-1.5 min-w-0">
            <div class="flex items-center gap-2">
              <code class="flex-1 font-mono text-xs text-base-content bg-base-200/50 px-2.5 py-1.5 rounded-lg overflow-x-auto whitespace-nowrap select-all">
                ${e.address}
              </code>
              <button
                class="btn btn-sm btn-ghost shrink-0"
                @click=${()=>void this.copyAddress(e.address)}
                title="Copy ${e.symbol} address"
                aria-label="${t?`Copied!`:`Copy ${e.symbol} address`}"
              >
                ${t?c`${M(Tt,`w-4 h-4 text-success`)}`:c`${M(kt,`w-4 h-4`)}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    `}renderSupportersWall(){return c`
      <div class="flex flex-col gap-5">
        <p class="text-xs tracking-[0.5em] uppercase text-ui-muted-subtle font-medium">Supporters</p>

        ${Wi.length===0?c`
          <div class="rounded-2xl border border-dashed border-base-300 p-10 text-center">
            <p class="text-sm text-ui-muted font-light">
              No supporters yet. Be the first.
            </p>
          </div>
        `:c`
          <div class="grid sm:grid-cols-2 gap-3">
            ${Wi.map(e=>c`
              <div class="rounded-xl border border-base-200 px-4 py-3 flex items-center gap-3">
                ${e.avatar?c`<img
                    src="${e.avatar}"
                    alt="${e.name}"
                    class="w-8 h-8 rounded-full shrink-0 object-cover border border-base-200"
                    referrerpolicy="no-referrer"
                  />`:c`<div class="w-8 h-8 rounded-full shrink-0 bg-base-200 flex items-center justify-center text-xs font-semibold text-ui-muted">
                    ${e.name.charAt(0)}
                  </div>`}
                <div class="flex flex-col min-w-0 flex-1">
                  <span class="text-sm font-medium text-base-content truncate">${e.name}</span>
                  <span class="text-xs text-ui-muted font-mono">${e.chain} · ${e.amount}</span>
                </div>
                ${e.txHash?c`
                  <a
                    href="${e.chain===`ETH`?`https://etherscan.io/tx/${e.txHash}`:e.chain===`SOL`?`https://solscan.io/tx/${e.txHash}`:e.chain===`BTC`?`https://mempool.space/tx/${e.txHash}`:``}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-ghost btn-xs"
                    title="View on-chain"
                  >
                    ${M(Mt,`w-3 h-3`)}
                  </a>
                `:``}
              </div>
            `)}
          </div>
        `}
      </div>
    `}};N([a()],qi.prototype,`copiedAddress`,void 0),N([a()],qi.prototype,`qrDataUrls`,void 0),qi=N([i(`donate-page`)],qi);var Ji=`https://formspree.io/f/xykneboe`,Yi=class extends n{constructor(...e){super(...e),this.open=!1,this.feedbackType=`bug`,this.message=``,this.email=``,this.status=`idle`,this.handleOpen=()=>{this.open=!0,this.status=`idle`,this.message=``,this.email=``,this.feedbackType=`bug`,setTimeout(()=>this.querySelector(`textarea`)?.focus(),150)},this.hide=()=>{this.open=!1}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`speeedy:open-feedback`,this.handleOpen)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`speeedy:open-feedback`,this.handleOpen)}async handleSubmit(e){if(e.preventDefault(),this.message.trim()){this.status=`sending`;try{let e={type:this.feedbackType,message:this.message.trim()};this.email?.includes(`@`)&&(e.email=this.email.trim());let t=await fetch(Ji,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e)});this.status=t.ok?`success`:`error`}catch{this.status=`error`}}}render(){let e=`${P}/issues/new/choose`;return c`
      <speeedy-dialog .open=${this.open} @speeedy-dialog-close=${this.hide}>
        <div class="w-[min(28rem,calc(100vw-2rem))] bg-base-100 rounded-2xl shadow-2xl border border-base-200 animate-in zoom-in-95 fade-in duration-300">
          <div class="card-body p-6">

            <div class="flex justify-between items-center mb-4">
              <h3 class="font-semibold text-lg">Send Feedback</h3>
              <button class="btn btn-ghost btn-circle btn-sm" @click=${this.hide}>${M(qt,`w-4 h-4`)}</button>
            </div>

            ${this.status===`success`?c`
                <div class="text-center py-8">
                  <div class="text-5xl mb-4">${M(Bt,`w-12 h-12 text-primary`)}</div>
                  <p class="font-medium text-lg">Thank you!</p>
                  <p class="text-ui-muted mt-1">Your message has been received.</p>
                  <button class="btn btn-ghost mt-6" @click=${this.hide}>Close</button>
                </div>
              `:c`
                <form @submit=${this.handleSubmit} class="flex flex-col gap-5">

                  <!-- Type selector -->
                  <div class="flex gap-2">
                    ${[`bug`,`feature`,`other`].map(e=>c`
                      <button
                        type="button"
                        class="btn flex-1 btn-sm ${this.feedbackType===e?`btn-primary`:`btn-ghost border`}"
                        @click=${()=>this.feedbackType=e}>
                        ${e===`bug`?c`${M(wt,`w-4 h-4`)} Bug`:e===`feature`?c`${M(Bt,`w-4 h-4`)} Feature`:c`${M(Lt,`w-4 h-4`)} Other`}
                      </button>
                    `)}
                  </div>

                  <speeedy-textarea
                    placeholder=${this.feedbackType===`bug`?`What happened? How can I reproduce it?`:this.feedbackType===`feature`?`What would you like to see added or improved?`:`Share your thoughts...`}
                    .value=${this.message}
                    min-height="140px"
                    @change=${e=>this.message=e.detail.value}
                  ></speeedy-textarea>

                  <speeedy-input
                    type="email"
                    placeholder="Your email (optional – for follow-up)"
                    .value=${this.email}
                    @change=${e=>this.email=e.detail.value}
                  ></speeedy-input>

                  ${this.status===`error`?c`
                    <p class="text-error text-sm">Failed to send. Please try again.</p>
                  `:``}

                  <button
                    type="submit"
                    class="btn btn-primary"
                    ?disabled=${!this.message.trim()||this.status===`sending`}>
                    ${this.status===`sending`?c`<span class="loading loading-spinner"></span> Sending...`:`Send Feedback`}
                  </button>

                  <p class="text-xs text-ui-muted-subtle text-center">
                    Prefer GitHub?
                    <a href=${e} target="_blank" rel="noopener" class="underline underline-offset-2 hover:text-base-content transition-colors">
                      Open an issue
                    </a>
                  </p>
                </form>
              `}
          </div>
        </div>
      </speeedy-dialog>
    `}};N([a()],Yi.prototype,`open`,void 0),N([a()],Yi.prototype,`feedbackType`,void 0),N([a()],Yi.prototype,`message`,void 0),N([a()],Yi.prototype,`email`,void 0),N([a()],Yi.prototype,`status`,void 0),Yi=N([i(`feedback-modal`)],Yi);function Xi(e,t){e.indexOf(t)===-1&&e.push(t)}function Zi(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var Qi=(e,t,n)=>n>t?t:n<e?e:n,$i={},ea=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),ta=e=>typeof e==`object`&&!!e,na=e=>/^0[^.\s]+$/u.test(e);function ra(e){let t;return()=>(t===void 0&&(t=e()),t)}var ia=e=>e,aa=(...e)=>e.reduce((e,t)=>n=>t(e(n))),oa=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},sa=class{constructor(){this.subscriptions=[]}add(e){return Xi(this.subscriptions,e),()=>Zi(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r){if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},z=e=>e*1e3,B=e=>e/1e3,ca=(e,t)=>t?1e3/t*e:0,la=(e,t,n)=>{let r=t-e;return((n-e)%r+r)%r+e},ua=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,da=1e-7,fa=12;function pa(e,t,n,r,i){let a,o,s=0;do o=t+(n-t)/2,a=ua(o,r,i)-e,a>0?n=o:t=o;while(Math.abs(a)>da&&++s<fa);return o}function ma(e,t,n,r){if(e===t&&n===r)return ia;let i=t=>pa(t,0,1,e,n);return e=>e===0||e===1?e:ua(i(e),t,r)}var ha=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,ga=e=>t=>1-e(1-t),_a=ma(.33,1.53,.69,.99),va=ga(_a),ya=ha(va),ba=e=>e>=1?1:(e*=2)<1?.5*va(e):.5*(2-2**(-10*(e-1))),xa=e=>1-Math.sin(Math.acos(e)),Sa=ga(xa),Ca=ha(xa),wa=ma(.42,0,1,1),Ta=ma(0,0,.58,1),Ea=ma(.42,0,.58,1),Da=e=>Array.isArray(e)&&typeof e[0]!=`number`;function Oa(e,t){return Da(e)?e[la(0,e.length,t)]:e}var ka=e=>Array.isArray(e)&&typeof e[0]==`number`,Aa={linear:ia,easeIn:wa,easeInOut:Ea,easeOut:Ta,circIn:xa,circInOut:Ca,circOut:Sa,backIn:va,backInOut:ya,backOut:_a,anticipate:ba},ja=e=>typeof e==`string`,Ma=e=>{if(ka(e)){e.length;let[t,n,r,i]=e;return ma(t,n,r,i)}return ja(e)?(Aa[e],`${e}`,Aa[e]):e},Na=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`];function Pa(e){let t=new Set,n=new Set,r=!1,i=!1,a=new WeakSet,o={delta:0,timestamp:0,isProcessing:!1};function s(t){a.has(t)&&(c.schedule(t),e()),t(o)}let c={schedule:(e,i=!1,o=!1)=>{let s=o&&r?t:n;return i&&a.add(e),s.add(e),e},cancel:e=>{n.delete(e),a.delete(e)},process:e=>{if(o=e,r){i=!0;return}r=!0;let a=t;t=n,n=a,t.forEach(s),t.clear(),r=!1,i&&(i=!1,c.process(e))}};return c}var Fa=40;function Ia(e,t){let n=!1,r=!0,i={delta:0,timestamp:0,isProcessing:!1},a=()=>n=!0,o=Na.reduce((e,t)=>(e[t]=Pa(a),e),{}),{setup:s,read:c,resolveKeyframes:l,preUpdate:u,update:d,preRender:f,render:p,postRender:m}=o,h=()=>{let a=$i.useManualTiming,o=a?i.timestamp:performance.now();n=!1,a||(i.delta=r?1e3/60:Math.max(Math.min(o-i.timestamp,Fa),1)),i.timestamp=o,i.isProcessing=!0,s.process(i),c.process(i),l.process(i),u.process(i),d.process(i),f.process(i),p.process(i),m.process(i),i.isProcessing=!1,n&&t&&(r=!1,e(h))},g=()=>{n=!0,r=!0,i.isProcessing||e(h)};return{schedule:Na.reduce((e,t)=>{let r=o[t];return e[t]=(e,t=!1,i=!1)=>(n||g(),r.schedule(e,t,i)),e},{}),cancel:e=>{for(let t=0;t<Na.length;t++)o[Na[t]].cancel(e)},state:i,steps:o}}var{schedule:V,cancel:La,state:Ra,steps:za}=Ia(typeof requestAnimationFrame<`u`?requestAnimationFrame:ia,!0),Ba;function Va(){Ba=void 0}var H={now:()=>(Ba===void 0&&H.set(Ra.isProcessing||$i.useManualTiming?Ra.timestamp:performance.now()),Ba),set:e=>{Ba=e,queueMicrotask(Va)}},Ha=e=>t=>typeof t==`string`&&t.startsWith(e),Ua=Ha(`--`),Wa=Ha(`var(--`),Ga=e=>Wa(e)?Ka.test(e.split(`/*`)[0].trim()):!1,Ka=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function qa(e){return typeof e==`string`&&e.split(`/*`)[0].includes(`var(--`)}var Ja={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>e},Ya={...Ja,transform:e=>Qi(0,1,e)},Xa={...Ja,default:1},Za=e=>Math.round(e*1e5)/1e5,Qa=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function $a(e){return e==null}var eo=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,to=(e,t)=>n=>!!(typeof n==`string`&&eo.test(n)&&n.startsWith(e)||t&&!$a(n)&&Object.prototype.hasOwnProperty.call(n,t)),no=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(Qa);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},ro=e=>Qi(0,255,e),io={...Ja,transform:e=>Math.round(ro(e))},ao={test:to(`rgb`,`red`),parse:no(`red`,`green`,`blue`),transform:({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+io.transform(e)+`, `+io.transform(t)+`, `+io.transform(n)+`, `+Za(Ya.transform(r))+`)`};function oo(e){let t=``,n=``,r=``,i=``;return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}var so={test:to(`#`),parse:oo,transform:ao.transform},co=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),lo=co(`deg`),uo=co(`%`),U=co(`px`),fo=co(`vh`),po=co(`vw`),mo={...uo,parse:e=>uo.parse(e)/100,transform:e=>uo.transform(e*100)},ho={test:to(`hsl`,`hue`),parse:no(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+uo.transform(Za(t))+`, `+uo.transform(Za(n))+`, `+Za(Ya.transform(r))+`)`},W={test:e=>ao.test(e)||so.test(e)||ho.test(e),parse:e=>ao.test(e)?ao.parse(e):ho.test(e)?ho.parse(e):so.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?ao.transform(e):ho.transform(e),getAnimatableNone:e=>{let t=W.parse(e);return t.alpha=0,W.transform(t)}},go=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function _o(e){return isNaN(e)&&typeof e==`string`&&(e.match(Qa)?.length||0)+(e.match(go)?.length||0)>0}var vo=`number`,yo=`color`,bo=`var`,xo=`var(`,So="${}",Co=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function wo(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(Co,e=>(W.test(e)?(r.color.push(a),i.push(yo),n.push(W.parse(e))):e.startsWith(xo)?(r.var.push(a),i.push(bo),n.push(e)):(r.number.push(a),i.push(vo),n.push(parseFloat(e))),++a,So)).split(So),indexes:r,types:i}}function To(e){return wo(e).values}function Eo({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];i+=e===vo?Za(r[a]):e===yo?W.transform(r[a]):r[a]}return i}}function Do(e){return Eo(wo(e))}var Oo=e=>typeof e==`number`?0:W.test(e)?W.getAnimatableNone(e):e,ko=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:Oo(e);function Ao(e){let t=wo(e);return Eo(t)(t.values.map((e,n)=>ko(e,t.split[n])))}var G={test:_o,parse:To,createTransformer:Do,getAnimatableNone:Ao};function jo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Mo({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=jo(s,r,e+1/3),a=jo(s,r,e),o=jo(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function No(e,t){return n=>n>0?t:e}var Po=(e,t,n)=>e+(t-e)*n,Fo=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},Io=[so,ao,ho],Lo=e=>Io.find(t=>t.test(e));function Ro(e){let t=Lo(e);if(`${e}`,!t)return!1;let n=t.parse(e);return t===ho&&(n=Mo(n)),n}var zo=(e,t)=>{let n=Ro(e),r=Ro(t);if(!n||!r)return No(e,t);let i={...n};return e=>(i.red=Fo(n.red,r.red,e),i.green=Fo(n.green,r.green,e),i.blue=Fo(n.blue,r.blue,e),i.alpha=Po(n.alpha,r.alpha,e),ao.transform(i))},Bo=new Set([`none`,`hidden`]);function Vo(e,t){return Bo.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function Ho(e,t){return n=>Po(e,t,n)}function Uo(e){return typeof e==`number`?Ho:typeof e==`string`?Ga(e)?No:W.test(e)?zo:qo:Array.isArray(e)?Wo:typeof e==`object`?W.test(e)?zo:Go:No}function Wo(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>Uo(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function Go(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=Uo(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}function Ko(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]],s=e.values[o]??0;n[i]=s,r[a]++}return n}var qo=(e,t)=>{let n=G.createTransformer(t),r=wo(e),i=wo(t);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?Bo.has(e)&&!i.values.length||Bo.has(t)&&!r.values.length?Vo(e,t):aa(Wo(Ko(r,i),i.values),n):(`${e}${t}`,No(e,t))};function Jo(e,t,n){return typeof e==`number`&&typeof t==`number`&&typeof n==`number`?Po(e,t,n):Uo(e)(e,t)}var Yo=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>V.update(t,e),stop:()=>La(t),now:()=>Ra.isProcessing?Ra.timestamp:H.now()}},Xo=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},Zo=2e4;function Qo(e){let t=0,n=e.next(t);for(;!n.done&&t<2e4;)t+=50,n=e.next(t);return t>=2e4?1/0:t}function $o(e,t=100,n){let r=n({...e,keyframes:[0,t]}),i=Math.min(Qo(r),Zo);return{type:`keyframes`,ease:e=>r.next(i*e).value/t,duration:B(i)}}var K={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function es(e,t){return e*Math.sqrt(1-t*t)}var ts=12;function ns(e,t,n){let r=n;for(let n=1;n<ts;n++)r-=e(r)/t(r);return r}var rs=.001;function is({duration:e=K.duration,bounce:t=K.bounce,velocity:n=K.velocity,mass:r=K.mass}){let i,a;K.maxDuration;let o=1-t;o=Qi(K.minDamping,K.maxDamping,o),e=Qi(K.minDuration,K.maxDuration,B(e)),o<1?(i=t=>{let r=t*o,i=r*e,a=r-n,s=es(t,o),c=Math.exp(-i);return rs-a/s*c},a=t=>{let r=t*o*e,a=r*n+n,s=o**2*t**2*e,c=Math.exp(-r),l=es(t**2,o);return(-i(t)+rs>0?-1:1)*((a-s)*c)/l}):(i=t=>-.001+Math.exp(-t*e)*((t-n)*e+1),a=t=>Math.exp(-t*e)*((n-t)*(e*e)));let s=5/e,c=ns(i,a,s);if(e=z(e),isNaN(c))return{stiffness:K.stiffness,damping:K.damping,duration:e};{let t=c**2*r;return{stiffness:t,damping:o*2*Math.sqrt(r*t),duration:e}}}var as=[`duration`,`bounce`],os=[`stiffness`,`damping`,`mass`];function ss(e,t){return t.some(t=>e[t]!==void 0)}function cs(e){let t={velocity:K.velocity,stiffness:K.stiffness,damping:K.damping,mass:K.mass,isResolvedFromDuration:!1,...e};if(!ss(e,os)&&ss(e,as)){if(t.velocity=0,e.visualDuration){let n=e.visualDuration,r=2*Math.PI/(n*1.2),i=r*r,a=2*Qi(.05,1,1-(e.bounce||0))*Math.sqrt(i);t={...t,mass:K.mass,stiffness:i,damping:a}}else{let n=is({...e,velocity:0});t={...t,...n,mass:K.mass},t.isResolvedFromDuration=!0}}return t}function ls(e=K.visualDuration,t=K.bounce){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},{restSpeed:r,restDelta:i}=n,a=n.keyframes[0],o=n.keyframes[n.keyframes.length-1],s={done:!1,value:a},{stiffness:c,damping:l,mass:u,duration:d,velocity:f,isResolvedFromDuration:p}=cs({...n,velocity:-B(n.velocity||0)}),m=f||0,h=l/(2*Math.sqrt(c*u)),g=o-a,_=B(Math.sqrt(c/u)),v=Math.abs(g)<5;r||=v?K.restSpeed.granular:K.restSpeed.default,i||=v?K.restDelta.granular:K.restDelta.default;let y,b,x,S,C,ee;if(h<1)x=es(_,h),S=(m+h*_*g)/x,y=e=>{let t=Math.exp(-h*_*e);return o-t*(S*Math.sin(x*e)+g*Math.cos(x*e))},C=h*_*S+g*x,ee=h*_*g-S*x,b=e=>Math.exp(-h*_*e)*(C*Math.sin(x*e)+ee*Math.cos(x*e));else if(h===1){y=e=>o-Math.exp(-_*e)*(g+(m+_*g)*e);let e=m+_*g;b=t=>Math.exp(-_*t)*(_*e*t-m)}else{let e=_*Math.sqrt(h*h-1);y=t=>{let n=Math.exp(-h*_*t),r=Math.min(e*t,300);return o-n*((m+h*_*g)*Math.sinh(r)+e*g*Math.cosh(r))/e};let t=(m+h*_*g)/e,n=h*_*t-g*e,r=h*_*g-t*e;b=t=>{let i=Math.exp(-h*_*t),a=Math.min(e*t,300);return i*(n*Math.sinh(a)+r*Math.cosh(a))}}let w={calculatedDuration:p&&d||null,velocity:e=>z(b(e)),next:e=>{if(!p&&h<1){let t=Math.exp(-h*_*e),n=Math.sin(x*e),a=Math.cos(x*e),c=o-t*(S*n+g*a),l=z(t*(C*n+ee*a));return s.done=Math.abs(l)<=r&&Math.abs(o-c)<=i,s.value=s.done?o:c,s}let t=y(e);if(p)s.done=e>=d;else{let n=z(b(e));s.done=Math.abs(n)<=r&&Math.abs(o-t)<=i}return s.value=s.done?o:t,s},toString:()=>{let e=Math.min(Qo(w),Zo),t=Xo(t=>w.next(e*t).value,e,30);return e+`ms `+t},toTransition:()=>{}};return w}ls.applyToOptions=e=>{let t=$o(e,100,ls);return e.ease=t.ease,e.duration=z(t.duration),e.type=`keyframes`,e};var us=5;function ds(e,t,n){let r=Math.max(t-us,0);return ca(n-e(r),t-r)}function fs({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>s!==void 0&&e<s||c!==void 0&&e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o===void 0?g:o(g);_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>_+v(e),b=e=>{let t=v(e),n=y(e);f.done=Math.abs(t)<=l,f.value=f.done?_:n},x,S,C=e=>{p(f.value)&&(x=e,S=ls({keyframes:[f.value,m(f.value)],velocity:ds(y,e,f.value),damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return C(0),{calculatedDuration:null,next:e=>{let t=!1;return!S&&x===void 0&&(t=!0,b(e),C(e)),x!==void 0&&e>=x?S.next(e-x):(!t&&b(e),f)}}}function ps(e,t,n){let r=[],i=n||$i.mix||Jo,a=e.length-1;for(let n=0;n<a;n++){let a=i(e[n],e[n+1]);t&&(a=aa(Array.isArray(t)?t[n]||ia:t,a)),r.push(a)}return r}function ms(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(t.length,a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=ps(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=oa(e[r],e[r+1],n);return s[r](i)};return n?t=>l(Qi(e[0],e[a-1],t)):l}function hs(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=oa(0,t,r);e.push(Po(n,1,i))}}function gs(e){let t=[0];return hs(t,e.length-1),t}function _s(e,t){return e.map(e=>e*t)}function vs(e,t){return e.map(()=>t||Ea).splice(0,e.length-1)}function ys({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`}){let i=Da(r)?r.map(Ma):Ma(r),a={done:!1,value:t[0]},o=ms(_s(n&&n.length===t.length?n:gs(t),e),t,{ease:Array.isArray(i)?i:vs(t,i)});return{calculatedDuration:e,next:t=>(a.value=o(t),a.done=t>=e,a)}}var bs=e=>e!==null;function xs(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a=e.filter(bs),o=i<0||t&&n!==`loop`&&t%2==1?0:a.length-1;return!o||r===void 0?a[o]:r}var Ss={decay:fs,inertia:fs,tween:ys,keyframes:ys,spring:ls};function Cs(e){typeof e.type==`string`&&(e.type=Ss[e.type])}var ws=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}},Ts=e=>e/100,Es=class extends ws{constructor(e){super(),this.state=`idle`,this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:e}=this.options;e&&e.updatedAt!==H.now()&&this.tick(H.now()),this.isStopped=!0,this.state!==`idle`&&(this.teardown(),this.options.onStop?.())},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){let{options:e}=this;Cs(e);let{type:t=ys,repeat:n=0,repeatDelay:r=0,repeatType:i,velocity:a=0}=e,{keyframes:o}=e,s=t||ys;s!==ys&&typeof o[0]!=`number`&&(this.mixKeyframes=aa(Ts,Jo(o[0],o[1])),o=[0,100]);let c=s({...e,keyframes:o});i===`mirror`&&(this.mirroredGenerator=s({...e,keyframes:[...o].reverse(),velocity:-a})),c.calculatedDuration===null&&(c.calculatedDuration=Qo(c));let{calculatedDuration:l}=c;this.calculatedDuration=l,this.resolvedDuration=l+r,this.totalDuration=this.resolvedDuration*(n+1)-r,this.generator=c}updateTime(e){let t=Math.round(e-this.startTime)*this.playbackSpeed;this.currentTime=this.holdTime===null?t:this.holdTime}tick(e,t=!1){let{generator:n,totalDuration:r,mixKeyframes:i,mirroredGenerator:a,resolvedDuration:o,calculatedDuration:s}=this;if(this.startTime===null)return n.next(0);let{delay:c=0,keyframes:l,repeat:u,repeatType:d,repeatDelay:f,type:p,onUpdate:m,finalKeyframe:h}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-r/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);let g=this.currentTime-c*(this.playbackSpeed>=0?1:-1),_=this.playbackSpeed>=0?g<0:g>r;this.currentTime=Math.max(g,0),this.state===`finished`&&this.holdTime===null&&(this.currentTime=r);let v=this.currentTime,y=n;if(u){let e=Math.min(this.currentTime,r)/o,t=Math.floor(e),n=e%1;!n&&e>=1&&(n=1),n===1&&t--,t=Math.min(t,u+1),t%2&&(d===`reverse`?(n=1-n,f&&(n-=f/o)):d===`mirror`&&(y=a)),v=Qi(0,1,n)*o}let b;_?(this.delayState.value=l[0],b=this.delayState):b=y.next(v),i&&!_&&(b.value=i(b.value));let{done:x}=b;!_&&s!==null&&(x=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let S=this.holdTime===null&&(this.state===`finished`||this.state===`running`&&x);return S&&p!==fs&&(b.value=xs(l,this.options,h,this.speed)),m&&m(b.value),S&&this.finish(),b}then(e,t){return this.finished.then(e,t)}get duration(){return B(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+B(e)}get time(){return B(this.currentTime)}set time(e){e=z(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state=`paused`,this.holdTime=e,this.tick(e))}getGeneratorVelocity(){let e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);let t=this.generator.next(e).value;return ds(e=>this.generator.next(e).value,e,t)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(H.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=B(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=Yo,startTime:t}=this.options;this.driver||=e(e=>this.tick(e)),this.options.onPlay?.();let n=this.driver.now();this.state===`finished`?(this.updateFinished(),this.startTime=n):this.holdTime===null?this.startTime||=t??n:this.startTime=n-this.holdTime,this.state===`finished`&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state=`running`,this.driver.start()}pause(){this.state=`paused`,this.updateTime(H.now()),this.holdTime=this.currentTime}complete(){this.state!==`running`&&this.play(),this.state=`finished`,this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state=`finished`,this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state=`idle`,this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&=(this.driver.stop(),void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type=`keyframes`,this.options.ease=`linear`,this.initAnimation()),this.driver?.stop(),e.observe(this)}};function Ds(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var Os=e=>e*180/Math.PI,ks=e=>js(Os(Math.atan2(e[1],e[0]))),As={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:ks,rotateZ:ks,skewX:e=>Os(Math.atan(e[1])),skewY:e=>Os(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},js=e=>(e%=360,e<0&&(e+=360),e),Ms=ks,Ns=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),Ps=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),Fs={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ns,scaleY:Ps,scale:e=>(Ns(e)+Ps(e))/2,rotateX:e=>js(Os(Math.atan2(e[6],e[5]))),rotateY:e=>js(Os(Math.atan2(-e[2],e[0]))),rotateZ:Ms,rotate:Ms,skewX:e=>Os(Math.atan(e[4])),skewY:e=>Os(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function Is(e){return+!!e.includes(`scale`)}function Ls(e,t){if(!e||e===`none`)return Is(t);let n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),r,i;if(n)r=Fs,i=n;else{let t=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=As,i=t}if(!i)return Is(t);let a=r[t],o=i[1].split(`,`).map(zs);return typeof a==`function`?a(o):o[a]}var Rs=(e,t)=>{let{transform:n=`none`}=getComputedStyle(e);return Ls(n,t)};function zs(e){return parseFloat(e.trim())}var Bs=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],Vs=new Set([...Bs,`pathRotation`]),Hs=e=>e===Ja||e===U,Us=new Set([`x`,`y`,`z`]),Ws=Bs.filter(e=>!Us.has(e));function Gs(e){let t=[];return Ws.forEach(n=>{let r=e.getValue(n);r!==void 0&&(t.push([n,r.get()]),r.set(+!!n.startsWith(`scale`)))}),t}var Ks={width:({x:e},{paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>Ls(t,`x`),y:(e,{transform:t})=>Ls(t,`y`)};Ks.translateX=Ks.x,Ks.translateY=Ks.y;var qs=new Set,Js=!1,Ys=!1,Xs=!1;function Zs(){if(Ys){let e=Array.from(qs).filter(e=>e.needsMeasurement),t=new Set(e.map(e=>e.element)),n=new Map;t.forEach(e=>{let t=Gs(e);t.length&&(n.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=n.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}Ys=!1,Js=!1,qs.forEach(e=>e.complete(Xs)),qs.clear()}function Qs(){qs.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(Ys=!0)})}function $s(){Xs=!0,Qs(),Zs(),Xs=!1}var ec=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(qs.add(this),Js||(Js=!0,V.read(Qs),V.resolveKeyframes(Zs))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=n.readValue(t,a);r!=null&&(e[0]=r)}e[0]===void 0&&(e[0]=a),r&&i===void 0&&r.set(e[0])}Ds(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),qs.delete(this)}cancel(){this.state===`scheduled`&&(qs.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}},tc=e=>e.startsWith(`--`);function nc(e,t,n){tc(t)?e.style.setProperty(t,n):e.style[t]=n}var rc={};function ic(e,t){let n=ra(e);return()=>rc[t]??n()}var ac=ic(()=>window.ScrollTimeline!==void 0,`scrollTimeline`),oc=ic(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),sc=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,cc={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:sc([0,.65,.55,1]),circOut:sc([.55,0,1,.45]),backIn:sc([.31,.01,.66,-.59]),backOut:sc([.33,1.53,.69,.99])};function lc(e,t){if(e)return typeof e==`function`?oc()?Xo(e,t):`ease-out`:ka(e)?sc(e):Array.isArray(e)?e.map(e=>lc(e,t)||cc.easeOut):cc[e]}function uc(e,t,n,{delay:r=0,duration:i=300,repeat:a=0,repeatType:o=`loop`,ease:s=`easeOut`,times:c}={},l=void 0){let u={[t]:n};c&&(u.offset=c);let d=lc(s,i);Array.isArray(d)&&(u.easing=d);let f={delay:r,duration:i,easing:Array.isArray(d)?`linear`:d,fill:`both`,iterations:a+1,direction:o===`reverse`?`alternate`:`normal`};return l&&(f.pseudoElement=l),e.animate(u,f)}function dc(e){return typeof e==`function`&&`applyToOptions`in e}function fc({type:e,...t}){return dc(e)&&oc()?e.applyToOptions(t):(t.duration??=300,t.ease??=`easeOut`,t)}var pc=class extends ws{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:t,name:n,keyframes:r,pseudoElement:i,allowFlatten:a=!1,finalKeyframe:o,onComplete:s}=e;this.isPseudoElement=!!i,this.allowFlatten=a,this.options=e,e.type;let c=fc(e);this.animation=uc(t,n,r,c,i),c.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!i){let e=xs(r,this.options,o,this.speed);this.updateMotionValue&&this.updateMotionValue(e),nc(t,n,e),this.animation.cancel()}s?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state===`finished`&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e!==`idle`&&e!==`finished`&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return B(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+B(e)}get time(){return B(Number(this.animation.currentTime)||0)}set time(e){let t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=z(e),t&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime===null?this.animation.playState:`finished`}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:t,rangeEnd:n,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:`linear`}),this.animation.onfinish=null,e&&ac()?(this.animation.timeline=e,t&&(this.animation.rangeStart=t),n&&(this.animation.rangeEnd=n),ia):r(this)}},mc={anticipate:ba,backInOut:ya,circInOut:Ca};function hc(e){return e in mc}function gc(e){typeof e.ease==`string`&&hc(e.ease)&&(e.ease=mc[e.ease])}var _c=10,vc=class extends pc{constructor(e){gc(e),Cs(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:t,onUpdate:n,onComplete:r,element:i,...a}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}let o=new Es({...a,autoplay:!1}),s=Math.max(_c,H.now()-this.startTime),c=Qi(0,_c,s-_c),l=o.sample(s).value,{name:u}=this.options;i&&u&&nc(i,u,l),t.setWithVelocity(o.sample(Math.max(0,s-c)).value,l,c),o.stop()}},yc=(e,t)=>t!==`zIndex`&&!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(G.test(e)||e===`0`)&&!e.startsWith(`url(`));function bc(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function xc(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=yc(i,t),s=yc(a,t);return`${t}${i}${a}${o?a:i}`,!o||!s?!1:bc(e)||(n===`spring`||dc(n))&&r}function Sc(e){e.duration=0,e.type=`keyframes`}var Cc=new Set([`opacity`,`clipPath`,`filter`,`transform`,`backgroundColor`]),wc=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Tc(e){for(let t=0;t<e.length;t++)if(typeof e[t]==`string`&&wc.test(e[t]))return!0;return!1}var Ec=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),Dc=ra(()=>Object.hasOwnProperty.call(Element.prototype,`animate`));function Oc(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,type:o,keyframes:s}=e,c=t?.owner?.current;if(!(c instanceof HTMLElement)&&!(c instanceof SVGElement))return!1;let{onUpdate:l,transformTemplate:u}=t.owner.getProps();return Dc()&&n&&(Cc.has(n)||Ec.has(n)&&Tc(s))&&(n!==`transform`||!u)&&!l&&!r&&i!==`mirror`&&a!==0&&o!==`inertia`}var kc=40,Ac=class extends ws{constructor({autoplay:e=!0,delay:t=0,type:n=`keyframes`,repeat:r=0,repeatDelay:i=0,repeatType:a=`loop`,keyframes:o,name:s,motionValue:c,element:l,...u}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=H.now();let d={autoplay:e,delay:t,type:n,repeat:r,repeatDelay:i,repeatType:a,name:s,motionValue:c,element:l,...u},f=l?.KeyframeResolver||ec;this.keyframeResolver=new f(o,(e,t,n)=>this.onKeyframesResolved(e,t,d,!n),s,c,l),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,t,n,r){this.keyframeResolver=void 0;let{name:i,type:a,velocity:o,delay:s,isHandoff:c,onUpdate:l}=n;this.resolvedAt=H.now();let u=!0;xc(e,i,a,o)||(u=!1,($i.instantAnimations||!s)&&l?.(xs(e,n,t)),e[0]=e[e.length-1],Sc(n),n.repeat=0);let d={startTime:r?this.resolvedAt&&this.resolvedAt-this.createdAt>kc?this.resolvedAt:this.createdAt:void 0,finalKeyframe:t,...n,keyframes:e},f=u&&!c&&Oc(d),p=d.motionValue?.owner?.current,m;if(f)try{m=new vc({...d,element:p})}catch{m=new Es(d)}else m=new Es(d);m.finished.then(()=>{this.notifyFinished()}).catch(ia),this.pendingTimeline&&=(this.stopTimeline=m.attachTimeline(this.pendingTimeline),void 0),this._animation=m}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),$s()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}},jc=class{constructor(e){this.stop=()=>this.runAll(`stop`),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let n=0;n<this.animations.length;n++)this.animations[n][e]=t}attachTimeline(e){let t=this.animations.map(t=>t.attachTimeline(e));return()=>{t.forEach((e,t)=>{e&&e(),this.animations[t].stop()})}}get time(){return this.getAll(`time`)}set time(e){this.setAll(`time`,e)}get speed(){return this.getAll(`speed`)}set speed(e){this.setAll(`speed`,e)}get state(){return this.getAll(`state`)}get startTime(){return this.getAll(`startTime`)}get duration(){return Mc(this.animations,`duration`)}get iterationDuration(){return Mc(this.animations,`iterationDuration`)}runAll(e){this.animations.forEach(t=>t[e]())}play(){this.runAll(`play`)}pause(){this.runAll(`pause`)}cancel(){this.runAll(`cancel`)}complete(){this.runAll(`complete`)}};function Mc(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r][t];i!==null&&i>n&&(n=i)}return n}var Nc=class extends jc{then(e,t){return this.finished.finally(e).then(()=>{})}},Pc=30,Fc=e=>!isNaN(parseFloat(e)),Ic={current:void 0},Lc=class{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=e=>{let t=H.now();if(this.updatedAt!==t&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let e of this.dependents)e.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=H.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Fc(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){this.events[e]||(this.events[e]=new sa);let n=this.events[e].add(t);return e===`change`?()=>{n(),V.read(()=>{this.events.change.getSize()||this.stop()})}:n}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(e){this.dependents||=new Set,this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Ic.current&&Ic.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=H.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Pc)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Pc);return ca(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function Rc(e,t){return new Lc(e,t)}function zc(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function Bc(e,t){let n=e?.[t]??e?.default??e;return n===e?n:zc(n,e)}var Vc={type:`spring`,stiffness:500,damping:25,restSpeed:10},Hc=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),Uc={type:`keyframes`,duration:.8},Wc={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},Gc=(e,{keyframes:t})=>t.length>2?Uc:Vs.has(e)?e.startsWith(`scale`)?Hc(t[1]):Vc:Wc,Kc=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`]);function qc(e){for(let t in e)if(!Kc.has(t))return!0;return!1}var Jc=(e,t,n,r={},i,a)=>o=>{let s=Bc(r,e)||{},c=s.delay||r.delay||0,{elapsed:l=0}=r;l-=z(c);let u={keyframes:Array.isArray(n)?n:[null,n],ease:`easeOut`,velocity:t.getVelocity(),...s,delay:-l,onUpdate:e=>{t.set(e),s.onUpdate&&s.onUpdate(e)},onComplete:()=>{o(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:a?void 0:i};qc(s)||Object.assign(u,Gc(e,u)),u.duration&&=z(u.duration),u.repeatDelay&&=z(u.repeatDelay),u.from!==void 0&&(u.keyframes[0]=u.from);let d=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(Sc(u),u.delay===0&&(d=!0)),($i.instantAnimations||$i.skipAnimations||i?.shouldSkipAnimations||s.skipAnimations)&&(d=!0,Sc(u),u.delay=0),u.allowFlatten=!s.type&&!s.ease,d&&!a&&t.get()!==void 0){let e=xs(u.keyframes,s);if(e!==void 0){V.update(()=>{u.onUpdate(e),u.onComplete()});return}}return s.isSync?new Es(u):new Ac(u)},Yc=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Xc(e){let t=Yc.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}function Zc(e,t,n=1){`${e}`;let[r,i]=Xc(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return ea(e)?parseFloat(e):e}return Ga(i)?Zc(i,t,n+1):i}function Qc(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}function $c(e,t,n,r){if(typeof t==`function`){let[i,a]=Qc(r);t=t(n===void 0?e.custom:n,i,a)}if(typeof t==`string`&&(t=e.variants&&e.variants[t]),typeof t==`function`){let[i,a]=Qc(r);t=t(n===void 0?e.custom:n,i,a)}return t}function el(e,t,n){let r=e.getProps();return $c(r,t,n===void 0?r.custom:n,e)}var tl=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...Bs]),nl=e=>Array.isArray(e);function rl(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Rc(n))}function il(e){return nl(e)?e[e.length-1]||0:e}function al(e,t){let{transitionEnd:n={},transition:r={},...i}=el(e,t)||{};i={...i,...n};for(let t in i)rl(e,t,il(i[t]))}var q=e=>!!(e&&e.getVelocity);function ol(e){return!!(q(e)&&e.add)}function sl(e,t){let n=e.getValue(`willChange`);if(ol(n))return n.add(t);if(!n&&$i.WillChange){let n=new $i.WillChange(`auto`);e.addValue(`willChange`,n),n.add(t)}}function cl(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var ll=`data-`+cl(`framerAppearId`);function ul(e){return e.props[ll]}function dl({protectedKeys:e,needsAnimating:t},n){let r=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,r}function fl(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a,transitionEnd:o,...s}=t,c=e.getDefaultTransition();a=a?zc(a,c):c;let l=a?.reduceMotion,u=a?.skipAnimations;r&&(a=r);let d=[],f=i&&e.animationState&&e.animationState.getState()[i],p=a?.path;p&&p.animateVisualElement(e,s,a,n,d);for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||f&&dl(f,t))continue;let o={delay:n,...Bc(a||{},t)};u&&(o.skipAnimations=!0);let c=r.get();if(c!==void 0&&!r.isAnimating()&&!Array.isArray(i)&&i===c&&!o.velocity){V.update(()=>r.set(i));continue}let p=!1;if(window.MotionHandoffAnimation){let n=ul(e);if(n){let e=window.MotionHandoffAnimation(n,t,V);e!==null&&(o.startTime=e,p=!0)}}sl(e,t);let m=l??e.shouldReduceMotion;r.start(Jc(t,r,i,m&&tl.has(t)?{type:!1}:o,e,p));let h=r.animation;h&&d.push(h)}if(o){let t=()=>V.update(()=>{o&&al(e,o)});d.length?Promise.all(d).then(t):t()}return d}var pl={test:e=>e===`auto`,parse:e=>e},ml=e=>t=>t.test(e),hl=[Ja,U,uo,lo,po,fo,pl],gl=e=>hl.find(ml(e));function _l(e){return typeof e==`number`?e===0:e===null||e===`none`||e===`0`||na(e)}var vl=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function yl(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(Qa)||[];if(!r)return e;let i=n.replace(r,``),a=+!!vl.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var bl=/\b([a-z-]*)\(.*?\)/gu,xl={...G,getAnimatableNone:e=>{let t=e.match(bl);return t?t.map(yl).join(` `):e}},Sl={...G,getAnimatableNone:e=>{let t=G.parse(e);return G.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}},Cl={...Ja,transform:Math.round},wl={borderWidth:U,borderTopWidth:U,borderRightWidth:U,borderBottomWidth:U,borderLeftWidth:U,borderRadius:U,borderTopLeftRadius:U,borderTopRightRadius:U,borderBottomRightRadius:U,borderBottomLeftRadius:U,width:U,maxWidth:U,height:U,maxHeight:U,top:U,right:U,bottom:U,left:U,inset:U,insetBlock:U,insetBlockStart:U,insetBlockEnd:U,insetInline:U,insetInlineStart:U,insetInlineEnd:U,padding:U,paddingTop:U,paddingRight:U,paddingBottom:U,paddingLeft:U,paddingBlock:U,paddingBlockStart:U,paddingBlockEnd:U,paddingInline:U,paddingInlineStart:U,paddingInlineEnd:U,margin:U,marginTop:U,marginRight:U,marginBottom:U,marginLeft:U,marginBlock:U,marginBlockStart:U,marginBlockEnd:U,marginInline:U,marginInlineStart:U,marginInlineEnd:U,fontSize:U,backgroundPositionX:U,backgroundPositionY:U,rotate:lo,pathRotation:lo,rotateX:lo,rotateY:lo,rotateZ:lo,scale:Xa,scaleX:Xa,scaleY:Xa,scaleZ:Xa,skew:lo,skewX:lo,skewY:lo,distance:U,translateX:U,translateY:U,translateZ:U,x:U,y:U,z:U,perspective:U,transformPerspective:U,opacity:Ya,originX:mo,originY:mo,originZ:U,zIndex:Cl,fillOpacity:Ya,strokeOpacity:Ya,numOctaves:Cl},Tl={...wl,color:W,backgroundColor:W,outlineColor:W,fill:W,stroke:W,borderColor:W,borderTopColor:W,borderRightColor:W,borderBottomColor:W,borderLeftColor:W,filter:xl,WebkitFilter:xl,mask:Sl,WebkitMask:Sl},El=e=>Tl[e],Dl=new Set([xl,Sl]);function Ol(e,t){let n=El(e);return Dl.has(n)||(n=G),n.getAnimatableNone?n.getAnimatableNone(t):void 0}var kl=new Set([`auto`,`none`,`0`]);function Al(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!kl.has(t)&&wo(t).values.length&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]=Ol(n,i)}var jl=class extends ec{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t||!t.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),Ga(r))){let i=Zc(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!tl.has(n)||e.length!==2)return;let[r,i]=e,a=gl(r),o=gl(i);if(qa(r)!==qa(i)&&Ks[n])this.needsMeasurement=!0;else if(a!==o){if(Hs(a)&&Hs(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else Ks[n]&&(this.needsMeasurement=!0)}}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||_l(e[t]))&&n.push(t);n.length&&Al(e,n,t)}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e||!e.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Ks[n](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&e.getValue(n,r).jump(r,!1)}measureEndState(){let{element:e,name:t,unresolvedKeyframes:n}=this;if(!e||!e.current)return;let r=e.getValue(t);r&&r.jump(this.measuredOrigin,!1);let i=n.length-1,a=n[i];n[i]=Ks[t](e.measureViewportBox(),window.getComputedStyle(e.current)),a!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=a),this.removedTransforms?.length&&this.removedTransforms.forEach(([t,n])=>{e.getValue(t).set(n)}),this.resolveNoneKeyframes()}},Ml=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomRightRadius`,`borderBottomLeftRadius`];function Nl(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let r=document;t&&(r=t.current);let i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e).filter(e=>e!=null)}var Pl=(e,t)=>t&&typeof e==`number`?t.transform(e):e,{schedule:Fl,cancel:Il}=Ia(queueMicrotask,!1),Ll={x:!1,y:!1};function Rl(){return Ll.x||Ll.y}function zl(e,t){let n=Nl(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},()=>r.abort()]}function Bl(e){return!(e.pointerType===`touch`||Rl())}function Vl(e,t,n={}){let[r,i,a]=zl(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{e.pointerType!==`touch`&&(n?r=!0:s(e))};e.addEventListener(`pointerenter`,n=>{if(!Bl(n))return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}function Hl(e){return ta(e)&&`ownerSVGElement`in e}function Ul(e){return Hl(e)&&e.tagName===`svg`}var Wl=[...hl,W,G],Gl=e=>Wl.find(ml(e)),Kl=()=>({min:0,max:0}),ql=()=>({x:Kl(),y:Kl()}),Jl=new WeakMap;function Yl(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}function Xl(e){return typeof e==`string`||Array.isArray(e)}var Zl=[`initial`,`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`exit`];function Ql(e){return Yl(e.animate)||Zl.some(t=>Xl(e[t]))}function $l(e){return!!(Ql(e)||e.variants)}function eu(e,t,n){for(let r in t){let i=t[r],a=n[r];if(q(i))e.addValue(r,i);else if(q(a))e.addValue(r,Rc(i,{owner:e}));else if(a!==i){if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,Rc(t===void 0?i:t,{owner:e}))}}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}var tu={current:null},nu={current:!1},ru=typeof window<`u`;function iu(){if(nu.current=!0,ru){if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>tu.current=e.matches;e.addEventListener(`change`,t),t()}else tu.current=!1}}var au=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],ou={},su=class{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:a,visualState:o},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=ec,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let e=H.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,V.render(this.render,!1,!0))};let{latestValues:c,renderState:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=t.initial?{...c}:{},this.renderState=l,this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=s,this.blockInitialAnimation=!!a,this.isControllingVariants=Ql(t),this.isVariantNode=$l(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:u,...d}=this.scrapeMotionValuesFromProps(t,{},this);for(let e in d){let t=d[e];c[e]!==void 0&&q(t)&&t.set(c[e])}}mount(e){if(this.hasBeenMounted)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];this.current=e,Jl.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),this.reducedMotionConfig===`never`?this.shouldReduceMotion=!1:this.reducedMotionConfig===`always`?this.shouldReduceMotion=!0:(nu.current||iu(),this.shouldReduceMotion=tu.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),La(this.notifyUpdate),La(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??=new Set,this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),t.accelerate&&Cc.has(e)&&this.current instanceof HTMLElement){let{factory:n,keyframes:r,times:i,ease:a,duration:o}=t.accelerate,s=new pc({element:this.current,name:e,keyframes:r,times:i,ease:a,duration:z(o)}),c=n(s);this.valueSubscriptions.set(e,()=>{c(),s.cancel()});return}let n=Vs.has(e);n&&this.onBindTransform&&this.onBindTransform();let r=t.on(`change`,t=>{this.latestValues[e]=t,this.props.onUpdate&&V.preRender(this.notifyUpdate),n&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),i;typeof window<`u`&&window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),i&&i()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in ou){let t=ou[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):ql()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<au.length;t++){let n=au[t];this.propEventSubscriptions[n]&&(this.propEventSubscriptions[n](),delete this.propEventSubscriptions[n]);let r=e[`on`+n];r&&(this.propEventSubscriptions[n]=this.on(n,r))}this.prevMotionValues=eu(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){let n=this.values.get(e);t!==n&&(n&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);let t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let n=this.values.get(e);return n===void 0&&t!==void 0&&(n=Rc(t===null?void 0:t,{owner:this}),this.addValue(e,n)),n}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(ea(n)||na(n))?n=parseFloat(n):!Gl(n)&&G.test(t)&&(n=Ol(e,t)),this.setBaseTarget(e,q(n)?n.get():n)),q(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){let{initial:t}=this.props,n;if(typeof t==`string`||typeof t==`object`){let r=$c(this.props,t,this.presenceContext?.custom);r&&(n=r[e])}if(t&&n!==void 0)return n;let r=this.getBaseTargetFromProps(this.props,e);return r!==void 0&&!q(r)?r:this.initialValues[e]!==void 0&&n===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new sa),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){Fl.render(this.render)}},cu=class extends su{constructor(){super(...arguments),this.KeyframeResolver=jl}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let n=e.style;return n?n[t]:void 0}removeValueFromRenderState(e,{vars:t,style:n}){delete t[e],delete n[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;q(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}};function lu({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function uu(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function du(e,t){return lu(uu(e.getBoundingClientRect(),t))}var fu={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},pu=Bs.length;function mu(e,t,n){let r=``,i=!0;for(let a=0;a<pu;a++){let o=Bs[a],s=e[o];if(s===void 0)continue;let c=!0;if(typeof s==`number`)c=s===+!!o.startsWith(`scale`);else{let e=parseFloat(s);c=o.startsWith(`scale`)?e===1:e===0}if(!c||n){let e=Pl(s,wl[o]);if(!c){i=!1;let t=fu[o]||o;r+=`${t}(${e}) `}n&&(t[o]=e)}}let a=e.pathRotation;return a&&(i=!1,r+=`rotate(${Pl(a,wl.pathRotation)}) `),r=r.trim(),n?r=n(t,i?``:r):i&&(r=`none`),r}function hu(e,t,n){let{style:r,vars:i,transformOrigin:a}=e,o=!1,s=!1;for(let e in t){let n=t[e];if(Vs.has(e))o=!0;else if(Ua(e))i[e]=n;else{let t=Pl(n,wl[e]);e.startsWith(`origin`)?(s=!0,a[e]=t):r[e]=t}}if(t.transform||(o||n?r.transform=mu(t,e.transform,n):r.transform&&=`none`),s){let{originX:e=`50%`,originY:t=`50%`,originZ:n=0}=a;r.transformOrigin=`${e} ${t} ${n}`}}function gu(e,{style:t,vars:n},r,i){let a=e.style,o;for(o in t)a[o]=t[o];for(o in i?.applyProjectionStyles(a,r),n)a.setProperty(o,n[o])}function _u(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var vu={correct:(e,t)=>{if(!t.target)return e;if(typeof e==`string`){if(U.test(e))e=parseFloat(e);else return e}return`${_u(e,t.target.x)}% ${_u(e,t.target.y)}%`}},yu={correct:(e,{treeScale:t,projectionDelta:n})=>{let r=e,i=G.parse(e);if(i.length>5)return r;let a=G.createTransformer(e),o=typeof i[0]==`number`?0:1,s=n.x.scale*t.x,c=n.y.scale*t.y;i[0+o]/=s,i[1+o]/=c;let l=Po(s,c,.5);return typeof i[2+o]==`number`&&(i[2+o]/=l),typeof i[3+o]==`number`&&(i[3+o]/=l),a(i)}},bu={borderRadius:{...vu,applyTo:[...Ml]},borderTopLeftRadius:vu,borderTopRightRadius:vu,borderBottomLeftRadius:vu,borderBottomRightRadius:vu,boxShadow:yu};function xu(e,{layout:t,layoutId:n}){return Vs.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!bu[e]||e===`opacity`)}function Su(e,t,n){let r=e.style,i=t?.style,a={};if(!r)return a;for(let t in r)(q(r[t])||i&&q(i[t])||xu(t,e)||n?.getValue(t)?.liveStyle!==void 0)&&(a[t]=r[t]);return a}function Cu(e){return window.getComputedStyle(e)}var wu=class extends cu{constructor(){super(...arguments),this.type=`html`,this.renderInstance=gu}mount(e){e.style,super.mount(e)}readValueFromInstance(e,t){if(Vs.has(t))return this.projection?.isProjecting?Is(t):Rs(e,t);{let n=Cu(e),r=(Ua(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return du(e,t)}build(e,t,n){hu(e,t,n.transformTemplate)}scrapeMotionValuesFromProps(e,t,n){return Su(e,t,n)}};function Tu(e,t){return e in t}var Eu=class extends su{constructor(){super(...arguments),this.type=`object`}readValueFromInstance(e,t){if(Tu(t,e)){let n=e[t];if(typeof n==`string`||typeof n==`number`)return n}}getBaseTargetFromProps(){}removeValueFromRenderState(e,t){delete t.output[e]}measureInstanceViewportBox(){return ql()}build(e,t){Object.assign(e.output,t)}renderInstance(e,{output:t}){Object.assign(e,t)}sortInstanceNodePosition(){return 0}},Du={offset:`stroke-dashoffset`,array:`stroke-dasharray`},Ou={offset:`strokeDashoffset`,array:`strokeDasharray`};function ku(e,t,n=1,r=0,i=!0){e.pathLength=1;let a=i?Du:Ou;e[a.offset]=`${-r}`,e[a.array]=`${t} ${n}`}var Au=[`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`];function ju(e,{attrX:t,attrY:n,attrScale:r,pathLength:i,pathSpacing:a=1,pathOffset:o=0,...s},c,l,u){if(hu(e,s,l),c){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:d,style:f}=e;d.transform&&(f.transform=d.transform,delete d.transform),(f.transform||d.transformOrigin)&&(f.transformOrigin=d.transformOrigin??`50% 50%`,delete d.transformOrigin),f.transform&&(f.transformBox=u?.transformBox??`fill-box`,delete d.transformBox);for(let e of Au)d[e]!==void 0&&(f[e]=d[e],delete d[e]);t!==void 0&&(d.x=t),n!==void 0&&(d.y=n),r!==void 0&&(d.scale=r),i!==void 0&&ku(d,i,a,o,!1)}var Mu=new Set([`baseFrequency`,`diffuseConstant`,`kernelMatrix`,`kernelUnitLength`,`keySplines`,`keyTimes`,`limitingConeAngle`,`markerHeight`,`markerWidth`,`numOctaves`,`targetX`,`targetY`,`surfaceScale`,`specularConstant`,`specularExponent`,`stdDeviation`,`tableValues`,`viewBox`,`gradientTransform`,`pathLength`,`startOffset`,`textLength`,`lengthAdjust`]),Nu=e=>typeof e==`string`&&e.toLowerCase()===`svg`;function Pu(e,t,n,r){gu(e,t,void 0,r);for(let n in t.attrs)e.setAttribute(Mu.has(n)?n:cl(n),t.attrs[n])}function Fu(e,t,n){let r=Su(e,t,n);for(let n in e)if(q(e[n])||q(t[n])){let t=Bs.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}var Iu=class extends cu{constructor(){super(...arguments),this.type=`svg`,this.isSVGTag=!1,this.measureInstanceViewportBox=ql}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Vs.has(t)){let e=El(t);return e&&e.default||0}return t=Mu.has(t)?t:cl(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,n){return Fu(e,t,n)}build(e,t,n){ju(e,t,this.isSVGTag,n.transformTemplate,n.style)}renderInstance(e,t,n,r){Pu(e,t,n,r)}mount(e){this.isSVGTag=Nu(e.tagName),super.mount(e)}};function Lu(e,t,n){let r=q(e)?e:Rc(e);return r.start(Jc(``,r,t,n)),r.animation}function Ru(e){return typeof e==`object`&&!Array.isArray(e)}function zu(e,t,n,r){return e==null?[]:typeof e==`string`&&Ru(t)?Nl(e,n,r):e instanceof NodeList?Array.from(e):Array.isArray(e)?e.filter(e=>e!=null):[e]}function Bu(e,t,n){return e*(t+1)+n*t}function Vu(e,t,n,r){return typeof t==`number`?t:t.startsWith(`-`)||t.startsWith(`+`)?Math.max(0,e+parseFloat(t)):t===`<`?n:t.startsWith(`<`)?Math.max(0,n+parseFloat(t.slice(1))):r.get(t)??e}function Hu(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];i.at>t&&i.at<n&&(Zi(e,i),r--)}}function Uu(e,t,n,r,i,a){Hu(e,i,a);for(let o=0;o<t.length;o++)e.push({value:t[o],at:Po(i,a,r[o]),easing:Oa(n,o)})}function Wu(e,t,n=0){let r=t+1+t*n;for(let t=0;t<e.length;t++)e[t]=e[t]/r}function Gu(e,t){return e.at===t.at?e.value===null?1:t.value===null?-1:0:e.at-t.at}var Ku=`easeInOut`,qu=20;function Ju(e,{defaultTransition:t={},...n}={},r,i){let a=t.duration||.3,o=new Map,s=new Map,c={},l=new Map,u=0,d=0,f=0;for(let n=0;n<e.length;n++){let o=e[n];if(typeof o==`string`){l.set(o,d);continue}if(!Array.isArray(o)){l.set(o.name,Vu(d,o.at,u,l));continue}let[p,m,h={}]=o;h.at!==void 0&&(d=Vu(d,h.at,u,l));let g=0,_=(e,n,r,o=0,s=0)=>{let c=Zu(e),{delay:l=0,times:u=gs(c),type:p=t.type||`keyframes`,repeat:m,repeatType:h,repeatDelay:_=0,...v}=n,{ease:y=t.ease||`easeOut`,duration:b}=n,x=typeof l==`function`?l(o,s):l,S=c.length,C=dc(p)?p:i?.[p||`keyframes`];if(S<=2&&C){let e=100;if(S===2&&ed(c)){let t=c[1]-c[0];e=Math.abs(t)}let n={...t,...v};b!==void 0&&(n.duration=z(b));let r=$o(n,e,C);y=r.ease,b=r.duration}b??=a;let ee=d+x;u.length===1&&u[0]===0&&(u[1]=1);let w=u.length-c.length;if(w>0&&hs(u,w),c.length===1&&c.unshift(null),m&&`${m}${qu}`,m&&m<qu){let e=b>0?_/b:0;b=Bu(b,m,_);let t=[...c],n=[...u];y=Array.isArray(y)?[...y]:[y];let r=[...y],i=h===`reverse`||h===`mirror`,a=t,o=r;i&&(a=[...t].reverse(),h===`reverse`&&(o=[...r].reverse().map(e=>typeof e==`function`?ga(e):e)));for(let s=0;s<m;s++){let l=i&&s%2==0,d=l?a:t,f=l?o:r,p=(s+1)*(1+e);e>0&&(c.push(c[c.length-1]),u.push(p),y.push(`linear`)),c.push(...d);for(let e=0;e<d.length;e++)u.push(n[e]+p),y.push(e===0?`linear`:Oa(f,e-1))}Wu(u,m,e)}let te=ee+b;Uu(r,c,y,u,ee,te),g=Math.max(x+b,g),f=Math.max(te,f)};if(q(p)){let e=Yu(p,s);_(m,h,Xu(`default`,e))}else{let e=zu(p,m,r,c),t=e.length;for(let n=0;n<t;n++){m=m,h=h;let r=e[n],i=Yu(r,s);for(let e in m)_(m[e],Qu(h,e),Xu(e,i),n,t)}}u=d,d+=g}return s.forEach((e,r)=>{for(let i in e){let a=e[i];a.sort(Gu);let s=[],c=[],l=[];for(let e=0;e<a.length;e++){let{at:t,value:n,easing:r}=a[e];s.push(n),c.push(oa(0,f,t)),l.push(r||`easeOut`)}c[0]!==0&&(c.unshift(0),s.unshift(s[0]),l.unshift(Ku)),c[c.length-1]!==1&&(c.push(1),s.push(null)),o.has(r)||o.set(r,{keyframes:{},transition:{}});let u=o.get(r);u.keyframes[i]=s;let{type:d,...p}=t;u.transition[i]={...p,duration:f,ease:l,times:c,...n}}}),o}function Yu(e,t){return!t.has(e)&&t.set(e,{}),t.get(e)}function Xu(e,t){return t[e]||(t[e]=[]),t[e]}function Zu(e){return Array.isArray(e)?e:[e]}function Qu(e,t){return e&&e[t]?{...e,...e[t]}:{...e}}var $u=e=>typeof e==`number`,ed=e=>e.every($u);function td(e){let t={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=Hl(e)&&!Ul(e)?new Iu(t):new wu(t);n.mount(e),Jl.set(e,n)}function nd(e){let t=new Eu({presenceContext:null,props:{},visualState:{renderState:{output:{}},latestValues:{}}});t.mount(e),Jl.set(e,t)}function rd(e,t){return q(e)||typeof e==`number`||typeof e==`string`&&!Ru(t)}function id(e,t,n,r){let i=[];if(rd(e,t))i.push(Lu(e,Ru(t)&&t.default||t,n&&(n.default||n)));else{if(e==null)return i;let a=zu(e,t,r),o=a.length;for(let e=0;e<o;e++){let r=a[e],s=r instanceof Element?td:nd;Jl.has(r)||s(r);let c=Jl.get(r),l={...n};`delay`in l&&typeof l.delay==`function`&&(l.delay=l.delay(e,o)),i.push(...fl(c,{...t,transition:l},{}))}}return i}function ad(e,t,n){let r=[];return Ju(e.map(e=>{if(Array.isArray(e)&&typeof e[0]==`function`){let t=e[0],n=Rc(0);return n.on(`change`,t),e.length===1?[n,[0,1]]:e.length===2?[n,[0,1],e[1]]:[n,e[1],e[2]]}return e}),t,n,{spring:ls}).forEach(({keyframes:e,transition:t},n)=>{r.push(...id(n,e,t))}),r}function od(e){return Array.isArray(e)&&e.some(Array.isArray)}function sd(e={}){let{scope:t,reduceMotion:n,skipAnimations:r}=e;function i(e,i,a){let o=[],s,c={};if(n!==void 0&&(c.reduceMotion=n),r!==void 0&&(c.skipAnimations=r),od(e)){let{onComplete:n,...r}=i||{};typeof n==`function`&&(s=n),o=ad(e,{...c,...r},t)}else{let{onComplete:n,...r}=a||{};typeof n==`function`&&(s=n),o=id(e,i,{...c,...r},t)}let l=new Nc(o);return s&&l.finished.then(s),t&&(t.animations.push(l),l.finished.then(()=>{Zi(t.animations,l)})),l}return i}var J=sd(),cd={some:0,all:1};function ld(e,t,{root:n,margin:r,amount:i=`some`}={}){let a=Nl(e),o=new WeakMap,s=new IntersectionObserver(e=>{e.forEach(e=>{let n=o.get(e.target);if(e.isIntersecting!==!!n){if(e.isIntersecting){let n=t(e.target,e);typeof n==`function`?o.set(e.target,n):s.unobserve(e.target)}else typeof n==`function`&&(n(e),o.delete(e.target))}})},{root:n,rootMargin:r,threshold:typeof i==`number`?i:cd[i]});return a.forEach(e=>s.observe(e)),()=>s.disconnect()}var ud=[`The`,`quick`,`brown`,`fox`,`jumps`,`over`],dd=[3,17,33,50,66,82],fd=220,pd=60,md=class extends n{constructor(...e){super(...e),this.activeWord=-1,this._eyeEl=null,this._raf=null,this._running=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>this._startLoop())}disconnectedCallback(){super.disconnectedCallback(),this._running=!1,this._raf&&clearTimeout(this._raf)}_startLoop(){window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(this._eyeEl=this.querySelector(`[data-saccade-eye]`),this._eyeEl&&(this._running=!0,this._runStep(0)))}_runStep(e){if(!this._running||!this._eyeEl)return;let t=this._eyeEl,n=t.parentElement;if(!n)return;let r=n.getBoundingClientRect().width,i=dd[e]/100*r;this.activeWord=e,J(t,{left:[`${i}px`]},{duration:pd/1e3,ease:[.16,1,.3,1]}),J(t,{scale:[1.4,1],opacity:[.6,1]},{duration:.18,ease:[.25,1,.5,1]});let a=e===dd.length-1,o=a?1120:fd;this._raf=setTimeout(()=>{if(this._running){if(a){if(this.activeWord=-1,this._eyeEl){let e=this._eyeEl.parentElement?.getBoundingClientRect().width??0;J(this._eyeEl,{left:[`${dd[0]/100*e}px`],opacity:[0,1]},{duration:.12,ease:[.16,1,.3,1]})}this._raf=setTimeout(()=>this._runStep(0),150)}else this._runStep(e+1)}},o)}render(){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;return c`
      <div class="rounded-2xl border border-base-300/50 bg-base-200/30 overflow-hidden mb-4">
        <div class="px-6 pt-6 pb-2">
          <p class="text-[0.6rem] tracking-[0.4em] uppercase text-ui-muted font-medium mb-5">Saccadic reading — your eye jumps</p>

          <div class="relative mb-2" style="height: 4rem;">
            <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center"
              style="font-family: 'JetBrains Mono', monospace; font-size: clamp(0.8rem, 2.2vw, 1rem);">
              ${ud.map((e,t)=>c`
                <span
                  class="transition-all duration-150 font-light"
                  style="
                    flex: 1;
                    text-align: center;
                    color: ${this.activeWord===t?`oklch(var(--bc))`:`oklch(var(--bc) / 0.55)`};
                    font-weight: ${this.activeWord===t?`500`:`300`};
                    text-shadow: ${this.activeWord===t?`0 0 8px oklch(var(--p) / 0.3)`:`none`};
                  "
                >${e}</span>
              `)}
            </div>

            ${e?c`
              <div class="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                style="width: 12px; height: 12px; border-radius: 50%; background: #e63946; left: ${dd[2]}%; box-shadow: 0 0 0 4px rgba(230,57,70,0.15);">
              </div>
            `:c`
              <div data-saccade-eye
                class="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                style="
                  width: 12px; height: 12px;
                  border-radius: 50%;
                  background: #e63946;
                  box-shadow: 0 0 0 4px rgba(230,57,70,0.15), 0 0 12px rgba(230,57,70,0.3);
                  left: ${dd[0]}%;
                  transform: translateY(-50%);
                ">
              </div>
            `}
          </div>

          <div class="relative mb-4" style="height: 1.5rem;">
            <svg class="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
              ${dd.slice(0,-1).map((e,t)=>c`
                <line
                  x1="${e+1}%" y1="40%"
                  x2="${dd[t+1]}%" y2="40%"
                  stroke="rgba(230,57,70,0.2)"
                  stroke-width="1"
                  stroke-dasharray="4 4"
                />
              `)}
              ${dd.map((e,t)=>c`
                <circle
                  cx="${e+1}%" cy="40%" r="3"
                  fill="${this.activeWord===t?`rgba(230,57,70,0.6)`:`oklch(var(--bc) / 0.15)`}"
                  style="transition: fill 0.15s ease;"
                />
              `)}
            </svg>
          </div>
        </div>

        <div class="border-t border-base-300/40 px-6 py-4 bg-base-100/40">
          <p class="text-xs text-ui-muted font-light leading-relaxed">
            Each dot is a <em>fixation</em> — ~200ms. The jumps between them are <em>saccades</em> — you read nothing during them.
          </p>
        </div>
      </div>

      <div class="rounded-2xl border border-primary/20 bg-primary/5 overflow-hidden mb-4">
        <div class="px-6 pt-6 pb-2">
          <p class="text-[0.6rem] tracking-[0.4em] uppercase text-base-content font-medium mb-5">RSVP — your eye stays still</p>
          <div class="flex items-center justify-center min-h-14">
            <div class="flex items-center gap-4"
              style="font-family: 'JetBrains Mono', monospace; font-size: clamp(1.2rem, 3.5vw, 1.6rem);">
              <span class="text-ui-muted font-light">qu</span>
              <span style="color: #e63946; font-weight: 700; text-shadow: 0 0 16px rgba(230,57,70,0.45);">i</span>
              <span class="text-ui-muted font-light">ck</span>
            </div>
          </div>
          <p class="text-center text-[0.6rem] text-ui-muted mb-4 tracking-wider">one word · fixed point · no movement</p>
        </div>
      </div>
    `}};N([a()],md.prototype,`activeWord`,void 0),md=N([i(`learn-saccade-demo`)],md);var hd=[{range:`50–150`,label:`Struggling or new reader`,pct:10,color:`red`},{range:`200–250`,label:`Average adult (Brysbaert, 2019)`,pct:28,color:`base`},{range:`250–300`,label:`College student`,pct:36,color:`base`},{range:`300–400`,label:`Academic / professional`,pct:48,color:`green`},{range:`350–500`,label:`RSVP-trained reader (with pausing)`,pct:62,color:`green`},{range:`500–700`,label:`Advanced RSVP — comprehension trade-offs likely`,pct:80,color:`amber`},{range:`700+`,label:`Competition skimming — significant comprehension loss`,pct:100,color:`red`}],gd={green:`oklch(0.72 0.17 145)`,amber:`oklch(0.75 0.15 75)`,red:`oklch(0.65 0.2 25)`,base:`oklch(0.65 0.04 250)`},_d=class extends n{constructor(...e){super(...e),this._obs=null}createRenderRoot(){return this}connectedCallback(){super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback(),this._obs?.disconnect()}firstUpdated(){requestAnimationFrame(()=>requestAnimationFrame(()=>this._initBars()))}_initBars(){let e=Array.from(this.querySelectorAll(`.learn-bar-fill`));if(!e.length)return;this._obs=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&(e.forEach((e,t)=>{setTimeout(()=>e.classList.add(`visible`),t*80)}),this._obs?.disconnect())},{threshold:.05,rootMargin:`0px 0px -20px 0px`});let t=this.querySelector(`.wpm-chart-container`);t?this._obs.observe(t):this._obs.observe(e[0])}render(){return c`
      <div class="wpm-chart-container mb-4" style="display: flex; flex-direction: column; gap: 6px;">
        ${hd.map(e=>c`
          <div style="display: flex; align-items: center; gap: 10px; height: 22px;">
            <span class="font-mono text-xs text-ui-muted font-medium shrink-0 text-right" style="width: 5rem;">${e.range}</span>
            <div style="flex: 1; height: 18px; border-radius: 3px; overflow: hidden; background: oklch(var(--bc) / 0.08);">
              <div
                class="learn-bar-fill"
                style="--bar-width: ${e.pct}%; background: ${gd[e.color]}; opacity: 0.8; height: 100%; border-radius: 3px;"
              ></div>
            </div>
            <span class="wpm-label text-xs text-ui-muted font-light" style="width: 14rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${e.label}</span>
          </div>
        `)}
      </div>
      <div class="sm:hidden space-y-1 mb-4">
        ${hd.map(e=>c`
          <div class="flex items-start gap-2 text-xs text-ui-muted font-light">
            <span class="font-mono text-ui-muted font-medium shrink-0 w-20 text-right">${e.range}</span>
            <span>${e.label}</span>
          </div>
        `)}
      </div>
    `}};_d=N([i(`learn-wpm-chart`)],_d);var vd=[[`Your`,`Y`,`o`,`ur`],[`brain`,`b`,`r`,`ain`],[`reads`,`r`,`e`,`ads`],[`faster`,`fa`,`s`,`ter`],[`than`,`t`,`h`,`an`],[`your`,`y`,`o`,`ur`],[`eyes`,`e`,`y`,`es`],[`move.`,`m`,`o`,`ve.`]],yd=`#e63946`,bd=`0 0 12px rgba(230,57,70,0.35)`,xd=`0 0 20px rgba(230,57,70,0.45)`,Sd=`color-mix(in oklab, var(--color-base-content) 65%, transparent)`,Cd=class extends n{constructor(...e){super(...e),this.tone=`surface`,this.hint=`hover any word`,this.hovered=-1}createRenderRoot(){return this}render(){let e=this.tone===`accent`?`rounded-2xl border border-primary/20 bg-primary/[0.04] px-6 py-8 flex flex-col items-center gap-5 shadow-[0_0_40px_color-mix(in_oklab,var(--color-primary)_10%,transparent)]`:`border border-base-300/60 rounded-2xl px-6 py-8 flex flex-col items-center gap-5 w-full`,t=this.tone===`accent`?`text-ui-body tracking-[0.3em] uppercase font-semibold text-primary/80`:`text-ui-body tracking-[0.3em] uppercase font-semibold text-ui-muted`;return c`
      <div class=${e}>
        <p class=${t}>${this.hint}</p>

        <div class="flex flex-wrap justify-center gap-x-2 gap-y-1 font-mono text-ui-title">
          ${vd.map(([e],t)=>c`
              <span
                class="cursor-default select-none rounded px-0.5 transition-all duration-150"
                style="color: ${this.hovered===t?yd:Sd}; font-weight: ${this.hovered===t?`600`:`400`}; text-shadow: ${this.hovered===t?bd:`none`};"
                @mouseenter=${()=>{this.hovered=t}}
                @mouseleave=${()=>{this.hovered=-1}}
              >${e}</span>
            `)}
        </div>

        <div class="relative flex flex-col items-center justify-center w-full" style="height: 7rem;">
          <p
            class="absolute inset-0 flex items-center justify-center text-ui-body text-ui-muted-subtle transition-opacity duration-200 pointer-events-none select-none"
            style="opacity: ${this.hovered>=0?`0`:`1`};"
          >
            ← hover a word above
          </p>

          <div
            class="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-200"
            style="opacity: ${this.hovered>=0?`1`:`0`};"
          >
            <div
              class="grid select-none font-mono text-ui-hero font-semibold leading-none w-[14ch]"
              style="grid-template-columns: 1fr auto 1fr;"
            >
              <span class="text-right text-ui-muted-subtle font-normal"
                >${this.hovered>=0?vd[this.hovered][1]:``}</span
              >
              <span
                style="color: ${yd}; font-weight: 700; text-shadow: ${xd};"
                >${this.hovered>=0?vd[this.hovered][2]:``}</span
              >
              <span class="text-left text-ui-muted-subtle font-normal"
                >${this.hovered>=0?vd[this.hovered][3]:``}</span
              >
            </div>
            <div class="grid mt-2" style="grid-template-columns: 1fr auto 1fr; width: 14ch;">
              <span></span>
              <span class="flex flex-col items-center gap-0.5">
                <span class="w-px h-3 rounded-full" style="background: rgba(230,57,70,0.4);"></span>
                <span class="text-ui-body whitespace-nowrap font-normal tracking-wider text-primary/80">ORP</span>
              </span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    `}};N([s({type:String})],Cd.prototype,`tone`,void 0),N([s({type:String})],Cd.prototype,`hint`,void 0),N([a()],Cd.prototype,`hovered`,void 0),Cd=N([i(`speeedy-orp-demo`)],Cd);var wd={ease:[.16,1,.3,1],duration:.6,translateYPx:24,amount:.15},Td={ease:[.25,1,.5,1],duration:.4,translateYPx:12,staggerSec:.06,amount:.1};function Ed(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function Dd(e){let t=e.querySelectorAll(`[data-reveal]`);if(Ed()){for(let e of t)e.style.opacity=`1`,e.style.transform=`none`;return}let{ease:n,duration:r,translateYPx:i,amount:a}=wd,o=`${i}px`;for(let e of t)e.style.opacity=`0`,e.style.transform=`translateY(${o})`,ld(e,()=>{J(e,{opacity:[0,1],transform:[`translateY(${o})`,`translateY(0px)`]},{duration:r,ease:n})},{amount:a})}function Od(e){if(Ed())return;let t=Array.from(e.querySelectorAll(`[data-tip-item]`));if(!t.length)return;let{ease:n,duration:r,translateYPx:i,staggerSec:a,amount:o}=Td,s=`${i}px`;for(let e of t)e.style.opacity=`0`,e.style.transform=`translateY(${s})`;ld(t[0],()=>{for(let e=0;e<t.length;e++)J(t[e],{opacity:[0,1],transform:[`translateY(${s})`,`translateY(0px)`]},{delay:e*a,duration:r,ease:n})},{amount:o})}var kd=`✦◆▸◉✺⬡◈▲◇✸⬢◐▹◑`,Ad=class extends n{constructor(...e){super(...e),this.scrollProgress=0,this.tips=[{title:`Start slow, ramp up`,body:`Set the reader to a speed that feels slightly uncomfortable, not painful. Your brain adapts in a few sessions. Starting too fast leads to frustration and poor comprehension. Speeedy's speed ramp starts slow and builds automatically.`,open:!1},{title:`Use punctuation pauses`,body:`Turn on sentence and comma pauses. That gives working memory the consolidation window it needs, especially for complex or technical text.`,open:!1},{title:`Take a reading speed test first`,body:`Before guessing your WPM, take a proper reading test. Read a passage at your natural pace, then answer 10 comprehension questions. Your actual baseline is often different from what you expect.`,open:!1},{title:`Read every day`,body:`Short daily sessions work better than occasional long ones. 15–20 minutes a day with RSVP builds the pattern recognition your brain uses to process words faster.`,open:!1},{title:`Use peripheral context for difficult text`,body:`Show 1–3 context words before and after the current word, dimmed. For complex or technical material, this keeps sentence flow and reduces the load of losing your place.`,open:!1},{title:`Use RSVP for comfort, not just speed`,body:`If reading feels tiring or hard to track, try RSVP at a moderate pace, below 300 WPM. Some readers find the fixed focal point easier to sustain than scanning across lines, regardless of speed.`,open:!1}],this._scrollHandler=()=>{let e=this.querySelector(`article`);if(!e)return;let t=e.getBoundingClientRect(),n=e.scrollHeight-window.innerHeight,r=Math.max(0,-t.top);this.scrollProgress=n>0?Math.min(1,r/n):0}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`scroll`,this._scrollHandler,{passive:!0}),requestAnimationFrame(()=>{this._initDecodeHeadings(),this._initScrollReveal()})}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`scroll`,this._scrollHandler)}_initScrollReveal(){Dd(this),Od(this)}_initDecodeHeadings(){if(Ed())return;let e=this.querySelectorAll(`h2[data-decode]`),t=new IntersectionObserver(e=>{for(let n of e)n.isIntersecting&&(t.unobserve(n.target),this._decodeText(n.target))},{threshold:.3});for(let n of e)t.observe(n)}_decodeText(e){let t=e.dataset.decode??e.textContent??``,n=t.split(``),r=n.length,i=0,a=Math.ceil(r*1.5),o=()=>{let s=i/a,c=Math.floor(s*r);e.innerHTML=n.map((e,t)=>e===` `?` `:t<c?e:`<span class="learn-heading-scramble" aria-hidden="true">${kd[Math.floor(Math.random()*14)]}</span>`).join(``),i++,i<=a?requestAnimationFrame(o):e.textContent=t};requestAnimationFrame(o)}_toggleTip(e){this.tips=this.tips.map((t,n)=>({...t,open:n===e?!t.open:t.open}))}render(){return c`
      <!-- Scroll progress bar -->
      <div class="learn-progress-bar" style="--scroll-progress: ${this.scrollProgress};"></div>

      <div class="learn-reading-surface">

        <!-- Nav -->
        <speeedy-page-nav label="How reading works" back-href="#/" sticky></speeedy-page-nav>

        <!-- Article -->
        <article class="max-w-2xl mx-auto px-6 py-14" @scroll=${this._scrollHandler}>

          <!-- Header -->
          <p class="text-ui-body tracking-[0.35em] uppercase text-base-content mb-4 font-semibold" data-reveal>Science</p>
          <h1 class="text-ui-hero font-semibold text-base-content leading-tight mb-5" data-reveal>
            What is speed reading?<br/>
            <span class="font-semibold">RSVP, ORP, and the mechanics of reading faster.</span>
          </h1>
          <p class="text-ui-body text-ui-muted leading-relaxed mb-14" data-reveal>
            The average adult reads at about 238 WPM. With RSVP practice, many readers reach 400 or more WPM.
            Comprehension drops for most people above about 450 WPM. Here is how it works and what the research shows.
          </p>

          <!-- Animated stats -->
          <div class="grid grid-cols-3 border border-base-300/60 rounded-2xl overflow-hidden mb-3" data-reveal>
            ${this.statCell(`238`,`avg adult WPM`,!1)}
            ${this.statCell(`400+`,`WPM with RSVP`,!0)}
            ${this.statCell(`~10%`,`lost to eye movement`,!1)}
          </div>
          <p class="text-ui-body text-ui-muted mb-14" data-reveal>Brysbaert (2019) · Rayner et al. (2016) · Masson (1983)</p>

          <h2 class="text-ui-title font-semibold text-base-content mb-4" data-reveal data-decode="The real bottleneck is your eyes, not your brain">
            The real bottleneck is your eyes, not your brain
          </h2>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-5" data-reveal>
            When you read a line of text, your eyes don't glide smoothly. They jump 3–4 times per line in rapid bursts called
            <em>saccades</em>. During each saccade you read nothing — it's pure motor overhead. Between saccades you fixate
            for roughly 200–250ms per word group, and sometimes regress (jump backward) to re-read.
          </p>

          <!-- Saccade visualization -->
          <div class="mb-5" data-reveal>
            <learn-saccade-demo></learn-saccade-demo>
          </div>

          <p class="text-ui-body text-ui-muted leading-[1.9] mb-2" data-reveal>
            The brain itself can process language significantly faster than 238 WPM. The bottleneck is the eye movement
            pipeline, not cognition. Speed reading techniques target that pipeline.
          </p>
          <p class="text-ui-body text-ui-muted mb-14" data-reveal>Rayner, K. (1998). Eye movements in reading and information processing. Psychological Bulletin, 124(3), 372–422.</p>

          <h2 class="text-ui-title font-semibold text-base-content mb-4" data-reveal data-decode="What is RSVP?">
            What is RSVP?
          </h2>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-4" data-reveal>
            <strong class="font-semibold text-base-content">RSVP</strong> — Rapid Serial Visual Presentation — eliminates saccades entirely.
            Instead of your eyes scanning across a page, words appear one at a time in a single fixed position on screen.
            Your eyes stay still; the words move to you.
          </p>
          <div class="rounded-xl border-l-4 border-primary bg-primary/5 px-5 py-4 mb-4" data-reveal>
            <p class="text-ui-body text-base-content leading-[1.85]">
              One word. One fixed point. No eye movement. Studies show RSVP readers can reach 300–500+ WPM with
              comprehension similar to normal reading. Above about 450 WPM, comprehension drops for most readers.
              Good retention at high speeds takes practice and pausing.
            </p>
          </div>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-2" data-reveal>
            RSVP works well for <strong class="font-semibold text-base-content">linear text</strong> like articles, books,
            and reports. It's less suited for reference material where you need to jump around or skim headings.
          </p>
          <p class="text-ui-body text-ui-muted mb-14" data-reveal>Masson, M. E. J. (1983). Conceptual processing of text during skimming and rapid sequential reading. Memory &amp; Cognition, 11(3), 262–274.</p>

          <h2 class="text-ui-title font-semibold text-base-content mb-4" data-reveal data-decode="RSVP beyond speed">
            RSVP beyond speed
          </h2>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-4" data-reveal>
            Speed is usually how RSVP gets marketed, but it's not always the main benefit. For readers with dyslexia,
            ADHD, or visual stress conditions like Irlen syndrome, RSVP removes the mechanical burden of tracking lines.
            Your eyes don't have to find where the next word is.
          </p>
          <div class="rounded-xl border-l-4 border-primary bg-primary/5 px-5 py-4 mb-4" data-reveal>
            <p class="text-ui-body text-base-content leading-[1.85]">
              In a small study, a reader with dyslexia completed passages at 3× their normal speed with the same comprehension
              on a single RSVP pass. Another reader said RSVP felt less exhausting than regular reading, even when they needed
              multiple passes to understand the same amount. Comfort and comprehension are different measures. Both matter.
            </p>
          </div>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-14" data-reveal>
            Speeedy includes OpenDyslexic font support, configurable letter spacing, tinted Irlen overlays (visible in
            light and dark themes), and full play/pause control so you can stop whenever you need to without losing your place.
          </p>

          <h2 class="text-ui-title font-semibold text-base-content mb-4" data-reveal data-decode="The Optimal Recognition Point (ORP)">
            The Optimal Recognition Point (ORP)
          </h2>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-6" data-reveal>
            O'Regan and Jacobs (1992) showed that word recognition is fastest when your eye lands on a specific letter —
            not the first letter or the middle. They called this the <strong class="font-semibold text-base-content">Optimal Viewing Position</strong>,
            typically 1–2 letters left of center. In speed reading apps it is called the
            <strong class="font-semibold text-base-content">Optimal Recognition Point (ORP)</strong>.
            Speeedy lines up every word on this letter so your brain processes each word with less effort.
          </p>

          <div class="mb-3" data-reveal>
            <speeedy-orp-demo tone="surface" hint="hover any word to see its ORP"></speeedy-orp-demo>
          </div>
          <p class="text-ui-body text-ui-muted mb-14" data-reveal>O'Regan, J. K., &amp; Jacobs, A. M. (1992). Optimal viewing position effect in word recognition. J. Experimental Psychology.</p>

          <h2 class="text-ui-title font-semibold text-base-content mb-4" data-reveal data-decode="What is a normal reading speed?">
            What is a normal reading speed?
          </h2>
          <div class="mb-4" data-reveal>
            <learn-wpm-chart></learn-wpm-chart>
          </div>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-14" data-reveal>
            Your baseline WPM matters more than the comparison. The goal is to comfortably absorb more in less time, not to hit an arbitrary number.
          </p>

          <h2 class="text-ui-title font-semibold text-base-content mb-4" data-reveal data-decode="Does speed reading hurt comprehension?">
            Does speed reading hurt comprehension?
          </h2>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-4" data-reveal>
            The honest answer is: it depends on speed. Rayner et al. (2016) found that
            doubling reading speed from about 250 to 500+ WPM reliably hurts comprehension for most readers.
            Pure skimming techniques that claim 1000+ WPM drop comprehension to around 50%.
            <strong class="font-semibold text-base-content">RSVP with pauses and moderate speeds</strong> behaves differently.
          </p>
          <div class="rounded-xl border-l-4 border-primary bg-primary/5 px-5 py-4 mb-4" data-reveal>
            <p class="text-ui-body text-base-content leading-[1.85]">
              Just &amp; Carpenter (1987) showed that comprehension depends on working memory consolidation at clause
              boundaries. RSVP with automatic pauses at commas and full stops gives you that window. Most readers
              keep good comprehension up to about 400–450 WPM with pausing. Beyond that, expect some trade-off.
            </p>
          </div>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-2" data-reveal>
            A note on subvocalization: the inner voice is often described as a habit to eliminate. Research suggests it's actually
            useful for complex text, helping you hold syntax in working memory. Don't try to suppress it on difficult material.
            Let the speed ramp do its job instead.
          </p>
          <p class="text-ui-body text-ui-muted mb-14" data-reveal>Just &amp; Carpenter (1987), The Psychology of Reading and Language Comprehension. · Rayner et al. (2016), Psychological Science in the Public Interest.</p>

          <h2 class="text-ui-title font-semibold text-base-content mb-4" data-reveal data-decode="What is bionic reading?">
            What is bionic reading?
          </h2>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-4" data-reveal>
            <strong class="font-semibold text-base-content">Bionic reading</strong> bolds the first letters of each word.
            The theory is that your brain uses the bolded anchors to predict and fill in the rest of the word faster.
          </p>
          <div class="rounded-xl border border-base-300/60 bg-base-200/30 px-5 py-4 mb-4" data-reveal>
            <p class="text-ui-body text-ui-muted leading-[1.85]">
              <strong class="font-semibold text-base-content">Note:</strong> Current peer-reviewed research has not found
              a measurable benefit to reading speed or comprehension from bionic formatting for general readers
              (Acta Psychologica, 2024). Some readers find it helpful at high speeds. Try it and see.
            </p>
          </div>
          <p class="text-ui-body text-ui-muted leading-[1.9] mb-14" data-reveal>
            In Speeedy you can use bionic mode together with RSVP and ORP. The feature is there as an option, not a promise.
          </p>

          <h2 class="text-ui-title font-semibold text-base-content mb-6" data-reveal data-decode="How to improve your reading speed">
            How to improve your reading speed
          </h2>
          <div class="space-y-0 divide-y divide-base-300/50 mb-14" data-reveal>
            ${this.tips.map((e,t)=>c`
              <div class="py-0" data-tip-item>
                <button
                  type="button"
                  class="w-full flex items-center justify-between gap-4 py-4 text-left group"
                  @click=${()=>this._toggleTip(t)}
                  aria-expanded=${e.open}
                >
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="font-mono text-ui-body shrink-0 w-5 transition-colors duration-200 ${e.open?`text-base-content`:`text-ui-muted-subtle`}">${t+1}.</span>
                    <span class="text-ui-body font-semibold transition-colors duration-200 text-base-content">${e.title}</span>
                  </div>
                  <svg class="w-4 h-4 shrink-0 transition-all duration-300 ${e.open?`rotate-45 text-base-content`:`text-ui-muted-subtle`}"
                    fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                </button>
                <div class="learn-tip-body ${e.open?`open`:``}">
                  <div class="learn-tip-inner">
                    <p class="text-ui-body text-ui-muted leading-[1.85] pb-4 pl-8">${e.body}</p>
                  </div>
                </div>
              </div>
            `)}
          </div>

          <!-- CTA -->
          <div class="border border-primary/20 rounded-2xl p-8 text-center bg-primary/3" data-reveal
            style="box-shadow: 0 0 40px color-mix(in oklab, var(--color-primary) 8%, transparent);">
            <p class="text-ui-body tracking-[0.35em] uppercase text-base-content mb-4 font-semibold">Ready to start?</p>
            <h2 class="text-ui-hero font-semibold text-base-content mb-3">Find your reading speed</h2>
            <p class="text-ui-body text-ui-muted leading-relaxed mb-7 max-w-xs mx-auto">
              Read at your own pace, answer 10 comprehension questions, and get your WPM and score saved to your profile. Takes about 3 minutes.
            </p>
            <div class="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#/benchmark" class="btn btn-primary rounded-full px-8">Take the reading test</a>
              <a href="#/app" class="btn btn-ghost text-ui-muted hover:text-base-content">Open app</a>
            </div>
          </div>

        </article>
      </div>
    `}statCell(e,t,n){return c`
      <div class="py-6 px-4 text-center ${n?`border-x border-base-300/60`:``}">
        <div class="text-ui-hero font-semibold tabular-nums leading-none text-base-content">${e}</div>
        <div class="text-ui-body ${n?`text-ui-muted font-medium`:`text-ui-muted`} mt-1 leading-snug">${t}</div>
      </div>
    `}};N([a()],Ad.prototype,`scrollProgress`,void 0),N([a()],Ad.prototype,`tips`,void 0),Ad=N([i(`learn-page`)],Ad);var jd=class extends n{createRenderRoot(){return this}render(){let e=this.page===`privacy`,t=e?`Privacy Policy`:`Terms of Service`;return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <speeedy-page-nav label=${t} back-href="#/"></speeedy-page-nav>
        <main class="flex-1 max-w-2xl mx-auto w-full px-6 py-12">
          <h1 class="text-2xl font-semibold text-base-content mb-2">${t}</h1>
          <p class="text-sm text-ui-muted mb-10">Last updated: March 2026</p>
          <div class="flex flex-col gap-8 text-sm text-ui-muted leading-relaxed">
            ${e?this.renderPrivacy():this.renderTerms()}
          </div>
        </main>
      </div>
    `}renderPrivacy(){return c`
      <section>
        <h2 class="text-base font-medium text-base-content mb-2">What Speeedy collects</h2>
        <p>
          Speeedy is a client-side application. Your reading content and uploaded files are
          processed entirely in your browser and are never sent to any server.
        </p>
        <p class="mt-3">
          Your settings, reading history, and statistics are stored in your browser's IndexedDB.
          This data never leaves your device unless you explicitly export it from the Profile page.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">Analytics — Umami</h2>
        <p>
          Speeedy uses <a href="https://umami.is" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">Umami</a>
          for anonymous usage analytics. Umami is cookieless and collects no personally identifiable information.
          It records page views and click events (e.g. "opened the reader", "took the benchmark test") to help
          understand which features are used. It does not track you across websites, does not fingerprint your
          device, and does not share data with third parties.
        </p>
        <p class="mt-3 text-xs text-ui-muted">
          Umami's privacy policy:
          <a href="https://umami.is/privacy" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">umami.is/privacy</a>
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">Hosting — Cloudflare Pages</h2>
        <p>
          Speeedy is hosted on Cloudflare Pages. Cloudflare may collect standard server access logs
          (IP address, user-agent, request timestamp) for security and performance purposes.
          These logs are governed by Cloudflare's own privacy policy and are not accessible to the Speeedy maintainer.
        </p>
        <p class="mt-3 text-xs text-ui-muted">
          Cloudflare's privacy policy:
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">cloudflare.com/privacypolicy</a>
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">Profile share links</h2>
        <p>
          If you choose to share your reading stats using the Share Stats Card feature, your selected data
          (display name, reading statistics, and optionally your profile image) is encoded directly into the
          URL fragment of the generated link.
        </p>
        <p class="mt-3">
          URL fragments are not sent to servers in standard HTTP requests, but they can be read by
          client-side analytics scripts (including Umami), browser extensions, or anyone who receives the link.
          If you include a profile image, it is embedded in full inside the URL.
        </p>
        <p class="mt-3">
          Sharing a profile link is entirely optional and requires explicit acknowledgment of this risk
          before personal information can be included. You can share anonymous stats (WPM, words read, streaks)
          without including any personal identity fields.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">Feedback form</h2>
        <p>
          If you submit feedback through the in-app form, your message and optional email address are sent to
          <a href="https://formspree.io" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">Formspree</a>.
          This data is used only to respond to your feedback and is not shared with third parties.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">Open source</h2>
        <p>
          Speeedy is open source under the MIT license. The full source code is available at
          <a href="${P}" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">${P}</a>.
          You can self-host the app and run it entirely without any third-party services.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">Contact</h2>
        <p>
          For privacy-related questions, open an issue on the
          <a href="${P}/issues" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">GitHub repository</a>.
        </p>
      </section>
    `}renderTerms(){return c`
      <section>
        <h2 class="text-base font-medium text-base-content mb-2">1. Acceptance</h2>
        <p>
          By using Speeedy you agree to these terms. If you do not agree, do not use the service.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">2. What Speeedy is</h2>
        <p>
          Speeedy is a free, browser-based RSVP speed reading tool. You can paste text or upload files (PDF, DOCX, EPUB, TXT).
          All processing is done locally in your browser. No account is required.
        </p>
        <p class="mt-3">
          The source code is available at
          <a href="${P}" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">${P}</a>
          under the MIT license. You are free to use, modify, and self-host it.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">3. Your content</h2>
        <p>
          Text you paste or upload is processed entirely in your browser and is never transmitted to any server.
          You retain full ownership of your content. Speeedy does not claim any rights over it.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">4. Acceptable use</h2>
        <p>
          You agree not to use the service to process content that violates applicable laws or third-party rights.
          Do not attempt to disrupt, overload, or compromise the app or its hosting infrastructure.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">5. Disclaimer</h2>
        <p>
          The service is provided "as is" without warranty of any kind. We do not guarantee uninterrupted or
          error-free operation. Speed reading may not be suitable for everyone. If you experience eye strain
          or discomfort, stop and consult a medical professional if needed.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">6. Changes</h2>
        <p>
          These terms may be updated from time to time. Continued use after changes constitutes acceptance
          of the updated terms. Material changes will be noted in the
          <a href="#/changelog" class="text-ui-muted hover:text-base-content underline underline-offset-2">changelog</a>.
        </p>
      </section>

      <section>
        <h2 class="text-base font-medium text-base-content mb-2">7. Contact</h2>
        <p>
          For questions, open an issue on the
          <a href="${P}/issues" target="_blank" rel="noopener" class="text-ui-muted hover:text-base-content underline underline-offset-2">GitHub repository</a>.
        </p>
      </section>
    `}};N([s({type:String})],jd.prototype,`page`,void 0),jd=N([i(`legal-page`)],jd);var Md=`Words appear one at a time. Your eyes stay still. No distractions. Just reading at light speed.`,Nd={before:`ree`,pivot:`a`,after:`d`},Pd=class extends n{constructor(...e){super(...e),this.engine=new Xt,this.currentWord=``,this.currentOrp=null,this.isPaused=!1,this.settings={...ge,wpm:320,showOrpGuides:!0}}createRenderRoot(){return this}static{this.styles=r`
		:host {
			display: block;
		}
	`}get prefersReducedMotion(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}connectedCallback(){super.connectedCallback(),this.prefersReducedMotion?(this.currentOrp=Nd,this.isPaused=!0):(this.engine.load(Md,this.settings),this.engine.on(`word`,e=>{this.currentWord=e.currentTokens.map(e=>e.text).join(` `),this.currentOrp=e.currentOrp}),this.engine.on(`complete`,()=>{this.engine.stop(),setTimeout(()=>this.engine.play(this.settings),800)}),this.engine.play(this.settings))}disconnectedCallback(){super.disconnectedCallback(),this.engine.stop()}togglePause(){this.isPaused?(this.engine.play(this.settings),this.isPaused=!1):(this.engine.stop(),this.isPaused=!0)}render(){let e=this.currentOrp,t=ge.highlightColor;return c`
			<div
				role="img"
				aria-label="Live RSVP demo — words shown one at a time at the pivot point"
				class="reading-box flex flex-col items-center justify-center min-h-[120px] py-4"
				style="font-size: clamp(1.5rem, 4vw, 2.5rem); font-family: 'JetBrains Mono', monospace; line-height: 1;"
			>
				${e?c`
							<div class="orp-container">
								<span class="orp-before text-base-content/70">${e.before}</span>
								<span class="orp-pivot-col">
									${c`<span class="orp-guide" style="color:${t}"></span>`}
									<span style="color:${t}; font-weight:700; line-height:1">${e.pivot}</span>
									${c`<span class="orp-guide" style="color:${t}"></span>`}
								</span>
								<span class="orp-after text-base-content/70">${e.after}</span>
							</div>
						`:c`<span class="text-base-content/70">${this.currentWord||`…`}</span>`}
			</div>
			<div class="flex items-center justify-center gap-3 mt-2">
				<p class="text-xs text-base-content/45">Try it! paste your own text in the app</p>
				${this.prefersReducedMotion?``:c`
					<button
						type="button"
						class="btn btn-ghost btn-xs btn-circle text-base-content/40 hover:text-base-content/70"
						aria-label=${this.isPaused?`Play demo`:`Pause demo`}
						@click=${this.togglePause}
					>
						${this.isPaused?c`<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>`:c`<svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`}
					</button>
				`}
			</div>
		`}};N([a()],Pd.prototype,`engine`,void 0),N([a()],Pd.prototype,`currentWord`,void 0),N([a()],Pd.prototype,`currentOrp`,void 0),N([a()],Pd.prototype,`isPaused`,void 0),Pd=N([i(`hero-rsvp-demo`)],Pd);var Fd=e=>c`<svg class=${e} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,Id=[[`ORP alignment`,`Every word snaps to its Optimal Recognition Point — the exact letter where your brain reads fastest.`],[`Smart pauses`,`Long words get extra milliseconds. Sentence-end pauses let working memory consolidate.`],[`Peripheral context`,`1–3 context words dimmed above and below. Stay oriented without losing focus.`],[`Dyslexia & Irlen modes`,`OpenDyslexic font, extra spacing, tinted overlays (peach, mint, parchment).`],[`Arabic & CJK`,`Intl.Segmenter tokenizes non-Latin scripts. Arabic renders RTL with full ligatures.`],[`Local-first`,`Your reading data stays in your browser. No account. Export .speeedy backup anytime.`],[`Full keyboard`,`Space = play/pause. Arrows = speed. R = restart. No mouse needed.`],[`Bionic mode`,`Bold first letters anchor your eye. Use with RSVP and ORP together.`]],Ld=class extends n{createRenderRoot(){return this}cycleTheme(){let e=this.profile?.settings?.theme??`system`,t=(e===`system`?bt(e):e)===`light`?`dark`:`light`;yt(t);let n={...this.profile,settings:{...this.profile.settings,theme:t}};E(n),j(n)}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>this._initMotion())}_initMotion(){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(Dd(this),e)return;let t=Array.from(this.querySelectorAll(`[data-hero-item]`));if(t.length){for(let e of t)e.style.opacity=`0`,e.style.transform=`translateY(30px)`;for(let e=0;e<t.length;e++)J(t[e],{opacity:[0,1],transform:[`translateY(30px)`,`translateY(0px)`]},{delay:e*.12,duration:.7,ease:[.16,1,.3,1]})}let n=Array.from(this.querySelectorAll(`[data-feat-row]`));if(n.length){for(let e of n)e.style.opacity=`0`,e.style.transform=`translateX(-16px)`;ld(this.querySelector(`[data-feat-container]`)??n[0],()=>{for(let e=0;e<n.length;e++)J(n[e],{opacity:[0,1],transform:[`translateX(-16px)`,`translateX(0px)`]},{delay:e*.07,duration:.5,ease:[.25,1,.5,1]})},{amount:.1})}for(let e of this.querySelectorAll(`[data-count-to]`)){let t=Number.parseInt(e.dataset.countTo??`0`,10);e.style.opacity=`0`,ld(e,()=>{J(e,{opacity:[0,1]},{duration:.3});let n=0,r=performance.now(),i=a=>{let o=a-r,s=Math.min(o/1400,1),c=s===1?1:1-2**(-10*s);n=Math.round(c*t),e.textContent=n.toString(),s<1?requestAnimationFrame(i):e.textContent=e.dataset.countDisplay??t.toString()};requestAnimationFrame(i)},{amount:.5})}for(let e of this.querySelectorAll(`[data-feat-row]`))Vl(e,()=>(J(e,{transform:`translateX(6px)`},{duration:.2,ease:[.25,1,.5,1]}),()=>J(e,{transform:`translateX(0px)`},{duration:.2})));let r=this.querySelector(`[data-cta-btn]`);r&&Vl(r,()=>(J(r,{transform:`scale(1.04)`},{duration:.2,ease:[.25,1,.5,1]}),()=>J(r,{transform:`scale(1)`},{duration:.15})))}renderPersonas(){return[[`01`,`Students & Researchers`,`Work through papers, textbooks, and reading lists faster. PDF and EPUB import, no account required, no data leaving your device.`],[`02`,`ADHD & Neurodivergent`,`Irlen overlays, OpenDyslexic font, Pomodoro with auto-pause, focus mode, ambient noise, and 20-20-20 eye rest — all in one place.`],[`03`,`Avid Readers`,`Track sessions, WPM trends, streaks, and daily word targets. Your reading history stays in your browser — no cloud, no sync, just data.`],[`04`,`Writers & Professionals`,`Run your own drafts through RSVP to catch pacing issues and awkward phrasing. Import DOCX, TXT, or Markdown and read at speed.`]].map(([e,t,n])=>c`
        <div class="rounded-2xl border border-base-200 p-6 flex flex-col gap-3 hover:border-primary/30 transition-colors" data-reveal>
          <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary font-mono text-xs font-semibold select-none" aria-hidden="true">${e}</span>
          <h3 class="text-ui-title font-semibold text-base-content">${t}</h3>
          <p class="text-ui-body text-ui-muted leading-[1.85]">${n}</p>
        </div>
      `)}renderComparisonRows(){let e=[[`Free to use`,!0,`Freemium`,`Subscription`],[`Open source`,!0,!1,!1],[`PDF / EPUB import`,!0,`Limited`,!0],[`No account required`,!0,!1,!1],[`Local-first / private`,!0,!1,!1],[`ADHD / Dyslexia modes`,!0,!1,!1],[`Bionic Reading`,!0,!1,!1],[`Pomodoro timer`,!0,!1,!1],[`ORP alignment`,!0,!1,!1],[`PWA / offline`,!0,!1,!1]],t=e=>e===!0?c`<span class="text-success font-bold text-base" aria-label="Yes">✓</span>`:e===!1?c`<span class="text-ui-muted-subtle text-sm" aria-label="No">—</span>`:c`<span class="text-xs text-ui-muted">${e}</span>`;return e.map(([e,n,r,i])=>c`
        <tr class="border-b border-base-200/50 hover:bg-base-200/20 transition-colors">
          <td class="py-3 pr-6 text-ui-muted">${e}</td>
          <td class="py-3 px-4 text-center">${t(n)}</td>
          <td class="py-3 px-4 text-center">${t(r)}</td>
          <td class="py-3 px-4 text-center hidden sm:table-cell">${t(i)}</td>
        </tr>
      `)}themeIcon(e){return(e===`system`?bt(e):e)===`dark`?c`<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`:c`<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`}getBadgeUrls(e){return{ufind:`https://ufind.best/badges/ufind-best-badge-${e===`dark`?`dark`:`light`}.svg`,productHunt:`https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=speeedy&theme=${e}`}}render(){let e=this.profile?.settings?.theme??`system`,t=e===`system`?bt(e):e,n=this.getBadgeUrls(t),r=t===`dark`?`Switch to light`:`Switch to dark`;return c`
      <div class="min-h-screen flex flex-col bg-base-100 overflow-x-hidden">

        <!-- ── Nav ── -->
        <nav class="sticky top-0 z-50 px-6 md:px-12 py-4 flex items-center justify-between border-b border-base-300/60 bg-base-100/90 backdrop-blur-md">
          <div class="flex items-center gap-2">
            ${M(Jt,`w-4 h-4 text-primary`)}
            <span class="text-ui-body tracking-[0.25em] font-semibold text-base-content select-none uppercase">speeedy</span>
          </div>
          <div class="flex items-center gap-2">
            <a href=${P} target="_blank" rel="noopener" class="btn btn-ghost btn-sm btn-circle" title="GitHub" aria-label="GitHub">
              ${Fd(`w-6 h-6`)}
            </a>
            <button class="btn btn-ghost btn-sm btn-circle" title=${r} @click=${this.cycleTheme} type="button">
              ${this.themeIcon(e)}
            </button>
            <a href="#/app" class="btn btn-primary btn-sm rounded-full px-5 gap-1.5">
              Open app ${M(St,`w-3.5 h-3.5`)}
            </a>
          </div>
        </nav>

        <!-- Hero -->
        <section class="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
          style="background: oklch(var(--b3, var(--b2)));">

          <!-- Background grid texture -->
          <div class="absolute inset-0 pointer-events-none"
            style="background-image: radial-gradient(color-mix(in oklab, var(--color-base-content) 8%, transparent) 1px, transparent 1px); background-size: 24px 24px;"></div>

          <div class="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div style="width: 700px; height: 500px; background: radial-gradient(ellipse at center, oklch(var(--p) / 0.12) 0%, oklch(0.75 0.15 60 / 0.04) 50%, transparent 70%); border-radius: 50%;"></div>
          </div>

          <div class="relative z-10 flex flex-col items-center text-center px-6 py-20 w-full max-w-5xl mx-auto">

            <div data-hero-item class="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 text-ui-body tracking-[0.35em] uppercase text-primary font-semibold mkt-badge-shimmer">
              ${M(Jt,`w-3 h-3 text-primary`)}
              Rapid Serial Visual Presentation
            </div>

            <h1 data-hero-item class="mb-6 select-none text-ui-hero font-semibold text-base-content" style="letter-spacing: -0.02em;">
              <span class="block text-ui-muted-subtle font-normal">Read at</span>
              <span class="block font-mono">
                light<span class="text-primary">_</span>speed
              </span>
            </h1>

            <p data-hero-item class="text-ui-body text-ui-muted max-w-sm mb-10">
              One word. One fixed point.<br/>No eye movement. No distractions.
            </p>

            <div data-hero-item class="w-full max-w-2xl mb-10 rounded-2xl border border-primary/15 bg-base-100/5 backdrop-blur-sm px-8 py-10 overflow-hidden"
              style="box-shadow: 0 0 80px color-mix(in oklab, var(--color-primary) 12%, transparent), 0 0 30px color-mix(in oklab, var(--color-primary) 6%, transparent), inset 0 1px 0 color-mix(in oklab, var(--color-base-content) 8%, transparent);">
              <div class="mkt-hero-demo-wrap" style="max-width: 100%; overflow: hidden;">
                <hero-rsvp-demo></hero-rsvp-demo>
              </div>
            </div>

            <!-- CTAs -->
            <div data-hero-item class="flex flex-col sm:flex-row items-center gap-3">
              <a href="#/app" data-cta-btn
                data-umami-event="marketing-app-click"
                class="btn btn-primary btn-lg rounded-full px-12 gap-2 mkt-cta-glow"
                style="box-shadow: 0 0 30px color-mix(in oklab, var(--color-primary) 35%, transparent), 0 4px 16px color-mix(in oklab, var(--color-primary) 20%, transparent);">
                Start reading free ${M(St,`w-4 h-4`)}
              </a>
              <span class="flex items-center gap-2">
                <a href="#/benchmark"
                  data-umami-event="marketing-benchmark-click"
                  class="btn btn-ghost btn-lg text-ui-muted hover:text-base-content text-ui-body">
                  Take the speed test
                </a>
                <span class="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide uppercase text-primary/80">
                  Recommended
                </span>
              </span>
            </div>

            <div data-hero-item class="mt-8 flex flex-wrap items-center justify-center gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full border border-base-content/15 bg-base-content/5 px-3 py-1 text-ui-body tracking-wide text-ui-muted font-normal">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500/70 inline-block"></span>
                Free forever
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full border border-base-content/15 bg-base-content/5 px-3 py-1 text-ui-body tracking-wide text-ui-muted font-normal">
                <span class="w-1.5 h-1.5 rounded-full bg-sky-400/70 inline-block"></span>
                No account
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full border border-base-content/15 bg-base-content/5 px-3 py-1 text-ui-body tracking-wide text-ui-muted font-normal">
                <span class="w-1.5 h-1.5 rounded-full bg-violet-400/70 inline-block"></span>
                Open source · MIT
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full border border-base-content/15 bg-base-content/5 px-3 py-1 text-ui-body tracking-wide text-ui-muted font-normal">
                <span class="w-1.5 h-1.5 rounded-full bg-amber-400/70 inline-block"></span>
                Reading data stays local
              </span>
            </div>
          </div>


        </section>

        <!-- Stats -->
        <section class="border-b border-base-300/60 py-0">
          <div class="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-base-300/60">

            <div class="py-14 px-10 flex flex-col items-center sm:items-start gap-1" data-reveal>
              <div class="flex items-end gap-2">
                <span class="text-ui-hero font-semibold tabular-nums leading-none font-mono"
                  style="color: oklch(0.72 0.14 55);"
                  data-count-to="238" data-count-display="238">238</span>
                <span class="text-ui-title font-normal mb-1 text-base-content">WPM</span>
              </div>
              <p class="text-ui-body text-ui-muted tracking-wide">average adult reading speed</p>
            </div>

            <div class="py-14 px-10 flex flex-col items-center sm:items-start gap-1 bg-primary/5" data-reveal>
              <div class="flex items-end gap-2">
                <span class="text-ui-hero font-semibold tabular-nums leading-none font-mono text-primary"
                  data-count-to="400" data-count-display="400+">400+</span>
                <span class="text-ui-title font-normal mb-1 text-primary/80">WPM</span>
              </div>
              <p class="text-ui-body text-ui-muted tracking-wide">with consistent RSVP practice</p>
            </div>

            <div class="py-14 px-10 flex flex-col items-center sm:items-start gap-1" data-reveal>
              <div class="flex items-end gap-2">
                <span class="text-ui-hero font-semibold tabular-nums leading-none font-mono"
                  style="color: oklch(0.72 0.08 195);"
                  data-count-to="10" data-count-display="~10%">~10%</span>
              </div>
              <p class="text-ui-body text-ui-muted tracking-wide">of reading time is pure eye movement</p>
            </div>

          </div>
          <div class="px-10 py-4 border-t border-base-300/50">
            <p class="text-ui-body text-ui-muted-subtle italic">Brysbaert (2019) · Rayner et al. (2016) · Masson (1983)</p>
          </div>
        </section>

        <!-- ORP Demo -->
        <section class="border-b border-base-300/60 py-20 px-6 md:px-12">
          <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            <!-- Left: explanation -->
            <div data-reveal>
              <p class="text-ui-body tracking-[0.35em] uppercase mb-4 font-semibold text-primary/90">The pivot</p>
              <h2 class="text-ui-hero font-semibold text-base-content leading-tight mb-5">
                Every word has<br/><span class="font-semibold">a sweet spot.</span>
              </h2>
              <p class="text-ui-body text-ui-muted leading-[1.9] mb-4">
                O'Regan and Jacobs (1992) showed that word recognition is fastest when your eye lands on a specific letter —
                typically 1–2 letters left of center. Speeedy aligns every word on this
                <strong class="font-semibold text-base-content">Optimal Recognition Point</strong> so your brain processes each flash with less effort.
              </p>
              <a href="#/learn" class="text-ui-body text-primary underline underline-offset-2 hover:decoration-2">
                Read the full science →
              </a>
            </div>

            <!-- Right: interactive ORP demo -->
            <div data-reveal>
              <speeedy-orp-demo tone="accent" hint="hover any word"></speeedy-orp-demo>
            </div>
          </div>
        </section>

        <!-- Features -->
        <section class="py-24 px-6 md:px-12 border-b border-base-300/60 bg-base-200/25">
          <div class="max-w-5xl mx-auto">
            <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div>
                <p class="text-ui-body tracking-[0.35em] uppercase text-primary/80 mb-3 font-semibold" data-reveal>What's inside</p>
                <h2 class="text-ui-hero font-semibold text-base-content leading-tight" data-reveal>
                  Eight features.<br/><span class="font-semibold">Zero bloat.</span>
                </h2>
              </div>
              <a href="#/app" class="btn btn-outline btn-sm rounded-full px-6 self-start md:self-end shrink-0" data-reveal>
                Open the reader →
              </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0" data-feat-container>
              ${Id.map(([e,t],n)=>c`
                <div data-feat-row
                  class="flex gap-0 items-stretch py-6 group cursor-default
                    ${n%2==0?`md:pr-8 md:border-r border-base-300/50`:`md:pl-8`}
                    ${n<Id.length-2?`md:border-b border-base-300/50`:``}
                    border-b border-base-300/50 md:border-b-0
                  ">
                  <!-- Accent line -->
                  <div class="w-0.5 mr-5 shrink-0 rounded-full overflow-hidden bg-base-300/50 relative">
                    <div class="absolute inset-0 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300"
                      style="background: oklch(var(--p));"></div>
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-baseline gap-2.5 mb-1">
                      <span class="text-ui-body font-mono select-none transition-colors duration-200 group-hover:text-primary/70 text-ui-muted-subtle">${String(n+1).padStart(2,`0`)}</span>
                      <h3 class="text-ui-title font-semibold text-base-content transition-colors duration-200 group-hover:text-primary">${e}</h3>
                    </div>
                    <p class="text-ui-body text-ui-muted leading-[1.85]">${t}</p>
                  </div>
                </div>
              `)}
            </div>
          </div>
        </section>

        <!-- Who is Speeedy for? -->
        <section class="py-24 px-6 md:px-12 border-b border-base-300/60">
          <div class="max-w-5xl mx-auto">
            <div class="mb-14" data-reveal>
              <p class="text-ui-body tracking-[0.35em] uppercase text-primary/80 mb-3 font-semibold">Who it's for</p>
              <h2 class="text-ui-hero font-semibold text-base-content leading-tight">
                Built for every kind<br/><span class="font-semibold">of reader.</span>
              </h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              ${this.renderPersonas()}
            </div>
          </div>
        </section>

        <!-- Comparison table: Speeedy vs Spreeder vs Readwise Reader -->
        <section class="py-24 px-6 md:px-12 border-b border-base-300/60 bg-base-200/25">
          <div class="max-w-4xl mx-auto">
            <div class="mb-12" data-reveal>
              <p class="text-ui-body tracking-[0.35em] uppercase text-primary/80 mb-3 font-semibold">How it compares</p>
              <h2 class="text-ui-hero font-semibold text-base-content leading-tight">
                Free, open, and<br/><span class="font-semibold">more capable.</span>
              </h2>
            </div>
            <div class="overflow-x-auto" data-reveal>
              <table class="w-full text-ui-body border-collapse">
                <thead>
                  <tr class="border-b border-base-300/60">
                    <th class="text-left py-3 pr-6 text-ui-muted font-medium text-xs uppercase tracking-widest w-1/2">Feature</th>
                    <th class="py-3 px-4 text-center text-ui-body font-semibold text-primary text-sm">Speeedy</th>
                    <th class="py-3 px-4 text-center text-ui-muted font-normal text-sm">Spreeder</th>
                    <th class="py-3 px-4 text-center text-ui-muted font-normal text-sm hidden sm:table-cell">Readwise Reader</th>
                  </tr>
                </thead>
                <tbody>
                  ${this.renderComparisonRows()}
                </tbody>
              </table>
            </div>
            <p class="text-[0.7rem] text-ui-muted-subtle mt-4 italic" data-reveal>
              Comparison based on publicly available information. Last reviewed April 2026.
            </p>
          </div>
        </section>

        <section class="py-28 px-6 border-b border-base-300/60 bg-base-200/25">
          <div class="max-w-3xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
              <div>
                <p class="text-ui-body tracking-[0.35em] uppercase text-primary/80 mb-4 font-semibold" data-reveal>Optional but worth it</p>
                <h2 class="text-ui-hero font-semibold text-base-content leading-tight mb-4" data-reveal>
                  Know your<br/><span class="font-semibold">starting point.</span>
                </h2>
                <p class="text-ui-body text-ui-muted max-w-sm mb-8" data-reveal>
                  If you're serious about improving, a 3-minute baseline tells you exactly where you stand —
                  your WPM and comprehension, saved locally so you can track progress over time.
                </p>
                <div class="flex flex-wrap gap-3" data-reveal>
                  <a href="#/benchmark" data-cta-btn
                    data-umami-event="marketing-benchmark-click"
                    class="btn btn-primary btn-lg rounded-full px-12 gap-2 mkt-cta-glow">
                    Take the reading test ${M(St,`w-4 h-4`)}
                  </a>
                </div>
                <p class="text-ui-body text-ui-muted-subtle mt-4" data-reveal>~3 minutes · no timer · no pressure</p>
                <a href="#/app" class="inline-block mt-3 text-ui-body text-ui-muted-subtle hover:text-ui-muted transition-colors underline-offset-2 hover:underline" data-reveal>
                  No thanks — just open the reader →
                </a>
              </div>
              <div class="hidden md:flex flex-col items-center select-none text-primary/25" aria-hidden="true">
                <span class="font-semibold tabular-nums font-mono text-ui-hero" style="font-size: 5rem; line-height: 1;">
                  ?
                </span>
                <span class="text-ui-body font-semibold tracking-widest uppercase text-ui-muted-subtle">WPM</span>
              </div>
            </div>
          </div>
        </section>

        <section class="py-16 px-6 md:px-12 border-b border-base-300/60 bg-base-200/25">
          <div class="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
            <div data-reveal>
              <p class="text-ui-body tracking-[0.35em] uppercase text-primary/80 mb-3 font-semibold">Open source</p>
              <h2 class="text-ui-hero font-semibold text-base-content leading-tight mb-3">
                MIT license, public repo.
              </h2>
              <p class="text-ui-body text-ui-muted leading-relaxed max-w-md">
                Source is on GitHub. No ads or paid tiers, no tracking cookies. Reading data stays in your browser unless you export it.
              </p>
            </div>
            <div class="flex flex-wrap gap-3 shrink-0" data-reveal>
              <a href=${P} target="_blank" rel="noopener" class="btn btn-outline btn-sm rounded-full px-7 gap-2">
                ${Fd(`w-3.5 h-3.5`)} View on GitHub
              </a>
              <a href="#/donate" class="btn btn-outline border-error/40 text-error hover:bg-error/10 hover:border-error btn-sm rounded-full px-7 gap-2">
                ${M(Pt,`w-3.5 h-3.5`)} Donate
              </a>
            </div>
          </div>
        </section>

        <!-- ── Footer ── -->
        <footer class="py-14 px-6 md:px-12">
          <div class="max-w-5xl mx-auto">
            <div class="grid grid-cols-2 sm:grid-cols-[1fr_auto_auto_auto] gap-10 mb-10">
              <div class="col-span-2 sm:col-span-1">
                <div class="flex items-center gap-2 mb-2">
                  ${M(Jt,`w-3.5 h-3.5 text-primary`)}
                  <span class="text-ui-body tracking-[0.25em] font-semibold text-base-content uppercase select-none">speeedy</span>
                </div>
                <p class="text-ui-body text-ui-muted leading-relaxed max-w-[18ch]">
                  Open-source RSVP speed reader. No account, no ads, no tracking.
                </p>
              </div>
              <div class="flex flex-col gap-2.5">
                <span class="text-ui-body uppercase tracking-widest text-ui-muted-subtle font-semibold">Product</span>
                <a href="#/app" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">App</a>
                <a href="#/benchmark" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">Reading Test</a>
                <a href="#/learn" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">How it works</a>
                <a href="#/promote" class="text-ui-body text-ui-muted hover:text-base-content transition-colors underline decoration-primary/30 underline-offset-4">Speeedy for Bloggers</a>
                <a href="#/changelog" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">Changelog</a>
              </div>
              <div class="flex flex-col gap-2.5">
                <span class="text-ui-body uppercase tracking-widest text-ui-muted-subtle font-semibold">Project</span>
                <a href=${P} target="_blank" rel="noopener" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">GitHub</a>
                <a href="#/donate" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">Support</a>
                <a href="#/privacy" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">Privacy</a>
                <a href="#/terms" class="text-ui-body text-ui-muted hover:text-base-content transition-colors">Terms</a>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-base-300/50">
              <p class="text-ui-body text-ui-muted-subtle">
                MIT License · No ads · No cookies · No account required
              </p>
              <div class="flex flex-wrap items-center justify-center gap-6">
                <a href="https://ufind.best/products/speeedy?utm_source=ufind.best" target="_blank" rel="noopener">
                  <img src=${n.ufind} alt="Featured on ufind.best" width="100" />
                </a>
                <a href="https://www.producthunt.com/products/speeedy?utm_source=other&utm_medium=social" target="_blank" rel="noopener">
                  <img src=${n.productHunt} alt="Speeedy - Featured on Product Hunt" width="140" style="height: 30px;" />
                </a>
                <a href="https://alternativeto.net/software/speeedy/" target="_blank" rel="noopener" class="text-ui-body text-ui-muted-subtle hover:text-ui-muted transition-colors text-xs underline underline-offset-2">
                  Listed on AlternativeTo
                </a>
              </div>
            </div>
          </div>
        </footer>

      </div>
    `}};N([s({type:Object})],Ld.prototype,`profile`,void 0),Ld=N([i(`marketing-page`)],Ld);function Rd(e){return{displayName:e.displayName,avatarEmoji:e.avatarEmoji,totalWordsRead:e.totalWordsRead,totalTimeMs:e.totalTimeMs,avgWpm:_n(e),currentStreak:e.currentStreak,bestStreak:e.bestStreak,recentWpms:yn(e,10)}}function zd(e){let t=JSON.stringify(e);return btoa(encodeURIComponent(t))}function Bd(e){try{let t=decodeURIComponent(atob(e));return JSON.parse(t)}catch{return null}}function Vd(e){let t=zd(e);return`${window.location.origin+window.location.pathname}#/share/${t}`}async function Hd(e){let t=JSON.stringify(e,null,2),n=new Blob([t],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`speeedy-profile-${e.displayName.replace(/\s+/g,`-`)}.speeedy`,i.click(),URL.revokeObjectURL(r)}async function Ud(e){let t=await e.text(),n=JSON.parse(t);if(!n||typeof n!=`object`||typeof n.id!=`string`||typeof n.displayName!=`string`||!Array.isArray(n.sessions)||typeof n.settings!=`object`)throw Error(`Invalid profile file.`);return n}var Wd=class extends n{createRenderRoot(){return this}render(){let e=this.data,t=e.recentWpms??[];return c`
      <div
        id="share-card-inner"
        class="rounded-2xl font-sans overflow-hidden"
        style="
          background: linear-gradient(145deg, #0a0a14 0%, #111128 50%, #0d0d1f 100%);
          width: 480px;
          padding: 32px;
          box-sizing: border-box;
        "
      >
        <!-- Header: avatar + name -->
        <div class="flex items-center gap-4 mb-8">
          ${e.avatarImage?c`
              <div style="
                width: 72px; height: 72px; border-radius: 50%;
                overflow: hidden; flex-shrink: 0;
                border: 2px solid rgba(255,255,255,0.15);
                box-shadow: 0 0 0 4px rgba(255,255,255,0.05);
              ">
                <img src=${e.avatarImage} alt="Avatar" style="width:100%;height:100%;object-fit:cover;" />
              </div>`:c`
              <div style="
                width: 72px; height: 72px; border-radius: 50%; flex-shrink: 0;
                background: rgba(255,255,255,0.07);
                border: 2px solid rgba(255,255,255,0.12);
                display: flex; align-items: center; justify-content: center;
                font-size: 36px; line-height: 1;
              ">${e.avatarEmoji}</div>`}
          <div style="flex: 1; min-width: 0;">
            <div style="font-size: 22px; font-weight: 600; color: #fff; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${e.displayName}</div>
            <div style="font-size: 11px; color: rgba(255,255,255,0.35); letter-spacing: 0.18em; margin-top: 4px; text-transform: uppercase;">Speeedy Reader</div>
          </div>
          <!-- Wordmark -->
          <div style="font-size: 13px; font-weight: 300; letter-spacing: 0.3em; color: rgba(255,255,255,0.15); flex-shrink: 0;">speeedy</div>
        </div>

        <!-- Hero stat: Avg WPM -->
        ${e.avgWpm>0?c`
          <div style="
            background: linear-gradient(135deg, rgba(230,57,70,0.15) 0%, rgba(230,57,70,0.05) 100%);
            border: 1px solid rgba(230,57,70,0.25);
            border-radius: 16px;
            padding: 20px 24px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          ">
            <div>
              <div style="font-size: 48px; font-weight: 200; color: #fff; line-height: 1; letter-spacing: -0.02em;">${e.avgWpm}</div>
              <div style="font-size: 11px; color: rgba(255,255,255,0.4); letter-spacing: 0.15em; margin-top: 6px; text-transform: uppercase;">Words per minute</div>
            </div>
            <div style="font-size: 40px; opacity: 0.6;">⚡</div>
          </div>`:``}

        <!-- Stats grid -->
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 20px;">
          ${this.renderStat(wn(e.totalWordsRead),`Words Read`,`📖`)}
          ${this.renderStat(Cn(e.totalTimeMs),`Time Spent`,`⏱`)}
          ${this.renderStat(e.currentStreak>0?`${e.currentStreak}`:`—`,`Day Streak`,`🔥`)}
        </div>

        <!-- Best streak row -->
        ${e.bestStreak>0?c`
          <div style="
            background: rgba(255,255,255,0.04);
            border: 1px solid rgba(255,255,255,0.07);
            border-radius: 12px;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20px;
          ">
            <span style="font-size: 12px; color: rgba(255,255,255,0.4); letter-spacing: 0.1em; text-transform: uppercase;">Best Streak</span>
            <span style="font-size: 18px; font-weight: 300; color: #fff;">${e.bestStreak} days 🏆</span>
          </div>`:``}

        <!-- Mini WPM chart -->
        ${t.length>=2?this.renderMiniChart(t):``}

        <!-- Footer -->
        <div style="margin-top: 20px; font-size: 10px; color: rgba(255,255,255,0.18); text-align: center; letter-spacing: 0.25em; text-transform: uppercase;">speeedy.pages.dev · read faster, every day</div>
      </div>
    `}renderStat(e,t,n){return c`
      <div style="
        background: rgba(255,255,255,0.04);
        border: 1px solid rgba(255,255,255,0.07);
        border-radius: 14px;
        padding: 16px 12px;
        text-align: center;
      ">
        <div style="font-size: 11px; margin-bottom: 6px;">${n}</div>
        <div style="font-size: 20px; font-weight: 300; color: #fff; line-height: 1;">${e}</div>
        <div style="font-size: 10px; color: rgba(255,255,255,0.35); margin-top: 5px; letter-spacing: 0.1em; text-transform: uppercase;">${t}</div>
      </div>
    `}renderMiniChart(e){let t=Math.max(...e),n=Math.min(...e),r=t-n||1,i=e.map((t,i)=>`${i/(e.length-1)*416},${52-(t-n)/r*48-2}`).join(` `),a=`M0,${52-(e[0]-n)/r*48-2} ${i} L416,52 L0,52 Z`;return c`
      <div style="margin-bottom: 4px;">
        <div style="font-size: 10px; color: rgba(255,255,255,0.25); letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 8px;">WPM Trend</div>
        <svg viewBox="0 0 ${416} ${52}" style="width: 100%; height: 52px; display: block;">
          <defs>
            <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e63946" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#e63946" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="${a}" fill="url(#chart-fill)" />
          <polyline
            points="${i}"
            fill="none"
            stroke="#e63946"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    `}};N([s({type:Object})],Wd.prototype,`data`,void 0),Wd=N([i(`share-card`)],Wd);var Gd=class extends n{constructor(...e){super(...e),this.options=[],this.value=``,this.variant=`buttons`,this.groupLabel=``}createRenderRoot(){return this}select(e){e!==this.value&&(this.value=e,this.dispatchEvent(new CustomEvent(`change`,{detail:{value:e},bubbles:!0,composed:!0})))}handleKeyDown(e,t){if(e.key===`ArrowRight`||e.key===`ArrowDown`){e.preventDefault();let n=(t+1)%this.options.length;this.select(this.options[n].value),this.querySelectorAll(`button`)[n]?.focus()}else if(e.key===`ArrowLeft`||e.key===`ArrowUp`){e.preventDefault();let n=(t-1+this.options.length)%this.options.length;this.select(this.options[n].value),this.querySelectorAll(`button`)[n]?.focus()}}render(){return this.variant===`tabs`?c`
        <div class="tabs tabs-bordered" role="tablist">
          ${this.options.map((e,t)=>c`
            <button
              role="tab"
              class="tab ${this.value===e.value?`tab-active`:``}"
              aria-selected=${this.value===e.value}
              @click=${()=>this.select(e.value)}
              @keydown=${e=>this.handleKeyDown(e,t)}
            >${e.label}</button>
          `)}
        </div>
      `:c`
      <div class="flex gap-1.5 flex-wrap" role="group" aria-label=${this.groupLabel||void 0}>
        ${this.options.map((e,t)=>c`
          <button
            type="button"
            class="btn btn-xs flex-1 ${this.value===e.value?`btn-primary`:`btn-ghost border border-base-300`}"
            style=${e.style??``}
            aria-pressed=${this.value===e.value}
            @click=${()=>this.select(e.value)}
            @keydown=${e=>this.handleKeyDown(e,t)}
          >${e.label}</button>
        `)}
      </div>
    `}};N([s({attribute:!1})],Gd.prototype,`options`,void 0),N([s({type:String})],Gd.prototype,`value`,void 0),N([s({type:String})],Gd.prototype,`variant`,void 0),N([s({type:String,attribute:`group-label`})],Gd.prototype,`groupLabel`,void 0),Gd=N([i(`speeedy-segmented`)],Gd);var Kd=class extends n{constructor(...e){super(...e),this.value=``,this.label=``,this.variant=`default`}createRenderRoot(){return this}render(){return this.variant===`compact`?c`
        <div class="text-center">
          <div class="text-xl font-light">${this.value}</div>
          <div class="text-xs uppercase tracking-widest text-base-content/60 mt-0.5">${this.label}</div>
        </div>
      `:c`
      <div class="border border-base-200 rounded-xl py-4 px-5">
        ${this.icon?c`<div class="text-base-content/45 mb-2">${M(this.icon,`w-4 h-4`)}</div>`:``}
        <div class="text-2xl font-light tabular-nums">${this.value}</div>
        <div class="text-xs uppercase tracking-widest text-base-content/55 mt-0.5">${this.label}</div>
      </div>
    `}};N([s({type:String})],Kd.prototype,`value`,void 0),N([s({type:String})],Kd.prototype,`label`,void 0),N([s({attribute:!1})],Kd.prototype,`icon`,void 0),N([s({type:String})],Kd.prototype,`variant`,void 0),Kd=N([i(`speeedy-stat-card`)],Kd);var Y=class extends n{constructor(...e){super(...e),this.editingName=!1,this.nameInput=``,this.showShareCard=!1,this.shareUrl=``,this.shareIncludeAvatar=!1,this.shareData=null,this.savingPng=!1,this.activeSection=`profile`,this.savedDocs=[],this.libraryPage=1,this.docUploadError=``,this.docUploadSuccess=``,this.isUploadingAvatar=!1,this.showAvatarCrop=!1,this.pendingAvatarDataUrl=null,this.cropZoom=1,this.cropOffsetX=0,this.cropOffsetY=0,this.sharePrivacyAcknowledged=!1,this.pendingImg=null,this._dragActive=!1,this._dragStartX=0,this._dragStartY=0,this._dragStartOffsetX=0,this._dragStartOffsetY=0,this.handleDocFileParsed=async e=>{let t=e.detail.doc;await Me({title:t.title,text:t.text,wordCount:t.wordCount,resumeWordIndex:0,completionPercent:0}),this.savedDocs=await Ae(),this.docUploadError=``,this.docUploadSuccess=`"${t.title}" added to your library.`,setTimeout(()=>{this.docUploadSuccess=``},4e3)},this.handleDocFileError=e=>{this.docUploadError=e.detail.message,this.docUploadSuccess=``},this._onCropWheel=e=>{e.preventDefault();let t=e.deltaY>0?-.06:.06;this.cropZoom=Math.min(3,Math.max(1,this.cropZoom+t)),this.drawCropPreview()},this._onCropPointerDown=e=>{let t=e.currentTarget;t.setPointerCapture(e.pointerId),this._dragActive=!0,this._dragStartX=e.clientX,this._dragStartY=e.clientY,this._dragStartOffsetX=this.cropOffsetX,this._dragStartOffsetY=this.cropOffsetY,t.style.cursor=`grabbing`},this._onCropPointerMove=e=>{if(!this._dragActive||!this.pendingImg)return;let t=this.renderRoot.querySelector(`#avatar-crop-preview`);if(!t)return;let n=t.width,r=n/Math.min(this.pendingImg.width,this.pendingImg.height)*this.cropZoom,i=this.pendingImg.width*r,a=this.pendingImg.height*r,o=Math.max(0,(i-n)/2),s=Math.max(0,(a-n)/2),c=e.clientX-this._dragStartX,l=e.clientY-this._dragStartY,u=o>0?Math.min(1,Math.max(-1,this._dragStartOffsetX-c/o)):0,d=s>0?Math.min(1,Math.max(-1,this._dragStartOffsetY-l/s)):0;this.cropOffsetX=u,this.cropOffsetY=d,this.drawCropPreview()},this._onCropPointerUp=e=>{this._dragActive=!1;let t=e.currentTarget;t.style.cursor=`grab`}}createRenderRoot(){return this}async connectedCallback(){super.connectedCallback(),this.savedDocs=await Ae();let e=sessionStorage.getItem(`speeedy:profile-tab`);(e===`library`||e===`data`||e===`profile`)&&(this.activeSection=e,sessionStorage.removeItem(`speeedy:profile-tab`))}updateProfile(e){let t={...this.profile,...e};E(t),j(t)}render(){return c`
      <div class="h-screen flex flex-col bg-base-100 overflow-hidden">
        ${this.renderNav()}
        <main class="flex-1 overflow-y-auto">
          <div class="max-w-2xl mx-auto px-4 py-5">
            ${this.renderSectionTabs()}
            <div class="mt-5">
              ${this.activeSection===`profile`?this.renderProfileSection():``}
              ${this.activeSection===`library`?this.renderLibrarySection():``}
              ${this.activeSection===`data`?this.renderDataSection():``}
            </div>
          </div>
        </main>
      </div>

      ${this.showShareCard?this.renderShareModal():``}
      ${this.showAvatarCrop&&this.pendingAvatarDataUrl?this.renderAvatarCropModal():``}
    `}renderNav(){return c`<speeedy-page-nav label="Profile" back-route="app"></speeedy-page-nav>`}renderSectionTabs(){return c`
      <div class="tabs tabs-bordered">
        ${[{id:`profile`,label:`Profile`},{id:`library`,label:`Library`},{id:`data`,label:`Data`}].map(e=>c`
          <button
            class="tab ${this.activeSection===e.id?`tab-active`:``}"
            @click=${()=>{this.activeSection=e.id}}
          >${e.label}</button>
        `)}
      </div>
    `}renderProfileSection(){let e=this.profile,t=!!e.avatarImage;return c`
      <div class="flex flex-col gap-8 pb-8">

        <!-- Avatar & Name -->
        <div class="flex items-center gap-5 py-2">
          <div class="w-20 h-20 rounded-full bg-base-200 flex items-center justify-center overflow-hidden select-none shrink-0 border border-base-200">
            ${t&&e.avatarImage?c`<img src=${e.avatarImage} alt="Profile avatar" class="w-full h-full object-cover" />`:c`<span class="text-4xl">${e.avatarEmoji}</span>`}
          </div>
          <div class="flex flex-col gap-1 min-w-0">
            ${this.editingName?c`
            <div class="flex items-center gap-2">
              <label for="display-name-input" class="sr-only">Display name</label>
              <input
                id="display-name-input"
                type="text"
                class="input input-bordered input-sm w-40"
                .value=${this.nameInput}
                @input=${e=>{this.nameInput=e.target.value}}
                @keydown=${t=>{t.key===`Enter`&&(this.updateProfile({displayName:this.nameInput.trim()||e.displayName}),this.editingName=!1),t.key===`Escape`&&(this.editingName=!1)}}
                autofocus
              />
              <button class="btn btn-primary btn-sm" @click=${()=>{this.updateProfile({displayName:this.nameInput.trim()||e.displayName}),this.editingName=!1}}>Save</button>
            </div>
          `:c`
            <button
              class="flex items-center gap-2 group w-fit"
              @click=${()=>{this.nameInput=e.displayName,this.editingName=!0}}
              aria-label="Edit display name"
            >
              <span class="text-ui-title font-semibold">${e.displayName}</span>
              <svg class="w-3.5 h-3.5 text-ui-muted-subtle group-hover:text-ui-muted transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
            </button>
          `}
            <p class="text-ui-body text-ui-muted">
              Member since ${new Date(e.createdAt).toLocaleDateString(void 0,{year:`numeric`,month:`long`})}
            </p>
          </div>
        </div>

        <!-- Avatar controls -->
        <div class="flex flex-col gap-5">
          <!-- Upload image -->
          <div class="flex flex-col gap-2">
            <span class="text-ui-body uppercase tracking-widest text-ui-muted font-semibold">Profile Image</span>
            <div class="flex items-center gap-2 flex-wrap">
              <label class="btn btn-outline btn-sm gap-2 cursor-pointer">
                ${M(Kt,`w-4 h-4`)}
                ${this.isUploadingAvatar?`Uploading...`:t?`Change image`:`Upload image`}
                <input
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change=${e=>void this.handleAvatarUpload(e)}
                />
              </label>
              ${t?c`
              <button
                class="btn btn-ghost btn-sm text-error"
                @click=${()=>this.updateProfile({avatarImage:null})}
              >
                Remove
              </button>
            `:``}
            </div>
            <p class="text-ui-body text-ui-muted-subtle">
              Stored only in your browser.
            </p>
          </div>

          <!-- Emoji Picker -->
          <div class="flex flex-col gap-2">
            <span class="text-ui-body uppercase tracking-widest text-ui-muted font-semibold">Emoji Avatar</span>

            <!-- Quick presets -->
            <div class="flex flex-wrap gap-1.5">
              ${_e.map(t=>c`
                  <button
                    class="text-xl w-9 h-9 rounded-lg flex items-center justify-center transition-all
                      ${e.avatarEmoji===t?`bg-primary/15 ring-1 ring-primary/50`:`bg-base-200/60 hover:bg-base-200`}"
                    @click=${()=>this.updateProfile({avatarEmoji:t})}
                    aria-label="Set avatar to ${t}"
                    aria-pressed="${e.avatarEmoji===t}"
                  >${t}</button>
                `)}
            </div>

            <!-- Custom emoji input -->
            <div class="flex items-center gap-2 mt-1">
              <label for="custom-emoji-input" class="sr-only">Custom emoji</label>
              <input
                id="custom-emoji-input"
                type="text"
                maxlength="2"
                class="input input-bordered input-xs w-20 text-center text-lg"
                .value=${e.avatarEmoji}
                @input=${t=>{let n=t.target,r=n.value.trim();if(!r){n.value=e.avatarEmoji;return}let i=r.slice(-2);n.value=i,this.updateProfile({avatarEmoji:i})}}
              />
              <span class="text-ui-body text-ui-muted">
                Or type / paste any emoji you like.
              </span>
            </div>
          </div>
        </div>

        <!-- Stats Summary -->
        <div class="flex flex-col gap-2">
          <span class="text-ui-body uppercase tracking-widest text-ui-muted font-semibold">Reading Stats</span>
          <div class="grid grid-cols-3 gap-3">
            <div class="border border-base-200 rounded-xl px-4 py-3 text-center">
              <div class="text-ui-title font-semibold tabular-nums">${wn(e.totalWordsRead)}</div>
              <div class="text-ui-body text-ui-muted uppercase tracking-widest mt-0.5">Words</div>
            </div>
            <div class="border border-primary/20 bg-primary/5 rounded-xl px-4 py-3 text-center">
              <div class="text-ui-title font-semibold tabular-nums">${_n(e)||`—`}</div>
              <div class="text-ui-body text-primary uppercase tracking-widest mt-0.5 font-semibold">Avg WPM</div>
            </div>
            <div class="border border-base-200 rounded-xl px-4 py-3 text-center">
              <div class="text-ui-title font-semibold tabular-nums">${Cn(e.totalTimeMs)}</div>
              <div class="text-ui-body text-ui-muted uppercase tracking-widest mt-0.5">Time</div>
            </div>
          </div>
        </div>

        <!-- Baseline + Improvement -->
        <div class="border border-base-200 rounded-xl p-4">
          <div class="flex items-center justify-between mb-3">
            <span class="text-ui-body uppercase tracking-widest text-ui-muted font-semibold">Reading Progress</span>
            <a href="#/benchmark" class="text-ui-body text-primary hover:underline underline-offset-2 font-semibold">
              ${e.baselineWpm?`Retest →`:`Take the test →`}
            </a>
          </div>
          ${e.baselineWpm?c`
            <div class="grid grid-cols-3 gap-3">
              <div class="text-center">
                <div class="text-ui-title font-semibold">${e.baselineWpm}</div>
                <div class="text-ui-body text-ui-muted mt-0.5">Baseline WPM</div>
              </div>
              <div class="text-center">
                <div class="text-ui-title font-semibold">${_n(e)||`—`}</div>
                <div class="text-ui-body text-ui-muted mt-0.5">Current Avg WPM</div>
              </div>
              <div class="text-center">
                ${_n(e)&&_n(e)>e.baselineWpm?c`
                  <div class="text-ui-title font-semibold text-success">
                    +${Math.round((_n(e)-e.baselineWpm)/e.baselineWpm*100)}%
                  </div>
                  <div class="text-ui-body text-success mt-0.5 font-semibold">Improvement</div>
                `:_n(e)&&_n(e)<e.baselineWpm?c`
                  <div class="text-ui-title font-semibold text-ui-muted">—</div>
                  <div class="text-ui-body text-ui-muted mt-0.5">Keep reading!</div>
                `:c`
                  <div class="text-ui-title font-semibold text-ui-muted">—</div>
                  <div class="text-ui-body text-ui-muted mt-0.5">More sessions needed</div>
                `}
              </div>
            </div>
            ${e.baselineComprehension===null?``:c`
              <div class="mt-2 pt-2 border-t border-base-200/60 text-ui-body text-ui-muted flex items-center justify-between">
                <span>Baseline comprehension</span>
                <span class="font-mono">${e.baselineComprehension}%</span>
              </div>
            `}
          `:c`
            <p class="text-ui-body text-ui-muted">
              No baseline yet. Take the reading test to measure your WPM and comprehension — then track your improvement over time.
            </p>
          `}
        </div>

        <!-- Share -->
        <div class="flex flex-col gap-3">
          <span class="text-ui-body uppercase tracking-widest text-ui-muted font-semibold">Share Profile</span>

          <div class="rounded-xl border border-warning/35 bg-warning/8 px-4 py-3 flex flex-col gap-2">
            <p class="text-ui-body font-semibold uppercase tracking-widest text-warning">⚠ Privacy notice</p>
            <p class="text-ui-body text-ui-muted leading-relaxed">
              Shared profile links embed your selected stats directly in the URL.
              Analytics scripts, browser extensions, screenshots, or anyone you send the link to
              may be able to read any personal details included in that URL.
              Only share a link with personal information if you are comfortable with that.
            </p>
          </div>

          <!-- Acknowledgment checkbox -->
          <label class="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              class="checkbox checkbox-xs mt-0.5 shrink-0"
              .checked=${this.sharePrivacyAcknowledged}
              @change=${e=>{this.sharePrivacyAcknowledged=e.target.checked,this.sharePrivacyAcknowledged||(this.shareIncludeAvatar=!1)}}
            />
            <span class="text-ui-body text-ui-muted leading-relaxed">
              I understand that personal details in a shared link may be visible to analytics tools or anyone with the URL.
            </span>
          </label>

          <!-- Avatar opt-in — only shown after acknowledgment -->
          ${this.sharePrivacyAcknowledged?c`
            <label class="flex items-start gap-2.5 cursor-pointer pl-1">
              <input
                type="checkbox"
                class="checkbox checkbox-xs mt-0.5 shrink-0"
                .checked=${this.shareIncludeAvatar}
                @change=${e=>{this.shareIncludeAvatar=e.target.checked}}
              />
              <span class="text-ui-body text-ui-muted leading-relaxed">
                Include profile image in the shared card and link — increases privacy risk and may make the URL much longer.
              </span>
            </label>
          `:``}

          <div class="flex gap-2 flex-wrap">
            <button
              class="btn btn-outline btn-sm gap-2"
              data-umami-event="share-card-generated"
              @click=${()=>{let e=Rd(this.profile);this.shareIncludeAvatar&&this.sharePrivacyAcknowledged&&this.profile.avatarImage&&(e.avatarImage=this.profile.avatarImage),this.shareData=e,this.shareUrl=Vd(e),this.showShareCard=!0,k(`share-card-generated`)}}
            >
              ${M(Vt,`w-4 h-4`)}
              Share Stats Card
            </button>
            <button
              class="btn btn-ghost btn-sm"
              @click=${()=>A(`stats`)}
            >View Full Stats →</button>
          </div>

          ${this.sharePrivacyAcknowledged?``:c`
            <p class="text-ui-body text-warning/90 font-normal">
              Acknowledge the privacy notice above to enable personal info in shared links.
            </p>
          `}
        </div>
      </div>
    `}renderDataSection(){return c`
      <div class="flex flex-col gap-5 pb-8">
        <!-- Export -->
        <div class="border border-base-200 rounded-xl p-5">
            <h3 class="font-semibold mb-1 text-base-content">Export Profile</h3>
            <p class="text-ui-body text-ui-muted mb-4 leading-relaxed">Download a <code class="text-ui-body font-mono bg-base-200 px-1 py-0.5 rounded">.speeedy</code> backup file with all your settings, history, and stats.</p>
            <button
              class="btn btn-outline btn-sm w-fit gap-2"
              data-umami-event="profile-exported"
              @click=${()=>{k(`profile-exported`),Hd(this.profile)}}
            >
              ${M(jt,`w-4 h-4`)}
              Download .speeedy
            </button>
        </div>

        <!-- Import -->
        <div class="border border-base-200 rounded-xl p-5">
            <h3 class="font-semibold mb-1 text-base-content">Import Profile</h3>
            <p class="text-ui-body text-ui-muted mb-4 leading-relaxed">Restore from a previously exported <code class="text-ui-body font-mono bg-base-200 px-1 py-0.5 rounded">.speeedy</code> file. This will overwrite your current data.</p>
            <label class="btn btn-outline btn-sm w-fit gap-2 cursor-pointer">
              ${M(Kt,`w-4 h-4`)}
              Import .speeedy
              <input
                type="file"
                accept=".speeedy,.json"
                class="hidden"
                @change=${async e=>{let t=e.target.files?.[0];if(!t)return;let n=await Ud(t);k(`profile-imported`),j(n)}}
              />
            </label>
        </div>

        <!-- Reset -->
        <div class="border border-error/20 rounded-xl p-5">
            <h3 class="font-semibold text-error mb-1">Reset All Data</h3>
            <p class="text-ui-body text-ui-muted mb-4 leading-relaxed">Permanently delete all reading history, settings, and stats. This cannot be undone.</p>
            <button
              class="btn btn-error btn-outline btn-sm w-fit"
              @click=${async()=>{if(confirm(`Are you sure? This will permanently delete all your data.`)){let e={...this.profile,sessions:[],totalWordsRead:0,totalTimeMs:0,currentStreak:0,bestStreak:0};await E(e),j(e)}}}
            >Reset Data</button>
        </div>
      </div>
    `}renderLibrarySection(){let e=Math.ceil(this.savedDocs.length/10)||1,t=(this.libraryPage-1)*10,n=this.savedDocs.slice(t,t+10),r=c`
			<div class="mb-4">
				<speeedy-file-uploader
					compact
					label="Add a document to your library"
					hint="PDF · DOCX · TXT · EPUB · RTF · HTML · ODT · and more"
					@file-parsed=${this.handleDocFileParsed}
					@file-error=${this.handleDocFileError}
				></speeedy-file-uploader>
				${this.docUploadError?c`
					<p class="text-ui-body text-error mt-2 flex items-center gap-1.5 font-medium">
						<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
						${this.docUploadError}
					</p>`:``}
				${this.docUploadSuccess?c`
					<p class="text-ui-body text-success mt-2 flex items-center gap-1.5 font-medium">
						<svg class="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
						${this.docUploadSuccess}
					</p>`:``}
			</div>
		`;return this.savedDocs.length===0?c`
				<div class="flex flex-col gap-4 pb-8">
					${r}
					<div class="text-center py-8 opacity-60">
						${M(Ct,`w-8 h-8 mx-auto mb-3 opacity-50`)}
						<p class="text-ui-body text-ui-muted">Your library is empty.</p>
						<button class="btn btn-ghost btn-sm mt-2" @click=${()=>A(`app`)}>Read something</button>
					</div>
				</div>
			`:c`
			<div class="flex flex-col gap-3 pb-8">
				${r}
				<div class="flex items-center justify-between mb-1 px-1">
					<div class="flex items-center gap-2">
						${M(Ct,`w-4 h-4 text-ui-muted-subtle`)}
						<span class="text-ui-body font-semibold text-base-content">Reading History</span>
					</div>
					<span class="text-ui-body text-ui-muted">${this.savedDocs.length} total</span>
				</div>

				<div class="flex flex-col gap-2">
					${n.map(e=>this.renderDocCard(e))}
				</div>

				${e>1?c`
					<div class="flex items-center justify-between mt-4 px-2">
						<button
							class="btn btn-sm btn-ghost gap-1"
							?disabled=${this.libraryPage<=1}
							@click=${()=>{this.libraryPage--,window.scrollTo({top:0,behavior:`smooth`})}}
						>
							${M(xt,`w-3.5 h-3.5`)} Prev
						</button>
						<span class="text-ui-body font-mono text-ui-muted bg-base-200 px-3 py-1 rounded-full">
							${this.libraryPage} / ${e}
						</span>
						<button
							class="btn btn-sm btn-ghost gap-1"
							?disabled=${this.libraryPage>=e}
							@click=${()=>{this.libraryPage++,window.scrollTo({top:0,behavior:`smooth`})}}
						>
							Next <svg class="w-3.5 h-3.5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
						</button>
					</div>
				`:``}
			</div>
		`}renderDocCard(e){let t=e.completionPercent,n=t>=98?`Read again`:t>0?`Resume ${t}%`:`Start`,r=new Date(e.savedAt).toLocaleDateString(void 0,{year:`numeric`,month:`short`,day:`numeric`});return c`
      <div class="flex items-center gap-3 px-4 py-3 rounded-xl border border-base-200 bg-base-100 hover:border-primary/30 transition-colors group">
        <div class="flex-1 min-w-0">
          <div class="text-ui-body font-semibold text-base-content truncate pr-4">${e.title}</div>
          <div class="flex items-center gap-2 mt-1">
            ${M(Dt,`w-3 h-3 text-ui-muted-subtle`)}
            <span class="text-ui-body text-ui-muted">${r} · ${e.wordCount.toLocaleString()} words</span>
          </div>
          ${t>0&&t<98?c`
            <div class="w-full max-w-[200px] h-1 bg-base-200 rounded-full mt-2 overflow-hidden">
              <div class="h-full bg-primary/60 rounded-full" style="width: ${t}%"></div>
            </div>
          `:``}
        </div>
        <div class="flex items-center gap-1.5 shrink-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            class="btn btn-ghost btn-sm btn-circle text-error/60 hover:text-error hover:bg-error/10"
            title="Delete"
            @click=${async()=>{await Pe(e.id),this.savedDocs=await Ae();let t=Math.ceil(this.savedDocs.length/10)||1;this.libraryPage>t&&(this.libraryPage=t)}}
          >
            ${M(Ut,`w-4 h-4`)}
          </button>
          <button
            class="btn btn-primary btn-sm gap-2 rounded-lg ml-1"
            @click=${()=>{let n=t>=98?0:e.resumeWordIndex;A(`reader`,{title:e.title,text:e.text,wordCount:e.wordCount},e.id,n)}}
          >
            ${M(zt,`w-3.5 h-3.5`)} ${n}
          </button>
        </div>
      </div>
    `}renderShareModal(){return this.shareData?c`
      <speeedy-dialog
        ?open=${this.showShareCard}
        @speeedy-dialog-close=${()=>{this.showShareCard=!1}}
      >
        <div class="bg-base-100 rounded-2xl w-full max-w-xl shadow-2xl border border-base-200">
          <!-- Header -->
          <div class="flex items-center justify-between px-5 py-4 border-b border-base-200">
            <h3 class="text-ui-title font-semibold text-base-content">Share Your Stats</h3>
            <button
              class="btn btn-ghost btn-xs btn-circle"
              aria-label="Close share modal"
              @click=${()=>{this.showShareCard=!1}}
            >
              ${M(qt,`w-3.5 h-3.5`)}
            </button>
          </div>

          <!-- Card preview — scrollable on small screens -->
          <div class="px-5 pt-5 overflow-x-auto">
            <share-card .data=${this.shareData}></share-card>
          </div>

          <!-- Actions -->
          <div class="px-5 py-4 flex flex-col gap-3">
            <!-- Save as PNG -->
            <button
              class="btn btn-sm btn-outline w-full gap-2"
              ?disabled=${this.savingPng}
              @click=${()=>void this.saveCardAsPng()}
            >
              ${this.savingPng?c`<span class="loading loading-spinner loading-xs"></span> Saving…`:`Save card as PNG`}
            </button>

            <!-- Shareable link -->
            <div class="flex flex-col gap-1.5">
              <span class="text-ui-body uppercase tracking-widest text-ui-muted font-semibold">Shareable Link</span>
              <div class="flex gap-2">
                <label for="share-url-input" class="sr-only">Shareable link</label>
                <input
                  id="share-url-input"
                  type="text"
                  class="input input-bordered input-sm flex-1 font-mono text-ui-body"
                  readonly
                  .value=${this.shareUrl}
                />
                <button
                  class="btn btn-sm btn-outline shrink-0"
                  aria-label="Copy shareable link"
                  @click=${()=>void navigator.clipboard.writeText(this.shareUrl)}
                >Copy</button>
                <a
                  href=${this.shareUrl}
                  target="_blank"
                  rel="noopener"
                  class="btn btn-sm btn-ghost shrink-0"
                  aria-label="Preview share card in new tab"
                  title="Preview in new tab"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </speeedy-dialog>
    `:null}async saveCardAsPng(){let e=this.renderRoot.querySelector(`#share-card-inner`);if(e){this.savingPng=!0;try{let{toPng:t}=await Ge(async()=>{let{toPng:e}=await import(`./html-to-image-DcdQK4_X.js`).then(e=>e.t);return{toPng:e}},__vite__mapDeps([4,1])),n=await t(e,{pixelRatio:2}),r=document.createElement(`a`);r.href=n,r.download=`speeedy-stats-${this.profile.displayName.replace(/\s+/g,`-`)}.png`,r.click()}catch{alert(`Could not save the image. Please try again.`)}finally{this.savingPng=!1}}}async handleAvatarUpload(e){let t=e.target.files?.[0];if(!t)return;if(!t.type.startsWith(`image/`)){alert(`Please choose an image file.`);return}this.isUploadingAvatar=!0;let n=new FileReader;n.onload=()=>{let e=typeof n.result==`string`?n.result:null;if(!e){this.isUploadingAvatar=!1;return}let t=new Image;t.onload=()=>{this.pendingImg=t,this.pendingAvatarDataUrl=e,this.showAvatarCrop=!0,this.cropZoom=1,this.cropOffsetX=0,this.cropOffsetY=0,this.isUploadingAvatar=!1,requestAnimationFrame(()=>this.drawCropPreview())},t.onerror=()=>{alert(`Could not read that image file.`),this.isUploadingAvatar=!1},t.src=e},n.onerror=()=>{alert(`Could not read that image file.`),this.isUploadingAvatar=!1},n.readAsDataURL(t),e.target.value=``}drawCropPreview(){if(!this.pendingImg)return;let e=this.renderRoot.querySelector(`#avatar-crop-preview`);if(!e)return;qd(e,this.pendingImg,this.cropZoom,this.cropOffsetX,this.cropOffsetY);let t=e.getContext(`2d`);if(!t)return;let n=e.width;t.save(),t.beginPath(),t.rect(0,0,n,n),t.arc(n/2,n/2,n/2-1,0,Math.PI*2,!0),t.fillStyle=`rgba(0,0,0,0.45)`,t.fill(`evenodd`),t.beginPath(),t.arc(n/2,n/2,n/2-1,0,Math.PI*2),t.strokeStyle=`rgba(255,255,255,0.35)`,t.lineWidth=1.5,t.stroke(),t.restore()}renderAvatarCropModal(){return this.pendingAvatarDataUrl?c`
      <speeedy-dialog
        ?open=${this.showAvatarCrop}
        @speeedy-dialog-close=${()=>{this.showAvatarCrop=!1}}
      >
        <div class="bg-base-100 rounded-2xl w-full max-w-sm shadow-2xl border border-base-200 overflow-hidden flex flex-col">

          <!-- Header -->
          <div class="flex items-center justify-between px-5 py-4 border-b border-base-200/70">
            <div>
              <h3 class="text-ui-body font-semibold text-base-content leading-none">Adjust image</h3>
              <p class="text-ui-body text-ui-muted mt-1">Drag to reposition · scroll to zoom</p>
            </div>
            <button
              class="btn btn-ghost btn-xs btn-circle opacity-50 hover:opacity-100"
              aria-label="Close"
              @click=${()=>{this.showAvatarCrop=!1}}
            >${M(qt,`w-3.5 h-3.5`)}</button>
          </div>

          <!-- Canvas area -->
          <div class="flex items-center justify-center bg-base-200/40 py-7">
            <canvas
              id="avatar-crop-preview"
              width="240"
              height="240"
              class="rounded-full block"
              style="width:240px;height:240px;cursor:grab;touch-action:none;user-select:none;"
              @wheel=${this._onCropWheel}
              @pointerdown=${this._onCropPointerDown}
              @pointermove=${this._onCropPointerMove}
              @pointerup=${this._onCropPointerUp}
              @pointercancel=${this._onCropPointerUp}
            ></canvas>
          </div>

          <!-- Zoom slider -->
          <div class="px-5 pt-4 pb-2">
            <div class="flex items-center justify-between mb-2">
              <label for="crop-zoom" class="text-ui-body text-ui-muted uppercase tracking-widest font-semibold">Zoom</label>
              <span class="text-ui-body font-mono text-ui-muted-subtle">${Math.round(this.cropZoom*100)}%</span>
            </div>
            <input
              id="crop-zoom"
              type="range" min="1" max="3" step="0.02"
              class="range range-xs range-primary w-full"
              .value=${String(this.cropZoom)}
              @input=${e=>{this.cropZoom=Number(e.target.value),this.drawCropPreview()}}
            />
          </div>

          <!-- Actions -->
          <div class="flex items-center justify-between px-5 py-4">
            <button
              class="btn btn-ghost btn-sm text-base-content/50"
              @click=${()=>{this.cropZoom=1,this.cropOffsetX=0,this.cropOffsetY=0,this.drawCropPreview()}}
            >Reset</button>
            <div class="flex gap-2">
              <button
                class="btn btn-ghost btn-sm"
                @click=${()=>{this.showAvatarCrop=!1}}
              >Cancel</button>
              <button
                class="btn btn-primary btn-sm px-5"
                @click=${()=>void this.applyAvatarCrop()}
              >Apply</button>
            </div>
          </div>
        </div>
      </speeedy-dialog>
    `:null}updated(){this.showAvatarCrop&&this.drawCropPreview()}async applyAvatarCrop(){if(this.pendingImg)try{let e=document.createElement(`canvas`);e.width=256,e.height=256,qd(e,this.pendingImg,this.cropZoom,this.cropOffsetX,this.cropOffsetY);let t=e.toDataURL(`image/jpeg`,.85);this.updateProfile({avatarImage:t})}catch{alert(`Could not process that image. Please try a smaller file.`)}finally{this.showAvatarCrop=!1,this.pendingAvatarDataUrl=null,this.pendingImg=null}}};N([s({type:Object})],Y.prototype,`profile`,void 0),N([a()],Y.prototype,`editingName`,void 0),N([a()],Y.prototype,`nameInput`,void 0),N([a()],Y.prototype,`showShareCard`,void 0),N([a()],Y.prototype,`shareUrl`,void 0),N([a()],Y.prototype,`shareIncludeAvatar`,void 0),N([a()],Y.prototype,`shareData`,void 0),N([a()],Y.prototype,`savingPng`,void 0),N([a()],Y.prototype,`activeSection`,void 0),N([a()],Y.prototype,`savedDocs`,void 0),N([a()],Y.prototype,`libraryPage`,void 0),N([a()],Y.prototype,`docUploadError`,void 0),N([a()],Y.prototype,`docUploadSuccess`,void 0),N([a()],Y.prototype,`isUploadingAvatar`,void 0),N([a()],Y.prototype,`showAvatarCrop`,void 0),N([a()],Y.prototype,`pendingAvatarDataUrl`,void 0),N([a()],Y.prototype,`cropZoom`,void 0),N([a()],Y.prototype,`cropOffsetX`,void 0),N([a()],Y.prototype,`cropOffsetY`,void 0),N([a()],Y.prototype,`sharePrivacyAcknowledged`,void 0),Y=N([i(`profile-page`)],Y);function qd(e,t,n,r,i){let a=e.width,o=e.getContext(`2d`);if(!o)return;let s=a/Math.min(t.width,t.height)*n,c=t.width*s,l=t.height*s,u=Math.max(0,(c-a)/2),d=Math.max(0,(l-a)/2),f=(a-c)/2-r*u,p=(a-l)/2-i*d;o.clearRect(0,0,a,a),o.drawImage(t,f,p,c,l)}var Jd=class extends n{constructor(...e){super(...e),this.text=``,this.generatedUrl=``,this.copied=!1}createRenderRoot(){return this}generate(){if(!this.text.trim())this.generatedUrl=``;else try{let e=new TextEncoder().encode(this.text.trim()),t=``;for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);let n=btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``),r=window.location.origin+window.location.pathname;this.generatedUrl=`${r}#/read/${n}`}catch{fn(`Failed to generate link.`,`error`)}}async copyUrl(){this.generatedUrl&&(await navigator.clipboard.writeText(this.generatedUrl),this.copied=!0,fn(`Link copied to clipboard!`,`success`),setTimeout(()=>{this.copied=!1},2e3))}render(){return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <speeedy-page-nav label="Speeedy for Bloggers" back-route="app"></speeedy-page-nav>

        <main class="flex-1 max-w-2xl mx-auto w-full px-6 py-12">
          <header class="mb-10">
            <h1 class="text-3xl font-light text-base-content mb-3">Share your content</h1>
            <p class="text-sm text-ui-muted font-light leading-relaxed">
              Give your readers a "One-Click Read" link. 
              They'll be taken straight to our RSVP reader with your text pre-loaded—no accounts, no uploads, zero friction.
            </p>
          </header>

          <div class="flex flex-col gap-8">
            <div class="form-control">
              <speeedy-textarea
                label="Text content to read"
                hint="Markdown or plain text"
                placeholder="Paste your blog post or article text here..."
                .value=${this.text}
                min-height="12rem"
                @change=${e=>{this.text=e.detail.value,this.generate()}}
              ></speeedy-textarea>
            </div>

            ${this.generatedUrl?c`
              <div class="p-6 rounded-2xl bg-base-200/50 border border-base-200 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center gap-2 text-primary">
                    ${M(It,`w-4 h-4`)}
                    <span class="text-xs font-semibold uppercase tracking-wider">Your share link</span>
                  </div>
                  <button 
                    class="btn btn-xs ${this.copied?`btn-success`:`btn-primary`} gap-1.5"
                    @click=${this.copyUrl}
                  >
                    ${this.copied?M(Tt,`w-3 h-3`):M(kt,`w-3 h-3`)}
                    ${this.copied?`Copied`:`Copy Link`}
                  </button>
                </div>
                
                <div class="bg-base-100 p-3 rounded-lg border border-base-300/40 text-[0.7rem] font-mono text-base-content break-all mb-4 select-all">
                  ${this.generatedUrl}
                </div>

                <div class="flex flex-wrap gap-2">
                  <a href=${this.generatedUrl} target="_blank" class="btn btn-ghost btn-xs gap-1.5 text-ui-muted hover:text-primary">
                    ${M(Mt,`w-3 h-3`)}
                    Test link
                  </a>
                </div>
              </div>
            `:``}

            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 pt-8 border-t border-base-200">
              <div class="flex flex-col gap-2">
                <h3 class="text-sm font-semibold text-base-content flex items-center gap-2">
                   Why use Speeedy?
                </h3>
                <ul class="text-xs text-ui-muted flex flex-col gap-2 font-light list-disc list-inside">
                  <li>Respects reader privacy (no cookies)</li>
                  <li>Ideal for long articles, essays, and newsletters</li>
                  <li>Works on any device (PWA)</li>
                  <li>Completely free & open access</li>
                </ul>
              </div>
              <div class="flex flex-col gap-2">
                <h3 class="text-sm font-semibold text-base-content">Markdown support</h3>
                <p class="text-xs text-ui-muted font-light leading-relaxed">
                  You can include basic Markdown formatting in your text. Speeedy will preserve the structure while reading. 
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    `}};N([a()],Jd.prototype,`text`,void 0),N([a()],Jd.prototype,`generatedUrl`,void 0),N([a()],Jd.prototype,`copied`,void 0),Jd=N([i(`promote-page`)],Jd);var Yd=class extends n{constructor(...e){super(...e),this.text=``,this.handleShow=e=>{this.text=e.detail.text;let t=e.detail.target.getBoundingClientRect(),n=window.innerWidth,r=window.innerHeight,i=n<768;if(this.classList.remove(`side-right`),i)n-t.right-12>=200?(this.style.left=`${t.right+8}px`,this.style.top=`${t.top+t.height/2}px`,this.style.transformOrigin=`left center`,this.style.transform=`translateY(-50%)`,this.classList.add(`side-right`)):(this.style.left=`${Math.min(t.left+t.width/2,n-100-12)}px`,this.style.top=`${Math.max(t.top-8,8)}px`,this.style.transformOrigin=`bottom center`,this.style.transform=`translate(-50%, -100%)`);else{let e=t.left+t.width/2;e=Math.max(108,Math.min(e,n-100-8));let r=Math.max(t.top-8,8);this.style.left=`${e}px`,this.style.top=`${r}px`,this.style.transformOrigin=`bottom center`,this.style.transform=`translate(-50%, -100%)`;let i=this.shadowRoot?.querySelector(`.arrow`);if(i){let n=t.left+t.width/2-e;i.style.left=`calc(50% + ${n}px - 4px)`}}requestAnimationFrame(()=>{let e=this.getBoundingClientRect();e.top<4&&(this.style.top=`${t.bottom+8}px`,this.style.transformOrigin=`top center`,this.style.transform=`translate(-50%, 0%)`),e.bottom>r-4&&(this.style.top=`${r-e.height-8}px`,this.style.transform=`translate(-50%, 0%)`)}),this.classList.add(`visible`)},this.handleHide=()=>{this.classList.remove(`visible`)}}static{this.styles=r`
    :host {
      display: block;
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.15s ease-out;
    }
    :host(.visible) {
      opacity: 1;
    }
    .tip-box {
      background: #1e1e1e;
      color: #fff;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 300;
      line-height: 1.5;
      max-width: 200px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      position: relative;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .arrow {
      position: absolute;
      width: 8px;
      height: 8px;
      background: #1e1e1e;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      border-right: 1px solid rgba(255,255,255,0.1);
      transform: rotate(45deg);
      bottom: -4px;
      left: calc(50% - 4px);
    }
    :host(.side-right) .arrow {
      left: -4px;
      bottom: auto;
      top: calc(50% - 4px);
      transform: rotate(135deg);
      border-bottom: 0;
      border-right: 0;
      border-top: 1px solid rgba(255,255,255,0.1);
      border-left: 1px solid rgba(255,255,255,0.1);
    }
  `}connectedCallback(){super.connectedCallback(),window.addEventListener(`speeedy:show-tooltip`,this.handleShow),window.addEventListener(`speeedy:hide-tooltip`,this.handleHide)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`speeedy:show-tooltip`,this.handleShow),window.removeEventListener(`speeedy:hide-tooltip`,this.handleHide)}render(){return c`
      <div class="tip-box">
        ${this.text}
        <div class="arrow"></div>
      </div>
    `}};N([a()],Yd.prototype,`text`,void 0),Yd=N([i(`global-tooltip`)],Yd);var Xd=class extends n{constructor(...e){super(...e),this.tip=``}createRenderRoot(){return this}showTip(e){let t=e.currentTarget;window.dispatchEvent(new CustomEvent(`speeedy:show-tooltip`,{detail:{text:this.tip,target:t}}))}hideTip(){window.dispatchEvent(new CustomEvent(`speeedy:hide-tooltip`))}render(){return c`
      <button
        type="button"
        aria-label="More information"
        class="btn btn-ghost btn-xs btn-circle text-base-content/30 hover:text-primary transition-colors"
        @mouseenter=${this.showTip}
        @mouseleave=${this.hideTip}
        @focus=${this.showTip}
        @blur=${this.hideTip}
      >
        ${M(Ft,`w-3 h-3`)}
      </button>
    `}};N([s({type:String})],Xd.prototype,`tip`,void 0),Xd=N([i(`speeedy-info-tip`)],Xd);var X=class extends n{constructor(...e){super(...e),this.label=``,this.min=0,this.max=100,this.step=1,this.value=0,this.unit=``,this.minLabel=``,this.maxLabel=``,this.color=`primary`,this.tip=``,this._uid=Math.random().toString(36).slice(2,9)}createRenderRoot(){return this}get rangeId(){return`speeedy-range-${this._uid}`}get displayValue(){return this.format?this.format(this.value):`${this.value}${this.unit}`}handleInput(e){let t=Number(e.target.value);this.value=t,this.dispatchEvent(new CustomEvent(`change`,{detail:{value:t},bubbles:!0,composed:!0}))}render(){let e=this.minLabel||`${this.min}${this.unit}`,t=this.maxLabel||`${this.max}${this.unit}`;return c`
      <div>
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-1.5">
            <label
              class="label-text text-xs uppercase tracking-widest text-ui-muted cursor-pointer"
              for=${this.rangeId}
            >${this.label}</label>
            ${this.tip?c`<speeedy-info-tip tip=${this.tip}></speeedy-info-tip>`:``}
          </div>
          <span class="font-mono text-sm font-medium text-base-content" aria-hidden="true">${this.displayValue}</span>
        </div>
        <input
          id=${this.rangeId}
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${String(this.value)}
          @input=${this.handleInput}
          class="range range-${this.color} range-xs w-full"
        />
        <div class="flex justify-between text-xs text-ui-muted-subtle mt-1">
          <span>${e}</span><span>${t}</span>
        </div>
      </div>
    `}};N([s({type:String})],X.prototype,`label`,void 0),N([s({type:Number})],X.prototype,`min`,void 0),N([s({type:Number})],X.prototype,`max`,void 0),N([s({type:Number})],X.prototype,`step`,void 0),N([s({type:Number})],X.prototype,`value`,void 0),N([s({type:String})],X.prototype,`unit`,void 0),N([s({type:String,attribute:`min-label`})],X.prototype,`minLabel`,void 0),N([s({type:String,attribute:`max-label`})],X.prototype,`maxLabel`,void 0),N([s({type:String})],X.prototype,`color`,void 0),N([s({attribute:!1})],X.prototype,`format`,void 0),N([s({type:String})],X.prototype,`tip`,void 0),X=N([i(`speeedy-range`)],X);var Zd=class extends n{constructor(...e){super(...e),this.label=``,this.checked=!1,this.hint=``,this.disabled=!1,this.tip=``}createRenderRoot(){return this}handleChange(e){e.stopPropagation();let t=e.target.checked;this.checked=t,u.playClick(),this.dispatchEvent(new CustomEvent(`change`,{detail:{value:t},bubbles:!0,composed:!0}))}render(){return c`
      <label class="flex items-start justify-between gap-2 cursor-pointer">
        <div class="min-w-0 pr-2">
          <div class="flex items-center gap-1.5">
            <span class="text-sm text-base-content">${this.label}</span>
            ${this.tip?c`<speeedy-info-tip tip=${this.tip}></speeedy-info-tip>`:``}
          </div>
          ${this.hint?c`<p class="text-xs text-ui-muted-subtle">${this.hint}</p>`:``}
        </div>
        <input
          type="checkbox"
          class="toggle toggle-primary toggle-sm mt-0.5 shrink-0"
          .checked=${this.checked}
          ?disabled=${this.disabled}
          @change=${this.handleChange}
        />
      </label>
    `}};N([s({type:String})],Zd.prototype,`label`,void 0),N([s({type:Boolean})],Zd.prototype,`checked`,void 0),N([s({type:String})],Zd.prototype,`hint`,void 0),N([s({type:Boolean})],Zd.prototype,`disabled`,void 0),N([s({type:String})],Zd.prototype,`tip`,void 0),Zd=N([i(`speeedy-toggle`)],Zd);var Z={sentencePause:`Extra duration after periods, question marks, and exclamation points.`,paragraphPause:`Extra delay when a new paragraph begins.`,letterSpacing:`Adjust the horizontal space between characters.`,pivotOffset:`Nudges the focus point left or right if you prefer eye-fixation off-center.`,speedRamp:`Slowly accelerates the speed at the start of a session so your brain can adjust.`,bionicMode:`Bold the first few letters of each word to guide the eye.`,smartSpeed:`Varies the duration of each word based on its character length (longer words dwell longer).`,peripheralContext:`Shows a ghost of the previous and next words to help stay oriented.`,orpGuides:`Small markers above and below the focus point to help lock your gaze.`,colorizeQuotes:`Apply a distinct color to words inside double quotes (dialogue).`,colorizeParens:`Apply a distinct color to words inside parentheses or square brackets (asides).`,irlenMode:`Color overlays to reduce visual stress and improve focus (Irlen Syndrome).`,dyslexiaMode:`Uses OpenDyslexic, a font designed to improve readability for neurodivergent readers.`,contextPauseOnClose:`Slight extra pause after closing ) or ] to help process the phrase.`,commaAsPause:`Treat commas with the same weighted pause as full sentence ends.`,countdown:`Show a 3-2-1 timer before the text starts flowing.`,clickSound:`Soft procedural clicks synchronized with word flashes for rhythmic focus.`,fontWeight:`Heavier weight makes text easier to track. Many dyslexic readers prefer medium-to-bold weights.`,irlenOpacity:`Adjust how strong the color tint is.`},Qd=[`JetBrains Mono`,`Fira Mono`,`Source Code Pro`,`Inconsolata`,`IBM Plex Mono`],$d=class extends n{createRenderRoot(){return this}emit(e){this.dispatchEvent(new CustomEvent(`settings-change`,{detail:{...this.settings,...e},bubbles:!0,composed:!0}))}render(){let e=this.settings,t=e.theme??`system`,n=t===`system`?bt(t):t,r=[`light`,`dark`],i={light:`☀️ Light`,dark:`🌙 Dark`};return c`
      <div class="flex flex-col gap-0 p-4 md:px-5 overflow-x-hidden">

        <!-- Theme -->
        <section class="pb-6">
          <span class="text-xs uppercase tracking-widest text-ui-muted block mb-2">Theme</span>
          <speeedy-segmented
            group-label="Theme"
            .options=${r.map(e=>({value:e,label:i[e]}))}
            .value=${n}
            @change=${e=>{k(`theme-changed`,{theme:e.detail.value}),this.emit({theme:e.detail.value})}}
          ></speeedy-segmented>
        </section>

        <!-- Speed -->
        <section class="pb-6">
          <speeedy-range
            label="Speed"
            min="50" max="1600" step="25"
            .value=${e.wpm}
            unit=" WPM"
            min-label="50"
            max-label="1600"
            @change=${e=>this.emit({wpm:e.detail.value})}
          ></speeedy-range>
        </section>

        <!-- Font Size -->
        <section class="pb-6">
          <speeedy-range
            label="Font size"
            min="16" max="256" step="4"
            .value=${e.fontSize}
            unit="px"
            @change=${e=>this.emit({fontSize:e.detail.value})}
          ></speeedy-range>
        </section>

        <!-- Letter Spacing -->
        <section class="pb-6">
          <speeedy-range
            label="Letter spacing"
            min="0" max="0.5" step="0.01"
            .value=${e.letterSpacing}
            .format=${e=>`${e.toFixed(2)}em`}
            min-label="0em"
            max-label="0.5em"
            tip=${Z.letterSpacing}
            @change=${e=>this.emit({letterSpacing:e.detail.value})}
          ></speeedy-range>
        </section>

        <!-- Pivot Position -->
        <section class="pb-6">
          <speeedy-range
            label="Pivot offset"
            min="-30" max="30" step="1"
            .value=${e.pivotOffset??0}
            .format=${e=>e===0?`Centre`:e>0?`+${e}%`:`${e}%`}
            min-label="-30%"
            max-label="+30%"
            tip=${Z.pivotOffset}
            @change=${e=>this.emit({pivotOffset:e.detail.value})}
          ></speeedy-range>
        </section>

        <!-- Words per flash -->
        <section class="pb-6">
          <span class="text-xs uppercase tracking-widest text-ui-muted block mb-2">Words per flash</span>
          <speeedy-segmented
            group-label="Words per flash"
            .options=${[1,2,3,4,5].map(e=>({value:e,label:e===1?`1 word`:`${e} words`}))}
            .value=${e.chunkSize}
            tip="Number of words displayed in each flash. More words = faster reading but may reduce comprehension."
            @change=${e=>this.emit({chunkSize:e.detail.value})}
          ></speeedy-segmented>
        </section>

        <!-- Advanced timing -->
        <section class="border-t border-base-200 pt-6 pb-2" aria-labelledby="settings-advanced-heading">
          <h2 id="settings-advanced-heading" class="text-xs uppercase tracking-widest text-ui-muted font-medium mb-4">
            Advanced timing
          </h2>
          <div class="flex flex-col gap-5">
            <speeedy-range
              label="Sentence pause"
              min="1" max="10" step="0.5"
              .value=${e.sentencePauseMultiplier}
              unit="×"
              min-label="1×"
              max-label="10×"
              tip=${Z.sentencePause}
              @change=${e=>this.emit({sentencePauseMultiplier:e.detail.value})}
            ></speeedy-range>
            <speeedy-range
              label="Paragraph pause"
              hint="Extra dwell at paragraph start"
              min="1" max="3" step="0.1"
              .value=${e.paragraphPauseMultiplier??1}
              .format=${e=>`${e.toFixed(1)}×`}
              min-label="1×"
              max-label="3×"
              tip=${Z.paragraphPause}
              @change=${e=>this.emit({paragraphPauseMultiplier:e.detail.value})}
            ></speeedy-range>
            <div class="flex flex-col gap-3">
              <speeedy-toggle
                label="Speed ramp"
                hint="Accelerate gradually to target"
                ?checked=${e.speedRampEnabled}
                tip=${Z.speedRamp}
                @change=${e=>this.emit({speedRampEnabled:e.detail.value})}
              ></speeedy-toggle>
              ${e.speedRampEnabled?c`
                <speeedy-range
                  label="Target WPM"
                  min="50" max="1600" step="25"
                  .value=${e.speedRampTarget}
                  unit=" WPM"
                  color="secondary"
                  min-label="50"
                  max-label="1600"
                  @change=${e=>this.emit({speedRampTarget:e.detail.value})}
                ></speeedy-range>
              `:``}
            </div>
          </div>
        </section>

        <!-- Accessibility & visuals -->
        <section class="border-t border-base-200 pt-6 pb-2" aria-labelledby="settings-a11y-heading">
          <h2 id="settings-a11y-heading" class="text-xs uppercase tracking-widest text-ui-muted font-medium mb-4">
            Accessibility & visuals
          </h2>
          <div class="flex flex-col gap-6">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs uppercase tracking-widest text-ui-muted">Reading font</span>
                ${e.dyslexiaMode?c`<span class="text-[10px] bg-warning text-warning-content px-1.5 py-0.5 rounded font-medium uppercase shrink-0">Dyslexic active</span>`:``}
              </div>
              <div class="rounded-xl border border-base-200 bg-base-200/20 p-1.5 flex flex-col gap-0.5 ${e.dyslexiaMode?`opacity-40 pointer-events-none grayscale`:``}">
                ${Qd.map(t=>c`
                  <button
                    type="button"
                    class="btn btn-sm justify-start min-h-10 rounded-lg ${e.fontFamily===t?`bg-base-100 shadow-sm font-semibold border border-primary/40`:`btn-ghost border border-transparent`}"
                    style="font-family: '${t}', monospace;"
                    @click=${()=>this.emit({fontFamily:t})}
                    ?disabled=${e.dyslexiaMode}
                    aria-pressed="${e.fontFamily===t}"
                  >${t}</button>
                `)}
              </div>
            </div>
            <speeedy-range
              label="Font weight"
              min="300" max="800" step="100"
              .value=${e.fontWeight??400}
              .format=${e=>({300:`Light`,400:`Regular`,500:`Medium`,600:`Semi-bold`,700:`Bold`,800:`Extra-bold`})[e]??String(e)}
              min-label="Light"
              max-label="Extra-bold"
              tip=${Z.fontWeight}
              @change=${e=>this.emit({fontWeight:e.detail.value})}
            ></speeedy-range>
            <div class="flex flex-col gap-3">
              <span class="text-xs uppercase tracking-widest text-ui-muted">Visual highlights</span>
              <div class="rounded-xl border border-base-200/80 bg-base-100/40 p-3 flex flex-col gap-3">
                <div class="flex items-center justify-between gap-3">
                  <span class="text-sm text-base-content">Pivot (ORP)</span>
                  <input
                    type="color" .value=${e.highlightColor}
                    aria-label="ORP pivot highlight color"
                    @input=${e=>this.emit({highlightColor:e.target.value})}
                    class="w-9 h-9 rounded-lg shrink-0 cursor-pointer border border-base-300 bg-transparent"
                  />
                </div>
                <div class="flex flex-col gap-2">
                  <speeedy-toggle
                    label="Colorize dialogue"
                    ?checked=${e.colorizeQuotes??!1}
                    tip=${Z.colorizeQuotes}
                    @change=${e=>this.emit({colorizeQuotes:e.detail.value})}
                  ></speeedy-toggle>
                  ${e.colorizeQuotes?c`
                    <div class="flex items-center justify-between gap-3 pl-0.5">
                      <span class="text-xs text-ui-muted-subtle">Quote color</span>
                      <input
                        type="color" .value=${e.quoteHighlightColor}
                        aria-label="Dialogue quote highlight color"
                        @input=${e=>this.emit({quoteHighlightColor:e.target.value})}
                        class="w-9 h-9 rounded-lg shrink-0 cursor-pointer border border-base-300 bg-transparent"
                      />
                    </div>
                  `:``}
                </div>
                <div class="flex flex-col gap-2">
                  <speeedy-toggle
                    label="Colorize asides ( ) [ ]"
                    ?checked=${e.colorizeParens??!1}
                    tip=${Z.colorizeParens}
                    @change=${e=>this.emit({colorizeParens:e.detail.value})}
                  ></speeedy-toggle>
                  ${e.colorizeParens?c`
                    <div class="flex items-center justify-between gap-3 pl-0.5">
                      <span class="text-xs text-ui-muted-subtle">Aside color</span>
                      <input
                        type="color" .value=${e.parenHighlightColor}
                        aria-label="Parentheses and brackets highlight color"
                        @input=${e=>this.emit({parenHighlightColor:e.target.value})}
                        class="w-9 h-9 rounded-lg shrink-0 cursor-pointer border border-base-300 bg-transparent"
                      />
                    </div>
                  `:``}
                </div>
              </div>
            </div>
            <div class="flex flex-col gap-4">
              <speeedy-toggle
                label="Dyslexia-friendly font"
                ?checked=${e.dyslexiaMode}
                tip=${Z.dyslexiaMode}
                @change=${e=>{k(`dyslexia-toggled`,{enabled:e.detail.value}),this.emit({dyslexiaMode:e.detail.value})}}
              ></speeedy-toggle>
              <div>
                <span class="text-sm text-base-content block mb-2">Irlen overlay tint</span>
                <speeedy-segmented
                  .options=${[`none`,`peach`,`mint`,`parchment`].map(e=>({value:e,label:e===`none`?`Off`:e.charAt(0).toUpperCase()+e.slice(1),style:e===`none`?``:{peach:`background: #ffcc99; color: #4d2600;`,mint:`background: #ccffdd; color: #004d1a;`,parchment:`background: #f4ead5; color: #5c4d33;`}[e]}))}
                  .value=${e.irlenMode??`none`}
                  @change=${e=>this.emit({irlenMode:e.detail.value})}
                ></speeedy-segmented>
                ${e.irlenMode&&e.irlenMode!==`none`?c`
                  <div class="mt-3">
                    <speeedy-range
                      label="Overlay intensity"
                      min="0.05" max="0.5" step="0.01"
                      .value=${e.irlenOpacity??.18}
                      .format=${e=>`${Math.round(e*100)}%`}
                      min-label="5%"
                      max-label="50%"
                      tip=${Z.irlenOpacity}
                      @change=${e=>this.emit({irlenOpacity:e.detail.value})}
                    ></speeedy-range>
                  </div>
                `:``}
              </div>
            </div>
            <div class="flex flex-col gap-4 pt-2 border-t border-base-200/60">
              <span class="text-xs uppercase tracking-widest text-ui-muted">Pause &amp; anchor</span>
              <div>
                <span class="text-sm text-base-content block mb-2">Pause view mode</span>
                <speeedy-segmented
                  .options=${[`focus`,`context`,`fulltext`].map(e=>({value:e,label:e.charAt(0).toUpperCase()+e.slice(1)}))}
                  .value=${e.pauseView??`focus`}
                  @change=${e=>this.emit({pauseView:e.detail.value})}
                ></speeedy-segmented>
              </div>
              <div>
                <span class="text-sm text-base-content block mb-2">Bionic anchor position</span>
                <speeedy-segmented
                  .options=${[`early`,`balanced`,`late`].map(e=>({value:e,label:e.charAt(0).toUpperCase()+e.slice(1)}))}
                  .value=${e.bionicFocusPosition??`balanced`}
                  @change=${e=>this.emit({bionicFocusPosition:e.detail.value})}
                ></speeedy-segmented>
              </div>
            </div>
          </div>
        </section>

        <!-- Reading features -->
        <section class="border-t border-base-200 pt-6 pb-2">
          <h2 class="text-xs uppercase tracking-widest text-ui-muted font-medium mb-4">Reading features</h2>
          <div class="flex flex-col gap-3">
            <speeedy-toggle
              label="Show progress bar"
              ?checked=${e.showProgress}
              @change=${e=>this.emit({showProgress:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Focus mode (immersion)"
              ?checked=${e.focusModeEnabled??!1}
              tip="While playing, hide the header, progress bar, bottom controls, and settings so only words show. Tap the reading area or Space to pause and bring controls back. Toggle anytime with F."
              @change=${e=>this.emit({focusModeEnabled:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="ORP guide marks"
              ?checked=${e.showOrpGuides}
              tip=${Z.orpGuides}
              @change=${e=>this.emit({showOrpGuides:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Hide trailing punctuation"
              ?checked=${e.hidePunctuationInDisplay??!1}
              @change=${e=>this.emit({hidePunctuationInDisplay:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Remove citations"
              ?checked=${e.removeCitations??!1}
              tip="Strip inline citations like [1], [1-3], and (Smith et al., 2020) for distraction-free academic reading."
              @change=${e=>this.emit({removeCitations:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Ticker mode"
              ?checked=${e.tickerMode??!1}
              tip="Instead of flashing one word at a time, text scrolls horizontally at your configured WPM. Speed, pause, and seek all work as normal."
              @change=${e=>this.emit({tickerMode:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Smart speed logic"
              ?checked=${e.smartSpeed}
              tip=${Z.smartSpeed}
              @change=${e=>this.emit({smartSpeed:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Bionic reading fixations"
              ?checked=${e.bionicMode}
              tip=${Z.bionicMode}
              @change=${e=>{k(`bionic-toggled`,{enabled:e.detail.value}),this.emit({bionicMode:e.detail.value})}}
            ></speeedy-toggle>

            <div class="flex flex-col gap-2">
              <speeedy-toggle
                label="Peripheral context"
                ?checked=${e.peripheralContext}
                tip=${Z.peripheralContext}
                @change=${e=>this.emit({peripheralContext:e.detail.value})}
              ></speeedy-toggle>
              ${e.peripheralContext?c`
                <div class="pl-1 mt-1">
                  <speeedy-range
                    label="Density (words each side)"
                    min="1" max="3" step="1"
                    .value=${e.peripheralContextCount??1}
                    min-label="1"
                    max-label="3"
                    @change=${e=>this.emit({peripheralContextCount:e.detail.value})}
                  ></speeedy-range>
                </div>
              `:``}
            </div>
          </div>
        </section>

        <!-- Audio -->
        <section class="border-t border-base-200 pt-6 pb-2">
          <h2 class="text-xs uppercase tracking-widest text-ui-muted font-medium mb-4">Audio &amp; focus</h2>
          <div class="flex flex-col gap-5">
            <!-- Clicks -->
            <div class="flex flex-col gap-3">
              <speeedy-toggle
                label="Tactile word clicks"
                ?checked=${e.clickSoundEnabled??!1}
                tip=${Z.clickSound}
                @change=${e=>this.emit({clickSoundEnabled:e.detail.value})}
              ></speeedy-toggle>
              ${e.clickSoundEnabled?c`
                <div class="pl-1">
                  <speeedy-range
                    label="Click pitch factor"
                    min="0.1" max="3.0" step="0.1"
                    .value=${e.clickSoundPitch??1}
                    .format=${e=>`${e.toFixed(1)}x`}
                    min-label="0.1x"
                    max-label="3.0x"
                    @change=${e=>this.emit({clickSoundPitch:e.detail.value})}
                  ></speeedy-range>
                </div>
              `:``}
            </div>
            <!-- Ambient -->
            <div class="flex flex-col gap-3">
              <div>
                <span class="text-sm text-base-content block mb-2">Ambient focus noise</span>
                <speeedy-segmented
                  .options=${[`none`,`white`,`pink`,`brown`].map(e=>({value:e,label:e===`none`?`Off`:e.charAt(0).toUpperCase()+e.slice(1),style:e===`none`?``:{white:`background: #f8fafc; color: #0f172a;`,pink:`background: #fce7f3; color: #831843;`,brown:`background: #78350f; color: #fef3c7;`}[e]}))}
                  .value=${e.ambientNoise??`none`}
                  @change=${e=>{e.detail.value!==`none`&&k(`ambient-noise-changed`,{type:e.detail.value}),this.emit({ambientNoise:e.detail.value})}}
                ></speeedy-segmented>
              </div>
              ${e.ambientNoise&&e.ambientNoise!==`none`?c`
                <div class="pl-1">
                  <speeedy-range
                    label="Noise volume"
                    min="0" max="1" step="0.05"
                    .value=${e.ambientVolume??.5}
                    .format=${e=>`${Math.round(e*100)}%`}
                    min-label="0%"
                    max-label="100%"
                    @change=${e=>this.emit({ambientVolume:e.detail.value})}
                  ></speeedy-range>
                </div>
              `:``}
            </div>
          </div>
        </section>

        <!-- Engine logic -->
        <section class="border-t border-base-200 pt-6 pb-4">
          <h2 class="text-xs uppercase tracking-widest text-ui-muted font-medium mb-4">Engine logic</h2>
          <div class="flex flex-col gap-4">
            <speeedy-toggle
              label="Start countdown (3s)"
              ?checked=${e.countdownEnabled??!1}
              tip=${Z.countdown}
              @change=${e=>this.emit({countdownEnabled:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Comma pause beacon"
              ?checked=${e.commaAsPause??!1}
              tip=${Z.commaAsPause}
              @change=${e=>this.emit({commaAsPause:e.detail.value})}
            ></speeedy-toggle>
            <speeedy-toggle
              label="Aside closing pause"
              ?checked=${e.contextPauseOnClose??!0}
              tip=${Z.contextPauseOnClose}
              @change=${e=>this.emit({contextPauseOnClose:e.detail.value})}
            ></speeedy-toggle>
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="text-sm text-base-content">Rewind skip amount</span>
                <span class="font-mono text-sm font-medium">${e.rewindStep??5}w</span>
              </div>
              <div class="flex items-center gap-1.5">
                ${[1,3,5].map(t=>c`
                  <button
                    class="btn btn-xs flex-1 ${(e.rewindStep??5)===t?`btn-primary`:`btn-ghost border border-base-300`}"
                    @click=${()=>this.emit({rewindStep:t})}
                  >${t}</button>
                `)}
                <div class="flex-1 min-w-12 relative">
                  <input
                    type="number" min="1" max="100"
                    .value=${String([1,3,5].includes(e.rewindStep??5)?``:e.rewindStep)}
                    placeholder=${[1,3,5].includes(e.rewindStep??5)?`...`:``}
                    @input=${e=>{let t=Number(e.target.value);t>0&&this.emit({rewindStep:t})}}
                    class="input input-xs input-bordered w-full pr-4 text-center font-mono"
                  />
                  <span class="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] opacity-30 pointer-events-none">w</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="h-2"></div>
      </div>
    `}};N([s({type:Object})],$d.prototype,`settings`,void 0),$d=N([i(`settings-panel`)],$d);var ef=`speeedy:pomodoro-state`,Q=class extends n{constructor(...e){super(...e),this.playing=!0,this.settings={},this.pomodoroActive=!1,this.phase=`reading`,this.secondsLeft=0,this.completedSessions=0,this.showConfig=!1,this.showBreakOverlay=!1,this.eyeRestVisible=!1,this.timerId=null,this.eyeRestFiredThisPhase=!1,this.breakOverlayTimer=null,this.resumeCountdownTimer=null}createRenderRoot(){return this}get readMinutes(){return this.settings.pomodoroReadMinutes??25}get breakMinutes(){return this.settings.pomodoroBreakMinutes??5}get longBreakMinutes(){return this.settings.pomodoroLongBreakMinutes??20}get sessionsBeforeLongBreak(){return this.settings.pomodoroSessionsBeforeLongBreak??4}connectedCallback(){super.connectedCallback(),this.restoreState()}disconnectedCallback(){super.disconnectedCallback(),this.stopInterval(),this.saveState(),this.breakOverlayTimer&&clearTimeout(this.breakOverlayTimer),this.resumeCountdownTimer&&clearTimeout(this.resumeCountdownTimer)}updated(e){e.has(`playing`)&&this.pomodoroActive&&(this.playing?this.startInterval():this.stopInterval())}saveState(){if(!this.pomodoroActive){sessionStorage.removeItem(ef);return}let e={phase:this.phase,secondsLeft:this.secondsLeft,pomodoroActive:this.pomodoroActive,completedSessions:this.completedSessions};sessionStorage.setItem(ef,JSON.stringify(e))}restoreState(){try{let e=sessionStorage.getItem(ef);if(!e)return;let t=JSON.parse(e);if(!t.pomodoroActive||t.secondsLeft<=0)return;this.pomodoroActive=!0,this.phase=t.phase,this.secondsLeft=t.secondsLeft,this.completedSessions=t.completedSessions??0,this.playing&&this.startInterval()}catch{}}startInterval(){this.timerId||=setInterval(()=>this.tick(),1e3)}stopInterval(){this.timerId&&=(clearInterval(this.timerId),null)}startTimer(){this.phase=`reading`,this.secondsLeft=this.readMinutes*60,this.completedSessions=0,this.eyeRestFiredThisPhase=!1,this.pomodoroActive=!0,this.showBreakOverlay=!1,this.playing&&this.startInterval(),this.saveState(),k(`pomodoro-started`,{focus_minutes:this.readMinutes,break_minutes:this.breakMinutes})}stopTimer(){this.stopInterval(),this.pomodoroActive=!1,this.showBreakOverlay=!1,this.eyeRestVisible=!1,this.completedSessions=0,sessionStorage.removeItem(ef)}skipBreak(){this.showBreakOverlay=!1,this.breakOverlayTimer&&clearTimeout(this.breakOverlayTimer),this.resumeCountdownTimer&&clearTimeout(this.resumeCountdownTimer),this.phase=`reading`,this.secondsLeft=this.readMinutes*60,this.eyeRestFiredThisPhase=!1,this.saveState(),this.dispatchEvent(new CustomEvent(`pomodoro-resume`,{bubbles:!0,composed:!0}))}extendBreak(){this.secondsLeft+=300,this.saveState()}tick(){this.secondsLeft=Math.max(0,this.secondsLeft-1),this.phase===`reading`&&!this.eyeRestFiredThisPhase&&this.readMinutes*60-this.secondsLeft>=1200&&this.readMinutes>=20&&(this.eyeRestFiredThisPhase=!0,this.eyeRestVisible=!0,setTimeout(()=>{this.eyeRestVisible=!1},8e3)),this.secondsLeft<=0&&this.onPhaseEnd(),this.secondsLeft%10==0&&this.saveState()}onPhaseEnd(){if(this.stopInterval(),this.phase===`reading`){this.completedSessions++;let e=this.completedSessions%this.sessionsBeforeLongBreak===0;this.phase=e?`longbreak`:`break`,this.secondsLeft=e?this.longBreakMinutes*60:this.breakMinutes*60,this.eyeRestFiredThisPhase=!1,u.playChime(e?`longbreak`:`break`),this.showBreakOverlay=!0,this.dispatchEvent(new CustomEvent(`pomodoro-break-start`,{bubbles:!0,composed:!0})),this.playing&&this.startInterval()}else this.showBreakOverlay=!1,this.phase=`reading`,this.secondsLeft=this.readMinutes*60,this.eyeRestFiredThisPhase=!1,u.playChime(`focus`),this.saveState(),this.dispatchEvent(new CustomEvent(`pomodoro-resume`,{bubbles:!0,composed:!0})),this.playing&&this.startInterval();this.saveState()}formatTime(e){let t=Math.floor(Math.abs(e)/60),n=Math.abs(e)%60;return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`}renderRing(e,t){let n=2*Math.PI*8,r=e/100*n;return c`
			<svg width="22" height="22" viewBox="0 0 22 22" class="shrink-0" aria-hidden="true">
				<circle cx="11" cy="11" r="${8}" fill="none" stroke="currentColor" stroke-width="2" class="opacity-15"/>
				<circle cx="11" cy="11" r="${8}" fill="none" stroke="${t}" stroke-width="2"
					stroke-dasharray="${r} ${n}"
					stroke-dashoffset="${n/4}"
					stroke-linecap="round"
					style="transition: stroke-dasharray 1s linear;"
				/>
			</svg>
		`}render(){let e=this.phase===`reading`?this.readMinutes*60:this.phase===`longbreak`?this.longBreakMinutes*60:this.breakMinutes*60,t=e>0?(e-this.secondsLeft)/e*100:0,n=this.phase===`break`||this.phase===`longbreak`,r=n?`oklch(var(--su))`:`oklch(var(--p))`,i=this.phase===`longbreak`?`Long break`:n?`Break`:`Focus`;return c`
			<div class="flex items-center gap-2">

				${this.pomodoroActive?c`
					<!-- Active timer: ring + time + label + stop -->
					<div class="flex items-center gap-1.5 select-none">
						${this.renderRing(t,r)}
						<div class="flex flex-col leading-none">
							<span class="font-mono text-xs font-medium tabular-nums" style="color: ${r}">
								${this.formatTime(this.secondsLeft)}
							</span>
							<span class="text-[9px] text-base-content/40 uppercase tracking-wide">${i}</span>
						</div>
						${this.completedSessions>0?c`<span class="text-[10px] text-base-content/35 font-mono tabular-nums">${this.completedSessions}/${this.sessionsBeforeLongBreak}</span>`:``}
						<button
							class="btn btn-ghost btn-xs px-1 min-h-0 h-6 text-base-content/30 hover:text-error transition-colors"
							@click=${this.stopTimer}
							title="Stop timer"
							aria-label="Stop Pomodoro timer"
						>
							<svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/>
							</svg>
						</button>
					</div>
				`:c`
					<!-- Inactive: subtle timer button -->
					<button
						class="btn btn-ghost btn-xs gap-1.5 text-base-content/35 hover:text-base-content/60 transition-colors"
						@click=${()=>{this.showConfig=!0}}
						title="Start Pomodoro timer"
						aria-label="Open Pomodoro timer settings"
					>
						<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
								d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
						</svg>
						<span class="hidden sm:inline text-xs">Timer</span>
					</button>
				`}
			</div>

			<!-- Config dialog using speeedy-dialog -->
			<speeedy-dialog
				?open=${this.showConfig}
				@speeedy-dialog-close=${()=>{this.showConfig=!1}}
			>
				<div class="bg-base-100 rounded-2xl shadow-2xl border border-base-200/60 w-80 overflow-hidden">
					<!-- Header -->
					<div class="flex items-center justify-between px-5 py-4 border-b border-base-200/60">
						<div class="flex items-center gap-2.5">
							<div class="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
								<svg class="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
								</svg>
							</div>
							<h3 class="font-semibold text-sm text-base-content">Pomodoro Timer</h3>
						</div>
						<button
							class="btn btn-ghost btn-xs btn-circle text-base-content/40 hover:text-base-content"
							@click=${()=>{this.showConfig=!1}}
							aria-label="Close"
						>
							<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
							</svg>
						</button>
					</div>

					<!-- Body -->
					<div class="px-5 py-4 flex flex-col gap-4">
						<!-- Timer grid -->
						<div class="grid grid-cols-2 gap-3">
							<label class="flex flex-col gap-1.5">
								<span class="text-xs font-medium text-base-content/50 uppercase tracking-wide">Focus</span>
								<div class="relative">
									<input
										type="number" min="5" max="120"
										class="input input-bordered input-sm w-full text-center font-mono pr-8"
										.value=${String(this.readMinutes)}
										@change=${e=>{let t=Math.max(5,Math.min(120,Number(e.target.value)));this.dispatchEvent(new CustomEvent(`settings-change`,{detail:{pomodoroReadMinutes:t},bubbles:!0,composed:!0}))}}
									/>
									<span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-base-content/30 pointer-events-none font-mono">min</span>
								</div>
							</label>
							<label class="flex flex-col gap-1.5">
								<span class="text-xs font-medium text-base-content/50 uppercase tracking-wide">Break</span>
								<div class="relative">
									<input
										type="number" min="1" max="60"
										class="input input-bordered input-sm w-full text-center font-mono pr-8"
										.value=${String(this.breakMinutes)}
										@change=${e=>{let t=Math.max(1,Math.min(60,Number(e.target.value)));this.dispatchEvent(new CustomEvent(`settings-change`,{detail:{pomodoroBreakMinutes:t},bubbles:!0,composed:!0}))}}
									/>
									<span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-base-content/30 pointer-events-none font-mono">min</span>
								</div>
							</label>
							<label class="flex flex-col gap-1.5">
								<span class="text-xs font-medium text-base-content/50 uppercase tracking-wide">Long break</span>
								<div class="relative">
									<input
										type="number" min="5" max="60"
										class="input input-bordered input-sm w-full text-center font-mono pr-8"
										.value=${String(this.longBreakMinutes)}
										@change=${e=>{let t=Math.max(5,Math.min(60,Number(e.target.value)));this.dispatchEvent(new CustomEvent(`settings-change`,{detail:{pomodoroLongBreakMinutes:t},bubbles:!0,composed:!0}))}}
									/>
									<span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-base-content/30 pointer-events-none font-mono">min</span>
								</div>
							</label>
							<label class="flex flex-col gap-1.5">
								<span class="text-xs font-medium text-base-content/50 uppercase tracking-wide">Sessions</span>
								<div class="relative">
									<input
										type="number" min="2" max="8"
										class="input input-bordered input-sm w-full text-center font-mono pr-8"
										.value=${String(this.sessionsBeforeLongBreak)}
										@change=${e=>{let t=Math.max(2,Math.min(8,Number(e.target.value)));this.dispatchEvent(new CustomEvent(`settings-change`,{detail:{pomodoroSessionsBeforeLongBreak:t},bubbles:!0,composed:!0}))}}
									/>
									<span class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-base-content/30 pointer-events-none font-mono">×LB</span>
								</div>
							</label>
						</div>

						${this.readMinutes<20?c`
							<p class="text-xs text-base-content/40 leading-relaxed bg-base-200/50 rounded-lg px-3 py-2">
								Set focus to 20+ min to enable the 20-20-20 eye rest reminder.
							</p>
						`:``}

						<!-- Actions -->
						<div class="flex gap-2 pt-1">
							<button
								class="btn btn-ghost btn-sm flex-1"
								@click=${()=>{this.showConfig=!1}}
							>Cancel</button>
							<button
								class="btn btn-primary btn-sm flex-1"
								@click=${()=>{this.showConfig=!1,this.startTimer()}}
							>
								<svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
								</svg>
								Start
							</button>
						</div>
					</div>
				</div>
			</speeedy-dialog>

			<!-- Break overlay — shown when a break starts -->
			${this.showBreakOverlay?c`
				<div class="fixed inset-0 z-40 flex items-center justify-center bg-base-100/95 backdrop-blur-sm">
					<div class="flex flex-col items-center gap-6 max-w-sm text-center px-6">
						<div class="text-6xl">${this.phase===`longbreak`?`🌿`:`☕`}</div>
						<div>
							<h2 class="text-2xl font-bold text-base-content mb-1">
								${this.phase===`longbreak`?`Long Break!`:`Break Time!`}
							</h2>
							<p class="text-base-content/60 text-sm">
								${this.phase===`longbreak`?`Session ${this.completedSessions} done. Take ${this.longBreakMinutes} minutes to fully recharge.`:`Great focus session! Rest for ${this.breakMinutes} minutes.`}
							</p>
						</div>

						<!-- Break countdown ring -->
						<div class="relative flex items-center justify-center">
							<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
								<circle cx="48" cy="48" r="40" fill="none" stroke="currentColor" stroke-width="4" class="opacity-10"/>
								${(()=>{let e=(this.phase===`longbreak`?this.longBreakMinutes:this.breakMinutes)*60,t=2*Math.PI*40,n=(e-this.secondsLeft)/e*t;return c`
										<circle cx="48" cy="48" r="40" fill="none"
											stroke="oklch(var(--su))" stroke-width="4"
											stroke-dasharray="${n} ${t}"
											stroke-dashoffset="${t/4}"
											stroke-linecap="round"
											style="transition: stroke-dasharray 1s linear;"
										/>
									`})()}
							</svg>
							<div class="absolute flex flex-col items-center">
								<span class="font-mono text-2xl font-bold text-base-content">${this.formatTime(this.secondsLeft)}</span>
								<span class="text-xs text-base-content/40 uppercase tracking-wide">remaining</span>
							</div>
						</div>

						<div class="flex gap-3">
							<button
								class="btn btn-ghost btn-sm"
								@click=${this.extendBreak}
								title="Add 5 more minutes"
							>+5 min</button>
							<button
								class="btn btn-primary btn-sm"
								@click=${this.skipBreak}
							>Skip Break</button>
						</div>

						${this.completedSessions>0?c`
							<div class="flex gap-1 items-center">
								${Array.from({length:this.sessionsBeforeLongBreak},(e,t)=>c`
									<div class="w-2.5 h-2.5 rounded-full ${t<this.completedSessions%this.sessionsBeforeLongBreak||this.completedSessions%this.sessionsBeforeLongBreak===0&&t<this.sessionsBeforeLongBreak?`bg-primary`:`bg-base-300`}"></div>
								`)}
							</div>
							<p class="text-xs text-base-content/40 -mt-3">
								${this.completedSessions} session${this.completedSessions===1?``:`s`} completed
							</p>
						`:``}
					</div>
				</div>
			`:``}

			<!-- 20-20-20 eye rest toast -->
			${this.eyeRestVisible?c`
				<div class="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
					<div class="alert shadow-lg max-w-xs border border-base-200 bg-base-100/95 backdrop-blur-sm">
						<span class="text-lg">👁</span>
						<div>
							<div class="font-medium text-sm">Eye Rest Reminder</div>
							<div class="text-xs text-base-content/60">Look 20 feet away for 20 seconds.</div>
						</div>
					</div>
				</div>
			`:``}
		`}};N([s({type:Boolean})],Q.prototype,`playing`,void 0),N([s({type:Object})],Q.prototype,`settings`,void 0),N([a()],Q.prototype,`pomodoroActive`,void 0),N([a()],Q.prototype,`phase`,void 0),N([a()],Q.prototype,`secondsLeft`,void 0),N([a()],Q.prototype,`completedSessions`,void 0),N([a()],Q.prototype,`showConfig`,void 0),N([a()],Q.prototype,`showBreakOverlay`,void 0),N([a()],Q.prototype,`eyeRestVisible`,void 0),Q=N([i(`wellness-overlay`)],Q);var tf,$=class extends n{static{tf=this}constructor(...e){super(...e),this.pendingDoc=null,this.savedDocId=null,this.resumeWordIndex=0,this.engine=new Xt,this.playbackState=null,this.showSettings=!0,this.showShortcuts=!1,this.sessionStartTime=null,this.wordsAtSessionStart=0,this.docTitle=``,this.totalDocWords=0,this.isCountingDown=!1,this.countdownNumber=0,this.isProgressHovered=!1,this.isSeeking=!1,this.seekWordIndex=null,this.wasPlayingBeforeSeek=!1,this.countdownTimer=null,this.seekingPointerId=null,this._autoSaveTimer=null,this.rawDocText=``,this._handleResize=()=>{this.settings?.tickerMode&&this.playbackState&&requestAnimationFrame(()=>this._positionTicker())},this.keyHandler=e=>{if(!(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement))switch(e.key){case` `:e.preventDefault(),this.togglePlay();break;case`ArrowRight`:this.emit(`settings-change`,{wpm:Math.min(1600,this.settings.wpm+25)});break;case`ArrowLeft`:this.emit(`settings-change`,{wpm:Math.max(50,this.settings.wpm-25)});break;case`ArrowUp`:this.engine.seekBy(-(this.settings.rewindStep??5));break;case`ArrowDown`:this.engine.seekBy(this.settings.rewindStep??5);break;case`r`:case`R`:this.engine.stop();break;case`Escape`:this.handleBack();break;case`?`:this.showShortcuts=!this.showShortcuts;break;case`f`:case`F`:e.preventDefault(),this.emit(`settings-change`,{focusModeEnabled:!this.settings.focusModeEnabled})}},this.handleGlobalPaste=async e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;let t=e.clipboardData?.getData(`text/plain`)?.trim();if(!t)return;this.engine.getState().playing&&(this.engine.pause(),u.stopAmbientNoise(),this._stopAutoSave());let n=t.split(/\s+/).filter(Boolean).length;if(n===0)return;let r=await Me({title:`Pasted Text`,text:t,wordCount:n,resumeWordIndex:0,completionPercent:0});this.savedDocId=r.id,this.resumeWordIndex=0,this.loadDoc({title:r.title,text:r.text,wordCount:r.wordCount}),fn(`Text loaded from clipboard ✓`,`success`),k(`clipboard-paste-reader`,{words:n})},this._rtlPivotOffset=0,this._rtlResizeObserver=null,this.handleUnload=()=>{this.persistProgress(this.engine.getState())},this.handleVisibilityChange=()=>{document.visibilityState===`hidden`&&this.persistProgress(this.engine.getState())},this.onSeekStart=e=>{e.preventDefault(),this.isSeeking=!0,this.isProgressHovered=!0,this.seekingPointerId=e.pointerId,e.currentTarget.setPointerCapture(e.pointerId),this.wasPlayingBeforeSeek=this.engine.getState().playing,this.wasPlayingBeforeSeek&&this.engine.pause();let t=this.playbackState;if(!t||t.totalWords===0)return;let n=this.seekRatioFromPointerEvent(e),r=Math.round(n*(t.totalWords-1));this.seekWordIndex=r,this.engine.seekToWord(r)},this.onSeekMove=e=>{if(!this.isSeeking||e.pointerId!==this.seekingPointerId)return;e.preventDefault();let t=this.playbackState;if(!t||t.totalWords===0)return;let n=this.seekRatioFromPointerEvent(e),r=Math.round(n*(t.totalWords-1));this.seekWordIndex=r,this.engine.seekToWord(r)},this.onSeekEnd=e=>{e.pointerId===this.seekingPointerId&&(this.wasPlayingBeforeSeek&&(this.engine.play(this.settings),u.setAmbientNoise(this.settings.ambientNoise,this.settings.ambientVolume)),this.isSeeking=!1,this.isProgressHovered=!1,this.seekWordIndex=null,this.seekingPointerId=null,this.wasPlayingBeforeSeek=!1,this.persistProgress(this.engine.getState()))}}createRenderRoot(){return this}emit(e,t){this.handleSettingsChange(new CustomEvent(e,{detail:{...this.settings,...t}}))}connectedCallback(){super.connectedCallback(),this.settings={...ge,...this.profile.settings},this.engine.on(`word`,e=>{if(this.playbackState=e,e.playing){let t=e.currentTokens[0]?.text??``;if(this.settings.clickSoundEnabled){let e=/[.!?]$/.test(t)?`sentence`:/[,;:]$/.test(t)?`comma`:`tick`;u.playTick(e,this.settings.clickSoundPitch??1)}}}),this.engine.on(`progress`,e=>{this.playbackState=e}),this.engine.on(`stateChange`,e=>{this.playbackState=e}),this.engine.on(`complete`,e=>{this.playbackState=e,this.saveSession(e),this.persistProgress(e),u.stopAmbientNoise(),e.totalWords>0&&k(`reader-completed`,{wpm_bracket:un(e.elapsedMs>0?Math.round(e.wordIndex/e.elapsedMs*6e4):0),words:e.totalWords})}),this.pendingDoc?(this.loadDoc(this.pendingDoc),this.savedDocId&&localStorage.setItem(`speeedy:last-doc-id`,this.savedDocId)):this.restoreLastDocument(),window.addEventListener(`keydown`,this.keyHandler),window.addEventListener(`resize`,this._handleResize),window.addEventListener(`beforeunload`,this.handleUnload),document.addEventListener(`visibilitychange`,this.handleVisibilityChange),document.addEventListener(`paste`,this.handleGlobalPaste)}async restoreLastDocument(){let e=await Ae();if(e.length===0)return;let t=localStorage.getItem(`speeedy:last-doc-id`),n=e.find(e=>e.id===t)??e[0];n&&(localStorage.setItem(`speeedy:last-doc-id`,n.id),this.savedDocId=n.id,this.resumeWordIndex=n.resumeWordIndex,this.loadDoc({title:n.title,text:n.text,wordCount:n.wordCount}))}disconnectedCallback(){super.disconnectedCallback(),this._stopAutoSave(),this.persistProgress(this.engine.getState()),this.engine.stop(),u.stopAmbientNoise(),window.removeEventListener(`keydown`,this.keyHandler),window.removeEventListener(`resize`,this._handleResize),this._rtlResizeObserver?.disconnect(),this._rtlResizeObserver=null,window.removeEventListener(`beforeunload`,this.handleUnload),document.removeEventListener(`visibilitychange`,this.handleVisibilityChange),document.removeEventListener(`paste`,this.handleGlobalPaste)}updated(e){super.updated(e),this.playbackState&&!this.playbackState.playing&&(this.settings.pauseView===`fulltext`||this.settings.pauseView===`context`)&&requestAnimationFrame(()=>{let e=this.renderRoot.querySelector(`#current-pause-word`);e&&e.scrollIntoView({behavior:`smooth`,block:`center`})}),this.settings?.tickerMode&&this.playbackState&&requestAnimationFrame(()=>this._positionTicker()),this.alignRtlPivot()}alignRtlPivot(){let e=this.renderRoot.querySelector(`#rtl-measurer`),t=this.renderRoot.querySelector(`#rtl-pivot`),n=this.renderRoot.querySelector(`#rtl-shifter`);e&&t&&n&&(this._rtlResizeObserver||(this._rtlResizeObserver=new ResizeObserver(()=>{this._recalcRtlPivot()}),this._rtlResizeObserver.observe(e)),n.style.transform=`translateX(${this._rtlPivotOffset}px)`)}_recalcRtlPivot(){let e=this.renderRoot.querySelector(`#rtl-measurer`),t=this.renderRoot.querySelector(`#rtl-pivot`),n=this.renderRoot.querySelector(`#rtl-shifter`);if(!e||!t||!n)return;let r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),a=r.left+r.width/2,o=i.left+i.width/2;this._rtlPivotOffset=a-o,n.style.transform=`translateX(${this._rtlPivotOffset}px)`}static{this.RESUME_LOOKBACK_WORDS=12}loadDoc(e){this.docTitle=e.title,this.totalDocWords=e.wordCount,this.rawDocText=e.text;let t=this.settings.removeCitations?ze(e.text):e.text;if(this.engine.load(t,this.settings),this.resumeWordIndex>0){let e=Math.max(0,this.resumeWordIndex-tf.RESUME_LOOKBACK_WORDS);this.engine.seekToWord(e),this.wordsAtSessionStart=e}else this.wordsAtSessionStart=this.resumeWordIndex;this.sessionStartTime=null}togglePlay(){let e=this.engine.getState();if(this.isCountingDown)this.isCountingDown=!1,this.countdownTimer&&=(clearTimeout(this.countdownTimer),null);else if(e.playing)this.engine.pause(),u.stopAmbientNoise(),this._stopAutoSave(),this.persistProgress(this.engine.getState());else if(this.showSettings=!1,this.sessionStartTime||(this.sessionStartTime=Date.now(),this.wordsAtSessionStart=e.wordIndex),this.settings.countdownEnabled){this.isCountingDown=!0,this.countdownNumber=3;let e=()=>{this.isCountingDown&&(this.countdownNumber>1?(this.countdownNumber--,this.countdownTimer=setTimeout(e,800)):(this.isCountingDown=!1,this.countdownTimer=null,this.engine.play(this.settings),u.setAmbientNoise(this.settings.ambientNoise,this.settings.ambientVolume),this._startAutoSave()))};this.countdownTimer=setTimeout(e,800)}else this.engine.play(this.settings),u.setAmbientNoise(this.settings.ambientNoise,this.settings.ambientVolume),this._startAutoSave()}handleSettingsChange(e){let t=e.detail,n=t.removeCitations!==this.settings.removeCitations;if(this.settings=t,this.engine.setWpm(t),yt(t.theme),n&&this.rawDocText){let e=this.engine.getState().wordIndex,n=t.removeCitations?ze(this.rawDocText):this.rawDocText;this.engine.load(n,t),this.engine.seekToWord(Math.min(e,this.engine.tokens.length-1))}j({...this.profile,settings:t})}saveSession(e){if(!this.sessionStartTime)return;let t=Date.now()-this.sessionStartTime,n=e.wordIndex-this.wordsAtSessionStart;if(n<10||t<5e3)return;let r=Math.round(n/t*6e4),i=Math.round(e.wordIndex/e.totalWords*100);j(hn(this.profile,{date:new Date().toISOString(),sourceTitle:this.docTitle,wordCount:this.totalDocWords,wordsRead:n,wpm:r,durationMs:t,completionPercent:i})),this.sessionStartTime=Date.now(),this.wordsAtSessionStart=e.wordIndex}async handleBack(){let e=this.engine.getState();e.playing&&(this.engine.pause(),this.saveSession(e)),this._stopAutoSave(),await this.persistProgress(e),A(`app`)}async persistProgress(e){if(!this.savedDocId||e.totalWords===0)return;let t=Math.round(e.wordIndex/e.totalWords*100);await Ne(this.savedDocId,e.wordIndex,t)}_startAutoSave(){this._autoSaveTimer===null&&(this._autoSaveTimer=setInterval(()=>{this.persistProgress(this.engine.getState())},15e3))}_stopAutoSave(){this._autoSaveTimer!==null&&(clearInterval(this._autoSaveTimer),this._autoSaveTimer=null)}seekRatioFromPointerEvent(e){let t=e.currentTarget.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-t.left)/t.width))}render(){let e=this.playbackState,t=e?.playing??!1,n=this.isSeeking&&this.seekWordIndex!==null?this.seekWordIndex:e?.wordIndex??0,r=e?n/Math.max(e.totalWords,1)*100:0,i=e?.playing?e.currentWpm??this.settings.wpm:this.settings.wpm,a=e?this.engine.getEstimatedRemainingMs(this.settings):0,s=Math.ceil(a/1e3),l=this.formatTimeRemaining(s),d=(e?.totalWords??0)>0&&(this.settings.focusModeEnabled??!1)&&(t||this.isCountingDown),f=this.settings.irlenOpacity??.18,p={peach:`rgba(255, 160, 80, ${f})`,mint:`rgba(80, 200, 140, ${f})`,parchment:`rgba(210, 185, 110, ${f})`},m=this.settings.irlenMode!==`none`&&p[this.settings.irlenMode]?`background-color: ${p[this.settings.irlenMode]}; pointer-events: none;`:``;return c`
			<div
				class="flex h-screen bg-base-100 overflow-hidden relative"
				data-focus-mode="${d}"
			>

				<!-- Irlen Mode Overlay -->
				${m?c`<div class="absolute inset-0 z-50" style="${m}"></div>`:``}

			<!-- Countdown Overlay -->
			${this.isCountingDown?c`
				<div class="absolute inset-0 z-40 flex items-center justify-center bg-base-100" aria-live="assertive" aria-atomic="true">
					<span class="countdown-number text-9xl font-bold text-primary tabular-nums" key=${this.countdownNumber}>
						${this.countdownNumber>0?this.countdownNumber:`GO`}
					</span>
				</div>
			`:``}

				<!-- Main Reader Area -->
				<div class="flex-1 flex flex-col min-w-0 min-h-0">

					<!-- Top Bar -->
					${d?o:c`
					<div class="flex items-center justify-between px-4 md:px-5 py-3 md:py-4 border-b border-base-200 shrink-0 min-h-[48px]">
						<div class="flex items-center gap-2 md:gap-3 min-w-0">
						<button
							type="button"
							class="btn btn-ghost btn-md btn-circle shrink-0 min-h-[44px] min-w-[44px] touch-manipulation"
							@click=${this.handleBack}
							title="Back to home (Esc)"
							aria-label="Back to home"
						>
							<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
							</svg>
						</button>
							<span class="text-xs md:text-sm text-base-content/70 truncate font-light tracking-wide">${this.docTitle||`No document`}</span>
						</div>
						<div class="flex items-center gap-1 md:gap-2 shrink-0 relative z-50">
							<span class="text-xs md:text-sm text-base-content/55 font-mono hidden md:block mr-2">
								${e?.wordIndex??0}<span class="text-ui-muted-subtle"> / ${e?.totalWords??0}</span>
							</span>
							<wellness-overlay
							.playing=${e?.playing??!1}
							.settings=${this.settings}
							@pomodoro-break-start=${()=>{e?.playing&&this.engine.pause(),u.stopAmbientNoise()}}
							@pomodoro-resume=${()=>{this.engine.getState().playing||this.togglePlay()}}
							@settings-change=${e=>this.handleSettingsChange(new CustomEvent(`settings-change`,{detail:{...this.settings,...e.detail}}))}
						></wellness-overlay>
						<button
							type="button"
							class="btn btn-ghost btn-md btn-circle min-h-[44px] min-w-[44px] touch-manipulation"
							@click=${()=>{this.showShortcuts=!0}}
							title="Keyboard shortcuts (?)"
							aria-label="Show keyboard shortcuts"
						>
							<svg class="w-5 h-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
									d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
							</svg>
						</button>
						<button
							type="button"
							class="btn btn-ghost btn-md btn-circle min-h-[44px] min-w-[44px] touch-manipulation ${this.showSettings?`bg-base-200`:``}"
							data-umami-event="settings-opened"
							@click=${()=>{this.showSettings=!this.showSettings}}
							title="Settings"
							aria-label="${this.showSettings?`Close settings`:`Open settings`}"
							aria-expanded="${this.showSettings}"
						>
							<svg class="w-5 h-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
									d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
							</svg>
						</button>
						</div>
					</div>
					`}

				<!-- Progress / Seek bar -->
				${!d&&this.settings.showProgress?c`
					<div
						class="w-full shrink-0 cursor-pointer select-none relative"
						style="height: ${this.isProgressHovered||this.isSeeking?`10px`:`4px`}; transition: height 0.15s ease; background: oklch(var(--b2));"
						@pointerenter=${()=>{this.isProgressHovered=!0}}
						@pointerleave=${e=>{this.isSeeking||(this.isProgressHovered=!1)}}
						@pointerdown=${this.onSeekStart}
						@pointermove=${this.onSeekMove}
						@pointerup=${this.onSeekEnd}
						@pointercancel=${this.onSeekEnd}
					>
						<div
							class="h-full bg-primary pointer-events-none"
							style="width: ${r}%; transition: width ${this.isSeeking?`0ms`:`300ms`} ease-out;"
						></div>
						<!-- Seek thumb — visible on hover/drag -->
						${this.isProgressHovered||this.isSeeking?c`
							<div
								class="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary shadow pointer-events-none"
								style="left: calc(${r}% - 6px);"
							></div>
						`:``}
					</div>
				`:``}

					<!-- Word Display Area -->
					<div
						class="flex-1 flex flex-col items-center justify-center cursor-pointer select-none overflow-hidden relative"
						@click=${this.togglePlay}
					>
						${!e||e.totalWords===0?this.renderEmptyState():this.settings.tickerMode?this.renderTickerDisplay(e):!e.playing&&(this.settings.pauseView===`fulltext`||this.settings.pauseView===`context`)?this.renderFullTextPauseView(e):this.renderWordDisplay(e)}
					</div>

					<!-- Bottom Controls -->
					${d?o:c`
					<div class="border-t border-base-200 px-4 md:px-6 py-4 md:py-5 shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))] relative z-30">
						${this.renderControls(t,i,s,l)}
					</div>
					`}
				</div>

				<!-- Settings Sidebar (RIGHT, desktop only) -->
			${d?o:c`
			<div class="hidden md:flex transition-all duration-300 ${this.showSettings?`w-80 border-l border-base-200`:`w-0`} overflow-hidden shrink-0 bg-base-100 flex-col relative z-40">
				<div class="w-80 flex flex-col h-full overflow-hidden">
					<div class="px-5 py-4 border-b border-base-200 flex items-center justify-between shrink-0">
						<span class="text-sm font-medium text-base-content/70 tracking-wide">Settings</span>
						<button class="btn btn-ghost btn-sm btn-circle" aria-label="Close settings" @click=${()=>{this.showSettings=!1}}>
							<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
							</svg>
						</button>
					</div>
						<div class="flex-1 overflow-y-auto">
							<settings-panel
								.settings=${this.settings}
								@settings-change=${this.handleSettingsChange}
							></settings-panel>
						</div>
					</div>
				</div>
			`}

			</div>

		<!-- Settings Bottom Sheet (mobile only) -->
		${!d&&this.showSettings?c`
			<div class="md:hidden fixed inset-0 z-40 flex flex-col justify-end">
				<!-- Backdrop -->
				<div
					class="absolute inset-0 bg-base-content/40"
					@click=${()=>{this.showSettings=!1}}
					aria-hidden="true"
				></div>
				<!-- Sheet -->
				<div class="relative bg-base-100 rounded-t-2xl max-h-[80vh] flex flex-col shadow-2xl z-10 w-full" role="dialog" aria-label="Reader settings">
					<div class="flex items-center justify-between px-5 py-4 border-b border-base-200 shrink-0">
						<span class="text-sm font-medium text-base-content/70 tracking-wide">Settings</span>
						<button class="btn btn-ghost btn-sm btn-circle" aria-label="Close settings" @click=${()=>{this.showSettings=!1}}>
							<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
							</svg>
						</button>
					</div>
						<div class="flex-1 overflow-y-auto w-full">
							<settings-panel
								.settings=${this.settings}
								@settings-change=${this.handleSettingsChange}
							></settings-panel>
						</div>
					</div>
				</div>
			`:``}

			<!-- Shortcuts Modal -->
			${this.showShortcuts?this.renderShortcutsModal():``}
		`}renderEmptyState(){return c`
      <div class="text-center">
        <p class="text-base-content/65 text-lg font-light mb-4">No document loaded</p>
        <button class="btn btn-primary btn-sm" @click=${()=>A(`app`)}>
          Load a document
        </button>
      </div>
    `}renderFullTextPauseView(e){let t=this.engine.tokens;if(!t||t.length===0)return this.renderWordDisplay(e);let n=e.displayWordIndex,r=t.map((e,t)=>({token:e,idx:t}));if(this.settings.pauseView===`context`){let e=Math.max(0,n-40),i=Math.min(t.length,n+40);r=r.slice(e,i)}return c`
      <div
        class="w-full h-full overflow-y-auto px-6 py-4 cursor-text"
        @click=${e=>e.stopPropagation()}
        style="font-size: ${this.settings.fontSize*.45}px; font-family: '${this.settings.fontFamily}', monospace; line-height: 1.8; letter-spacing: 0.02em; word-spacing: 0.1em; max-width: 720px; margin: 0 auto; scroll-behavior: smooth;"
      >
        <p class="text-xs text-base-content/40 mb-3 text-center font-mono">
          Paused — click any word to jump to it, then press play
        </p>
        <p class="text-base-content/80 text-start" dir="auto">
          ${r.map(({token:e,idx:t})=>c`<span
              id="${t===n?`current-pause-word`:``}"
              class="cursor-pointer rounded transition-colors duration-150 hover:bg-primary/20 whitespace-pre-wrap inline-block max-w-full break-all ${t===n?`bg-primary/30 text-primary font-bold px-1`:t<n?`text-base-content/40 hover:text-base-content/60`:`hover:text-base-content/80`}"
              @click=${e=>{e.stopPropagation(),this.engine.seekToWord(t),this.requestUpdate(),this.persistProgress(this.engine.getState())}}
            >${e.text}</span> `)}
        </p>
      </div>
    `}stripTrailingPunctuation(e){return e.replace(/[.,;:!?'")]+$/,``)}isRtlText(e){return/[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(e)}renderWordDisplay(e){let t=e.currentTokens.map(e=>e.text).join(` `),n=e.currentOrp,r=this.settings.hidePunctuationInDisplay??!1,i=r?t.split(` `).map(e=>this.stripTrailingPunctuation(e)).join(` `):t,a=n&&r?{before:this.stripTrailingPunctuation(n.before),pivot:n.pivot,after:this.stripTrailingPunctuation(n.after)}:n,o=this.settings.dyslexiaMode,s=o?`OpenDyslexic`:`'${this.settings.fontFamily}', 'Amiri Quran', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Yu Gothic', Meiryo, 'PingFang SC', 'Microsoft YaHei', sans-serif`,l=o?Math.max(this.settings.letterSpacing+.08,.08):this.settings.letterSpacing,u=o?`0.2em`:`normal`,d=o?`1.5`:`1`,f=this.settings.fontWeight??400,p=`font-size: ${this.settings.fontSize}px; font-family: ${s}; letter-spacing: ${l}em; word-spacing: ${u}; line-height: ${d}; font-weight: ${f}`,m=`font-size: ${this.settings.fontSize*.38}px; font-family: ${s}; letter-spacing: ${l}em; word-spacing: ${u}; font-weight: ${f}`,h=this.settings.peripheralContextCount??1,g=e.displayWordIndex,_=this.settings.peripheralContext?Array.from({length:h},(e,t)=>{let n=g-h+t;return n>=0?this.engine.tokens?.[n]?.text??``:``}).filter(Boolean):[],v=this.settings.peripheralContext?Array.from({length:h},(t,n)=>{let r=g+1+n;return r<e.totalWords?this.engine.tokens?.[r]?.text??``:``}).filter(Boolean):[],y=r?_.map(e=>this.stripTrailingPunctuation(e)):_,b=r?v.map(e=>this.stripTrailingPunctuation(e)):v,x=this.settings.pivotOffset??0,S=x===0?``:`transform: translateX(${x}%)`,C=this.isRtlText(t),ee=C?`rtl`:`ltr`,w=e.currentTokens.some(e=>e.context?.inQuotes),te=e.currentTokens.some(e=>e.context?.inParens||e.context?.inBrackets),ne=this.settings.colorizeQuotes??!1,re=this.settings.colorizeParens??!1,ie=ne&&w?this.settings.quoteHighlightColor||`oklch(var(--s))`:re&&te?this.settings.parenHighlightColor||`oklch(var(--p))`:``,ae=this.settings.bionicMode?this.renderBionicOrpWord(i,a,ie):a?this.renderOrpWord(a,C,ie):c`<span class="block text-center" style="${ie?`color: ${ie}`:`color: oklch(var(--bc) / 0.8)`}">${i}</span>`;return c`
      <div
        class="reading-box flex flex-col gap-3 min-w-0 items-center"
        style="${S}"
        dir="${ee}"
      >
        ${y.length?c`
          <span class="peripheral-context text-base-content/15 font-mono select-none leading-none" style="${m}">
            ${y.join(` `)}
          </span>
        `:``}

        <div class="word-flash leading-none w-full min-w-0" style="${p}">
          ${ae}
        </div>

        ${b.length?c`
          <span class="peripheral-context text-base-content/15 font-mono select-none leading-none" style="${m}">
            ${b.join(` `)}
          </span>
        `:``}
      </div>
    `}renderTickerDisplay(e){let t=this.engine.tokens,n=this.settings.dyslexiaMode,r=n?`OpenDyslexic`:`'${this.settings.fontFamily}', 'Amiri Quran', 'Hiragino Sans', sans-serif`,i=n?Math.max(this.settings.letterSpacing+.08,.08):this.settings.letterSpacing,a=this.settings.fontWeight??400,o=this.settings.fontSize,s=window.innerWidth<768,l=s?Math.min(o,32):o,u=s?50:30,d=e.displayWordIndex,f=Math.max(0,d-30),p=Math.min(t.length,d+50),m=t.slice(f,p),h=this.settings.highlightColor,g=m.map((e,t)=>{let n=f+t;return n===d?c`<span
					data-ticker-current
					style="color:${h};font-weight:bold;"
				>${e.text} </span>`:c`<span style="opacity:${n<d?`0.25`:`0.75`};">${e.text} </span>`}),_=[`font-size: ${l}px`,`font-family: ${r}`,`letter-spacing: ${i}em`,`font-weight: ${a}`,`word-spacing: ${n?`0.2em`:`normal`}`,`line-height: 1`].join(`;`);return c`
      <div
        id="ticker-container"
        class="w-full h-full flex items-center overflow-hidden relative"
        aria-live="polite"
        aria-label="Reading: ${e.currentTokens.map(e=>e.text).join(` `)}"
      >
        <!-- Right fade mask -->
        <div class="absolute inset-y-0 right-0 w-6 md:w-20 z-10 pointer-events-none"
          style="background: linear-gradient(to right, transparent, oklch(var(--b1) / 0.9))"
        ></div>
        <!-- Left fade mask -->
        <div class="absolute inset-y-0 left-0 w-6 md:w-16 z-10 pointer-events-none"
          style="background: linear-gradient(to left, transparent, oklch(var(--b1) / 0.9))"
        ></div>
        <!-- Central focal reticle -->
        <div class="absolute inset-y-0 z-10 pointer-events-none flex flex-col justify-between py-2" style="left: ${u}%; width: 0px;">
          <!-- Top notch -->
          <div class="absolute top-1/2 -mt-6 -ml-px w-[2px] h-2 bg-primary/50"></div>
          <!-- Bottom notch -->
          <div class="absolute top-1/2 mt-4 -ml-px w-[2px] h-2 bg-primary/50"></div>
        </div>
        <!-- Scrolling text strip (transform set imperatively) -->
        <div
          id="ticker-strip"
          class="absolute whitespace-nowrap select-none will-change-transform"
          style="${_}"
        >
          ${g}
        </div>
      </div>
    `}_positionTicker(){let e=this.renderRoot.querySelector(`#ticker-container`),t=this.renderRoot.querySelector(`#ticker-strip`),n=t?.querySelector(`[data-ticker-current]`);if(!e||!t||!n||!this.playbackState)return;let r=window.innerWidth<768,i=e.clientWidth*(r?.5:.3)-n.offsetLeft;t.style.transition=`none`,t.style.transform=`translateX(${i}px)`}renderOrpWord(e,t=!1,n=``){let r=this.settings.showOrpGuides,i=this.settings.highlightColor,{before:a,pivot:o,after:s}=e,l=n||`oklch(var(--bc) / 0.8)`;return t?c`
				<div class="relative w-full flex flex-col items-center justify-center">
					${r?c`<div class="w-[2px] h-[0.45em] bg-base-content/30 rounded-[1px] mb-1.5 opacity-60"></div>`:``}
					
					<div id="rtl-shifter" class="text-center transition-none" dir="rtl" style="font-size: 1.1em; will-change: transform; contain: layout;">
						<span id="rtl-measurer" class="inline-block whitespace-nowrap leading-none transition-none relative z-10 py-1">
							<span style="color:${l}">${a}</span><span id="rtl-pivot" style="color:${i}; font-weight:700;">${o}</span><span style="color:${l}">${s}</span>
						</span>
					</div>

					${r?c`<div class="w-[2px] h-[0.45em] bg-base-content/30 rounded-[1px] mt-1.5 opacity-60"></div>`:``}
				</div>
			`:c`
			<div class="orp-container">
				<span class="orp-before" style="color:${l}"><span class="orp-before-inner">${a}</span></span>
				<span class="orp-pivot-col">
					${r?c`<span class="orp-guide" style="color:${i}"></span>`:``}
					<span style="color:${i}; font-weight:700; line-height:1">${o}</span>
					${r?c`<span class="orp-guide" style="color:${i}"></span>`:``}
				</span>
				<span class="orp-after" style="color:${l}">${s}</span>
			</div>
		`}renderBionicOrpWord(e,t,n=``){let r=this.settings.highlightColor,i=this.settings.showOrpGuides;if(!t)return l(`<span class="text-base-content/80">${pt(e)}</span>`);let a=pt(t.before.trimEnd()),o=pt(t.after.trimStart()),s=n||`oklch(var(--bc) / 0.8)`;return c`
      <div class="orp-container">
        <span class="orp-before" style="color:${s}"><span class="orp-before-inner">${l(a)}</span></span>
        <span class="orp-pivot-col">
          ${i?c`<span class="orp-guide" style="color:${r}"></span>`:``}
          <span style="color:${r}; font-weight:700; line-height:1">${t.pivot}</span>
          ${i?c`<span class="orp-guide" style="color:${r}"></span>`:``}
        </span>
        <span class="orp-after" style="color:${s}">${l(o)}</span>
      </div>
    `}formatTimeRemaining(e){if(e<=0)return``;let t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t>0?`${t}h ${n}m`:n>0?r>0?`${n}m ${r}s`:`${n}m`:`${r}s`}renderControls(e,t,n,r){let i=this.settings.rewindStep??5;return c`
      <div class="flex flex-wrap items-center justify-center gap-3 md:gap-4 max-w-2xl mx-auto w-full" role="toolbar" aria-label="Playback controls">

        <!-- Rewind N words -->
        <button
          type="button"
          class="btn btn-ghost btn-md btn-circle min-h-[44px] min-w-[44px] touch-manipulation"
          @click=${()=>{this.engine.seekBy(-i)}}
          title="Back ${i} words (↑)"
          aria-label="Back ${i} words"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"/>
          </svg>
        </button>

        <!-- Play/Pause -->
        <button
          type="button"
          class="btn btn-primary btn-circle btn-lg min-h-[52px] min-w-[52px] touch-manipulation"
          @click=${this.togglePlay}
          title="Play/Pause (Space)"
          aria-label="${e?`Pause`:`Play`}"
          aria-pressed="${e}"
        >
          ${e?c`<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1"/>
                <rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>`:c`<svg class="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z"/>
              </svg>`}
        </button>

        <!-- Skip N words -->
        <button
          type="button"
          class="btn btn-ghost btn-md btn-circle min-h-[44px] min-w-[44px] touch-manipulation"
          @click=${()=>{this.engine.seekBy(i)}}
          title="Skip ${i} words (↓)"
          aria-label="Skip ${i} words"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z"/>
          </svg>
        </button>

        <!-- Stop/Reset -->
        <button
          type="button"
          class="btn btn-ghost btn-md btn-circle min-h-[44px] min-w-[44px] touch-manipulation"
          @click=${()=>{this.engine.stop()}}
          title="Restart (R)"
          aria-label="Restart from beginning"
        >
          <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"/>
          </svg>
        </button>

        <!-- Spacer -->
        <div class="flex-1"></div>

        <!-- WPM Controls (desktop only — mobile uses settings panel) -->
        <div class="hidden md:flex items-center gap-1 md:gap-2">
          <button
            type="button"
            class="btn btn-ghost btn-sm min-h-[44px] min-w-[44px] touch-manipulation"
            @click=${()=>this.emit(`settings-change`,{wpm:Math.max(50,t-25)})}
          >−</button>
          <div class="flex flex-col items-center w-14 md:w-16">
            <span class="font-mono text-sm md:text-base font-medium leading-none">${t}</span>
            <span class="text-xs text-base-content/60 leading-none mt-0.5">WPM</span>
          </div>
          <button
            type="button"
            class="btn btn-ghost btn-sm min-h-[44px] min-w-[44px] touch-manipulation"
            @click=${()=>this.emit(`settings-change`,{wpm:Math.min(1600,t+25)})}
          >+</button>
        </div>

        <!-- Time remaining -->
        ${n>0&&r?c`
          <span class="text-sm text-base-content/55 font-mono" title="${n} seconds">
            ${r} left
          </span>
        `:``}

      </div>
    `}renderShortcutsModal(){return c`
      <div
        class="fixed inset-0 bg-base-content/50 z-50 flex items-center justify-center p-4"
        @click=${()=>{this.showShortcuts=!1}}
        aria-hidden="true"
      >
        <div
          class="card bg-base-100 w-full max-w-sm shadow-xl"
          @click=${e=>e.stopPropagation()}
          role="dialog"
          aria-label="Keyboard shortcuts"
        >
          <div class="card-body">
            <div class="flex items-center justify-between mb-2">
              <h3 class="font-medium text-base-content">Keyboard Shortcuts</h3>
              <button class="btn btn-ghost btn-xs btn-circle" aria-label="Close shortcuts" @click=${()=>{this.showShortcuts=!1}}>
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div class="flex flex-col gap-2">
              ${[[`Space`,`Play / Pause`],[`F`,`Toggle focus mode (immersive while playing)`],[`Tap`,`Pause — with focus mode on, shows controls again`],[`←  →`,`Speed −/+ 25 WPM`],[`↑  ↓`,`Back / Forward 5 words`],[`R`,`Restart from beginning`],[`Esc`,`Back to home`],[`?`,`Toggle this overlay`]].map(([e,t])=>c`
                <div class="flex items-center justify-between">
                  <span class="text-sm text-base-content/60">${t}</span>
                  <kbd class="kbd kbd-sm font-mono">${e}</kbd>
                </div>
              `)}
            </div>
          </div>
        </div>
      </div>
    `}};N([s({type:Object})],$.prototype,`profile`,void 0),N([s({type:Object})],$.prototype,`pendingDoc`,void 0),N([s({type:String})],$.prototype,`savedDocId`,void 0),N([s({type:Number})],$.prototype,`resumeWordIndex`,void 0),N([a()],$.prototype,`engine`,void 0),N([a()],$.prototype,`playbackState`,void 0),N([a()],$.prototype,`settings`,void 0),N([a()],$.prototype,`showSettings`,void 0),N([a()],$.prototype,`showShortcuts`,void 0),N([a()],$.prototype,`sessionStartTime`,void 0),N([a()],$.prototype,`wordsAtSessionStart`,void 0),N([a()],$.prototype,`docTitle`,void 0),N([a()],$.prototype,`totalDocWords`,void 0),N([a()],$.prototype,`isCountingDown`,void 0),N([a()],$.prototype,`countdownNumber`,void 0),N([a()],$.prototype,`isProgressHovered`,void 0),N([a()],$.prototype,`isSeeking`,void 0),N([a()],$.prototype,`seekWordIndex`,void 0),$=tf=N([i(`rsvp-reader`)],$);var nf=class extends n{constructor(...e){super(...e),this.encoded=``,this.data=null,this.error=!1}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.encoded&&(this.data=Bd(this.encoded),this.data||(this.error=!0))}render(){return c`
      <div class="min-h-screen bg-base-100 flex flex-col items-center justify-center px-4 py-16">
        <div class="w-full max-w-lg overflow-x-auto">

          ${this.error||!this.data?c`
            <div class="text-center">
              <p class="text-ui-muted mb-4">Invalid or expired share link.</p>
              <button class="btn btn-primary btn-sm" @click=${()=>A(`app`)}>
                Go to Speeedy
              </button>
            </div>
          `:c`
            <div class="mb-6 text-center">
              <p class="text-xs tracking-widest uppercase text-ui-muted-subtle mb-2">Reading Stats</p>
              <h1 class="text-2xl font-light text-base-content">${this.data.displayName}'s Profile</h1>
            </div>

            <share-card .data=${this.data}></share-card>

            <div class="mt-8 text-center flex flex-col gap-3">
              <p class="text-sm text-ui-muted">Want to track your own reading?</p>
              <button
                class="btn btn-primary"
                @click=${()=>A(`app`)}
              >Try Speeedy for free →</button>
            </div>
          `}
        </div>
      </div>
    `}};N([s({type:String})],nf.prototype,`encoded`,void 0),N([a()],nf.prototype,`data`,void 0),N([a()],nf.prototype,`error`,void 0),nf=N([i(`share-view`)],nf);var rf=class extends n{constructor(...e){super(...e),this.activeTab=`overview`}createRenderRoot(){return this}render(){return c`
      <div class="min-h-screen bg-base-100 flex flex-col">
        <speeedy-page-nav label="Statistics" back-route="app"></speeedy-page-nav>
        <main class="flex-1 max-w-4xl mx-auto w-full px-4 py-10">
          ${this.renderTabs()}
          <div class="mt-8">
            ${this.activeTab===`overview`?this.renderOverview():``}
            ${this.activeTab===`sessions`?this.renderSessions():``}
            ${this.activeTab===`goals`?this.renderGoals():``}
          </div>
        </main>
      </div>
    `}renderTabs(){return c`
      <div class="tabs tabs-bordered">
        ${[{id:`overview`,label:`Overview`},{id:`sessions`,label:`Sessions`},{id:`goals`,label:`Goals`}].map(e=>c`
          <button
            class="tab ${this.activeTab===e.id?`tab-active`:``}"
            @click=${()=>{this.activeTab=e.id}}
          >${e.label}</button>
        `)}
      </div>
    `}renderOverview(){let e=this.profile,t=_n(e),n=bn(e),r=e.goals?.target??1e4,i=r>0?Math.min(100,n/r*100):0;return c`
      <div class="flex flex-col gap-8">

        <div class="flex flex-col gap-3">
          <div class="border border-primary/20 bg-primary/5 rounded-xl px-6 py-5 flex items-center justify-between">
            <div>
              <div class="text-xs uppercase tracking-widest text-primary font-medium mb-1">Average Speed</div>
              <div class="text-5xl font-extralight tabular-nums text-base-content leading-none">
                ${t>0?t:`—`}
              </div>
              <div class="text-sm text-ui-muted mt-1 font-light">words per minute</div>
            </div>
            <div class="opacity-20">${M(Jt,`w-12 h-12 text-primary`)}</div>
          </div>
          <div class="grid grid-cols-3 gap-3">
            <div class="border border-base-200 rounded-xl px-4 py-3">
              <div class="text-xs text-ui-muted-subtle uppercase tracking-widest mb-1">Words Read</div>
              <div class="text-xl font-light tabular-nums">${wn(e.totalWordsRead)}</div>
            </div>
            <div class="border border-base-200 rounded-xl px-4 py-3">
              <div class="text-xs text-ui-muted-subtle uppercase tracking-widest mb-1">Time</div>
              <div class="text-xl font-light tabular-nums">${Cn(e.totalTimeMs)}</div>
            </div>
            <div class="border border-base-200 rounded-xl px-4 py-3">
              <div class="text-xs text-ui-muted-subtle uppercase tracking-widest mb-1">Sessions</div>
              <div class="text-xl font-light tabular-nums">${e.sessions.length}</div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="border border-orange-500/20 bg-orange-500/5 rounded-xl px-5 py-4">
            <div class="text-xs uppercase tracking-widest text-ui-muted-subtle font-medium mb-1">Current Streak</div>
            <div class="flex items-end gap-2">
              <span class="text-4xl font-light tabular-nums">${e.currentStreak}</span>
              <span class="flex items-center gap-1 text-ui-muted mb-1 text-sm">days ${M(Nt,`w-4 h-4 text-orange-400`)}</span>
            </div>
          </div>
          <div class="border border-yellow-500/20 bg-yellow-500/5 rounded-xl px-5 py-4">
            <div class="text-xs uppercase tracking-widest text-ui-muted-subtle font-medium mb-1">Best Streak</div>
            <div class="flex items-end gap-2">
              <span class="text-4xl font-light tabular-nums">${e.bestStreak}</span>
              <span class="flex items-center gap-1 text-ui-muted mb-1 text-sm">days ${M(Gt,`w-4 h-4 text-yellow-400`)}</span>
            </div>
          </div>
        </div>

        <div class="border border-base-200 rounded-xl px-5 py-4">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs uppercase tracking-widest text-ui-muted">Today's Progress</span>
            <span class="text-sm font-mono tabular-nums text-ui-muted">${wn(n)} / ${wn(r)}</span>
          </div>
          <progress class="progress progress-primary w-full" value=${i} max="100" aria-label="Today's reading goal: ${Math.round(i)}% complete"></progress>
        </div>

        <div class="border border-base-200 rounded-xl px-5 py-5">
          <div class="flex items-center gap-2 text-xs uppercase tracking-widest text-ui-muted mb-4">${M(Wt,`w-3.5 h-3.5`)} WPM Over Time</div>
          ${this.renderWpmChart()}
        </div>

        <div class="border border-base-200 rounded-xl px-5 py-5">
          <div class="text-xs uppercase tracking-widest text-ui-muted mb-4">Words Read (Last 14 Days)</div>
          ${this.renderDailyChart()}
        </div>

      </div>
    `}renderWpmChart(){let e=yn(this.profile,20);if(e.length<2)return c`<p class="text-sm text-ui-muted text-center py-8">Not enough data yet. Complete a few sessions to see your progress.</p>`;let t=Math.max(...e),n=Math.min(...e),r=t-n||1,i=e.map((t,i)=>`${4+i/(e.length-1)*492},${76-(t-n)/r*72}`).join(` `);return c`
      <svg viewBox="0 0 ${500} ${80}" class="w-full" style="height: 80px">
        <polyline
          points="${i}"
          fill="none"
          stroke="oklch(var(--p))"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        ${e.map((t,i)=>{let a=4+i/(e.length-1)*492,o=76-(t-n)/r*72;return c`
            <circle cx="${a}" cy="${o}" r="3" fill="oklch(var(--p))"/>
          `})}
      </svg>
      <div class="flex justify-between text-xs text-ui-muted font-mono mt-1">
        <span>${n} WPM</span>
        <span>${t} WPM</span>
      </div>
    `}renderDailyChart(){let e=vn(this.profile,14),t=Math.max(...e.map(e=>e.words),1);return c`
      <div class="flex items-end gap-1 h-16">
        ${e.map(e=>{let n=e.words/t*100,r=e.date===new Date().toISOString().split(`T`)[0];return c`
            <div class="flex-1 flex flex-col items-center gap-1" title="${e.date}: ${e.words.toLocaleString()} words">
              <div
                class="w-full rounded-t transition-all duration-300 ${r?`bg-primary`:`bg-base-300`}"
                style="height: ${Math.max(n,2)}%"
              ></div>
            </div>
          `})}
      </div>
      <div class="flex justify-between text-xs text-ui-muted mt-1">
        <span>14d ago</span>
        <span>Today</span>
      </div>
    `}renderSessions(){let e=[...this.profile.sessions].reverse().slice(0,50);return e.length===0?c`<p class="text-sm text-ui-muted text-center py-16">No sessions yet. Start reading!</p>`:c`
      <div class="flex flex-col gap-2">
        ${e.map(e=>c`
          <div class="border border-base-200 rounded-xl hover:border-primary/30 transition-colors px-5 py-3">
              <div class="flex items-center justify-between gap-4">
                <div class="flex-1 min-w-0">
                  <div class="text-sm font-medium truncate">${e.sourceTitle}</div>
                  <div class="text-xs text-ui-muted mt-0.5">
                    ${new Date(e.date).toLocaleDateString(void 0,{month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}
                  </div>
                </div>
                <div class="flex items-center gap-4 shrink-0 text-sm">
                  <div class="text-center">
                    <div class="font-mono font-medium tabular-nums">${e.wpm}</div>
                    <div class="text-xs text-ui-muted">WPM</div>
                  </div>
                  <div class="text-center">
                    <div class="font-mono font-medium tabular-nums">${wn(e.wordsRead)}</div>
                    <div class="text-xs text-ui-muted">words</div>
                  </div>
                  <div class="text-center hidden sm:block">
                    <div class="font-mono font-medium tabular-nums">${e.completionPercent}%</div>
                    <div class="text-xs text-ui-muted">done</div>
                  </div>
                </div>
              </div>
          </div>
        `)}
      </div>
    `}renderGoals(){let e=this.profile,t=bn(e),n=e.goals?.target??1e4;return c`
      <div class="flex flex-col gap-5 max-w-md">
        <div class="border border-base-200 rounded-xl px-5 py-5">
            <h3 class="font-medium mb-4 text-base-content">Daily Word Goal</h3>
            <div class="flex items-center gap-4 mb-4">
              <label for="goal-input" class="sr-only">Daily word goal</label>
              <input
                id="goal-input"
                type="number" min="100" max="1000000" step="1000"
                class="input input-bordered w-36 font-mono tabular-nums"
                .value=${String(n)}
                @change=${e=>{let t=Number(e.target.value);t>0&&this.dispatchEvent(new CustomEvent(`goal-update`,{detail:{type:`words`,target:t},bubbles:!0,composed:!0}))}}
              />
              <span class="text-sm text-ui-muted">words per day</span>
            </div>
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm text-ui-muted">Today's progress</span>
              <span class="font-mono text-sm tabular-nums">${wn(t)} / ${wn(n)}</span>
            </div>
            <progress
              class="progress progress-primary w-full"
              value=${Math.min(100,t/n*100)}
              max="100"
              aria-label="Today's reading goal progress"
            ></progress>
        </div>

        <div class="border border-base-200 rounded-xl px-5 py-5">
            <h3 class="font-medium mb-3 text-base-content">Streaks</h3>
            <div class="flex gap-8">
              <div>
                <div class="flex items-center gap-2 text-3xl font-light tabular-nums">${e.currentStreak} ${M(Nt,`w-5 h-5 text-orange-400`)}</div>
                <div class="text-xs text-ui-muted mt-1">Current streak</div>
              </div>
              <div>
                <div class="flex items-center gap-2 text-3xl font-light tabular-nums">${e.bestStreak} ${M(Gt,`w-5 h-5 text-yellow-400`)}</div>
                <div class="text-xs text-ui-muted mt-1">Best streak</div>
              </div>
            </div>
        </div>
      </div>
    `}};N([s({type:Object})],rf.prototype,`profile`,void 0),N([a()],rf.prototype,`activeTab`,void 0),rf=N([i(`stats-dashboard`)],rf);var af=4e3,of=class extends n{constructor(...e){super(...e),this.toasts=[],this.handleToast=e=>{let{message:t,type:n}=e.detail,r=crypto.randomUUID();this.toasts=[...this.toasts,{id:r,message:t,type:n}],setTimeout(()=>this.dismiss(r),af)}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener(`speeedy:toast`,this.handleToast)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`speeedy:toast`,this.handleToast)}dismiss(e){this.toasts=this.toasts.filter(t=>t.id!==e)}render(){return this.toasts.length===0?c``:c`
      <div class="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none">
        ${this.toasts.map(e=>c`
          <div class="alert shadow-lg pointer-events-auto max-w-sm w-max px-4 py-2.5
            ${e.type===`success`?`alert-success`:``}
            ${e.type===`error`?`alert-error`:``}
            ${e.type===`warning`?`alert-warning`:``}
            ${e.type===`info`?`alert-info`:``}
          ">
            ${this.renderIcon(e.type)}
            <span class="text-sm font-light">${e.message}</span>
            <button
              class="btn btn-ghost btn-xs btn-circle ml-1"
              @click=${()=>this.dismiss(e.id)}
            >
              <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        `)}
      </div>
    `}renderIcon(e){let t=`w-4 h-4 shrink-0`;return e===`success`?c`
      <svg class="${t}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>`:e===`error`?c`
      <svg class="${t}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>`:e===`warning`?c`
      <svg class="${t}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
      </svg>`:c`
      <svg class="${t}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>`}};N([a()],of.prototype,`toasts`,void 0),of=N([i(`toast-container`)],of);var sf=`Speeedy helps you read faster by focusing on the core of each word.`,cf=class extends n{constructor(...e){super(...e),this.currentRoute=``,this.isOpen=!1,this.step=`welcome`,this.dyslexiaMode=!1,this.bionicMode=!1,this.demoEngine=new Xt,this.demoState=null,this.skip=()=>{let e={...this.profile,onboardingSeen:!0};k(`onboarding-skipped`,{step:this.step}),E(e).then(()=>{j(e),this.isOpen=!1})}}createRenderRoot(){return this}updated(e){(e.has(`currentRoute`)||e.has(`profile`))&&this.currentRoute===`app`&&this.profile&&!this.profile.onboardingSeen&&!this.isOpen&&setTimeout(()=>{this.isOpen=!0,this.initDemo()},600),this.isOpen&&(e.has(`dyslexiaMode`)||e.has(`bionicMode`))&&this.demoEngine.setWpm(this.getDemoSettings())}disconnectedCallback(){super.disconnectedCallback(),this.demoEngine.stop()}initDemo(){let e=this.getDemoSettings();this.demoEngine.load(sf,e),this.demoEngine.on(`word`,e=>{this.demoState=e}),this.demoEngine.on(`complete`,()=>{setTimeout(()=>{this.isOpen&&this.demoEngine.play(this.getDemoSettings())},1e3)}),this.demoEngine.play(e)}getDemoSettings(){return{...ge,wpm:320,dyslexiaMode:this.dyslexiaMode,bionicMode:this.bionicMode,showOrpGuides:!0}}renderPreviewWord(){if(!this.demoState?.currentOrp)return c`<span class="text-base-content/20">…</span>`;let e=this.demoState.currentOrp,t=this.profile?.settings?.highlightColor||`#e63946`,n=this.bionicMode,r=n?l(pt(e.before)):e.before,i=n?l(pt(e.after)):e.after;return c`
      <div 
        class="orp-container text-3xl sm:text-4xl max-w-full overflow-hidden" 
        style="font-family: ${this.dyslexiaMode?`OpenDyslexic`:`'JetBrains Mono', monospace`}; letter-spacing: ${this.dyslexiaMode?`0.05em`:`0`};"
      >
        <span class="orp-before text-base-content/40">${r}</span>
        <span class="orp-pivot-col">
          <span class="orp-guide" style="color:${t}"></span>
          <span style="color:${t}; font-weight:700; line-height:1">${e.pivot}</span>
          <span class="orp-guide" style="color:${t}"></span>
        </span>
        <span class="orp-after text-base-content/40">${i}</span>
      </div>
    `}handleNext(){this.step===`welcome`?this.step=`dyslexia`:this.step===`dyslexia`?this.step=`confirm`:this.complete()}complete(){let e={...this.profile,onboardingSeen:!0,settings:{...this.profile.settings,dyslexiaMode:this.dyslexiaMode,bionicMode:this.bionicMode}};k(`onboarding-completed`,{dyslexia:this.dyslexiaMode,bionic:this.bionicMode}),E(e).then(()=>{j(e),this.isOpen=!1})}render(){return c`
      <speeedy-dialog .open=${this.isOpen} .dismissible=${!1}>
        <!-- Modal Card -->
        <div class="relative w-[min(32rem,calc(100vw-2rem))] bg-base-100 rounded-3xl shadow-2xl overflow-hidden border border-base-200 animate-in zoom-in-95 fade-in duration-500">

          <button
            class="absolute top-4 right-4 text-xs text-base-content/40 hover:text-base-content/70 transition-colors z-10"
            data-umami-event="onboarding-skip"
            @click=${this.skip}
          >
            Skip
          </button>

          <div class="p-8 sm:p-10 flex flex-col items-center text-center">
            ${this.renderStep()}
          </div>

          <!-- Progress Dots -->
          <div class="flex justify-center gap-1.5 pb-8">
            <div class="w-1.5 h-1.5 rounded-full ${this.step===`welcome`?`bg-primary w-4`:`bg-base-300`} transition-all duration-300"></div>
            <div class="w-1.5 h-1.5 rounded-full ${this.step===`dyslexia`?`bg-primary w-4`:`bg-base-300`} transition-all duration-300"></div>
            <div class="w-1.5 h-1.5 rounded-full ${this.step===`confirm`?`bg-primary w-4`:`bg-base-300`} transition-all duration-300"></div>
          </div>
        </div>
      </speeedy-dialog>
    `}renderStep(){switch(this.step){case`welcome`:return c`
          <div class="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-primary/20">
            ${M(Jt,`w-9 h-9 text-primary`)}
          </div>
          <h2 class="text-3xl font-semibold mb-3 tracking-tight">Welcome to Speeedy</h2>
          <p class="text-base-content/60 font-light leading-relaxed mb-8">
            Two quick options, then you're in.
          </p>
          <button @click=${this.handleNext} class="btn btn-primary btn-lg rounded-2xl px-12 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Get Started
          </button>
        `;case`dyslexia`:return c`
          <div class="w-full text-left">
            <h2 class="text-2xl font-semibold mb-2 tracking-tight">Personalize Display</h2>
            <p class="text-sm text-base-content/50 font-light mb-6">
              Optional accessibility tools for focus and readability.
            </p>

            <div class="flex flex-col gap-4">
              <!-- Dyslexia Option -->
              <label 
                class="group p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${this.dyslexiaMode?`border-primary bg-primary/5`:`border-base-200`}"
              >
                <div class="flex-1">
                  <div class="font-medium text-base">Dyslexia Support</div>
                  <div class="text-xs text-base-content/50 font-light">Optimized font (OpenDyslexic) and spacing.</div>
                </div>
                <input 
                  type="checkbox" 
                  class="checkbox checkbox-primary" 
                  .checked=${this.dyslexiaMode}
                  @change=${e=>this.dyslexiaMode=e.target.checked}
                />
              </label>

              <!-- Bionic Option -->
              <label 
                class="group p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center gap-4 ${this.bionicMode?`border-primary bg-primary/5`:`border-base-200`}"
              >
                <div class="flex-1">
                  <div class="font-medium text-base">Bionic Reading</div>
                  <div class="text-xs text-base-content/50 font-light">Focus points to guide your eyes.</div>
                </div>
                <input 
                  type="checkbox" 
                  class="checkbox checkbox-primary" 
                  .checked=${this.bionicMode}
                  @change=${e=>this.bionicMode=e.target.checked}
                />
              </label>
            </div>

            <!-- Preview Section -->
            <div class="mt-8 p-6 rounded-2xl bg-base-200/50 border border-base-200 overflow-hidden flex items-center justify-center min-h-[140px] w-full relative">
              <div class="text-[10px] absolute top-4 left-6 uppercase tracking-widest text-base-content/30 font-bold mb-3">Live Preview</div>
              ${this.renderPreviewWord()}
            </div>

            <button @click=${this.handleNext} class="btn btn-primary btn-block btn-lg rounded-2xl border-none shadow-lg shadow-primary/20 mt-8 hover:scale-[1.01] active:scale-[0.99] transition-all">
              Continue
            </button>
          </div>
        `;case`confirm`:return c`
          <div class="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-6 text-2xl text-success">
            ✓
          </div>
          <h2 class="text-2xl font-semibold mb-3 tracking-tight">You're all set!</h2>
          <p class="text-base-content/60 font-light leading-relaxed mb-8">
            You can always change these settings later in the settings panel.
          </p>
          <div class="grid grid-cols-2 gap-3 w-full">
            <button @click=${()=>this.step=`dyslexia`} class="btn btn-ghost rounded-2xl">Back</button>
            <button @click=${this.complete} class="btn btn-primary rounded-2xl shadow-lg shadow-primary/20">Finish</button>
          </div>
        `}}};N([s({type:Object})],cf.prototype,`profile`,void 0),N([s({type:String})],cf.prototype,`currentRoute`,void 0),N([a()],cf.prototype,`isOpen`,void 0),N([a()],cf.prototype,`step`,void 0),N([a()],cf.prototype,`dyslexiaMode`,void 0),N([a()],cf.prototype,`bionicMode`,void 0),N([a()],cf.prototype,`demoEngine`,void 0),N([a()],cf.prototype,`demoState`,void 0),cf=N([i(`onboarding-modal`)],cf);var lf=class extends n{constructor(...e){super(...e),this.route=`landing`,this.shareParam=``,this.pendingDoc=null,this.pendingSavedDocId=null,this.pendingResumeIndex=0,this.profile=null,this.handleGlobalClick=e=>{if(u.initOnInteraction(),!this.profile)return;let t=this.profile.settings;if(!(t.clickSoundEnabled??!1))return;let n=e.target;if(!n)return;let r=n.closest(`button, a[href], [role='button'], [role='switch'], label[for]`);if(!r||r.hasAttribute(`disabled`)||r.disabled||r.hasAttribute(`data-mute-toggle`)||r.closest(`[data-mute-toggle]`))return;let i=r.getAttribute(`data-click-sound`);i===`tick`||i===`comma`||i===`sentence`?u.playTick(i,t.clickSoundPitch??1):r.closest(`.rsvp-open-btn`)||r.closest(`.rsvp-done-btn`)||r.classList.contains(`theme-button`)||r.tagName===`A`?u.playTick(`sentence`,t.clickSoundPitch??1):r.classList.contains(`hud-tool-btn`)||r.closest(`.hud-tool-btn`)||r.closest(`.rsvp-prefs-menu`)?u.playTick(`tick`,t.clickSoundPitch??1):u.playTick(`comma`,t.clickSoundPitch??1)},this.handleHashChange=()=>{let e=window.location.hash.replace(`#/`,``).replace(`#`,``);if(e.startsWith(`share/`))this.shareParam=e.replace(`share/`,``),this.route=`share`;else if(e.startsWith(`read/`)){let t=e.replace(`read/`,``);try{let e=t.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(e),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);let i=new TextDecoder().decode(r);this.pendingDoc=mt(i,`Shared Reading`),this.route=`reader`}catch(e){console.error(`Failed to parse read link:`,e),this.route=`landing`}}else this.route=e===`app`?`app`:e===`benchmark`?`benchmark`:e===`stats`?`stats`:e===`profile`?`profile`:e===`reader`?`reader`:e===`privacy`?`privacy`:e===`terms`?`terms`:e===`learn`?`learn`:e===`donate`?`donate`:e===`promote`?`promote`:e===`changelog`?`changelog`:`landing`;window.scrollTo(0,0),ln(e?`/${e.split(`/`)[0]}`:`/`)},this.handleNavigate=e=>{let t=e;t.detail.doc&&(this.pendingDoc=t.detail.doc),t.detail.savedDocId!=null&&(this.pendingSavedDocId=t.detail.savedDocId),t.detail.resumeWordIndex!=null&&(this.pendingResumeIndex=t.detail.resumeWordIndex),window.location.hash=`/${t.detail.route}`},this.handleUnhandledRejection=e=>{let t=e.reason instanceof Error?e.reason.message:String(e.reason);t&&fn(e.reason instanceof TypeError||/cannot read propert/i.test(t)?`Something went wrong. Refresh the page — if it keeps happening, send us feedback.`:t,`error`)},this.handleProfileUpdated=async e=>{let t=e;this.profile=t.detail.profile,await E(this.profile),yt(this.profile.settings.theme)}}createRenderRoot(){return this}async connectedCallback(){super.connectedCallback(),this.profile=await Ee(),yt(this.profile.settings.theme),this.handleHashChange(),window.addEventListener(`hashchange`,this.handleHashChange),window.addEventListener(`speeedy:navigate`,this.handleNavigate),window.addEventListener(`speeedy:profile-updated`,this.handleProfileUpdated),window.addEventListener(`unhandledrejection`,this.handleUnhandledRejection),document.addEventListener(`pointerdown`,this.handleGlobalClick,{capture:!0})}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`hashchange`,this.handleHashChange),window.removeEventListener(`speeedy:navigate`,this.handleNavigate),window.removeEventListener(`speeedy:profile-updated`,this.handleProfileUpdated),window.removeEventListener(`unhandledrejection`,this.handleUnhandledRejection),document.removeEventListener(`pointerdown`,this.handleGlobalClick,{capture:!0})}render(){return this.profile?c`
      <div class="page-shell">
        ${this.route===`reader`?o:c`<classic-banner></classic-banner>`}
        <div class="page-enter">
          ${this.renderRoute()}
        </div>

        <feedback-modal></feedback-modal>
        <toast-container></toast-container>
        <global-tooltip></global-tooltip>
        <onboarding-modal .profile=${this.profile} .currentRoute=${this.route}></onboarding-modal>
      </div>
    `:c`
        <div class="flex items-center justify-center min-h-screen">
          <span class="loading loading-ring loading-lg text-primary"></span>
        </div>
      `}renderRoute(){switch(this.route){case`app`:return c`<app-page .profile=${this.profile}></app-page>`;case`benchmark`:return c`<benchmark-test .profile=${this.profile}></benchmark-test>`;case`reader`:return c`
          <rsvp-reader
            .profile=${this.profile}
            .pendingDoc=${this.pendingDoc}
            .savedDocId=${this.pendingSavedDocId}
            .resumeWordIndex=${this.pendingResumeIndex}
          ></rsvp-reader>
        `;case`stats`:return c`<stats-dashboard .profile=${this.profile}></stats-dashboard>`;case`profile`:return c`<profile-page .profile=${this.profile}></profile-page>`;case`share`:return c`<share-view .encoded=${this.shareParam}></share-view>`;case`privacy`:return c`<legal-page page="privacy"></legal-page>`;case`terms`:return c`<legal-page page="terms"></legal-page>`;case`learn`:return c`<learn-page></learn-page>`;case`donate`:return c`<donate-page></donate-page>`;case`promote`:return c`<promote-page></promote-page>`;case`changelog`:return c`<changelog-page></changelog-page>`;default:return c`<marketing-page .profile=${this.profile}></marketing-page>`}}};N([a()],lf.prototype,`route`,void 0),N([a()],lf.prototype,`shareParam`,void 0),N([a()],lf.prototype,`pendingDoc`,void 0),N([a()],lf.prototype,`pendingSavedDocId`,void 0),N([a()],lf.prototype,`pendingResumeIndex`,void 0),N([a()],lf.prototype,`profile`,void 0),lf=N([i(`app-shell`)],lf),ni().trackPageview();