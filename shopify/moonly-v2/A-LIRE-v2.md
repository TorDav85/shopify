# Moonly v2

Copie de `moonly-brouillon`, refaite avec le plugin **Motionsites** (`motionsites-web-builder`).
Le brouillon v1 n'a pas été modifié.

## Ce qui change

- **Nouveau héro « pilule »** (`sections/hero-pill.liquid`), inspiré du design Wild Pil de MotionSites.
  Au chargement, un trait fin apparaît entre « Moon » et « ly ». Il s'ouvre en fente, puis en lune pleine, puis en
  pilule qui écarte les deux moitiés du mot et montre la culotte. Les lignes de clair de lune, le texte et
  les boutons arrivent ensuite. Tout est en CSS : sans animation (éditeur, « réduire les animations »), le héro
  s'affiche directement dans son état final.
  - Sur mobile, le mot s'empile : « Moon », la pilule, « ly ».
  - Réglages : les deux moitiés du mot, l'image de la pilule, le texte, les deux boutons.
- **Manifeste** sur fond bleu nuit : en faisant défiler la page, les mots s'allument un à un, du gris au clair
  de lune (idée reprise du design Orvante). Sans JavaScript, tous les mots sont allumés.
- **Nocturne sur tout le site**, et non plus sur la seule fiche produit : bleu nuit, clair de lune, prune, argile ;
  Fraunces et Manrope ; boutons en pilule, photos à coins arrondis.
  Pour revenir au noir et vermillon : Paramètres du thème › Maquette Nocturne › décocher.
- **Correctifs mobile** (présents aussi dans la v1) :
  - la section de démo `hello-world` imposait 300 px de large à toutes les icônes, d'où des icônes géantes
    et une page plus large que l'écran ;
  - les sections Parrainage et FAQ débordaient sur petit écran.

## Vérifié

- Theme Check : 0 erreur.
- Aperçu local (`shopify theme dev`) : accueil sur ordinateur (1440 px) et mobile (375 px), plus aucun débordement
  horizontal sur mobile, remplissage des mots du manifeste.

## Pas vérifié

- Les autres pages (boutique, fiche produit, panier) avec Nocturne étendu : regardez-les avant de publier.
- L'ouverture de la pilule sur iPhone (Safari).

## Mettre en ligne sans publier

Shopify › Boutique en ligne › Thèmes › Ajouter un thème › Charger un fichier zip › `shopify/moonly-v2.zip`.

Ou, depuis le dossier `shopify` :

```bash
shopify theme push --store civj1q-u0.myshopify.com --path moonly-v2 --unpublished
```

Les autres réglages restent ceux de `A-LIRE-brouillon.md`.
