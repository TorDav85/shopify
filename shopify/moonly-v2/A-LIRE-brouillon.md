# Thème Moonly : brouillon

Copie de `comfy-visuals-theme` habillée au style du design « Aperçu boutique Moonly Underwear »
(Instrument Serif + Geist, noir #141414, crème #FBFAF7, vermillon #C2361F, angles droits, filets fins).
Le thème d'origine n'a pas été modifié.

## Mettre le brouillon en ligne (sans le publier)

1. Shopify admin › Boutique en ligne › Thèmes.
2. « Ajouter un thème » › « Charger un fichier zip » › choisir `moonly-brouillon.zip` (dans le dossier `shopify`).
3. Le thème arrive dans la « Bibliothèque de thèmes » : il n'est pas publié. Cliquez sur « Personnaliser » pour le voir.

## À régler dans l'éditeur de thème

- **Menus** : en-tête = menu « main-menu » ; pied de page = 3 blocs Menu (Boutique, Aide, Légal), choisissez un menu pour chacun.
- **Accueil › Produit mis en avant** : choisissez la culotte. Tant que « Les ventes sont ouvertes » est décoché, le bouton descend vers l'inscription au lancement.
- **Accueil › Journal** : choisissez le blog. La première balise de chaque article sert d'étiquette (Entretien, Guide…).
- **Accueil › Inscription au lancement** : ajoutez le lien vers la politique de confidentialité dans la mention.
- **Panier** : renseignez le seuil de livraison offerte (en €) pour afficher la barre de progression.
- **Collection** : liens du guide des tailles et de WhatsApp ; packs = blocs modifiables.
- **Fiche produit** : attribuez le modèle `culotte-menstruelle` au produit.

## Filtre par flux (page Boutique)

Ajoutez à chaque produit une balise : `flux-leger`, `flux-moyen`, `flux-abondant` ou `flux-nuit`.
La pastille (gouttes ou lune) et le filtre s'en servent.

## Guide des tailles

Créez une page « Guide des tailles » et collez ce tableau dans l'éditeur HTML (bouton `<>`),
puis choisissez cette page dans Fiche produit › Page du guide des tailles :

```html
<p>Prenez votre tour de taille et votre tour de hanches, mètre ruban à plat, sans serrer.</p>
<table>
  <thead><tr><th>Taille</th><th>Tour de taille</th><th>Tour de hanches</th></tr></thead>
  <tbody>
    <tr><td>XS</td><td>[… – …]</td><td>[… – …]</td></tr>
    <tr><td>S</td><td>[… – …]</td><td>[… – …]</td></tr>
    <tr><td>M</td><td>[… – …]</td><td>[… – …]</td></tr>
    <tr><td>L</td><td>[… – …]</td><td>[… – …]</td></tr>
    <tr><td>XL</td><td>[… – …]</td><td>[… – …]</td></tr>
  </tbody>
</table>
<p><em>Entre deux tailles ? [Votre conseil]</em></p>
```

## Où est le CSS

- `assets/critical.css` : la base commune (jetons, typographie, boutons `.btn`, bandes `.band`, cadres photo `.frame`, libellés `.mono`).
- `snippets/css-variables.liquid` : les couleurs, réglables dans Paramètres du thème › Couleurs.
- Chaque section garde son propre CSS dans son bloc `{% stylesheet %}`, comme le veut le thème.

Les textes entre crochets `[…]` sont à compléter avec vos vraies informations.
