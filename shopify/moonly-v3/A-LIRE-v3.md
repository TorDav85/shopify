# Mise à jour OVELA · 22 décembre 2026

Le lancement utilise le produit le-trio-seconde-peau à 64,90 € pour trois pièces noires de même taille. Une unité du lot contient trois pièces. Aucune remise automatique ×3 n’est nécessaire. Désactiver les anciennes promotions concurrentes dans l’administration si elles existent. Les variantes des deux références doivent partager les mêmes options Couleur et Taille, dans le même ordre. Configurer le stock du lot selon le stock réellement réservé ou lié aux composants.

Le prix de vente vient des variantes Shopify. Le panier suggère le remplacement d’une, deux ou trois pièces identiques sans remise. Les produits du CSV restent en brouillon. L’accueil de démonstration est accessible à /?view=apercu. Les correspondances de stock et le pilote de réachat sont documentés dans ../OVELA-activation.md. La barre de port est désactivée tant que les tarifs de livraison ne sont pas confirmés. Les politiques publiées dans Shopify alimentent les liens. Le niveau de flux repose sur custom.absorption, entier de 1 à 4 à renseigner uniquement avec une donnée vérifiée.

Les anciennes consignes ci-dessous restent historiques et sont remplacées par cette mise à jour pour les offres, le panier et les promesses techniques.

---

# OVELA Underwear : thème Shopify

Le dossier s'appelle encore `moonly-v3` (l'aperçu local en dépend), mais le thème est **OVELA**.
Zip à importer : `shopify/ovela-theme.zip`. Les thèmes `moonly-brouillon` et `moonly-v2` n'ont pas été modifiés.

## Identité

- **Couleurs** : prune foncé `#2D1728` (texte, boutons, accent), ivoire `#F7F1E8` (fond), rose poudré `#DCC0CB` sur fond prune.
  Modifiables dans Paramètres du thème › Couleurs.
- **Logo** : « OVELA » en Cormorant Garamond SemiBold (600), capitales, espacement 0.08em ; « UNDERWEAR » en Montserrat Medium (500), capitales, espacement 0.30em (`snippets/wordmark.liquid`).
  Il est en texte, donc net à toutes les tailles et prend la couleur du fond. Pour mettre un fichier image à la place :
  En-tête › Logo, et Pied de page › Logo.
- **Polices** : Bodoni Moda (titres), Hanken Grotesk (texte).
- **Nom de la boutique** : le pied de page affiche « © 2026 Ma boutique ». Changez-le dans Shopify › Paramètres › Détails de la boutique.

## Prix et marketing par produit

Chaque culotte a son prix, entre −2,00 € et +2,50 € autour de 29,90 €, justifié par ce qui la distingue.
Chaque fiche a aussi sa propre accroche (sous le titre), son badge (à côté du prix), ses 3 atouts et son argumentaire.
Tout est dans `snippets/product-marketing.liquid`, une ligne par produit.

| Produit | Prix | Écart | Rôle | Accroche | Badge | Trio ×3 |
|---|---|---|---|---|---|---|
| La Seconde Peau | 27,90 € | −2,00 | Prix d'entrée, premier achat | Celle qui ne se voit pas. | Prix doux | −22 % |
| La Classique | 29,90 € | 0 | La référence | Celle qu'on met les yeux fermés. | L'essentielle | −28 % |
| La Plumetis | 30,90 € | +1,00 | Le côté lingerie (tulle en plus) | De la lingerie, même ces jours-là. | Côté lingerie | −30 % |
| La Taille Haute Dentelle | 31,90 € | +2,00 | Plus de tissu, ceinture dentelle | Celle qui vous enveloppe. | Taille haute | −32 % |
| L'Asymétrique | 32,40 € | +2,50 | Pièce signature, idée cadeau | La plus audacieuse. | Pièce signature | −33 % |
| Le Trio Seconde Peau | 64,90 € | | 21,63 € la culotte au lieu de 27,90 € | Le cycle complet, réglé d'avance. | Meilleure affaire | |

- La remise de la tuile ×3 est calculée sur le prix de chaque culotte : 3 culottes = 64,90 €.
  Plus la culotte est chère, plus la remise est forte, et plus la marge du trio baisse : à vérifier avec le tableur de marge.
- L'accueil et le bandeau annoncent « dès 27,90 € » (Paramètres du thème › Offre et prix).
- **Format des prix** : la boutique affiche « €27,90 ». Pour « 27,90 € » : Shopify › Paramètres › Général ›
  Devise de la boutique › Modifier le formatage, mettre `{{amount_with_comma_separator}} €` dans les 4 champs.

