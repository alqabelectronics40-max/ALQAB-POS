(()=>{
const X=()=>{const x=D.x=D.x||{};x.imei=x.imei||[];x.emi=x.emi||[];x.wal=x.wal||[];return x};
const staff=()=>localStorage.getItem('am_staff')==='1'&&!!X().pin;
const day=t=>new Date(t||Date.now()).toLocaleDateString('en-CA');
const done=()=>{save();render()};
const btn=(k,label,help,id='')=>`<button class="b1" data-f="${k}" data-id="${id}" data-h="${help}">${label}</button>`;
const card=(title,body)=>`<div class="cd fx" style="margin-top:12px"><h4>${title}</h4>${body}</div>`;
const row=(a,b)=>`<div class="ls" style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin:6px 0"><span>${a}</span><span>${b}</span></div>`;
const wa=(ph,text)=>window.open('https://wa.me/'+String(ph||'').replace(/\D/g,'').replace(/^0/,'92')+'?text='+encodeURIComponent(text));
const slow=n=>{const sold=new Set();D.bills.filter(b=>Date.now()-b.t<n*864e5).forEach(b=>(b.lines||[]).forEach(l=>sold.add(l.id??l.n)));return D.items.filter(i=>i.q>0&&!sold.has(i.id)&&!sold.has(i.n))};
const addM=(d,m)=>{const x=new Date(d);x.setMonth(x.getMonth()+m);return day(x)};
const findImei=q=>{const r=X().imei.find(m=>m.i===q.trim());if(!r)return alert('Ye IMEI record mein nahin.');alert(r.name+'\n'+(r.sold?'Bika: '+r.sold+'\nGrahak: '+(r.cust||'-')+'\nWarranty '+addM(r.sold,r.war)+' tak':'Abhi stock mein hai'))};
const act={
imei:()=>form('IMEI darj karen',[{k:'item',l:'Item',o:D.items.map(i=>({v:i.id,l:i.n}))},{k:'i',l:'IMEI (15 digit)'},{k:'war',l:'Warranty (mahine)',t:'number',v:12}],v=>{if(!/^\d{15}$/.test(v.i))return '15 digit likhen';if(X().imei.some(m=>m.i===v.i))return 'Ye IMEI pehle se hai';const it=D.items.find(i=>String(i.id)===v.item);if(!it)return 'Pehle Stock mein item add karen';X().imei.push({i:v.i,item:it.id,name:it.n,war:+v.war||0});done()}),
find:()=>form('IMEI se warranty dekhen',[{k:'i',l:'IMEI'}],v=>{findImei(v.i)}),
used:()=>form('Purana phone khareeden',[{k:'seller',l:'Bechne wale ka naam'},{k:'ph',l:'Phone number'},{k:'model',l:'Model'},{k:'i',l:'IMEI'},{k:'k',l:'Khareed qeemat',t:'number'},{k:'p',l:'Bechne ki qeemat',t:'number'}],v=>{if(!v.seller||!v.model||!/^\d{15}$/.test(v.i)||!(+v.k>0))return 'Naam, model, 15 digit IMEI aur qeemat zaroori hain';if(X().imei.some(m=>m.i===v.i))return 'Ye IMEI pehle se hai';const it={id:D.id++,n:v.model+' (Used)',c:'',u:'Piece',q:1,k:+v.k,p:+v.p||+v.k,branch:D.activeBranch};D.items.push(it);X().imei.push({i:v.i,item:it.id,name:it.n,war:0,from:v.seller,fph:v.ph,date:day()});done()}),
emi:()=>form('Nayi qist',[{k:'name',l:'Grahak'},{k:'ph',l:'WhatsApp number'},{k:'total',l:'Kul raqam',t:'number'},{k:'adv',l:'Advance',t:'number',v:0},{k:'m',l:'Mahana qist',t:'number'},{k:'due',l:'Agli tareekh',t:'date'}],v=>{if(!v.name||!(+v.total>0)||!(+v.m>0)||!v.due||+v.adv<0||+v.adv>+v.total)return 'Sab khane sahi bharen';X().emi.push({id:Date.now(),name:v.name,ph:v.ph,total:+v.total,paid:+v.adv,m:+v.m,due:v.due});done()}),
pay:id=>{const e=X().emi.find(e=>e.id==id),left=e.total-e.paid,a=+prompt('Wasool raqam (baqi '+left+')',Math.min(e.m,left));if(a>0&&a<=left){e.paid+=a;e.due=addM(e.due,1);done()}},
rem:id=>{const e=X().emi.find(e=>e.id==id);wa(e.ph,`${e.name}, aap ki qist ${Math.min(e.m,e.total-e.paid)} ki tareekh ${e.due} hai. ${D.cfg.name}`)},
wal:()=>form('Easyload / Wallet entry',[{k:'svc',l:'Service',o:['Easypaisa','JazzCash','Load']},{k:'type',l:'Qisam',o:['Cash aaya','Cash gaya']},{k:'amt',l:'Raqam',t:'number'},{k:'com',l:'Commission',t:'number',v:0}],v=>{if(!(+v.amt>0))return 'Raqam likhen';X().wal.push({t:Date.now(),svc:v.svc,type:v.type,amt:+v.amt,com:+v.com||0});done()}),
order:()=>{const l=D.items.filter(i=>i.q<=3);if(!l.length)return alert('Koi item kam nahin.');wa(prompt('Supplier ka WhatsApp number')||'','Order:\n'+l.map(i=>i.n+' (stock '+i.q+')').join('\n'))},
pin:()=>{const p=prompt('Naya owner PIN (4 ya zyada digit)');if(/^\d{4,}$/.test(p||'')){X().pin=p;done()}else if(p)alert('Sirf 4 ya zyada digit.')},
lock:()=>{if(!X().pin)return alert('Pehle owner PIN banayen.');localStorage.setItem('am_staff','1');S.v='dash';render()},
unlock:()=>{if(prompt('Owner PIN')===X().pin){localStorage.removeItem('am_staff');render()}else alert('Ghalat PIN')},
tour:()=>start()};
const nav0=getNAV;getNAV=()=>{const n=[...nav0(),['wallet','Easyload & Wallet']];return staff()?n.filter(a=>['dash','bill','ud','customers','wallet'].includes(a[0])):n};
const r0=render;render=function(){r0();const v=$('#v'),x=X(),add=h=>v.insertAdjacentHTML('beforeend',h);
if(S.v==='wallet'){const t=x.wal.filter(w=>day(w.t)===day()),s=k=>t.filter(w=>w.type===k).reduce((a,w)=>a+w.amt,0);v.innerHTML=card('Easyload & Wallet',btn('wal','Nayi entry','Easypaisa, JazzCash ya load ka len den likhen.')+row('Aaj cash aaya',fm(s('Cash aaya')))+row('Aaj cash gaya',fm(s('Cash gaya')))+row('Aaj commission',fm(t.reduce((a,w)=>a+w.com,0)))+x.wal.slice(-50).reverse().map(w=>row(day(w.t)+' '+w.svc+' '+w.type,fm(w.amt))).join(''))}
if(S.v==='stock')add(card('IMEI aur purane phone',btn('imei','IMEI darj karen','Stock ke phone ka IMEI aur warranty save karen.')+' '+btn('find','Warranty check','IMEI likh kar bikri aur warranty dekhen.')+' '+btn('used','Purana phone khareeden','Bechne wale ka record rakh kar phone stock mein daalen.')+x.imei.slice(-50).reverse().map(m=>row(esc(m.name)+'<br><small>'+m.i+(m.from?' | '+esc(m.from)+' '+esc(m.fph):'')+'</small>',m.sold?'Bika '+m.sold:'Stock mein')).join('')));
if(S.v==='bill')add(card('Warranty',btn('find','IMEI check','Grahak wapas aaye to IMEI se warranty dekhen.')));
if(S.v==='ud')add(card('Qist hisab',btn('emi','Nayi qist','Grahak ki qist shuru karen.')+x.emi.map(e=>row(esc(e.name)+'<br><small>Baqi '+fm(e.total-e.paid)+' | '+esc(e.due)+'</small>',e.total>e.paid?btn('pay','Wasool','Qist wasool karen.',e.id)+' '+btn('rem','Yaad-dehani','WhatsApp par qist yaad karayen.',e.id):'Mukammal')).join('')));
if(S.v==='sup')add(card('Order list',btn('order','WhatsApp par order bhejen','Kam stock wale sab items supplier ko bhejen.')));
if((S.v==='rpt'||S.v==='dash')&&!staff()){const a=slow(60);add(card('60 din se nahin bika: '+a.length,S.v==='rpt'?a.map(i=>row(esc(i.n),'Qty '+i.q)).join('')+'<h4>90 din: '+slow(90).length+'</h4>':btn('rpt','List dekhen','Na bikne wale maal ki list kholen.')))}
if(S.v==='set')add(card('Staff aur guide',btn('pin','Owner PIN banayen','Staff mode se wapsi ka PIN.')+' '+btn('lock','Staff mode on','Munafa, stock, reports aur settings chhup jate hain.')+' '+btn('tour','App guide chalayen','Har feature ek ek kar ke samjhata hai.')));
if(staff()){add(btn('unlock','Owner mode','PIN se poori app kholen.'));document.querySelectorAll('.k').forEach(k=>{if(/profit/i.test(k.textContent))k.remove()})}};
act.rpt=()=>{S.v='rpt';render()};
const n0=D.bills.length;let seen=n0;const s0=save;save=function(){if(D.bills.length>seen && Date.now()-D.bills[D.bills.length-1].t<5000){const b=D.bills[D.bills.length-1];(b.lines||[]).forEach(l=>{for(let k=0;k<l.q;k++){const free=X().imei.filter(m=>!m.sold&&(m.item===l.id||m.name===l.n));if(!free.length)break;const p=prompt(l.n+': bikne wala IMEI\n'+free.map(m=>m.i).join('\n'),free[0].i),m=free.find(m=>m.i===p);if(m){m.sold=day();m.cust=b.cust}}})}seen=D.bills.length;s0()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){act[b.dataset.f](b.dataset.id);return}if(staff()&&/delete|🗑/i.test(e.target.closest('button')?.textContent||'')){e.stopPropagation();e.preventDefault();alert('Staff delete nahin kar sakta.')}},true);
const about={dash:'Aaj ki bikri aur dukaan ka khulasa.',bill:'Bill banayen aur print karen.',stock:'Maal, IMEI aur purane phone.',ud:'Udhaar aur qist.',sup:'Suppliers aur order list.',expenses:'Dukaan ke kharche.',customers:'Grahakon ka record.',branches:'Apni branches.',rpt:'Reports aur na bikne wala maal.',set:'Settings, staff PIN aur guide.',wallet:'Easypaisa, JazzCash aur load.'};
function start(){const steps=[],shown=n=>n.getClientRects().length;getNAV().forEach(([v,label])=>steps.push({v,label}));let i=0,list=[];
for(const s of steps){S.v=s.v;render();list.push({v:s.v,text:'<b>'+esc(s.label)+'</b><br>'+(about[s.v]||''),sel:`.nv[data-v="${s.v}"]`});
[...document.querySelectorAll('#v [data-h]')].forEach(n=>list.push({v:s.v,sel:`#v [data-f="${n.dataset.f}"]`,text:'<b>'+n.textContent+'</b><br>'+n.dataset.h}));
TIPS.forEach(([q,t])=>{if([...document.querySelectorAll(q)].some(shown))list.push({v:s.v,sel:q,text:t})})}
const o=document.body.appendChild(document.createElement('div'));o.style.cssText='position:fixed;inset:0;z-index:99999';
const show=()=>{const s=list[i];S.v=s.v;render();const el=[...document.querySelectorAll(s.sel)].find(shown);el?.scrollIntoView({block:'center'});
const r=el?el.getBoundingClientRect():{left:0,top:0,right:0,bottom:0},W=innerWidth,H=innerHeight;
const blur=(l,t,w,h)=>`<div style="position:fixed;left:${l}px;top:${t}px;width:${Math.max(0,w)}px;height:${Math.max(0,h)}px;backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);background:#020817aa"></div>`;
o.innerHTML=blur(0,0,W,r.top)+blur(0,r.bottom,W,H-r.bottom)+blur(0,r.top,r.left,r.bottom-r.top)+blur(r.right,r.top,W-r.right,r.bottom-r.top)+`<div style="position:fixed;left:12px;right:12px;${r.top>H/2?'top':'bottom'}:12px;max-width:420px;margin:auto;background:#0e1a36;color:#fff;border:2px solid #35a5ff;border-radius:14px;padding:14px">${i+1} / ${list.length}<p>${s.text}</p><button class="b2" data-q>Band karen</button> <button class="b1" data-n>${i<list.length-1?'Next':'Samajh gaya'}</button></div>`;
o.querySelector('[data-q]').onclick=end;o.querySelector('[data-n]').onclick=()=>++i<list.length?show():end()};
const end=()=>{o.remove();localStorage.setItem('am_tour3','1');S.v='dash';render()};show()}
const wait=setInterval(()=>{if(localStorage.getItem('am_tour3'))return clearInterval(wait);if(D.cfg.onboarded&&localStorage.getItem('am_device')&&!document.querySelector('#auth,#lic,.fwov,.wcard,.ov,#v2m,#tour')){clearInterval(wait);start()}},1500);
render()})();
