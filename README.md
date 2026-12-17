# Site de la famille de BRESSY de GUAST

Site statique (HTML/CSS/JS pur, aucune dépendance) generated from the iCloud note
« Filiation BRESSY » (notice de Maurice de BRESSY de GUAST, 1832-1872, amendée par Hervé de BRESSY).

## Lancer en local

```bash
cd site-famille-bressy
python3 -m http.server 8765
# puis ouvrir http://127.0.0.1:8765/
```

## Structure

```
index.html            Accueil : blason (SVG), devise, cartes de navigation
arbre.html            Arbre généalogique cliquable (recherche + filtre lignée directe)
histoire.html         Notice familiale : origines, 1781, armes & devise, fiefs, références
assets/css/style.css  Style (azur & or)
assets/js/data.js     Données : 116 personnes structurées (parents, unions, enfants, bios, Sosa)
assets/js/app.js      Navbar + modale « fiche personnage »
assets/js/arbre.js    Rendu de l'arbre
assets/img/blason.svg Blason dessiné d'après la description héraldique de la note
```

## Pour héberger en ligne (gratuit)

- GitHub Pages : pousser le dossier dans un repo, Settings → Pages → Deploy from branch
- Netlify Drop : glisser-déposer le dossier sur app.netlify.com/drop
- Cloudflare Pages : idem, gratuit
