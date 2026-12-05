# Site portfolio de Clément Garnier

Site statique : aucun serveur, aucune base de données, rien à installer.

## Contenu du dossier
- `index.html` : la page (l'en-tête et le menu ; le contenu est généré par script.js)
- `style.css` : toute la mise en page, les couleurs et les thèmes clair et sombre
- `fonts.css` et `fonts/` : les polices (Space Grotesk, Source Sans 3, Zilla Slab), hébergées avec le site
- `script.js` : les données (projets, écoles, entreprises, textes FR/EN) et l'affichage
- `lib/` : three.js pour la visionneuse 3D
- `img/`, `vid/`, `cad/`, `doc/` : images, vidéos, modèles 3D et CV

## Voir le site sur son ordinateur
Un double-clic sur index.html marche presque partout, mais la visionneuse 3D a besoin d'un petit serveur :
ouvrir un terminal dans ce dossier, taper `python -m http.server 8000`, puis aller sur http://localhost:8000

## Mettre en ligne gratuitement (Netlify)
1. Créer un compte gratuit sur https://app.netlify.com/signup
2. Aller sur https://app.netlify.com/drop et glisser ce dossier entier.
3. Dans Project configuration > Change project name, mettre par exemple `clement-garnier`.
   L'adresse devient https://clement-garnier.netlify.app
4. Pour une mise à jour : onglet Deploys du projet, glisser à nouveau le dossier.

## Alternative : GitHub Pages
1. Créer un dépôt public nommé `<votre-identifiant>.github.io`.
2. Y déposer le contenu de ce dossier (Add file > Upload files).
3. Settings > Pages > Deploy from a branch > main / root.
   L'adresse devient https://<votre-identifiant>.github.io (quelques minutes d'attente).

## Ajouter un projet
Dans `script.js`, chercher `const P=[` et ajouter une entrée sur le modèle des autres
(id, org, dates, titre et textes en ["français","english"], image). Sans champ `body`,
la page détaillée utilise automatiquement le modèle de rapport. Les écoles et entreprises
sont dans `const ORG=`.
