/* ============================================================
   Los Banditos : guide du chasseur, gibier du Tennessee
   Le choix du gibier et les deux tableaux de la page sont construits
   à partir de ces listes : c'est ici qu'on les modifie.

   CHARGES (dans l'ordre des tableaux)
     nom     : nom affiché
     portee  : portée pratique, en mètres
     mm, nb  : diamètre d'un plomb et nombre par cartouche
               (sans "mm", la charge est une balle)
     choke   : réglage conseillé au calibre 12
     calibre : calibre des armes du catalogue qui la tirent, écrit comme
               dans catalogue.js (à omettre si le catalogue n'en a pas)
     gibier  : texte du tableau, si la liste des animaux ne suffit pas

   GIBIER : [identifiant du lien, nom, nom court pour les tableaux,
             charges conseillées, conseil]
   ============================================================ */
(function(){
'use strict';

const CHARGES = {
  p8:   {nom:'Plomb nº 8', mm:2.3, nb:510, portee:20, choke:'quart de choke', calibre:'Calibre 12'},
  p7:   {nom:'Plomb nº 7½', mm:2.4, nb:440, portee:25, choke:'quart de choke', calibre:'Calibre 12'},
  p6:   {nom:'Plomb nº 6', mm:2.8, nb:280, portee:30, choke:'demi-choke', calibre:'Calibre 12'},
  p5:   {nom:'Plomb nº 5', mm:3.0, nb:210, portee:35, choke:'plein choke', calibre:'Calibre 12'},
  p4:   {nom:'Plomb nº 4', mm:3.3, nb:170, portee:35, choke:'plein choke', calibre:'Calibre 12'},
  a4:   {nom:'Acier nº 4', mm:3.3, nb:240, portee:30, choke:'demi-choke', calibre:'Calibre 12'},
  a2:   {nom:'Acier nº 2', mm:3.8, nb:150, portee:35, choke:'demi-choke', calibre:'Calibre 12'},
  chev: {nom:'Chevrotine 00', mm:8.4, nb:9, portee:30, choke:'demi-choke', calibre:'Calibre 12', gibier:'Coyote, la nuit seulement'},

  b22:  {nom:'.22 Long Rifle', portee:50},
  slug: {nom:'Balle calibre 12', portee:70, choke:'canon cylindrique', calibre:'Calibre 12'},
  b3030:{nom:'.30-30 Winchester', portee:150},
  b223: {nom:'.223 Remington', portee:200, calibre:'5,56 × 45 mm', gibier:'Coyote, le jour seulement'},
  b308: {nom:'.308 Winchester', portee:200, calibre:'7,62 × 51 mm'},
  b270: {nom:'.270 Winchester', portee:220},
  b3006:{nom:'.30-06 Springfield', portee:250}
};

const GIBIER = [
  ['Grand gibier',[
    ['cerf','Cerf de Virginie','cerf',['b3030','b308','b270','slug'],"Le gibier roi du Tennessee. En forêt, les tirs sont courts : le .30-30 ou la balle de calibre 12 suffisent. En lisière de champ, prenez le .308 ou le .270."],
    ['ours','Ours noir','ours',['b3006','b308','slug'],"Il vit surtout dans les montagnes de l'est. Un gros mâle peut dépasser 200 kg : il faut une balle lourde, tirée de près et bien placée."],
    ['wapiti','Wapiti','wapiti',['b3006','b308'],"Disparu au XIXe siècle, il est revenu en 2000 dans les monts Cumberland. C'est le plus gros gibier de l'État : approchez plutôt que de tirer de loin."],
    ['dindon','Dindon sauvage','dindon',['p5','p4'],"Au Tennessee, il compte comme grand gibier. On vise la tête et le cou, jamais le corps : d'où le plein choke, qui garde la gerbe serrée."]]],
  ['Petit gibier à poil',[
    ['ecureuil','Écureuil','écureuil',['b22','p6'],"Il se tient haut dans les chênes et bouge sans arrêt. Le .22 demande un bon appui, le nº 6 pardonne davantage."],
    ['lapin','Lapin à queue blanche','lapin',['p7','p6'],"Il jaillit des ronces à quelques mètres et file en zigzag. Une gerbe ouverte pardonne le tir pressé."],
    ['raton','Raton laveur','raton laveur',['b22','p4'],"On le chasse la nuit avec des chiens, qui le font grimper à un arbre. Il ne reste qu'à tirer posément."],
    ['coyote','Coyote','coyote',['b223','chev'],"Le jour, le .223 porte loin à découvert. La nuit, seul le fusil est permis, sur terrain privé et en saison. C'est le seul cas où la loi autorise la chevrotine."]]],
  ['Gibier à plume',[
    ['colin','Colin de Virginie','colin',['p8','p7'],"La caille du Sud. Toute la compagnie décolle d'un coup, à vos pieds : choisissez un oiseau, pas le groupe."],
    ['gelinotte','Gélinotte huppée','gélinotte',['p7','p6'],"Elle vit sur le plateau de Cumberland et les crêtes de l'est. Elle part en trombe entre les arbres et ne laisse qu'une seconde."],
    ['tourterelle','Tourterelle triste','tourterelle',['p8','p7'],"Rapide, elle zigzague au-dessus des champs moissonnés. Attendez qu'elle soit à moins de 25 m : au-delà, la gerbe s'éclaircit."],
    ['canard','Canard','canard',['a4','a2'],"Du lac Reelfoot au Mississippi. Le plomb est interdit, chargez de l'acier : nº 4 sur les appelants, nº 2 quand ils passent plus haut."]]]
];

const EQUIVALENTS = {
  '7,62 × 51 mm':'Le 7,62 × 51 mm est la version militaire du .308 Winchester.',
  '5,56 × 45 mm':'Le 5,56 × 45 mm est la version militaire du .223 Remington.'
};

const zone = document.getElementById('choix');
if(!zone || !window.LB) return;
const {ARTICLES, prix, lien} = window.LB;
const tous = GIBIER.flatMap(g => g[1]);
const barre = (portee, max, texte) => `<div class="portee"><span class="portee-axe"><i style="width:${portee/max*100}%"></i></span><span class="portee-txt">${texte}</span></div>`;

/* ---------- Choix du gibier ---------- */
zone.innerHTML = `<div class="gibiers">${GIBIER.map(([titre, l]) => `<div role="group" aria-label="${titre}">
  <h3>${titre}</h3>${l.map(([id, nom]) => `<button type="button" data-gibier="${id}">${nom}</button>`).join('')}</div>`).join('')}</div>
  <div class="conseil" id="conseil" aria-live="polite"></div>
  <p class="note choix-note"><strong>Et le cochon sauvage&nbsp;?</strong> Classé nuisible depuis 2011, ce n'est plus un gibier au Tennessee. Les propriétaires l'abattent sur leurs terres.</p>`;

function charge(c, max){
  return `<li>
    <div class="charge-tete"><strong>${c.nom}</strong>
      <span>${c.choke ? 'Calibre 12, ' + c.choke : 'Carabine'}</span></div>
    ${barre(c.portee, max, "jusqu'à " + c.portee + '&nbsp;m')}</li>`;
}

/* Armes et munitions du catalogue pour ces charges, calibre par calibre */
function catalogue(charges){
  const calibres = [...new Set(charges.map(c => c.calibre).filter(Boolean))];
  if(!calibres.length) return "<p>Aucune arme dans ces calibres n'est au catalogue.</p>";
  const ligne = (a, quoi, classe) => `<li${classe ? ` class="${classe}"` : ''}><a href="${lien(a.cat)}#ref-${a.ref}">${a.nom}</a><span>${quoi}</span><span>${prix(a.prix)}</span></li>`;
  return '<ul>' + calibres.map(cal => {
    const armes = ARTICLES.filter(a => a.calibre === cal).sort((a,b) => a.prix - b.prix);
    const vues = armes.length > 5 ? armes.slice(0,4) : armes;
    return vues.map(a => ligne(a, cal)).join('')
      + (armes.length > vues.length ? `<li class="autres"><a href="${lien(armes[0].cat)}">Voir les ${armes.length - vues.length} autres armes en ${cal}</a></li>` : '')
      + ARTICLES.filter(a => CALIBRES[a.nom] === cal).map(a => ligne(a, 'Munition', 'munition')).join('');
  }).join('') + '</ul>' + calibres.filter(c => EQUIVALENTS[c]).map(c => `<p>${EQUIVALENTS[c]}</p>`).join('');
}

function montrer(id){
  const [cle, nom, , cles, conseil] = tous.find(g => g[0] === id) || tous[0];
  const charges = cles.map(c => CHARGES[c]);
  /* Une seule échelle par gibier, pour que les barres se comparent */
  const loin = Math.max(...charges.map(c => c.portee));
  const max = loin <= 40 ? 40 : loin <= 50 ? 50 : 250;
  zone.querySelectorAll('[data-gibier]').forEach(b => b.setAttribute('aria-pressed', b.dataset.gibier === cle));
  document.getElementById('conseil').innerHTML = `<h3>${nom}</h3><p class="conseil-txt">${conseil.replace(/ ([:;?!])/g, '&nbsp;$1')}</p>
    <h4>Que charger</h4><ul class="charges">${charges.map(c => charge(c, max)).join('')}</ul>
    <h4>Au catalogue</h4><div class="vendues">${catalogue(charges)}</div>`;
}
zone.addEventListener('click', e => {
  const b = e.target.closest('[data-gibier]');
  if(!b) return;
  montrer(b.dataset.gibier);
  history.replaceState(null, '', '#' + b.dataset.gibier);
  if(matchMedia('(max-width:860px)').matches) document.getElementById('conseil').scrollIntoView({block:'start'});
});

/* Lien direct vers un gibier (chasse.html#dindon) : on descend jusqu'à sa fiche */
function depuisLien(){
  const id = location.hash.slice(1);
  if(!tous.some(g => g[0] === id)) return false;
  montrer(id);
  (matchMedia('(max-width:860px)').matches ? document.getElementById('conseil') : zone).scrollIntoView({block:'start'});
  return true;
}
if(!depuisLien()) montrer();
window.addEventListener('hashchange', depuisLien);

/* ---------- Tableaux des plombs et des balles ---------- */
const animaux = cle => {
  const l = CHARGES[cle].gibier || tous.filter(g => g[3].includes(cle)).map(g => g[2]).join(', ');
  return l.charAt(0).toUpperCase() + l.slice(1);
};
const grain = mm => `<svg class="grain" width="40" height="40" viewBox="-20 -20 40 40" aria-hidden="true"><circle r="${(mm * 2.1).toFixed(1)}"/></svg>`;
const lignes = (garder, cellules, max) => Object.keys(CHARGES).filter(k => garder(CHARGES[k])).map(k => {
  const c = CHARGES[k];
  return `<tr><th scope="row">${c.nom}</th>${cellules(c)}<td class="g-gibier">${animaux(k)}</td><td class="g-portee">${barre(c.portee, max, c.portee + '&nbsp;m')}</td></tr>`;
}).join('');
document.getElementById('plombs').innerHTML = lignes(c => c.mm, c =>
  `<td class="g-grain">${grain(c.mm)}<span>${c.mm.toFixed(1).replace('.',',')}&nbsp;mm</span></td><td class="g-nb">${c.nb}</td>`, 40);
document.getElementById('balles').innerHTML = lignes(c => !c.mm, () => '', 250);
})();
