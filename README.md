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
arbre.html            Arbre généalogique en liste cliquable (recherche + filtre lignée directe + fiches)
histoire.html         Notice familiale : origines, 1781, armes & devise, fiefs, références
assets/css/style.css  Style (azur & or)
assets/js/data.js     Données : 116 personnes structurées (parents, unions, enfants, bios, Sosa)
assets/js/app.js      Navbar + modale « fiche personnage »
assets/js/arbre.js    Rendu de l'arbre
assets/img/blason-famille.jpg  Vrai blason de la famille (image hervedebressy.pagesperso-orange.fr, via Internet Archive)
assets/img/blason.svg          Blason vectoriel de secours (dessiné d'après la description héraldique)
```

## Mise en ligne — GitHub Pages (déjà en place)

- Repo : `stodinzzz/arbre-famille` (public), Pages activé (branche `main`, racine `/`)
- Site live : **https://stodinzzz.github.io/arbre-famille/**
- Déploiement : **push SSH (clé `~/.ssh/id_ed25519_github` enregistrée sur GitHub), aucun token nécessaire** :
  ```bash
  git add -A && git commit -m "…" && git push
  ```
  Le site se met à jour automatiquement en ~1 min.

## Modifier le contenu

- Ajouter/corriger une personne : éditer `assets/js/data.js` (structure documentée en tête du fichier)
- Texte de l'histoire : `histoire.html`
- Style : `assets/css/style.css`
- Puis `git add -A && git commit -m "…" && git push` (SSH, aucun token) → le site se met à jour tout seul.
