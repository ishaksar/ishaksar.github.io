import{$ as e,F as t,H as n,I as r,M as i,P as a,R as o,T as s,U as c,Y as l,_ as u,at as d,c as f,dt as p,et as m,ft as h,it as g,l as _,lt as v,nt as y,o as b,t as x,tt as S,u as C,ut as w,v as T}from"./BO-Twp-p.js";import{a as E,c as D,i as O,l as k,n as A,o as j,r as M,s as N,t as P,u as F}from"./BWN2S7_s.js";import{A as I}from"./5YSGtKvT.js";var L=[`/reader`,`/library`,`/training`,`/s`],R=[`/support`,`/plus`,`/about`,`/changelog`],z=[`/account/sign-in`,`/account/checkout`,`/account/delete`,`/account/email-revert`],B=(e,t)=>e===t||e.startsWith(`${t}/`),V=e=>![...L,...R,...z].some(t=>B(e,t));function H(e){if(e===`/`)return`home`;for(let t of I)if(t!==`home`&&t!==`other`&&B(e,`/${t}`))return t;return`other`}async function U(e,t=fetch){try{let n=await t(`/api/newsletter`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(e),credentials:`omit`,referrerPolicy:`no-referrer`});return n.status===200?`sent`:n.status===429?`rate_limited`:`failed`}catch{return`failed`}}var W=r(`<div class="fields"><div class="field"><label class="label"> </label> <input class="paste-field" type="email" name="email" autocomplete="email" required=""/></div> <button class="button-primary compact" type="submit"> </button></div> <label class="check caption"><input type="checkbox" name="building"/> <span> </span></label> <div class="trap" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"/></div> <p class="caption promise"> </p>`,1),G=r(`<p class="label" role="status"> </p>`),K=r(`<p class="label" role="alert"> </p>`),q=r(`<div class="newsletter"><h2> </h2> <form method="post" action="/api/newsletter"><!> <div aria-live="polite"><!></div> <!></form></div> <style>.newsletter {
		display: grid;
		gap: var(--spacing-s-2);
	}
	form {
		display: grid;
		gap: var(--spacing-s-2);
		/* Not in \`ch\`: the form is as wide in every Theme's face. */
		max-width: 36rem;
	}
	.fields {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		gap: var(--spacing-s-2);
	}
	.field {
		display: grid;
		gap: 4px;
		flex: 1 1 min(16rem, 100%);
		min-width: 0;
	}
	.paste-field {
		min-width: 0;
		width: 100%;
		min-height: 52px;
		padding: var(--spacing-s-1) var(--spacing-s-2);
		background: var(--color-paper);
		color: var(--color-ink);
		border: 2px solid var(--color-ink);
		border-radius: 0;
		font: inherit;
	}
	.compact {
		min-height: 52px;
		cursor: pointer;
	}
	.compact:disabled {
		background: var(--color-paper-2);
		color: var(--color-ink-3);
		cursor: default;
	}
	.check {
		display: flex;
		align-items: flex-start;
		gap: var(--spacing-s-1);
		min-height: 44px;
		cursor: pointer;
	}
	.check input {
		flex: none;
		width: 24px;
		height: 24px;
		margin: 0;
		accent-color: var(--color-ink);
	}
	.promise {
		color: var(--color-ink-2);
	}
	/* Off the page and out of the tab order, not display: none, which bots skip. */
	.trap {
		position: absolute;
		left: -10000px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}</style>`,1);function J(r,I){let L=o();w(I,!0);let R=x(I,`variant`,3,`compact`),z=d(``),B=d(!1),V=d(``),H=d(!1),J=d(null);async function Y(e){e.preventDefault(),!c(H)&&(g(H,!0),g(J,null),g(J,await U({email:c(z),building:c(B),page:I.page,website:c(V)}),!0),g(H,!1))}var X=t(),Z=m(X),Q=t=>{var r=q(),o=m(r),d=e(o),v=S(d,!0),x=y(d,2),w=e(x),I=t=>{var n=W(),r=m(n),o=e(r),s=e(o),u=S(s,!0),d=y(s,2);_(d),h(o);var p=y(o,2),v=S(p,!0);h(r);var x=y(r,2),w=e(x);_(w);var T=y(w,2),E=S(T,!0);h(x);var k=y(x,2),j=e(k);_(j),h(k);var M=y(k,2),N=S(M,!0);l((e,t,n,r)=>{C(s,`for`,`${L}-email`),i(u,e),C(d,`id`,`${L}-email`),p.disabled=c(H),i(v,t),i(E,n),i(N,r)},[()=>D(),()=>c(H)?A():P(),()=>F(),()=>O()]),f(d,()=>c(z),e=>g(z,e)),b(w,()=>c(B),e=>g(B,e)),f(j,()=>c(V),e=>g(V,e)),a(t,n)};s(w,e=>{c(J)!==`sent`&&e(I)});var U=y(w,2),X=e(U),Z=e=>{var t=G(),n=S(t,!0);l(e=>i(n,e),[()=>k()]),a(e,t)};s(X,e=>{c(J)===`sent`&&e(Z)}),h(U);var Q=y(U,2),$=e=>{var t=K(),n=S(t,!0);l(e=>i(n,e),[()=>c(J)===`rate_limited`?M():N()]),a(e,t)};s(Q,e=>{(c(J)===`rate_limited`||c(J)===`failed`)&&e($)}),h(x),h(o),p(2),l((e,t)=>{C(o,`data-variant`,R()),u(d,1,T(R()===`full`?`title`:`label`)),C(d,`id`,`${L}-heading`),i(v,e),C(x,`aria-label`,t)},[()=>j(),()=>E()]),n(`submit`,x,Y),a(t,r)};s(Z,e=>{e(Q)}),a(r,X),v()}export{H as n,V as r,J as t};