### Idées d'accroches publicitaires

- **La Seconde Peau** : « Une culotte menstruelle qui ne se voit pas sous un legging. » · « 27,90 € pour essayer, sans se poser de questions. »
- **La Classique** : « Votre culotte de tous les jours, version règles. » · « Rien à apprendre. Vous l'enfilez, c'est tout. »
- **La Plumetis** : « Les règles ne sont pas une raison de porter une culotte triste. » · « Du tulle plumetis, même ces jours-là. »
- **La Taille Haute Dentelle** : « Couverte, et jolie avec ça. » · « La dentelle qui dépasse du jean, c'est voulu. »
- **L'Asymétrique** : « Une culotte menstruelle qu'on a envie de montrer. » · « La pièce à offrir, ou à s'offrir. »
- **Le Trio** : « Une sur vous, une au lavage, une qui attend. » · « 21,63 € la culotte, tout le cycle couvert. »

Ces textes ne décrivent que ce qui se voit sur les photos : aucune promesse d'absorption ni de durée tant que l'échantillon n'est pas testé.

## Tailles

XS/34, S/36, M/38, L/40, XL/42, **2XL/44**, dans le fichier d'import comme dans les pages d'aperçu.

## Fiche produit (section `main-product`)

Construite sur le modèle de la fiche Sisters Republic « Culotte Vera », sans reprendre leurs textes ni leurs visuels :

1. Vignettes à gauche, grande photo avec la catégorie en pastille, flèches, compteur. Sur mobile, les photos défilent au doigt.
2. Fil d'Ariane, titre, prix TTC, 3 atouts avec icônes.
3. Description courte avec « Lire plus ».
4. Couleur (pastilles noir, bordeaux) : la photo change avec la couleur. Taille en pastilles, avec le guide des tailles.
5. **Tuiles ×1 / ×3** : ×3 met la quantité à 3 et affiche 21,63 € la culotte.
6. Ligne livraison, quantité −/+, « Ajouter au panier », volets (composition, lavage, livraison, retours).
7. Bandeau de réassurance, puis l'argumentaire de la catégorie, les 3 couches, « À glisser dans votre panier » et la FAQ.

> **Important pour le ×3** : la tuile affiche le prix trio, mais le panier ne l'applique que si une **remise automatique**
> existe dans Shopify. Exemple : Remises › Créer › Montant de réduction sur la commande, 24,80 € dès 3 articles.
> Sans elle, décochez « Afficher les tuiles ×1 / ×3 » dans la fiche produit.

## Voir les pages en local, sans produits dans Shopify

Tant que les produits et collections n'existent pas dans la boutique, `/products/...` et `/collections/...` donnent une 404.
Des **pages d'aperçu** montrent le rendu avec les photos du thème :

| Page | Adresse locale |
|---|---|
| La Classique | http://127.0.0.1:9517/?view=demo-la-classique |
| La Plumetis | http://127.0.0.1:9517/?view=demo-la-plumetis |
| La Taille Haute Dentelle | http://127.0.0.1:9517/?view=demo-la-taille-haute-dentelle |
| L'Asymétrique | http://127.0.0.1:9517/?view=demo-l-asymetrique |
| La Seconde Peau | http://127.0.0.1:9517/?view=demo-la-seconde-peau |
| Le Trio Seconde Peau | http://127.0.0.1:9517/?view=demo-le-trio-seconde-peau |
| Catégorie Essentielles | http://127.0.0.1:9517/collections/all?view=demo-essentielles |
| Catégorie Plumetis | http://127.0.0.1:9517/collections/all?view=demo-plumetis |
| Catégorie Dentelle | http://127.0.0.1:9517/collections/all?view=demo-dentelle |
| Catégorie Sans couture | http://127.0.0.1:9517/collections/all?view=demo-sans-couture |
| Catégorie Trios | http://127.0.0.1:9517/collections/all?view=demo-trios |

Depuis l'accueil, les tuiles catégories et les cartes produits y mènent toutes seules.
Dès qu'une vraie collection ou un vrai produit existe, les liens vont vers la vraie page.
Sur ces pages d'aperçu, le bouton d'ajout au panier est inactif.

## Produits et catégories

`produits-ovela-import.csv` : 6 produits en brouillon, 48 variantes (couleur × taille), descriptions, titres et descriptions SEO.

