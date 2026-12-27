const q=s=>document.querySelector(s);
const eur=n=>n.toLocaleString('fr-FR',{style:'currency',currency:'EUR'});
// Retire les fonctions non branchées
q('[data-page="automation"]').remove();
q('[data-page="assistant"] span').textContent='Modèle de réponse';
q('.notice span').textContent='Vos données restent sur cet appareil. Sauvegardez-les régulièrement depuis les paramètres.';
q('.demo-pill').remove();
const extra={address:'Adresse',phone:'Téléphone',siret:'SIRET'};
q('#main').insertAdjacentHTML('beforeend',`<section class="page" id="page-devis"><div class="page-heading"><div><h1>Devis</h1><p class="sub">Créez un devis et enregistrez-le en PDF.</p></div></div>
<form id="qForm" class="card" style="display:grid;gap:10px">
<input class="input" id="qClient" placeholder="Nom du client" list="qList" required><datalist id="qList"></datalist>
<input class="input" id="qAddr" placeholder="Adresse du client">
<div id="qLines" style="display:grid;gap:10px"></div><button type="button" class="btn secondary" id="qAdd">Ajouter une ligne</button>
<label>TVA <select class="input" id="qVat"><option value="20">20 %</option><option value="10">10 %</option><option value="5.5">5,5 %</option><option value="0">Non applicable (art. 293 B du CGI)</option></select></label>
<button class="btn primary">Créer le devis</button></form><div class="card"><div id="qSaved" class="list"></div></div>
<div class="card" style="display:grid;gap:10px"><h2>Vos coordonnées sur le devis</h2>${Object.entries(extra).map(([k,v])=>`<input class="input" data-co="${k}" placeholder="${v}">`).join('')}</div></section>`);
const nav=document.createElement('button');nav.className='nav';nav.dataset.page='devis';nav.innerHTML='€ <span>Devis</span>';nav.onclick=()=>page('devis');q('[data-page="tasks"]').before(nav);
function addLine(){q('#qLines').insertAdjacentHTML('beforeend','<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px"><input class="input d" placeholder="Prestation" style="grid-column:1/-1" required><input class="input n" type="number" min="0.01" step="0.01" value="1" aria-label="Quantité" required><input class="input p" type="number" min="0" step="0.01" placeholder="Prix unitaire HT" required></div>')}
q('#qAdd').onclick=addLine;addLine();
document.querySelectorAll('[data-co]').forEach(i=>{i.value=db.company[i.dataset.co]||'';i.onchange=()=>{db.company[i.dataset.co]=i.value;save()}});
q('#saveSettings').onclick=()=>{Object.assign(db.company,{name:q('#companyName').value,email:q('#companyEmail').value,sender:q('#senderName').value,currency:q('#currency').value});save();toast('Paramètres enregistrés')};
function listQuotes(){q('#qSaved').innerHTML=(db.devis||[]).map((d,i)=>`<div class="list-row"><div><b>${esc(d.num)}</b><small>${esc(d.client)}</small></div><button class="text-btn" data-q="${i}">PDF</button></div>`).join('')||'<div class="empty">Aucun devis enregistré.</div>';q('#qList').innerHTML=db.leads.map(l=>`<option value="${esc(l.company||l.name)}">`).join('')}
function printQuote(d){const c=d.co,ht=d.lines.reduce((a,l)=>a+Math.round(l.n*l.p*100)/100,0),tva=Math.round(ht*d.vat)/100,date=new Date(d.date);
q('#print').innerHTML=`<h1>Devis ${esc(d.num)}</h1><p><b>${esc(c.name)}</b><br>${[c.address,c.phone,c.email,c.siret&&'SIRET '+c.siret].filter(Boolean).map(esc).join('<br>')}</p><p style="text-align:right"><b>${esc(d.client)}</b><br>${esc(d.addr)}</p><p>Date : ${date.toLocaleDateString('fr-FR')}. Valable 30 jours.</p><table><tr><th>Prestation</th><th>Qté</th><th>Prix HT</th><th>Total HT</th></tr>${d.lines.map(l=>`<tr><td>${esc(l.d)}</td><td>${l.n}</td><td>${eur(l.p)}</td><td>${eur(l.n*l.p)}</td></tr>`).join('')}</table><p style="text-align:right">Total HT : ${eur(ht)}<br>${d.vat?`TVA ${d.vat} % : ${eur(tva)}`:'TVA non applicable, art. 293 B du CGI'}<br><b>Total à payer : ${eur(ht+tva)}</b></p><p>Bon pour accord, date et signature :</p>`;window.print()}
q('#qForm').onsubmit=e=>{e.preventDefault();db.devis=db.devis||[];const y=new Date().getFullYear(),seq=Math.max(0,...db.devis.map(d=>+d.num.split('-')[2]||0))+1;
const d={num:`D-${y}-${String(seq).padStart(3,'0')}`,date:new Date().toISOString(),client:q('#qClient').value,addr:q('#qAddr').value,vat:+q('#qVat').value,co:{...db.company},lines:[...q('#qLines').children].map(r=>({d:r.querySelector('.d').value,n:+r.querySelector('.n').value,p:+r.querySelector('.p').value}))};
db.devis.unshift(d);save();listQuotes();e.target.reset();q('#qLines').innerHTML='';addLine();printQuote(d)};
q('#qSaved').onclick=e=>{const i=e.target.dataset.q;if(i!==undefined)printQuote(db.devis[i])};
nav.addEventListener('click',listQuotes);listQuotes();
document.body.insertAdjacentHTML('beforeend','<div id="print"></div>');
document.head.insertAdjacentHTML('beforeend','<style>#print{display:none}@media print{body>*{display:none!important}body{background:#fff;color:#000}#print{display:block!important;font:13px sans-serif}#print table{width:100%;border-collapse:collapse}#print td,#print th{border-bottom:1px solid #ccc;padding:6px;text-align:left;min-width:0}}</style>');
// Restauration d'une sauvegarde
q('#backupData').insertAdjacentHTML('afterend',' <label class="btn secondary">Restaurer une sauvegarde<input type="file" accept=".json" id="restore" hidden></label>');
q('#restore').onchange=async e=>{try{const x=JSON.parse(await e.target.files[0].text()),ok=v=>/^[\w-]+$/.test(v);
if(!x.company||!x.automations||![...x.leads,...x.tasks].every(o=>ok(o.id))||!x.leads.every(l=>['Nouveau','À relancer','En cours','Converti','Perdu'].includes(l.status)))throw 0;
if(confirm('Remplacer les données actuelles par cette sauvegarde ?')){localStorage.setItem(KEY,JSON.stringify(x));location.reload()}}catch{alert('Fichier de sauvegarde non valide.')}};
