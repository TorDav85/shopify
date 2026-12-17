# Moonly Underwear : journal de la session du 15/12/2026

Résumé de tout ce qui a été fait sur le thème Shopify de Moonly pendant cette session.

---

## 1. Point de départ

- **Demande :** transformer le design « Aperçu boutique Moonly Underwear » (canevas Claude Design) en thème réel, comme brouillon, avec un CSS soigné.
- **Le design :** 15 maquettes réparties sur 5 pages, dans 3 styles différents :
  - noir et vermillon éditorial (Instrument Serif et Geist) ;
  - rose arrondi (Fraunces et Figtree) ;
  - violet (page 3).
- **Choix faits avec toi :**
  - cible : un **thème Shopify** ;
  - périmètre : **tout le parcours** (accueil, boutique, fiche produit, panier, guide des tailles) ;
  - CSS : une **feuille de style soignée**.
- **Base de départ :** ton thème existant `shopify/comfy-visuals-theme` (base Skeleton, avec déjà une section `product-menstrual`). Il **n'a jamais été modifié**. Tout le travail est dans une copie.

---

## 2. Première version (v1)

Création du dossier `shopify/moonly-brouillon/`, copie du thème d'origine, dans le style noir et vermillon.

- **Base CSS** (`assets/critical.css`) :
  - les couleurs passent par des variables ;
  - typographies, libellés `.mono` ;
  - boutons `.btn` carrés avec flèche ;
  - bandes pleine largeur `.band` (claire, noire, crème, vermillon) ;
  - cadres photo `.frame`, filets fins.
- **Couleurs réglables** dans Paramètres du thème (`snippets/css-variables.liquid`, `config/settings_schema.json`).
- **En-tête et pied de page :** bandeau d'annonce, logo lune et « moonly », menu en petites capitales, pied de page noir avec le logo blanc.
- **Accueil en 12 sections modifiables :**
  - héro, bannière qui défile, réassurance, manifeste, produit mis en avant ;
  - « Quel flux êtes-vous ? », trois couches, réseaux sociaux, parrainage ;
  - journal, inscription au lancement, FAQ.
