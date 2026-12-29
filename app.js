const $=s=>document.querySelector(s), app=$("#app");
let bag=[];try{bag=JSON.parse(localStorage.edlBag||"[]")}catch{}
const tower=`<svg viewBox="0 0 80 100" fill="none" stroke="currentColor" stroke-width=".6" aria-hidden="true"><path d="M25 92L37 12h6l12 80M16 27h48M20 42h40M37 12L20 27m23-15l17 15M34 32l15 22-20 14 26 24M46 32L31 54l20 14-26 24M0 34q10 8 20-7M60 27q10 15 20 7"/></svg>`;
const visual=(src,alt,cls="",label="Photograph to come")=>src?`<img class="visual" loading="lazy" src="${src}" alt="${alt}">`:`<div class="visual ${cls}" role="img" aria-label="${alt}, placeholder image" style="display:flex;flex-direction:column;justify-content:space-between;padding:1rem">${tower}<b>${label}</b></div>`;
const price=p=>p.price||"Price to be announced";
const card=p=>`<a class="card" href="#/product/${p.id}">${visual(p.images[0],p.name,p.collection)}<h3>${p.name}</h3><p>${COLLECTIONS[p.collection][0]}<br>${price(p)}</p></a>`;
const rows=a=>`<div class="rows">${a.map(([t,d])=>`<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`;
const head=(t,d,c="yellow")=>`<section class="${c} stack"><h1>${t}</h1><p>${d}</p></section>`;

const pages={
home:()=>`<section class="hero"><div class="stack"><h1>Energy is everywhere. We distribute its expression.</h1><p>An exploration of energy through garments, movement, presence and human expression.</p><a class="btn solid" href="#/collections">View collections</a></div>${visual(CONFIG.heroImage,"EDL campaign","","Campaign image to come")}</section>
<section class="white"><h2>Five expressions of energy</h2><div class="grid">${Object.keys(COLLECTIONS).map(k=>card(PRODUCTS.find(p=>p.collection===k))).join("")}</div></section>
<section class="stack"><h2>Presence is communication.</h2><p>People carry, express and transfer energy through behaviour, movement and emotion. This is our creative reading of the word, not a physics claim. EDL gives those states a garment. We do not tell you who to become.</p></section>
<section class="yellow"><h1>Energy works with the eye.</h1></section>
<section class="char stack"><h2>Global Energy Initiative</h2><p>The institution behind the label: a study of energy, identity and movement through clothing.</p><a class="btn" href="#/initiative">Read about the Initiative</a></section>
<section class="stack"><h2>Enter the distribution.</h2><a class="btn solid" href="#/collections">Enter the distribution</a></section>`,

collections:q=>{const f=COLLECTIONS[q]?q:"";return head("Collections","The EDL clothing universe, arranged by state of energy.")+`<section class="stack"><div class="chips">${[["","All"],...Object.entries(COLLECTIONS).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<a class="btn ${(f||"")===k?"solid":""}" href="#/collections${k?"/"+k:""}">${n}</a>`).join("")}</div>${Object.entries(COLLECTIONS).map(([k,[n,d]],i)=>f&&f!==k?"":`<div class="stack" style="padding-top:2rem"><h2>0${i+1} ${n}</h2><p>${d}</p><div class="grid">${PRODUCTS.filter(p=>p.collection===k).map(card).join("")}</div></div>`).join("")}</section>`},

product:id=>{const p=PRODUCTS.find(x=>x.id===id);if(!p)return head("Not found","That garment is not in the distribution. Choose another from Collections.");
const pick=(k,l,a)=>`<div class="chips" role="group" aria-label="${l}"><b>${l}</b>${a.map((v,i)=>`<button data-pick="${k}" aria-pressed="${!i}">${v}</button>`).join("")}</div>`;
const views=(p.images.length?p.images:[0,1,2]).map((_,i)=>i);
return `<section class="hero" style="align-items:start"><div class="stack"><div id="shot">${visual(p.images[0],p.name,p.collection,"Front view to come")}</div><div class="chips">${views.map(i=>`<button data-view="${i}" data-id="${id}" aria-pressed="${!i}">View ${i+1}</button>`).join("")}</div></div><div class="stack"><a href="#/collections/${p.collection}">Back to ${COLLECTIONS[p.collection][0]}</a><h2>${p.name}</h2><p>${p.description}</p><h3>${price(p)}</h3><p>Availability: ${p.availability||"to be announced"}<br>${p.details||"Materials and specifications: to be supplied."}</p>${pick("colour","Colour",p.colours)}${pick("size","Size",p.sizes)}<button class="btn solid" data-add="${id}">Add to bag</button><p id="msg" role="status"></p></div></section><section class="char"><h2>Related garments</h2><div class="grid">${PRODUCTS.filter(x=>x.id!==id).sort((a,b)=>(b.collection===p.collection)-(a.collection===p.collection)).slice(0,3).map(card).join("")}</div></section>`},

initiative:()=>head("Global Energy Initiative","A creative initiative exploring energy, identity, human behaviour, movement and garments.")+`<section>${rows([
["Our origin","EDL began from an observation: energy exists beyond electricity, in how people arrive, move and affect a room."],
["Our purpose","To study expressions of energy and translate them into garments."],
["Our philosophy","Energy is everywhere and takes different forms. Every individual carries a distinct one. It can be controlled, transferred, transformed and distributed."],
["Our vision","A lasting institution where clothing is understood as a medium of expression."],
["Our distribution","Each garment is an energy unit: an idea made physical and released into the world."],
["The future of EDL","New studies, new states and new forms of distribution, built patiently rather than dropped and forgotten."]])}</section>
<section class="white stack"><h2>The distribution journey</h2><p>Our intended operating framework, run by energy operators and, in time, distribution agents. It does not describe certified facilities.</p>${rows([
["01 Formulation","The idea and energy concept are developed."],["02 Design","The concept becomes a garment and visual identity."],["03 Production","Selected materials and specifications become a physical product."],["04 Quality control","Construction, materials, print and consistency are reviewed."],["05 Distribution","Approved energy units are made available."],["06 Activation","The wearer brings the garment into their world."],["Refill","A returning release or restock. Terms to be defined."]])}</section>`,

principles:()=>head("Energy Principles","Each principle gives the physics first, then our creative interpretation. The interpretation is art, not science.")+`<section>${[
["Potential energy","Energy stored because of position or arrangement, such as a raised weight or a stretched spring.","Readiness: what you hold before you act."],
["Kinetic energy","Energy of motion, equal to half of mass times speed squared. Double the speed and it quadruples.","Expression: intention becoming visible."],
["Electrical energy","Energy associated with electric charges and their fields. Circuits and power lines carry it from source to use.","Connection: how one presence reaches another."],
["Energy transfer","Energy moving between systems, for example as work, heat or radiation.","Influence: a mood that crosses a room."],
["Energy transformation","Energy changing form, as when a falling object's potential energy becomes kinetic. The total in an isolated system is conserved.","Change: pressure turned into work."],
["Controlled energy","Not a separate kind of energy. Engineers control when, where and how fast it is transferred, using switches, brakes and valves.","Composure: choosing how your energy lands."],
["Energy deficient","Not a physics classification. Total energy is conserved, but a particular store can run low, like a flat battery, and dispersed energy becomes less available to do useful work.","Depletion: the pause, the empty reserve, the presence that has gone quiet. It is not a flaw to hide."]].map(([t,a,b])=>`<div class="rows"><div><h2 style="font-size:clamp(1.3rem,4vw,1.6rem)">${t}</h2><div class="stack"><p><b>Physics.</b> ${a}</p><p style="color:var(--y)"><b>EDL reading.</b> ${b}</p></div></div></div>`).join("")}</section>`,

contact:()=>head("Contact","General, collaboration and distribution enquiries.")+`<section class="stack">${Object.entries(CONFIG.email).map(([n,e])=>`<p><b>${n} enquiries:</b> ${e?`<a href="mailto:${e}">${e}</a>`:"address coming soon"}</p>`).join("")}<p>${Object.entries(CONFIG.social).map(([n,u])=>u?`<a class="btn" href="${u}">${n}</a>`:`${n}: link coming soon`).join("<br>")}</p><h2>Newsletter</h2><form id="news" class="chips"><label for="em">Email</label><input id="em" name="email" type="email" required><button>Subscribe</button></form><p id="msg" role="status"></p><h2 style="color:var(--y)">#controlledenergy</h2></section>`
};

