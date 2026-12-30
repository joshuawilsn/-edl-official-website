/* PAGE LAYOUTS: the wording and HTML of each page. Helpers come first. */
const tower=`<svg viewBox="0 0 80 100" fill="none" stroke="currentColor" stroke-width=".6" aria-hidden="true"><path d="M25 92L37 12h6l12 80M16 27h48M20 42h40M37 12L20 27m23-15l17 15M34 32l15 22-20 14 26 24M46 32L31 54l20 14-26 24M0 34q10 8 20-7M60 27q10 15 20 7"/></svg>`;
const visual=(src,alt,cls="",label="Photograph to come")=>src?`<img class="visual" loading="lazy" src="${src}" alt="${alt}">`:`<div class="visual ${cls}" role="img" aria-label="${alt}, placeholder image" style="display:flex;flex-direction:column;justify-content:space-between;padding:1rem">${tower}<b>${label}</b></div>`;
const price=p=>p.price||"Price to be announced";
const rows=a=>`<div class="rows">${a.map(([t,d])=>`<div><h3>${t}</h3>
<p>${d}</p>
</div>`).join("")}</div>`;
const head=(t,d,c="yellow")=>`<section class="${c} stack"><h1>${t}</h1>
<p>${d}</p>
</section>`;

const get=id=>PRODUCTS.find(p=>p.id===id);
const plate=p=>`<a class="plate r" href="#/product/${p.id}">${visual(p.images[0],p.name,"","In formulation")}<span>${p.name}<b aria-hidden="true">→</b></span></a>`;
const LAB=[
["Potential energy","Energy stored because of position or arrangement, such as a raised weight or a stretched spring.","Readiness: what you hold before you act."],
["Kinetic energy","Energy of motion, equal to half of mass times speed squared.","Expression: intention becoming visible."],
["Electrical energy","Energy associated with electric charges and their fields. Circuits and power lines carry it from source to use.","Connection: how one presence reaches another."],
["Energy transfer","Energy moving between systems, for example as work, heat or radiation.","Influence: a mood that crosses a room."],
["Energy transformation","Energy changing form, as when a falling object's potential energy becomes kinetic. The total in an isolated system is conserved.","Change: pressure turned into work."],
["Controlled energy","Not a separate kind of energy. Engineers control when, where and how fast it is transferred, using switches, brakes and valves.","Composure: choosing how your energy lands."],
["Energy deficient","Not a physics classification. A particular store can run low, like a flat battery, while total energy is conserved.","Depletion: the pause, the presence that has gone quiet."]];
const lab=i=>{const [t,a,b]=LAB[i];return `<p class="kicker">Principle 0${i+1}</p>
<h2>${t}</h2>
<p><b>Physics.</b> ${a}</p>
<p><b>EDL reading (art, not science).</b> ${b}</p>${i===1?`<label for="v">Move the speed, watch the energy</label><input id="v" type="range" min="1" max="5" value="1"><h3 id="ke" role="status">Speed ×1 = energy ×1</h3>`:""}`};
const pages={

/* ---------- Home ---------- */
home:()=>`<section class="hero"><div><p class="kicker">Energy Distribution Label · Global Energy Initiative</p>
<h1>Energy is <em>everywhere.</em></h1>
<div class="stack"><p>We distribute its expression: a study of energy through garments, movement, presence and human expression.</p>
<a class="btn solid" href="#/collections">Enter the distribution</a></div></div><img src="${get("potential-hoodie").images[0]}" alt="Potential Energy Hoodie, back view"></section>
<div class="tick" aria-hidden="true"><div class="kicker">${"Controlled energy · Controlled motion · Distribution of presence · #controlledenergy · ".repeat(6)}</div></div>
<section class="stack"><p class="kicker">The premise</p>
<p class="lead r">Human beings carry energy, express it and transfer it. We study how it looks when it is worn.</p>
<p class="kicker">Five chapters follow</p>
</section>
${CHAPTERS.map(([k,c,ids],i)=>`<section class="chapter ${c}"><div class="stack"><div class="num" aria-hidden="true">0${i+1}</div><h2>${COLLECTIONS[k][0]}</h2>
<p>${COLLECTIONS[k][1]}</p>
<a class="btn" href="#/collections/${k}">Open chapter</a></div><div class="plates">${ids.map(id=>plate(get(id))).join("")}</div></section>`).join("")}
<section class="yellow stack"><h1 class="r">Energy works with the eye.</h1>
<p>Energy is not always visible. Presence is a form of communication.</p>
<a class="btn" href="#/principles">Study the principles</a></section>
<section class="chapter"><div class="stack"><p class="kicker">The institution</p>
<h2>Global Energy Initiative</h2>
</div><div class="stack"><p class="lead">A long study of energy, identity and movement.</p>
<a class="btn solid" href="#/initiative">Read about the Initiative</a></div></section>`,

/* ---------- Collections ---------- */
collections:q=>{const f=COLLECTIONS[q]?q:"";return `<section class="stack"><h1>${f?COLLECTIONS[f][0]:"The collections"}</h1>
<p>${f?COLLECTIONS[f][1]:"Five chapters of one initiative."}</p>
<div class="chips">${[["","All"],...Object.entries(COLLECTIONS).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<a class="btn ${f===k?"solid":""}" href="#/collections${k?"/"+k:""}">${n}</a>`).join("")}</div></section>`+CHAPTERS.filter(x=>!f||x[0]===f).map(([k,c])=>`<section class="${c}"><h2>${COLLECTIONS[k][0]}</h2>
<div class="grid">${PRODUCTS.filter(p=>p.collection===k).map(plate).join("")}</div></section>`).join("")},

/* ---------- Single garment ---------- */
product:id=>{const p=get(id);if(!p)return head("Not found","Choose a garment from Collections.");
const pick=(k,l,a)=>`<div class="chips" role="group" aria-label="${l}"><b>${l}</b>${a.map((v,i)=>`<button data-pick="${k}" aria-pressed="${!i}">${v}</button>`).join("")}</div>`;
return `<section class="product"><div class="stack"><div id="shot">${visual(p.images[0],p.name,"","In formulation")}</div><div class="chips thumbs">${p.images.map((s,i)=>`<button data-view="${i}" data-id="${id}" aria-pressed="${!i}" aria-label="View ${i+1}">${visual(s,"","","")}</button>`).join("")}</div></div><div class="stack info"><a href="#/collections/${p.collection}">← ${COLLECTIONS[p.collection][0]}</a><h1>${p.name}</h1>
<p>${p.description}</p>
<h3>${price(p)}</h3>
<p>Availability: ${p.availability||"to be announced"}<br>${p.details||"Materials and specifications: to be supplied."}</p>${pick("colour","Colour",p.colours)}${pick("size","Size",p.sizes)}<button class="btn solid" data-add="${id}">Add to bag</button><p id="msg" role="status"></p>
</div></section>
<section class="char"><h2>Also in distribution</h2>
<div class="grid">${PRODUCTS.filter(x=>x.id!==id&&x.images.length).sort((a,b)=>(b.collection===p.collection)-(a.collection===p.collection)).slice(0,3).map(plate).join("")}</div></section>`},

/* ---------- Energy Principles ---------- */
principles:()=>`<section class="stack"><h1>Energy principles</h1>
<p>Choose a state. Physics first, then our creative interpretation.</p>
</section>
<section class="lab char"><div class="tabs" role="group" aria-label="Principles">${LAB.map((x,i)=>`<button data-lab="${i}" aria-pressed="${!i}">${x[0]}</button>`).join("")}</div><div class="panel stack" id="panel" aria-live="polite">${lab(0)}</div></section>`,


/* ---------- The Initiative ---------- */
initiative:()=>head("Global Energy Initiative","A creative initiative exploring energy, identity, human behaviour, movement and garments.")+`<section>${rows([
["Our origin","EDL began from an observation: energy exists beyond electricity, in how people arrive, move and affect a room."],
["Our purpose","To study expressions of energy and translate them into garments."],
["Our philosophy","Energy is everywhere and takes different forms. Every individual carries a distinct one. It can be controlled, transferred, transformed and distributed."],
["Our vision","A lasting institution where clothing is understood as a medium of expression."],
["Our distribution","Each garment is an energy unit: an idea made physical and released into the world."],
["The future of EDL","New studies, new states and new forms of distribution, built patiently rather than dropped and forgotten."]])}</section>
<section class="white stack"><h2>The distribution journey</h2>
<p>Our intended operating framework, run by energy operators and, in time, distribution agents. It does not describe certified facilities.</p>${rows([
["01 Formulation","The idea and energy concept are developed."],["02 Design","The concept becomes a garment and visual identity."],["03 Production","Selected materials and specifications become a physical product."],["04 Quality control","Construction, materials, print and consistency are reviewed."],["05 Distribution","Approved energy units are made available."],["06 Activation","The wearer brings the garment into their world."],["Refill","A returning release or restock. Terms to be defined."]])}</section>`,


/* ---------- Contact ---------- */
contact:()=>head("Contact","General, collaboration and distribution enquiries.")+`<section class="stack">${Object.entries(CONFIG.email).map(([n,e])=>`<p><b>${n} enquiries:</b> ${e?`<a href="mailto:${e}">${e}</a>`:"address coming soon"}</p>`).join("")}<p>${Object.entries(CONFIG.social).map(([n,u])=>u?`<a class="btn" href="${u}">${n}</a>`:`${n}: link coming soon`).join("<br>")}</p>
<h2>Newsletter</h2>
<form id="news" class="chips"><label for="em">Email</label><input id="em" name="email" type="email" required><button>Subscribe</button></form><p id="msg" role="status"></p>
<h2 style="color:var(--y)">#controlledenergy</h2>
</section>`
};
