# Boutiques Shopify : OVELA et modèle réutilisable

Ce dépôt contient la boutique **OVELA Underwear** (culottes menstruelles) : le thème, le SEO, le marketing, ainsi que les agents et skills Claude qui l'ont construite.
Il sert aussi de **modèle** pour lancer une autre boutique en changeant seulement la direction artistique (DA), les textes et les produits.

---

## 1. Plan du dépôt

| Dossier / fichier | Rôle |
|---|---|
| `shopify/moonly-v3/` | **Le thème OVELA** (le nom du dossier est historique, l'aperçu local en dépend). C'est lui qui est en ligne. |
| `shopify/moonly-v3/A-LIRE-v3.md` | Notes détaillées du thème : prix, accroches, trio, règles de lancement. |
| `shopify/moonly-v3/produits-ovela-import.csv` | Catalogue produits au format d'import CSV Shopify. |
| `shopify/seo-ovela/` | Revue SEO et script de test des balises meta. |
| `shopify/OVELA-*.md` | Activation (stock, lots), campagnes pub, revues marketing croisées. |
| `shopify/ovela-theme.zip` | Thème prêt à importer dans Shopify. |
| `.ovela-backups/` | Sauvegarde du thème en ligne avant chaque mise en ligne. |
| `comfy-visuals-theme/`, `moonly-brouillon/`, `shopify/moonly-v2/` | Anciens thèmes et essais, conservés pour référence. |
| `.claude/agents/` | 5 agents spécialisés : copy, DA, développeur Shopify, QA mobile, SEO/perf. |
| `.claude/skills/shopforge/` | Skill ShopForge : équipe de 7 agents (`/1` à `/7`, `/plan`) de la marque jusqu'à l'emailing. |
| `.claude/memoire/` | Ce que Claude sait de la boutique : domaine, règles produits, couleurs, SEO déjà fait. |
| `.claude/plugins-installes.json` | Plugins Claude Code utilisés (`liquid-skills`, `ralph-loop`, etc.). |

Aucune clé ni aucun jeton n'est versionné : `.env` et `settings.local.json` sont exclus par `.gitignore`.

---

## 2. Comment le thème est construit

C'est un thème Shopify **Online Store 2.0**, parti du squelette officiel de Shopify puis entièrement réécrit.

```
moonly-v3/
├── layout/theme.liquid        Squelette HTML : polices Google, CSS, en-tête, pied de page
├── config/
│   ├── settings_schema.json   Réglages exposés dans l'éditeur (couleurs, prix, produits démo…)
│   └── settings_data.json     Valeurs actuelles de ces réglages (la DA d'OVELA)
├── snippets/
│   ├── css-variables.liquid   ★ Polices + couleurs → variables CSS (--color-*, --font-*)
│   ├── wordmark.liquid        ★ Logo texte (OVELA / UNDERWEAR)
│   ├── product-marketing.liquid ★ Accroche, badge, atouts, argumentaire PAR produit
│   ├── meta-tags.liquid       Titres, descriptions, Open Graph, données structurées
│   ├── trio-price / trio-upgrade / ovela-price   Logique du lot de 3 et des prix
│   ├── demo-products / demo-product-data         Faux produits pour les aperçus
│   └── card, media, product-gallery, upsell-*…   Composants réutilisables
├── sections/                  Blocs de page déplaçables dans l'éditeur
│   ├── hero, manifesto, marquee, categories, offer, reassurance, journal, reels, faq…  (accueil)
│   ├── main-product, product-menstrual, product-absorption, -capillarity, -leakproof,
│   │   product-infographics, product-story, flux-finder, upsell                       (fiche produit)
│   └── cart, cart-drawer, collection, page, blog, article, header, footer…
├── templates/*.json           Assemblage des sections par type de page
│   ├── index.json             Accueil réel
│   ├── index.apercu.json, index.demo-*.json, collection.demo-*.json   Aperçus (?view=…)
│   ├── product.culotte-menstruelle.json   Fiche produit spécialisée
│   └── page.faq.json, robots.txt.liquid
├── assets/
│   ├── critical.css           Base CSS chargée partout
│   ├── atelier.css            ★ Toute la mise en forme de la marque
│   ├── theme.js               Panier tiroir, variantes, galerie, interactions
│   └── *.jpg / *.png          Images (voir la règle sur les droits plus bas)
└── locales/fr.json            Textes d'interface traduisibles
```

### Le principe : une DA centralisée

1. **Couleurs** : 8 réglages dans `settings_schema.json` (fond, texte, accent, accent clair, gris, ligne, surface, fond d'image). `css-variables.liquid` les transforme en variables CSS `--color-*`. Tout le CSS n'utilise **que** ces variables, donc changer une couleur dans l'éditeur Shopify (Paramètres du thème › Couleurs) recolore tout le site.
2. **Polices** : définies une seule fois dans `css-variables.liquid` (`--font-serif` pour les titres, `--font-sans` pour le texte) et chargées depuis Google Fonts dans `layout/theme.liquid` (et `password.liquid`).
3. **Logo** : `wordmark.liquid` (logo en texte) ou `assets/ovela-logo.png`, utilisé comme masque CSS pour qu'il prenne la couleur du texte.
4. **Marketing par produit** : `product-marketing.liquid` contient une ligne par identifiant (handle) de produit, avec accroche, badge, 3 atouts et argumentaire. Un produit absent de la liste utilise les réglages de l'éditeur.
5. **Prix et offre** : les prix réels viennent des variantes Shopify. Les messages commerciaux (« dès 27,90 € », prix du trio) se règlent dans Paramètres du thème › *Offre et prix*.
6. **Infographies** : `main-product.liquid` insère les 3 visuels pédagogiques en positions 3 à 5 de la galerie pour tout produit tagué `culotte-menstruelle`.

### Les aperçus de démonstration
- `/?view=apercu` affiche un accueil complet avec les photos de démonstration.
- `?view=demo-<produit>` et les collections `demo-*` permettent de montrer une page sans vrais produits.
- **Règle importante** : les photos `moonly-*.jpg`, `ovela-bouillotte.jpg` et `ovela-maillot-*.jpg` sont des illustrations **sans droits d'utilisation**. Elles n'apparaissent que dans les aperçus. La vraie boutique affiche `logo-placeholder` à leur place.

---

## 3. Travailler sur le thème

Prérequis : [Shopify CLI](https://shopify.dev/docs/api/shopify-cli).

```bash
cd shopify/moonly-v3
shopify theme dev --store <ma-boutique>.myshopify.com --port 9517   # aperçu local
shopify theme check                                                 # vérification du code
shopify theme push --unpublished                                    # envoi comme nouveau thème non publié
```

Ne publiez jamais directement : sauvegardez d'abord le thème en ligne (`shopify theme pull` vers `.ovela-backups/`), testez l'aperçu, puis publiez depuis l'admin.

Pour importer le catalogue : Admin › Produits › Importer › `produits-ovela-import.csv`. Les produits arrivent en brouillon.

---

## 4. Réutiliser le thème pour une autre boutique

### Étape 1 : copier
```bash
cp -r shopify/moonly-v3 shopify/<nouvelle-marque>
```

### Étape 2 : changer la DA (environ 15 minutes)
| Quoi | Où |
|---|---|
| Couleurs | `config/settings_data.json` (clés `background_color`, `foreground_color`, `accent_color`…) ou directement dans l'éditeur Shopify |
| Polices | `snippets/css-variables.liquid` (`--font-serif`, `--font-sans`) et le lien Google Fonts dans `layout/theme.liquid` et `layout/password.liquid` |
| Logo | `snippets/wordmark.liquid` (texte, police, espacement) ou remplacer `assets/ovela-logo.png` |
| Arrondis, espacements, ombres, style des boutons | `assets/atelier.css`. Le style signature y est rassemblé : fines lignes, capitales espacées, titres en serif italique. |
| Favicon, image de partage | `assets/ovela-culottes-menstruelles-partage.jpg`, puis l'éditeur › Favicon |

### Étape 3 : changer les produits
1. **Catalogue** : réécrire `produits-ovela-import.csv` (mêmes colonnes : Handle, Title, Body, Options Couleur et Taille, prix, SKU, SEO). Garder le même ordre d'options sur tous les produits si vous faites des lots.
2. **Marketing** : dans `snippets/product-marketing.liquid`, une ligne par nouveau handle (format décrit dans l'en-tête `{% doc %}` du fichier).
3. **Aperçus** : adapter `snippets/demo-product-data.liquid` et `demo-products.liquid`, ou les vider.
4. **Lot / bundle** : `trio-price`, `trio-upgrade` et le réglage « Offre et prix ». Si votre boutique n'a pas de lot, retirez la section `upsell` des templates.

### Étape 4 : retirer ce qui est propre aux culottes menstruelles
Ces sections sont spécifiques au produit. Gardez-les en les réécrivant, ou retirez-les de `templates/product*.json` et `index.json` :
- `product-menstrual`, `product-absorption`, `product-capillarity`, `product-leakproof`, `flux-finder` (niveaux de flux, lus dans le metafield `custom.absorption`, de 1 à 4)
- `product-infographics` et le bloc d'infographies dans `main-product.liquid` (le test sur le tag `culotte-menstruelle`)
- `layers`, `rotation-guide`, `size-guide`

### Étape 5 : textes et SEO
- Chercher la marque partout : `grep -ril "ovela" sections snippets templates`. Les fichiers concernés sont l'en-tête, le pied de page, le panier, les métadonnées, `robots.txt` et les textes alternatifs des images.
- `snippets/meta-tags.liquid` : modèle de titres, descriptions et données structurées.
- Nom de la boutique et titre SEO de l'accueil : Admin › Paramètres (pas dans le thème).

### Étape 6 : vérifier
`shopify theme check`, aperçu sur mobile, puis les agents `moonly-qa-mobile` et `moonly-seo-performance` (voir ci-dessous).

---

## 5. Relancer le travail avec Claude

1. Ouvrir le dossier du dépôt dans Claude Code. Les agents de `.claude/agents/` sont chargés automatiquement.
2. Installer le skill : copier `.claude/skills/shopforge/` dans `~/.claude/skills/`.
3. Réinstaller les plugins listés dans `.claude/plugins-installes.json` avec `/plugin` (`liquid-skills` pour le Liquid, `searchfit-seo` pour le SEO).
4. Facultatif : copier `.claude/memoire/*.md` dans le dossier mémoire du projet pour que Claude connaisse l'historique.
5. Connecter Shopify avec `shopify store auth` (droits `write_products`, `write_inventory`, `write_publications`). Search Console : voir `.claude/memoire/search-console-mcp.md`.

**Déroulé type pour une nouvelle boutique :**
```
/plan                          → feuille de route ShopForge
agent moonly-direction-artistique  → 2 directions visuelles, en choisir une
agent moonly-copy-conversion       → textes accueil, fiche, panier, FAQ
agent moonly-developpeur-shopify   → appliquer DA + textes dans le thème copié
agent moonly-seo-performance       → audit SEO et performance (lecture seule)
agent moonly-qa-mobile             → recette mobile sur l'aperçu
```
Exemple de demande : *« Copie `shopify/moonly-v3` en `shopify/<marque>`, applique la DA [couleurs, polices, logo], remplace les produits par ceux de ce CSV, et retire les sections propres aux culottes menstruelles. »*

---

## 6. Points d'attention propres à OVELA
- **Trio Seconde Peau** : c'est un bundle Shopify (3 × La Seconde Peau de même taille). Lier le bundle a remis son prix à 83,70 € : il faut le remettre à **64,90 €** après chaque modification.
- Stock minimum : 100 par taille et par couleur.
- Les mentions légales sont encore à compléter (SIRET, médiateur). Le nom de la boutique dans l'admin est toujours « Ma boutique ».
- Le dépôt GitHub `TorDav85/ovelaunderwear` (`theme/`) doit rester synchronisé avec `shopify/moonly-v3`.
