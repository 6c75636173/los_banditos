# Los Banditos

Catalogue d'une armurerie fictive pour un serveur roleplay Garry's Mod (DarkRP).

En ligne : https://6c75636173.github.io/los_banditos/

Site 100 % statique : HTML / CSS / JavaScript, sans build ni dépendance.

## Voir le site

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
- `assets/` : planches, icônes et polices (Besley et Libre Franklin, licence OFL)

## Note

Projet purement fictionnel : aucun article présenté n'est réel et aucune vente n'est effectuée.
