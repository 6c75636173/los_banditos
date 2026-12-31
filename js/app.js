/* Los Banditos : affichage du catalogue (données dans catalogue.js) */
(function(){
'use strict';

const RACINE = document.body.dataset.racine || '';
const PAGE = document.body.dataset.page;
const ARMES = ['assaut','sniper','shotgun','smg','poing'];
const DISPO = {stock:'En stock', limite:'Stock limité', commande:'Sur commande'};
const $ = id => document.getElementById(id);
const prix = n => n.toLocaleString('fr-FR').replace(/\s/g,'\u00a0') + '\u00a0$';
const pluriel = (n, mot) => n + '\u00a0' + mot + (n > 1 ? 's' : '');
const compact = s => sansAccent(s).replace(/[\s\-.,×]/g, m => m === '×' ? 'x' : '');
const lien = cat => RACINE + 'pages/' + cat + '.html';
const sansAccent = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const echap = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Liste à plat, avec références attribuées dans l'ordre du catalogue */
let numero = 100;
const ARTICLES = Object.keys(CATS).flatMap(cat => CATS[cat].items.map(([nom, montant, dispo, ref]) => {
  const t = TECHS[nom] || [];
  return {cat, nom, prix:montant, dispo, ref:ref || String(numero++).padStart(4,'0'),
          calibre:t[0], chargeur:t[1], accessoires:t[2], origine:t[3]};
}));
window.LB = {ARTICLES, prix, lien};
ARTICLES.filter(a => CALIBRES[a.nom]).forEach(a => {
  a.pour = ARTICLES.filter(x => x.calibre === CALIBRES[a.nom]).map(x => x.nom).join(', ') || 'Aucune au catalogue';
});
const duRayon = cat => ARTICLES.filter(a => a.cat === cat);

const icone = cat => `<img class="icone" src="${RACINE}assets/icones/${cat}.png" alt="">`;
const dispo = d => `<span class="dispo dispo-${d}">${DISPO[d]}</span>`;

/* ---------- Accueil : sommaire et recherche ---------- */
function sommaire(){
  const lignes = Object.keys(CATS).map(cat => {
    const a = duRayon(cat), min = Math.min(...a.map(x => x.prix));
    return `<li><a href="${lien(cat)}">
      <span class="som-icone">${icone(cat)}</span>
      <span class="som-nom">${CATS[cat].label}</span>
      <span class="som-nb">${pluriel(a.length,'article')}</span>
      <span class="som-prix">dès ${prix(min)}</span></a></li>`;
  }).join('');
  return `<ul class="som-liste">${lignes}</ul>`;
}
function resultats(q){
  const cle = compact(q);
  const l = ARTICLES.filter(a => [a.nom, a.ref, CATS[a.cat].label, CATS[a.cat].single, a.calibre || ''].some(x => compact(x).includes(cle)));
  $('resultatsLive').textContent = l.length ? pluriel(l.length,'résultat') : 'Aucun résultat';
  if(!l.length) return `<p class="vide">Aucun article pour «&nbsp;${echap(q)}&nbsp;». Essayez un nom (M4A1), une référence (0105) ou un calibre (.45 ACP).</p>`;
  return `<ul class="som-liste som-resultats">${l.map(a => `<li><a href="${lien(a.cat)}#ref-${a.ref}">
      <span class="som-ref">${a.ref}</span>
      <span class="som-nom">${a.nom}</span>
      <span class="som-nb">${CATS[a.cat].single}</span>
      <span class="som-prix">${prix(a.prix)}</span></a></li>`).join('')}</ul>`;
}
if($('sommaire')){
  const champ = $('recherche');
  const maj = () => {
    const q = champ.value.trim();
    if(!q) $('resultatsLive').textContent = '';
    $('sommaire').innerHTML = q ? resultats(q) : sommaire();
  };
  champ.addEventListener('input', maj);
  maj();
}

/* ---------- Barre des rayons ---------- */
if($('rayonsNav')){
  $('rayonsNav').innerHTML = '<div class="rayons-nav-inner">' + Object.keys(CATS).map(cat =>
    `<a href="${lien(cat)}"${cat === PAGE ? ' aria-current="page"' : ''}>${CATS[cat].label}</a>`).join('') + '</div>';
  const actif = $('rayonsNav').querySelector('[aria-current]');
  if(actif) actif.parentNode.scrollLeft = actif.offsetLeft - 24;
}

/* ---------- Tarif d'un rayon ---------- */
if($('tarif') && CATS[PAGE]){
  const arme = ARMES.includes(PAGE);
  const cols = [['ref','Réf.'],['nom','Article']]
    .concat(arme ? [['calibre','Calibre'],['chargeur','Chargeur']] : [])
    .concat(PAGE === 'munition' ? [['pour','Armes compatibles']] : [])
    .concat([['dispo','Disponibilité'],['prix','Prix']]);
  const tri = {col:'ref', sens:1};
  const cellule = (a, c) => c === 'prix' ? prix(a.prix) : c === 'dispo' ? dispo(a.dispo) : (a[c] || '');
  const corps = () => duRayon(PAGE).sort((a,b) => tri.sens * (tri.col === 'prix'
      ? a.prix - b.prix
      : String(a[tri.col]).localeCompare(String(b[tri.col]),'fr',{numeric:true})))
    .map(a => `<tr id="ref-${a.ref}">${cols.map(([c]) => c === 'nom'
      ? `<th scope="row" class="c-nom">${a.nom}</th>`
      : `<td class="c-${c}">${cellule(a,c)}</td>`).join('')}</tr>`).join('');
  $('tarif').innerHTML = `<table class="table tarif${arme ? '' : ' tarif-simple'}">
    <caption class="sr-only">Tarif : ${CATS[PAGE].label}</caption>
    <thead><tr>${cols.map(([c,l]) => `<th scope="col" class="c-${c}"><button type="button" data-tri="${c}">${l}</button></th>`).join('')}</tr></thead>
    <tbody>${corps()}</tbody></table>`;
  const marquer = () => $('tarif').querySelectorAll('thead th').forEach(th => {
    if(th.firstChild.dataset.tri === tri.col) th.setAttribute('aria-sort', tri.sens > 0 ? 'ascending' : 'descending');
    else th.removeAttribute('aria-sort');
  });
  marquer();
  $('tarif').addEventListener('click', e => {
    const b = e.target.closest('[data-tri]');
    if(!b) return;
    tri.sens = tri.col === b.dataset.tri ? -tri.sens : 1;
    tri.col = b.dataset.tri;
    $('tarif').querySelector('tbody').innerHTML = corps();
    marquer();
  });
  /* Arrivée depuis la recherche : l'article visé est mis en évidence */
  const viser = () => {
    $('tarif').querySelectorAll('.vise').forEach(x => x.classList.remove('vise'));
    const l = /^#ref-\d+$/.test(location.hash) && document.querySelector(location.hash);
    if(l){ l.classList.add('vise'); l.scrollIntoView({block:'center'}); }
  };
  viser();
  window.addEventListener('hashchange', viser);
}

/* ---------- Fiche technique ---------- */
if($('fiche')){
  $('fiche').innerHTML = `<table class="table fiche">
    <caption class="sr-only">Caractéristiques des armes du catalogue</caption>
    <thead><tr><th scope="col">Arme</th><th scope="col">Calibre</th><th scope="col">Chargeur</th><th scope="col">Accessoires</th><th scope="col">Origine</th></tr></thead>
    ${ARMES.map(cat => `<tbody>
      <tr class="groupe"><th colspan="5" scope="rowgroup"><a href="${lien(cat)}">${CATS[cat].label}</a></th></tr>
      ${duRayon(cat).map(a => `<tr><th scope="row" class="c-nom">${a.nom}<span class="ref">${a.ref}</span></th>
        <td class="c-calibre">${a.calibre || ''}</td><td class="c-chargeur">${a.chargeur || ''}</td>
        <td class="c-acc">${a.accessoires === '—' ? 'Aucun' : a.accessoires || ''}</td><td class="c-origine">${a.origine || ''}</td></tr>`).join('')}
    </tbody>`).join('')}</table>`;
}

/* ---------- Agrandissement des planches ---------- */
const planches = document.querySelectorAll('[data-zoom]');
if(planches.length && window.HTMLDialogElement){
  const d = document.createElement('dialog');
  d.className = 'visionneuse';
  d.setAttribute('aria-label','Planche agrandie');
  d.innerHTML = '<button type="button" class="btn">Fermer</button><img alt="">';
  document.body.appendChild(d);
  d.addEventListener('click', e => { if(e.target.tagName !== 'IMG') d.close(); });
  planches.forEach(b => b.addEventListener('click', () => {
    d.querySelector('img').src = b.querySelector('img').src;
    d.querySelector('img').alt = b.getAttribute('aria-label').replace('Agrandir la planche : ','Planche : ');
    d.showModal();
  }));
}

/* ---------- Thème et impression ---------- */
const racine = document.documentElement, bouton = $('themeToggle');
const nommer = () => { bouton.textContent = racine.dataset.theme === 'dark' ? 'Thème clair' : 'Thème sombre'; };
nommer();
bouton.addEventListener('click', () => {
  const sombre = racine.dataset.theme !== 'dark';
  if(sombre) racine.dataset.theme = 'dark'; else delete racine.dataset.theme;
  try{ localStorage.setItem('maison-theme', sombre ? 'dark' : 'light'); }catch(e){}
  nommer();
});
document.querySelectorAll('[data-imprimer]').forEach(b => b.addEventListener('click', () => window.print()));
})();
