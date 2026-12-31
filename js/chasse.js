/* Los Banditos : choix du gibier (page Chasse)
   portee : en mètres. mm : diamètre du plomb (absent pour une balle). */
(function(){
'use strict';
const P = {
  p9: {nom:'Plomb nº 9', mm:2, portee:[0,20], choke:'Cylindrique'},
  p7: {nom:'Plomb nº 7½', mm:2.4, portee:[0,25], choke:'Cylindrique'},
  p6: {nom:'Plomb nº 6', mm:2.75, portee:[0,30], choke:'Demi-choke'},
  p4: {nom:'Plomb nº 4', mm:3.25, portee:[0,35], choke:'Demi-choke'},
  p2: {nom:'Plomb nº 2', mm:3.75, portee:[0,40], choke:'Plein choke'},
  chev:{nom:'Chevrotine', mm:8.65, portee:[0,25], choke:'Cylindrique'},
  b3006:{nom:'.30-06 Springfield', portee:[150,250]},
  b308:{nom:'.308 Winchester', portee:[100,200]},
  b764:{nom:'7 × 64 Brenneke', portee:[150,250]},
  b270:{nom:'.270 Winchester', portee:[120,220]}
};
const GIBIER = [
  ['Grand gibier',[
    ['sanglier','Sanglier',['b3006','b308','b764','chev'],"À la carabine dès qu'il y a de la distance. La chevrotine ne sert qu'en battue, quand l'animal passe tout près."],
    ['cerf','Cerf',['b3006','b308','b764'],"Une seule balle, bien placée. Le .30-06 garde assez d'énergie jusqu'à 200 m."],
    ['chevreuil','Chevreuil',['b270','b308','b3006'],"Un petit gabarit : le .270 suffit et abîme moins la venaison qu'un gros calibre tiré de près."],
    ['chamois','Chamois',['b764','b270'],"Un tir de montagne, souvent long. Il faut un calibre tendu et un bon appui."]]],
  ['Petit gibier à poil',[
    ['lievre','Lièvre',['p6','p4'],"Le nº 6 suffit au gîte ou à bonne distance. S'il est lancé, passez au nº 4."],
    ['lapin','Lapin',['p7'],"Il détale de près et ne laisse qu'un instant. Une gerbe large et dense pardonne le tir pressé."],
    ['renard','Renard',['p4','p2','b270'],"Plus coriace qu'il n'en a l'air : du gros plomb, ou une balle de .270 à l'affût."]]],
  ['Gibier à plume',[
    ['faisan','Faisan',['p6','p7'],"Le nº 6 pour un oiseau à mi-distance, le nº 7½ s'il part dans vos pieds."],
    ['perdrix','Perdrix',['p7','p6'],"Elle part vite et en compagnie. Nº 7½ de près, nº 6 quand elle prend de l'avance."],
    ['pigeon','Pigeon',['p7'],"Au passage ou à la pose, jusqu'à 25 m. Au-delà, la gerbe s'essouffle."],
    ['canard','Canard',['p4'],"Un plumage épais et des tirs plus longs : le nº 4 frappe encore à 35 m."],
    ['grive','Grive, merle, caille',['p9'],"De tout petits oiseaux, tirés de près avec le plus fin des plombs."]]]
];
const zone = document.getElementById('choix');
if(!zone || !window.LB) return;
const {ARTICLES, prix, lien} = window.LB;
const tous = GIBIER.flatMap(g => g[1]);

zone.innerHTML = `<div class="gibiers">${GIBIER.map(([titre, l]) => `<div role="group" aria-label="${titre}">
  <h3>${titre}</h3>${l.map(([id, nom]) => `<button type="button" data-gibier="${id}">${nom}</button>`).join('')}</div>`).join('')}</div>
  <div class="conseil" id="conseil" aria-live="polite"></div>`;

function charge(cle, max){
  const c = P[cle], balle = !c.mm, [de, a] = c.portee;
  return `<li>
    <div class="charge-tete"><strong>${c.nom}</strong>
      <span>${balle ? 'Carabine, une balle' : 'Calibre 12, ' + c.choke.toLowerCase()}</span></div>
    <div class="portee"><span class="portee-axe"><i style="left:${de/max*100}%;width:${(a-de)/max*100}%"></i></span>
      <span class="portee-txt">${de ? de + ' à ' + a : "jusqu'à " + a} m</span></div></li>`;
}
function vendues(cles){
  const cal = [];
  if(cles.some(k => P[k].mm)) cal.push('Calibre 12');
  if(cles.includes('b308')) cal.push('7,62 × 51 mm');
  if(!P[cles[0]].mm) cal.reverse(); /* la carabine d'abord si c'est le premier conseil */
  const l = ARTICLES.filter(a => cal.includes(a.calibre))
    .sort((a,b) => cal.indexOf(a.calibre) - cal.indexOf(b.calibre) || a.prix - b.prix);
  if(!l.length) return "<p>Aucune arme dans ces calibres n'est au catalogue.</p>";
  return `<ul>${l.map(a => `<li><a href="${lien(a.cat)}#ref-${a.ref}">${a.nom}</a><span>${a.calibre}</span><span>${prix(a.prix)}</span></li>`).join('')}</ul>`
    + (cal.includes('7,62 × 51 mm') ? '<p>Le 7,62 × 51 mm est la version militaire du .308 Winchester.</p>' : '');
}
function montrer(id){
  const g = tous.find(x => x[0] === id) || tous[0];
  zone.querySelectorAll('[data-gibier]').forEach(b => b.setAttribute('aria-pressed', b.dataset.gibier === g[0]));
  /* Une seule échelle par gibier, pour que les barres se comparent */
  const max = g[2].some(c => !P[c].mm) ? 250 : 40;
  document.getElementById('conseil').innerHTML = `<h3>${g[1]}</h3><p class="conseil-txt">${g[3]}</p>
    <h4>Que charger</h4><ul class="charges">${g[2].map(c => charge(c, max)).join('')}</ul>
    <h4>Armes au catalogue</h4><div class="vendues">${vendues(g[2])}</div>`;
}
zone.addEventListener('click', e => {
  const b = e.target.closest('[data-gibier]');
  if(!b) return;
  montrer(b.dataset.gibier);
  history.replaceState(null, '', '#' + b.dataset.gibier);
  if(matchMedia('(max-width:860px)').matches) document.getElementById('conseil').scrollIntoView({block:'start'});
});
montrer(location.hash.slice(1));
})();
