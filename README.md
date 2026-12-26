# Los Banditos

Catalogue vitrine d'une armurerie fictive — habillé façon catalogue d'époque, *établi en 1977*.

Site 100 % statique : HTML / CSS / JavaScript, sans build ni dépendance.

## Voir le site

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
python -m http.server 8080
```

puis ouvrir http://localhost:8080/

Déployable tel quel sur GitHub Pages (branche `main`, dossier racine).

## Structure

- `index.html` — accueil (rayons, planches gravées, réclames)
- `pages/` — une page par rayon
- `css/style.css` — styles (thème sombre par défaut, variante claire)
- `js/app.js` — données du catalogue + rendu
- `assets/` — gravures et images (`.webp`)
- `cgu.html`, `404.html`, `sitemap.xml`, `robots.txt`

## Note

Projet purement fictionnel : aucun article présenté n'est réel et aucune vente n'est effectuée.