function route(){const [,r="",a]=location.hash.split("/"),name=pages[r]?r:"home";
app.innerHTML=pages[name](a);
const t=name==="product"?(PRODUCTS.find(p=>p.id===a)||{}).name||"Not found":name[0].toUpperCase()+name.slice(1);
document.title=t+" | Energy Distribution Label";
$('meta[name=description]').content=name==="product"?(PRODUCTS.find(p=>p.id===a)||{}).description||"":t+": Energy Distribution Label, a study of energy through garments.";
document.querySelectorAll("nav a").forEach(l=>l.getAttribute("href")==="#/"+(r==="product"?"collections":r)?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));
$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded",false);
scrollTo(0,0);app.focus({preventScroll:true})}

function draw(){try{localStorage.edlBag=JSON.stringify(bag)}catch{}
$("#count").textContent=bag.reduce((n,i)=>n+i.q,0);
$("#bag").innerHTML=`<div class="stack"><button data-close>Close</button><h2>Your bag</h2>${bag.length?bag.map((i,n)=>`<p><b>${(PRODUCTS.find(p=>p.id===i.id)||{}).name||i.id}</b><br>${i.colour}, ${i.size}, quantity ${i.q}<br><button data-remove="${n}">Remove one</button></p>`).join(""):"<p>Your bag is empty. Choose a garment from Collections.</p>"}${CONFIG.checkoutUrl&&bag.length?`<a class="btn solid" href="${CONFIG.checkoutUrl}">Go to checkout</a>`:`<button disabled>Checkout not yet open</button>`}</div>`}

