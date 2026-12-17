# Site de la famille de BRESSY de GUAST

🌐 **En ligne : https://stodinzzz.github.io/arbre-famille/**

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
assets/img/blason-famille.jpg  Vrai blason de la famille (image hervedebressy.pagesperso-orange.fr, via Internet Archive)
assets/img/blason.svg          Blason vectoriel de secours (dessiné d'après la description héraldique)
```

## Mise en ligne — GitHub Pages (gratuit)

Le dossier est un repo git initialisé (commit v1). Étapes :

1. Sur github.com → New repository (ex. `famille-bressy-guast`), **public**, sans README
2. Depuis ce dossier :
   ```bash
   git remote add origin https://github.com/<ton-user>/famille-bressy-guast.git
   git branch -M main
   git push -u origin main
   ```
3. Sur le repo → Settings → Pages → Source : « Deploy from a branch » → Branch `main`, dossier `/ (root)` → Save
4. Le site est en ligne sur `https://<ton-user>.github.io/famille-bressy-guast/`

Alternative sans ligne de commande : sur le repo GitHub → Add file → Upload files → glisser tout le contenu du dossier → commit, puis étape 3.

## Modifier le contenu

- Ajouter/corriger une personne : éditer `assets/js/data.js` (structure documentée en tête du fichier)
- Texte de l'histoire : `histoire.html`
- Style : `assets/css/style.css`
- Puis `git add -A && git commit -m "…" && git push` → le site se met à jour tout seul.
