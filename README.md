# Los Banditos

Catalogue d'une armurerie **fictive**, créé pour un serveur roleplay Garry's Mod (DarkRP).

![Los Banditos : un raton laveur masqué, et la mention « site fictif »](assets/partage.jpg)

[Voir le site](https://6c75636173.github.io/los_banditos/)

> [!IMPORTANT]
> Aucun article n'est réel, rien n'est à vendre. Chaque page le dit dans un bandeau et porte une balise `noindex`, pour ne pas sortir dans Google comme une vraie armurerie. Gardez les deux sur toute nouvelle page.

Site 100 % statique : HTML / CSS / JavaScript, sans build ni dépendance.

## Lancer le site chez soi

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python -m http.server 8080
```

puis ouvrir http://localhost:8080/

Déployable tel quel sur GitHub Pages (branche `main`, dossier racine).

## Modifier un article ou un prix

Tout est dans `js/catalogue.js`. Le nombre d'articles, les prix de départ et la recherche se mettent à jour seuls.

## Structure

- `index.html` : accueil, sommaire des rayons et recherche
- `pages/` : une page par rayon, la fiche technique et le guide du chasseur
- `js/catalogue.js` : données (articles, prix, caractéristiques)
- `js/chasse.js` : guide du chasseur (gibier du Tennessee, munitions, portées)
- `js/app.js` : affichage, recherche, tri, thème
- `css/style.css` : styles (thèmes clair et sombre, impression)
- `assets/planches/` : affiches et gravures dessinées pour le site, sauf `cerf.webp` et `frise.webp`, tirées de *Red Dead Redemption 2* (Rockstar Games)
- `assets/icones/`, `assets/polices/` : icônes des rayons, polices Besley et Libre Franklin (licence OFL)
- `assets/partage.jpg` : image affichée quand on partage un lien, sur Discord par exemple