document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
const press=()=>b.parentElement.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));
if(b.id==="menu")b.setAttribute("aria-expanded",$("#nav").classList.toggle("open"));
if(b.id==="bagBtn")$("#bag").showModal();
if("close" in d)$("#bag").close();
if(d.pick)press();
if(d.view){press();const p=PRODUCTS.find(x=>x.id===d.id);$("#shot").innerHTML=visual(p.images[d.view],p.name,p.collection,["Front","Back","Detail"][d.view]+" view to come")}
if(d.add){const v=k=>$(`[data-pick=${k}][aria-pressed=true]`).textContent,c=v("colour"),s=v("size");
const x=bag.find(i=>i.id===d.add&&i.colour===c&&i.size===s);x?x.q++:bag.push({id:d.add,colour:c,size:s,q:1});draw();$("#msg").textContent="Added to bag."}
if(d.remove){if(--bag[d.remove].q<1)bag.splice(d.remove,1);draw()}});

document.addEventListener("submit",async e=>{e.preventDefault();const m=$("#msg");
if(!CONFIG.newsletterEndpoint){m.textContent="Sign-up is not open yet. Your email was not saved.";return}
try{const r=await fetch(CONFIG.newsletterEndpoint,{method:"POST",body:new FormData(e.target),headers:{Accept:"application/json"}});if(!r.ok)throw 0;m.textContent="Subscribed.";e.target.reset()}catch{m.textContent="Sign-up failed. Try again."}});

addEventListener("hashchange",route);draw();route();