| Produit | Catégorie (type) | Prix | Couleurs |
|---|---|---|---|
| La Classique | Essentielles | 29,90 € | Noir, bordeaux |
| La Plumetis | Plumetis | 30,90 € | Noir, bordeaux |
| La Taille Haute Dentelle | Dentelle | 31,90 € | Noir |
| L'Asymétrique | Dentelle | 32,40 € | Noir |
| La Seconde Peau | Sans couture | 27,90 € | Noir |
| Le Trio Seconde Peau | Trios | 64,90 € | Noir |

Les textes décrivent **seulement ce qui se voit sur les photos**. La phrase entre crochets de chaque description est à
remplacer par la composition et l'absorption réelles.

## Parrainage (à la place de l'inscription au lancement)

La boutique est traitée comme ouverte : l'inscription au lancement est retirée de l'accueil.
La section **Parrainage** (accueil et fiches produit, bandeau du haut) annonce : « Invitez une amie, gagnez 10 € » sur votre prochaine commande, en 3 étapes.

Shopify ne crée pas seul un code personnel par cliente ni le crédit de 10 € : il faut une **app de parrainage**
(Smile, ReferralCandy, Social Snowball…). Réglez-la sur « 10 € pour la marraine sur sa prochaine commande »,
puis ajoutez son bloc dans la section Parrainage, ou mettez le lien de sa page sur le bouton.
Sans app, le bouton mène au compte client.

## Produits complémentaires (upsell)

Pour augmenter le panier moyen, 3 compléments sont proposés avec un bouton « Ajouter » qui met au panier sans quitter la page :

| Produit | Prix proposé | Pitch |
|---|---|---|
| La Bouillotte OVELA | 19,90 € | Une chaleur douce sur le ventre, les jours de règles douloureuses. |
| Le Maillot menstruel 1 pièce | 49,90 € | Un maillot de bain menstruel, pour profiter de l'eau pendant vos règles. |
| Le Maillot menstruel 2 pièces | 44,90 € | Haut triangle et culotte de bain menstruelle, pour la plage comme la piscine. |

Les prix sont **des propositions** : à valider avec ton fournisseur et ta marge.

Où ils apparaissent :
- **Fiche produit**, juste sous le bloc d'achat : « Souvent ajoutés · Pour compléter votre commande » (section `upsell`).
- **Accueil**, avant l'offre : « Tout pour vos règles, même à la plage ».
- **Panier latéral** : 2 compléments sous les articles (Paramètres du thème › Produits complémentaires › « Les proposer dans le panier »).
- Les produits déjà dans le panier et le produit de la page ne sont pas reproposés.

Mise en place : importer le CSV (les 3 produits y sont, type « Complément »), puis
Paramètres du thème › **Produits complémentaires** › choisir les 3 produits. Tant qu'aucun n'est choisi, les visuels
de démonstration s'affichent avec un bouton inactif.

Visuels : `ovela-bouillotte.jpg`, `ovela-maillot-1-piece.jpg`, `ovela-maillot-2-pieces.jpg` (dessins aux couleurs OVELA,
aussi dans `shopify/OVELA-images`). À remplacer par de vraies photos.

## Dans Shopify

1. Importer `produits-ovela-import.csv` (Produits › Importer), ajouter les photos, puis passer chaque produit en **Actif**
   sur la Boutique en ligne. Un produit en brouillon donne une 404, même en local.
2. Créer les 5 collections automatiques (« Type de produit est égal à … ») avec ces identifiants :
   `essentielles`, `plumetis`, `dentelle`, `sans-couture`, `trios`.
3. Créer la remise automatique du trio (voir plus haut).
4. Avant d'ouvrir les ventes : Paramètres du thème › Offre et prix › décocher « Montrer les modèles de démonstration ».
5. Remplir les textes entre crochets : délai de livraison, conditions de retour, composition, seuil de livraison offerte.

## Photos

Plusieurs photos ressemblent à des visuels d'autres marques. Si vous n'en avez pas les droits, remplacez-les avant la mise en ligne.

## Vérifié

- Theme Check : 0 erreur.
- Aperçu local, sur ordinateur et sur mobile (375 px), sans débordement horizontal : accueil, page d'aperçu produit
  (changement de couleur, tailles, tuiles ×1 / ×3), page d'aperçu catégorie.

## Pas vérifié

- La fiche avec un **vrai** produit (choix de variante, ajout au panier, panier latéral) : à tester après l'import.