- **Boutique :** filtre par flux à partir des balises produit `flux-leger`, `flux-moyen`, `flux-abondant` et `flux-nuit`, grille de produits, packs, aide.
- **Fiche produit et panier :** restylés en gardant ta logique existante (variantes, guide des tailles, bloc « M'avertir du lancement »).
- **Icônes :** `snippets/icon.liquid` et `snippets/flux-meter.liquid` (gouttes ou lune).
- **Logos du design** ajoutés : `moonly-lune.png`, `moonly-wordmark.png`, `moonly-logo-blanc.png`.
- **Libellés français** pour l'éditeur (`locales/fr.schema.json`).
- **Correctifs JSON** repris de l'original (virgules en trop).
- **Zip** `shopify/moonly-brouillon.zip` refait avec des chemins en `/` : celui de Windows utilisait des `\`, que Shopify refuse.

**Ton retour sur la v1 :** « nul ». Je l'ai ensuite regardée dans ton éditeur Shopify. Les causes :
- aucune vraie photo, seulement des dessins gris ;
- fiche produit encore brute, parce que le modèle par défaut n'avait pas été refait ;
- pages secondaires non habillées ;
- pas de panier latéral ni de vrai menu mobile.

---

## 3. Reconstruction complète (v2)

### Vraies images partout
- **21 visuels** du canevas ajoutés dans `assets/` : `moonly-hero.jpg`, `moonly-culotte-face/dos.jpg`, `moonly-matiere.jpg`, `moonly-produit-face.jpg`, `moonly-panier.jpg`, `moonly-reel-1` à `5`, `moonly-journal-1` à `3`, `moonly-modele-noire/nuit/leger/abondant.jpg`, `moonly-complement-1` à `3`.
- **Nouveau composant** `snippets/media.liquid` : il affiche l'image choisie dans l'éditeur, sinon le visuel du design. Plus aucun carré gris.
- **Journal :** les 3 articles prévus dans le design s'affichent tant qu'aucun blog n'est choisi.
- **Boutique et produits associés :** des cartes de démo s'affichent **uniquement dans l'éditeur**, jamais pour les clientes.

### Fiche produit
- `templates/product.json` utilise maintenant la fiche soignée (`product-menstrual`) pour **tous** les produits.
- Nouvelle section `product-recommendations` : « Souvent prise avec », produits proposés par Shopify.
- Ajout d'un surtitre et de 3 lignes de réassurance sous le bouton.
- Restylage :
  - tailles sous forme de rangée unique ;
  - galerie qui défile sur mobile ;
  - volets en petites capitales ;
  - guide des tailles qui monte du bas de l'écran sur mobile ;
  - cadre en pointillés pour le bloc lancement.

### Panier latéral (`sections/cart-drawer.liquid`)
- Ajout au panier **sans recharger la page**, puis le panier s'ouvre sur le côté.
- Boutons − / +, barre « Plus que X € pour la livraison offerte », conseil « pack de 3 ».
- Le compteur du panier se met à jour dans l'en-tête.
- Sans JavaScript, tout fonctionne comme avant.
- Nouveaux réglages : **Paramètres du thème › Panier** (seuil de livraison offerte, texte du conseil).

### Navigation et animations
- **Menu mobile** plein écran, avec de grands titres.
- **En-tête qui reste en haut** de l'écran au défilement, menu souligné au survol.
- **Apparitions douces** des blocs au défilement (`assets/theme.js`) :
  - désactivées dans l'éditeur ;
  - désactivées pour les personnes qui ont demandé moins d'animations.

### Pages secondaires habillées
- **Page de contenu :** formulaire de contact automatique sur une page « contact ».
- **404 :** « Cette page est passée de l'autre côté de la lune », avec recherche et liens de retour.
- **Recherche :** grand champ, produits en cartes, articles et pages en lignes.
- **Toutes les collections, blog, article** (avec commentaires).
- **Page mot de passe :** devenue une page de pré-lancement avec photo et inscription e-mail. Le champ mot de passe est replié en bas.

### Correctifs après vérification
- Le pied de page affiche des liens par défaut (catalogue, recherche, mentions légales Shopify) tant qu'aucun menu n'est relié.
- Theme Check : **0 erreur**.

---

## 4. Envoi sur Shopify et vérification

- Envoyé avec Shopify CLI sur le thème **« Copie de moonly-brouillon » (#211656835412)**, boutique `civj1q-u0`. Le thème est **non publié**.
- Le fichier `config/settings_data.json` n'a pas été envoyé, pour ne pas écraser tes réglages de l'éditeur.
- **Vérifié dans l'éditeur (vue ordinateur) :**
  - l'accueil complet, conforme au design ;
  - la fiche produit, la boutique, la page mot de passe et la 404.
- Zip régénéré : 95 fichiers, 5,5 Mo.

---

## 5. Nouvelle direction artistique avec Sidekick

- J'ai demandé à Sidekick, dans ton éditeur, 3 pistes très différentes, sans rien modifier :
  1. **Fiche technique** : graphite, papier, bleu signal ; Space Grotesk et IBM Plex Mono ; angles droits.
  2. **Nocturne** : bleu nuit, clair de lune, prune, argile, gris lavande ; Fraunces et Manrope ; pilules et croissants.
  3. **Quotidien brut** : espresso, lin, terracotta, ocre, olive ; Bricolage Grotesque et Work Sans.
- **Tu as choisi Nocturne.** Sidekick l'a mise en maquette sur la **page produit uniquement** :
  - `config/settings_schema.json` : nouveau groupe « Maquette Nocturne », avec un interrupteur et 5 couleurs ;
  - `config/settings_data.json` : interrupteur activé ;
  - `snippets/css-variables.liquid` : couleurs et polices Nocturne sur la page produit ;
  - `layout/theme.liquid` : chargement de Fraunces, Manrope et de la feuille de style ;
  - `assets/nocturne.css` (nouveau) : photo en arche, pilules, croissants, blocs bleu nuit.
- J'ai vérifié le rendu dans l'éditeur, puis **récupéré ces fichiers dans la copie locale**, pour qu'un prochain envoi ne les efface pas.
- Pour revenir à l'ancien style : Paramètres du thème › Maquette Nocturne › décocher l'interrupteur.
- Sidekick a aussi enregistré l'essentiel de Moonly dans sa mémoire.

---

## 6. Ce qui n'est pas vérifié

- **L'affichage mobile** n'a pas été regardé dans l'éditeur.
- **Le panier latéral et l'ajout au panier** n'ont pas été testés, faute de produit.
- **La fiche produit avec un vrai produit** n'a pas été vue : l'éditeur montre un produit fictif sans titre ni prix, marqué « Épuisé ».
- **Nocturne** ne couvre que la page produit. Le reste du site est encore en noir et vermillon, donc le style est mélangé.

---

## 7. À faire de ton côté

- [ ] Créer le produit « La culotte noire » (tailles XS à XL, photos), puis tester la fiche, le panier et le mobile.
- [ ] Ajouter à chaque produit sa balise de flux : `flux-leger`, `flux-moyen`, `flux-abondant` ou `flux-nuit`.
- [ ] Remplacer le **seuil de livraison offerte**, fixé à **60 €** par défaut d'après la veille (marché entre 60 et 65 €). Ce n'est pas un chiffre validé.
- [ ] Modifier le menu du haut (Boutique en ligne › Navigation) et relier les 3 menus du pied de page.
- [ ] Créer la page « Guide des tailles » avec le tableau fourni dans `A-LIRE-brouillon.md`.
- [ ] Ajouter le lien de la politique de confidentialité dans l'inscription au lancement.
- [ ] Compléter tous les textes entre crochets : `[Prix]`, `[délai]`, `[X] %`, `[Votre repère]`, `[Matière et rôle]`…
- [ ] Décider si Nocturne s'étend à tout le site.

---

## 8. Où sont les fichiers

| Élément | Emplacement |
|---|---|
| Thème d'origine (non modifié) | `shopify/comfy-visuals-theme/` |
| Brouillon (copie locale à jour, avec Nocturne) | `shopify/moonly-brouillon/` |
| Zip à importer | `shopify/moonly-brouillon.zip` (ne contient pas encore Nocturne) |
| Marche à suivre | `shopify/moonly-brouillon/A-LIRE-brouillon.md` |
| Thème en ligne (brouillon) | Shopify › Thèmes › « Copie de moonly-brouillon » (#211656835412) |

**Renvoyer la copie locale sur le brouillon Shopify :**

```bash
shopify theme push --store civj1q-u0.myshopify.com --theme 211656835412 --path moonly-brouillon --nodelete
```

---

## 9. En amont : la session de conception (12 h 15 – 14 h 06)

Cette partie retrace la conversation qui a produit le design et la première fiche produit. Elle s'est déroulée **avant** la construction du thème décrite plus haut.

### Installation
- Lecture de la documentation Shopify CLI. Installation avec `npm install -g @shopify/cli@latest`.
- Aperçu local lancé avec `shopify theme dev` (`http://127.0.0.1:9292`). La boutique ne contenait encore **aucun produit**.

### Première fiche produit, dans `comfy-visuals-theme`
Ces fichiers ont été **ajoutés** au thème d'origine pendant cette conversation, avant la création de la copie `moonly-brouillon`. C'est la section `product-menstrual` que la v1 a trouvée en place.
- **Section** : `sections/product-menstrual.liquid`, pensée d'abord pour le mobile.
- **Snippets** : `product-gallery`, `variant-picker` (tailles liées aux vraies variantes) et `size-guide` (fenêtre accessible).
- **Blocs** : `product-accordion` (composition, lavage, livraison, retours) et `launch-notify` (emplacement Shopify Forms quand les ventes sont fermées).
- **Modèle** : `templates/product.culotte-menstruelle.json`.
- **Traductions** : `locales/fr.json` créé ; ajouts dans `en.default.json` et `en.default.schema.json`.
- **Règles suivies** : aucun avis, chiffre d'absorption ni délai inventé ; pas de fausse précommande ; aucune commande de mise en ligne.
- Theme Check : 0 erreur sur ces fichiers. **Non testé** avec un vrai produit.

### Le canevas « Aperçu boutique Moonly Underwear »
Lien : https://claude.ai/artifact/DNY4WXPTAFMnGfQRCbt3Hb (privé).

| Page | Contenu | Style |
|---|---|---|
| Page 1 | Accueil, fiche produit, guide des tailles, panier (mobile) | Éditorial noir et vermillon : Instrument Serif, Geist, Geist Mono, icônes Phosphor (licence MIT) |
| Page 2 | Accueil ordinateur et mobile, 7 notes d'agents, note de veille | Même style que la page 1 |
| Page 3 | Fiche produit, boutique, infos (histoire, livraison, contact) | « Clair de lune » : bleu nuit, crème, lilas ; Fraunces et Figtree ; photos en arche, flux en phases de lune |
| Page 4 | Accueil, boutique, fiche produit (mobile) : la synthèse | Clair de lune |
| Page 5 | Accueil, boutique, fiche produit (mobile) | Inspiré de Blinx : rose, framboise, prune ; tutoiement ; gros « −[10] % » ; compte à rebours jusqu'au lancement |

- **Marque** : le nom « Moonly Underwear » a été donné en cours de session (d'abord « anico »).
- **Logo** : ton logo a été détouré en 6 PNG transparents (complet, lune seule, mot seul ; noir et blanc).
- **Style rejeté** : la page 1 jugée « trop carrée, sans goût », d'où la page 3.
- **Images** : dessins originaux de la culotte posée à plat, faits pour Moonly et placés sur toutes les pages. Ils ne remplacent pas de vraies photos.
- **Ce qui n'a pas été utilisé** :
  - les photos de concurrents du fichier de veille, qui appartiennent à leurs marques ;
  - Higgsfield, que tu as refusé (pas de crédits dépensés).
- **Page 5** : inspirée de la structure de Blinx, sans reprendre leurs textes ni leurs photos. Pas de faux stock, ni de faux badge « Best-seller », ni de fausse promo minutée.

### Veille concurrentielle (`veille/VEILLE CONCURENTIELLE .xlsx`)
9 concurrents analysés (Socup, Undiz, Moodz, Réjeanne, Sisters Republic, Wuka…).
- **Repris** :
  - la bannière qui défile « économies face aux tampons » (aucun concurrent ne l'a) ;
  - l'achat par flux, de jour comme de nuit ;
  - −10 à −12 % à l'inscription ;
  - le parrainage à 10 € ;
  - le paiement en 4x ;
  - le contact WhatsApp.
- **Évité** : sites fades et répétitifs, blog sans images, peu d'avis visibles, livraison offerte dès 100 €.
- **Signalé** : un rouge « couleur sang » est jugé daté par la veille. C'est ce qui a motivé l'abandon du vermillon.

### Équipe ShopForge
- Un skill « shopforge » a été proposé : 7 agents (`/1` à `/7`) et `/plan`, avec le contexte de la marque déjà rempli.
- **Sourcing** : tu t'en occupes toi-même. Une liste des infos à demander au fournisseur t'a été donnée : composition, tableau des tailles, absorption mesurée, certificats, prix, Incoterm, code SH.

### Encore ouvert à la fin de cette session
- [ ] Vérifier que « Moonly » est déposable en classe 25 (INPI, EUIPO) et réserver `@moonlyunderwear` sur Instagram et TikTok.
- [ ] Choisir le service de paiement en 4x (Alma, Klarna, PayPal…), qui prend une commission.
- [ ] Remplir les économies de la bannière une fois le prix et la durée de vie de la culotte connus.
- [ ] Le choix entre la page 4 (clair de lune) et la page 5 (style Blinx) est resté ouvert. La piste **Nocturne** retenue en section 5 en est le prolongement.

---

## 10. Inventaire des sections du thème `moonly-brouillon`

État relevé dans la copie locale à 17 h 13. Les noms entre guillemets sont ceux affichés dans l'éditeur Shopify.

### En-tête et pied de page (sur toutes les pages)

| Fichier | Nom dans l'éditeur | Ce qu'elle fait | Réglages principaux |
|---|---|---|---|
| `announcement-bar.liquid` | Bandeau d'annonce | Bande du haut, messages qui défilent | Blocs « Message » |
| `header.liquid` | En-tête | Logo lune et « moonly », menu, compte, panier, menu mobile plein écran, en-tête collant | Logo, Menu |
| `footer.liquid` | Pied de page | Fond sombre, logo blanc, 3 colonnes de liens, moyens de paiement | Logo clair, blocs « Menu », moyens de paiement, texte en bas |
| `cart-drawer.liquid` | Panier latéral | S'ouvre à l'ajout au panier : − / +, barre de livraison offerte, conseil pack de 3 | Dans Paramètres du thème › Panier |

### Accueil (`templates/index.json`, dans cet ordre)

| # | Fichier | Nom dans l'éditeur | Ce qu'elle fait |
|---|---|---|---|
| 1 | `hero.liquid` | Héro | Grande image, titre avec fin en italique, 2 boutons |
| 2 | `marquee.liquid` | Bannière qui défile | Économies face aux tampons (phrases en blocs, vitesse réglable) |
| 3 | `reassurance.liquid` | Réassurance | Livraison, retours, paiement… (blocs « Argument ») |
| 4 | `manifesto.liquid` | Manifeste | Phrase de marque, puis les valeurs : discrète, réutilisable, transparente |
| 5 | `featured-product.liquid` | Produit mis en avant | La culotte : photos, tailles, bouton. Avant le lancement, le bouton mène à l'inscription |
| 6 | `flux-finder.liquid` | Trouver mon flux | Léger, moyen, abondant, nuit (blocs « Flux ») |
| 7 | `layers.liquid` | Couches | Les 3 couches de la culotte (blocs « Couche ») |
| 8 | `reels.liquid` | Réseaux sociaux | Vidéos verticales, compte Instagram, cadre des avis |
| 9 | `referral.liquid` | Parrainage | [10] € chacune, bouton |
| 10 | `journal.liquid` | Journal | Articles du blog choisi, sinon les 3 articles du design |
| 11 | `launch-signup.liquid` | Inscription au lancement | E-mail, message de confirmation, mention de consentement |
| 12 | `faq.liquid` | FAQ | Questions (blocs), liens contact et WhatsApp |

### Boutique et produit

| Fichier | Nom dans l'éditeur | Utilisée par | Ce qu'elle fait |
|---|---|---|---|
| `collection.liquid` | Collection | `collection.json` | Titre, filtre par flux (balises `flux-…`), grille, packs (blocs), aide (guide des tailles, WhatsApp) |
| `product-menstrual.liquid` | Page produit culotte menstruelle | `product.json` et `product.culotte-menstruelle.json` | Galerie, prix TTC, tailles, guide des tailles, ajout au panier ou « M'avertir du lancement », volets |
| `product-recommendations.liquid` | Produits associés | les 2 modèles produit | « Souvent prise avec », proposés par Shopify |
| `cart.liquid` | Panier | `cart.json` | Page panier complète (seuil et conseil dans Paramètres du thème › Panier) |

### Pages secondaires

| Fichier | Nom dans l'éditeur | Ce qu'elle fait |
|---|---|---|
| `page.liquid` | Page | Page de contenu, image possible, formulaire de contact en option |
| `404.liquid` | Not found | « Passée de l'autre côté de la lune », recherche, liens de retour |
| `search.liquid` | Search | Grand champ, produits en cartes, articles et pages en lignes |
| `collections.liquid` | Collections grid | Toutes les collections |
| `blog.liquid` / `article.liquid` | Blog / Article | Liste d'articles, article avec commentaires |
| `password.liquid` | Password | Page de pré-lancement : photo, inscription e-mail, mot de passe replié |

### Restes du thème de départ (non utilisés)

| Fichier | État |
|---|---|
| `product.liquid` | Ancienne fiche produit, plus utilisée par aucun modèle. À supprimer |
| `hello-world.liquid` | Section de démonstration de Skeleton. À supprimer |
| `custom-section.liquid` | Section vide générique. Peut rester |

### Blocs, snippets et réglages globaux
- **Blocs** :
  - `product-accordion` : volets composition, lavage, livraison, retours ;
  - `launch-notify` : emplacement Shopify Forms ;
  - `group` et `text` : blocs génériques.
- **Snippets** :
  - `media` : image choisie dans l'éditeur, sinon visuel du design ;
  - `icon` et `flux-meter` (gouttes ou lune) ;
  - `product-gallery`, `variant-picker` et `size-guide` ;
  - `css-variables` et `meta-tags`.
- **Paramètres du thème** :
  - Mise en page ;
  - Panier : seuil de livraison offerte, **60 € par défaut, non validé** ;
  - Couleurs : noir et vermillon ;
  - **Maquette Nocturne** : **activée**, mais sur la page produit seulement.

---

## 11. Prochaines étapes (liste unique, par priorité)

Cette liste regroupe les points ouverts des sections 6, 7 et 9.

### 1. Cette semaine : bloquant pour la suite
- [ ] **Marque** : vérifier que « Moonly » est libre en classe 25 (INPI, EUIPO), puis déposer. Réserver `@moonlyunderwear` sur Instagram et TikTok, et le nom de domaine.
- [ ] **Fournisseur** (toi) : obtenir la composition par couche, le tableau des tailles en cm, l'absorption mesurée, les certificats réels (OEKO-TEX…), les prix par quantité, l'Incoterm et le code douanier.
- [ ] **Direction artistique** : décider si **Nocturne** s'étend à tout le site. Aujourd'hui, le style est mélangé : Nocturne sur la page produit, noir et vermillon partout ailleurs.

### 2. Dans Shopify (admin)
- [ ] Créer le produit « La culotte noire » : option **Taille** (XS à XL), photos, prix TTC, statut Actif.
- [ ] Ajouter une balise de flux à chaque produit : `flux-leger`, `flux-moyen`, `flux-abondant` ou `flux-nuit`.
- [ ] Paramètres › Taxes : cocher « Tous les prix incluent les taxes », sinon la mention TTC ne s'affiche pas.
- [ ] Créer les menus : en-tête (`main-menu`) et les 3 menus du pied de page (Boutique, Aide, Légal).
- [ ] Créer les pages : Guide des tailles (tableau dans `A-LIRE-brouillon.md`), Contact, Livraison et retours, Notre histoire.
- [ ] Pages légales (CGV, mentions légales, confidentialité, retours adaptés à l'hygiène), **relues par un professionnel**.
- [ ] Installer Shopify Forms, puis placer le formulaire « M'avertir du lancement » dans le bloc prévu.
- [ ] Choisir un service de paiement en 4x (Alma, Klarna, PayPal…), qui prend une commission sur chaque vente.
- [ ] Installer une app d'avis, pour remplir le cadre prévu après les premières commandes.

### 3. Dans le thème (technique)
- [ ] Tester avec le vrai produit : fiche, ajout au panier, panier latéral, barre de livraison offerte.
- [ ] Vérifier **tout le site sur mobile** : rien n'a encore été regardé dans l'éditeur en vue mobile.
- [ ] Si Nocturne est retenu : l'appliquer à l'en-tête, au pied de page, à l'accueil, à la boutique et au panier, puis remettre les couleurs par défaut à jour.
- [ ] Supprimer `sections/product.liquid` et `sections/hello-world.liquid`.
- [ ] Renvoyer la copie locale sur le thème brouillon #211656835412 (commande en section 8). Refaire le zip, qui **ne contient pas Nocturne**.
- [ ] Remplacer les visuels dessinés par de vraies photos, en suivant le canevas : portée de face et de dos, à plat, détail de la matière, packs.

### 4. Contenus à remplir (tous les textes entre crochets)
- [ ] `[Prix]`, `[X] %` des packs, seuil de livraison offerte (**hypothèse : 60 €**, à valider avec le coût de revient).
- [ ] `[délai]` de livraison, `[conditions]` de retour.
- [ ] `[Votre repère]` pour chaque flux et `[Matière et rôle]` pour chaque couche, d'après les tests du fournisseur.
- [ ] Économies de la bannière qui défile (`[X] €` par an, `[X]` protections en moins), une fois le prix et la durée de vie connus.
- [ ] `[10] €` du parrainage et `−[10] %` de l'inscription : à confirmer.
- [ ] Ton histoire (page Notre histoire) et la description du produit.
- [ ] Lien de la politique de confidentialité dans l'inscription au lancement.

### 5. Avant d'ouvrir les ventes
- [ ] Coût de revient détaillé (achat, transport, douane, TVA, marge), d'où le prix de vente et le seuil de livraison (`/3` avec ShopForge).
- [ ] Mots-clés, balises title et meta, 3 premiers articles du journal (`/5`).
- [ ] Séquences e-mail : bienvenue, panier abandonné, après achat (`/7`).
- [ ] Contenus réseaux pour le prélancement (`/6`).
- [ ] Commande test complète, puis publication du thème. **Ne pas publier avant d'avoir validé** les pages légales et le paiement.

---

## 12. Recentrage « une seule culotte » (17 h 31)

À partir d'une note de stratégie qui recentre le lancement sur un seul produit.

### Décisions
- **Un seul produit au lancement : La Culotte Noire.** Elle est vendue à l'unité, et en trio **seulement si la marge le permet**.
- **L'angle de départ : rendre le premier achat simple.** Ni « plus de choix », ni « plus de remise ».
- **Nocturne reste l'identité visuelle**, sans promettre d'usage de nuit tant que l'échantillon n'a pas été testé pour ça.
- **Avant validation, aucune mention** de « nuit », de « flux abondant » ni de chiffre d'absorption, sur le site comme dans la pub.
- **Titre SEO de départ :** « Culotte menstruelle noire | Moonly ».
- **Pub Meta :** deux vidéos qui mènent à la même fiche produit. L'une montre la coupe et l'épaisseur réelles, l'autre comment prendre ses mesures et choisir sa taille.
- **Prix des concurrents** cités dans la note, non revérifiés en ligne :
  - Sisters Republic : 29,80 € l'unité, trio à 49,90 € ;
  - Blinx : trio à 69,95 € ;
  - Sorio : 24,95 €, ou 49,95 € avec une offerte.

### Fait
- **Canevas, page 6** (style Nocturne) :
  - un **accueil resserré**, avec un seul bouton « M'avertir du lancement », l'offre à l'unité ou en trio avec son prix par culotte, les 3 couches, l'aide au choix de la taille, l'inscription et la FAQ ;
  - une **fiche produit** dans l'ordre des questions : photos face et dos, usage validé, prix (unité ou trio, avec le prix par culotte), tailles avec le guide à côté, bouton, puis les volets.
- **Tableur de marge** : « Moonly · prix et marge (unité et trio) », https://claude.ai/artifact/Gq4wwYVwxRncaGnEQdnGkW. Les hypothèses sont surlignées en jaune et se remplacent directement dans le tableau. Résultats avec les hypothèses actuelles :

| Avec les hypothèses actuelles | 1 culotte | Trio |
|---|---|---|
| Prix TTC | 29,90 € | 64,90 € (21,63 € la culotte) |
| Marge avant pub | 16,12 € | 27,21 € |
| Marge nette après 8 € de pub | 8,12 € (32,6 % du HT) | 19,21 € (35,5 % du HT) |

Les hypothèses (coût rendu de 6 € par culotte, 2 % + 0,25 € de frais de paiement, 4,50 € de livraison offerte sur le trio, 3 % de retours, 8 € d'acquisition) **ne sont pas des chiffres réels**. Elles sont à remplacer dès que le devis fournisseur est connu.

### Ce que ça change dans les prochaines étapes (section 11)
- [ ] **Priorité n° 1 : valider l'échantillon.** Tester l'usage réel (quel flux, combien d'heures, la nuit ou non). C'est lui qui fixe les mentions autorisées sur le site.
- [ ] Remplir le tableur de marge avec le vrai coût rendu, puis décider : trio oui ou non, à quel prix.
- [ ] Thème `moonly-brouillon` :
  - masquer au lancement « Trouver mon flux », les packs multi-modèles, les vidéos réseaux et le journal ;
  - remettre la fiche produit dans l'ordre de la page 6 ;
  - afficher le prix par culotte du trio ;
  - retirer « Nuit » des contenus par défaut ;
  - mettre le titre SEO.
- [ ] Étendre Nocturne à tout le site, en reprenant la page 6 comme modèle.
- [ ] Tourner les deux vidéos de test : coupe et épaisseur, puis prise de mesures.
