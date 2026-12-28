(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
html body .strip{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
html .strip>*{margin:0!important;padding:8px 10px!important;width:auto!important}
html .strip>.endday-bar{flex:1;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
html #bar #hlp{width:auto!important;margin:0!important;padding:8px 12px!important;flex:none}
html #v .kp.kp3{grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
html #v .kp .k{padding:10px 12px!important;text-align:left}
html #v .k small{font-size:14px;font-weight:600}html #v .k b{font-size:24px}
html .k.cg{border-top-color:#22c55e!important;background:#22c55e1f!important}
html .k.cy{border-top-color:#f5b700!important;background:#f5b7001f!important}
html .k.cr{border-top-color:#ef4444!important;background:#ef44441f!important}
html .b1,html #inst{background:#1668e3!important;color:#fff!important}
html .endday-btn{background:#dc2626!important;color:#fff!important}
@media(max-width:1100px){html #v .kp.kp3{grid-template-columns:repeat(3,minmax(0,1fr))}}
html[data-dev=phone] #v .kp.kp3{grid-template-columns:1fr 1fr}
html[data-dev=phone] #v .k b{font-size:20px}
html[data-dev=phone] .strip{flex-direction:column;align-items:stretch}
html[data-dev=phone] .strip>*{width:100%!important}
html[data-dev=phone] button,html[data-dev=phone] select{min-height:44px}
html[data-dev=phone] body{overflow-x:hidden}
html[data-dev=phone] #v .cd{overflow-x:auto;max-width:100%}
html[data-dev=phone] #inst{bottom:84px!important;left:auto!important;right:10px!important;width:auto!important}
</style>`);
const nav=getNAV;getNAV=()=>{const n=nav(),w=n.findIndex(a=>a[0]==='wallet'),u=n.findIndex(a=>a[0]==='ud');if(w>u&&u>=0){const [x]=n.splice(w,1);n.splice(u+1,0,x)}return n};
const r0=render;render=function(){r0();
const h=$('#hlp');if(h&&h.parentElement!==$('#bar'))$('#bar').appendChild(h);
if(h)h.style.display='';
if(S.v!=='dash')return;
const v=$('#v'),top=[$('#licDash'),$('#activeBranch')?.closest('.cd'),v.querySelector('.endday-bar')].filter(Boolean);
if(top.length){const s=document.createElement('div');s.className='strip';top[0].before(s);s.append(...top)}
v.querySelectorAll('.k').forEach(k=>{const t=k.querySelector('small')?.textContent||'';k.classList.add(/low|expir|pending/i.test(t)?'cr':/udhaar/i.test(t)?'cy':/sales|profit|ready/i.test(t)?'cg':'k')});
v.querySelector('.two')?.remove();
const today=new Date().toDateString(),here=x=>!x.branch||x.branch===D.activeBranch;
const row=(a,b)=>`<div class="ls" style="display:flex;justify-content:space-between;gap:8px;margin:6px 0"><span>${esc(a)}</span><b>${esc(b)}</b></div>`;
const box=(t,rows,to)=>`<div class="cd"><h4>${t}</h4>${rows.join('')||'<p class="mt">Abhi koi nahin</p>'}<button class="b2" data-v="${to}">Sab dekhen</button></div>`;
const bills=D.bills.filter(b=>here(b)&&new Date(b.t).toDateString()===today).slice(-8).reverse().map(b=>row('#'+b.no+' '+(b.cust||'Walk-in'),fm(b.tot)));
const ready=(D.rep||[]).filter(r=>here(r)&&/ready|tayy?ar|complete/i.test(r.st)).map(r=>row(r.n+' '+(r.ph||''),r.st));
v.querySelector('.chart-wrap')?.insertAdjacentHTML('afterend',`<div class="two">${box('Aaj ke bill',bills,'bill')}${getNAV().some(a=>a[0]==='rep')?box('Tayyar repairs',ready,'rep'):''}</div>`)};
render()})();
