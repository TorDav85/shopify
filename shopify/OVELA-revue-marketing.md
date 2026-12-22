# OVELA — Revue marketing et tarifaire

> Diagnostic initial. Pour la version actuelle, voir [la mise en service](OVELA-activation.md) et [les campagnes](OVELA-campagnes.md).
22 décembre 2026 · Marché français · Thème local moonly-v3 et catalogue d’import en brouillon

## La décision à prendre

Je garderais **64,90 € pour trois Seconde Peau noires de même taille**, avec un seul produit à ajouter au panier. Le prix est défendable. Ce qui fragilise l’offre, c’est que la cliente ne peut pas savoir si elle achète trois exemplaires identiques ou si elle peut composer un lot. Je privilégierais le lot existant pour le lancement. Le trio libre reste une piste si les coûts par coupe et la remise au paiement le permettent.

> **Le Trio Seconde Peau · 64,90 € les 3**  
> Trois culottes noires sans couture, dans votre taille. Une à porter, une au lavage, une de rechange.  
> Environ 21,63 € par culotte. Vous économisez 18,80 € par rapport à trois Seconde Peau achetées séparément à 27,90 € chacune.  
> **Choisir ma taille**

Le total passe en premier. L’équivalent unitaire est arrondi au centime. La comparaison porte sur les mêmes articles vendus séparément, sans suggérer un ancien prix du lot.

## 1 · Les écarts qui peuvent coûter une vente

| Priorité | Ce que voit la cliente | Décision proposée |
|---|---|---|
| Avant ouverture | Accueil et collection à −28 %, alors que 3 × 27,90 € = 83,70 €. | Remplacer le badge par « 18,80 € d’économie » avec la base de comparaison à proximité. Le gain exact est de 22,46 %. −28 % correspond à peu près à La Classique. |
| Avant ouverture | La FAQ décrit trois Seconde Peau. La fiche promet le mélange des couleurs et des modèles. La tuile ×3 met trois fois la variante sélectionnée. | Sur Seconde Peau, relier la tuile au véritable trio en reprenant la taille. Ailleurs, présenter le trio comme une offre distincte, sans laisser croire qu’il contient le modèle consulté. |
| Avant ouverture | La tuile affiche le total du pack indépendamment du prix encaissé. | Une unité du produit Trio doit valoir 64,90 €. Sans règle externe, trois Plumetis passent à 92,70 €, soit 27,80 € de plus que la tuile. Contrôler remise, stock et montant final dans Shopify. |
| Avant ouverture | Le bandeau promet 10 € de parrainage. Le bouton renvoie par défaut au compte client. | Masquer cette promesse jusqu’à validation de la génération du code, du crédit, du cumul et du traitement des retours. |
| Avant ouverture | Tous les modèles sans niveau renseigné héritent du flux très abondant. | Retirer le niveau par défaut en l’absence de donnée. Publier les capacités, durées, épaisseurs et compositions documentées pour chaque référence. Relire aussi les textes intégrés aux images. |
| Ensuite | Le panier conseille le trio même s’il est déjà acheté. Le lien du tiroir dépend d’un réglage vide. | Proposer le passage au lot uniquement pour une ou deux Seconde Peau compatibles. Afficher la différence à payer et remplacer la ligne avec accord de la cliente. |

## 2 · Prix à l’unité et remise réelle

Les prix proviennent de produits-ovela-import.csv. Les deux dernières colonnes simulent l’offre ×3 actuellement affichée pour chaque coupe. Seul le Trio Seconde Peau possède sa propre référence dans le fichier.

| Coupe | Unité actuelle | Trois séparées | Économie à 64,90 € | Écart |
|---|---:|---:|---:|---:|
| Seconde Peau | 27,90 € | 83,70 € | 18,80 € | 22,46 % |
| Classique | 29,90 € | 89,70 € | 24,80 € | 27,65 % |
| Plumetis | 30,90 € | 92,70 € | 27,80 € | 29,99 % |
| Taille Haute Dentelle | 31,90 € | 95,70 € | 30,80 € | 32,18 % |
| Asymétrique | 32,40 € | 97,20 € | 32,30 € | 33,23 % |

**À conserver au lancement** — Les cinq prix actuels permettent de mesurer ce que les clientes choisissent. Une remise plus forte sur la dentelle ne réduit la marge du lot à prix fixe que si son coût est supérieur. Elle augmente en revanche le revenu abandonné par rapport à la vente de trois pièces séparées.

**Grille simplifiée à tester ensuite** — 27,90 € pour la Seconde Peau, 29,90 € pour la Classique, 32,90 € pour les trois modèles travaillés. Cette option augmente la Plumetis de 2 €, la Taille Haute de 1 € et l’Asymétrique de 0,50 €. La tester uniquement si les détails de confection sont visibles et si la contribution par visite progresse. Les ventes disponibles ne justifient pas encore ces hausses.

**Si la composition libre est prioritaire** — Conserver le trio fixe et tester à part une remise de 20 % sur trois pièces individuelles éligibles, hors lots et accessoires. Trois Classiques coûteraient 71,76 €, trois Asymétriques 77,76 €. Trois Seconde Peau coûteraient 66,96 € avec cette formule. Orienter automatiquement cette sélection identique vers le lot le plus avantageux. Définir le traitement des 4e, 5e et 6e pièces avant toute publicité.

**Compléments** — Garder provisoirement la bouillotte à 19,90 €, le maillot deux pièces à 44,90 € et le une pièce à 49,90 €. Leur rentabilité est inconnue. Présenter la bouillotte après la sélection de taille. Réserver les maillots à une entrée baignade avec des explications spécifiques sur l’usage, la coupe et l’entretien. Éviter qu’ils occupent la place de l’offre principale sur l’accueil.

## 3 · Ce que le pack peut rapporter

Le journal du 15 décembre renvoie à un [ancien simulateur](https://claude.ai/artifact/Gq4wwYVwxRncaGnEQdnGkW). Les calculs ci-dessous sont reconstruits à partir des hypothèses écrites dans le journal, sans accès aux cellules du simulateur. La veille Excel ne donne aucun coût OVELA.

Hypothèses illustratives par commande en France métropolitaine, pour des protections menstruelles éligibles et une entreprise redevable de TVA. Coût rendu de 6 € par pièce, paiement de 2 % du TTC + 0,25 €, provision de 3 % du TTC pour les retours, acquisition de 8 €, port net à charge de 4,50 € sur le lot et nul sur l’unité. Le [BOFiP, partie IV §80](https://bofip.impots.gouv.fr/bofip/130-PGP.html/identifiant%3DBOI-TVA-LIQ-30-10-60-20250514) prévoit 5,5 % pour les protections menstruelles, y compris lavables. Vérifier le régime de la boutique et la qualification de chaque produit. Ne pas étendre cette hypothèse aux accessoires.

Contribution = TTC ÷ 1,055 − coût des pièces − port net − 5 % du TTC − 0,25 € − acquisition. Il reste à déduire notamment la préparation, l’emballage, les commissions supplémentaires et les frais fixes. Les 3 % sont une provision de coût, distincte d’un taux de commandes retournées.

| Offre | Avant acquisition | Après 8 € d’acquisition |
|---|---:|---:|
| Seconde Peau à 27,90 € | 18,80 € | 10,80 € |
| Classique à 29,90 € | 20,60 € | 12,60 € |
| Trio à 59,90 € | 31,03 € | 23,03 € |
| Trio à 64,90 € | 35,52 € | 27,52 € |
| Trio à 69,90 € | 40,01 € | 32,01 € |

À port égal et acquisition constante par commande, baisser à 59,90 € requiert environ **19,5 % de commandes supplémentaires** pour retrouver la même contribution. À 69,90 €, une baisse de volume d’environ 14 % absorberait le gain. Le scénario à 59,90 € suppose le port offert malgré le seuil actuel de 60 €. Éviter de créer un manque de 0,10 € au panier.

À 64,90 €, si le coût rendu monte à 9 € par pièce et l’acquisition à 15 €, il reste **11,52 €**. Avec un code de 10 € en plus et le même port offert, il reste **2,54 €**. Le risque majeur est donc le cumul des offres. L’ancien résultat de 19,21 € après publicité n’est pas reproductible à partir des seules hypothèses notées. Ne pas le traiter comme un bénéfice observé.

Pour fixer le prix plancher, renseigner par modèle le coût rendu, l’emballage, la préparation, le port net, les frais de paiement, le coût des retours, l’acquisition et la contribution cible. Sous les hypothèses ci-dessus, le TTC minimum vaut (coûts en euros + contribution cible) ÷ (1/1,055 − 0,05), en incluant les 0,25 € de paiement dans les coûts en euros.

## 4 · Positionnement et concurrence

La veille Excel, Feuil1 lignes 2 à 9, couvre huit enseignes. Les enseignements les plus utiles sont le choix par flux chez So’Cup, Undiz et WUKA, le guide des tailles par article, les conseils de lavage et la FAQ courte. La ligne 13 propose une économie annuelle face aux tampons. Je garderais cette idée pour un calculateur facultatif avec dépenses personnalisées, fréquence de renouvellement et coût du lavage. Le gain de 18,80 € est déjà démontrable sans hypothèse sur les habitudes de la cliente.

Repères relevés sur les sites des marques le 22 décembre 2026, hors frais de port. Les coupes, niveaux d’absorption et promotions diffèrent.

- [Sisters Republic, Les Essentielles](https://www.sistersrepublic.com/products/culotte-les-essentielles?variant=58020451975549) affiche 59,90 € pour trois. Les 5 € d’écart avec OVELA doivent se voir dans la démonstration des finitions sous un vêtement ajusté.
- [MOODZ, trio dentelle](https://moodz.co/products/pack-menstruel-trio-culottes-dentelle) affiche 85 € pour trois. C’est un repère pour une future gamme dentelle. Le seuil France affiché est de 70 €, contre 100 € dans la veille.
- [So’Cup, collection](https://socup.fr/collections/culottes-menstruelles?limit=10) affiche notamment Honesta à 28,90 €, Splendea à 29,90 € et Effusia à 33,90 €. Les prix unitaires OVELA se situent dans une zone proche.

Ces observations ne mesurent ni les ventes ni la disposition à payer. La veille comporte aussi deux seuils contradictoires pour Sisters Republic en AD6 et AI6. Ne pas recopier ses promotions sans actualisation.

## 5 · Parcours et textes prêts à utiliser

**Promesse de marque** — Partir d’une situation que la cliente reconnaît. Le détail distinctif de la Seconde Peau est son bord fin sous un vêtement ajusté. La dentelle et la hauteur de taille justifient les autres choix. Utiliser le vouvoiement sur toute la boutique, y compris dans les sections techniques.

**Accueil** — Garder le terme « culottes menstruelles lavables » dans le titre. Raccourcir le paragraphe actuel. Placer l’offre avant les accessoires. La photo actuelle de l’offre montre la Plumetis, ce qui entretient la confusion. Montrer les trois Seconde Peau noires.

> **Culottes menstruelles lavables, cinq coupes au choix**  
> Sous un legging, découvrez les bords fins de La Seconde Peau. Pour une taille plus enveloppante, essayez La Taille Haute Dentelle.  
> **Comparer les cinq coupes** · **Voir le trio à 64,90 €**

**Bandeau** — Alterner « Dès 27,90 € à l’unité » et « Trio Seconde Peau · 18,80 € de moins que trois achetées séparément ». Réserver le message sur le port offert aux zones et modes de livraison réellement couverts.

**Collection** — Une ligne par besoin, avec vignette de la coupe, prix, tailles disponibles et niveau de flux documenté. Distinguer les coupes des motifs. Seconde Peau pour les bords fins, Classique pour la coupe familière, Plumetis pour le tulle, Taille Haute pour la ceinture large, Asymétrique pour la diagonale de dentelle. Présenter le trio comme un format d’achat.

**Fiche** — Montrer d’abord le porté face et dos, puis un détail des bords et une vue de l’intérieur. Placer le guide de tailles près du sélecteur. Indiquer comment mesurer le tour de bassin et que faire entre deux tailles selon les mesures du fabricant. Les volets livraison et retours du modèle sont vides. Afficher délais, frais et conditions d’essayage réels près du bouton. Remplacer « tout le cycle couvert » par la rotation des trois pièces. Retirer « zéro fuite », « zéro déchet », « moins de 2 mm » et les équivalences en tampons en l’absence de preuves spécifiques. Conserver les avis et certificats masqués jusqu’à justification.

**Panier** — Pour deux Seconde Peau identiques à 55,80 €, écrire « Passez à trois pour 9,10 € de plus » avant frais de port. Afficher l’effet réel sur les frais séparément. Pour deux Classiques à 59,80 €, le seuil de 60 € laisse 0,20 € à trouver. Mesurer les abandons autour du seuil avant de l’abaisser. Si le trio est déjà présent, confirmer « 1 lot = 3 culottes » et retirer la relance. Reprendre le montant final calculé par Shopify sur chaque écran.

**Confiance et recherche** — Relier les menus Aide et Légal aux pages réelles, les menus du fichier local sont vides. Donner accès aux conditions de retour, au contact et au suivi. Conserver les questions précises sur les leggings et les tailles hautes. Créer un guide « Combien de culottes prévoir selon mon rythme de lavage ? » avec des liens vers l’unité et le trio. Utiliser des avis authentiques qui précisent la taille, la coupe et le contexte d’utilisation.

## 6 · Acquisition et fidélisation

| Angle à tester | Création | Destination et mesure |
|---|---|---|
| Discrétion | « Sous votre legging, quels bords préférez-vous ? » Montrer la finition de deux coupes sous le même tissu, dans la même lumière. | Seconde Peau. Suivre les achats et les retours liés à la coupe. |
| Rotation | « Une sur vous, une au lavage, une dans le tiroir. » Montrer les trois pièces puis le total. | Trio. Suivre la contribution par visite et les commandes de lots. |
| Économie | « Trois Seconde Peau pour 64,90 €. 18,80 € de moins qu’à l’unité. » Montrer le calcul sur la page. | Même fiche Trio que la rotation. Comparer à audience et budget équivalents. |
| Choix | « Taille haute ou coupe échancrée ? » Montrer la hauteur sur deux silhouettes. | Guide des coupes. Suivre le passage du guide à l’achat. |

**E-mail** — À l’inscription, proposer le guide de taille. Au panier abandonné, reprendre la référence et répondre à l’objection de taille ou de livraison. Après réception, envoyer le conseil d’entretien validé puis demander un avis après usage. Proposer le trio aux clientes satisfaites de leur première Seconde Peau. Éviter de leur suggérer immédiatement trois pièces si elles viennent d’en acheter trois.

**Réductions** — Au lancement, une seule économie sur le trio. Une remise supplémentaire de 10 % ferait tomber le panier à 58,41 €, sous le seuil affiché. Si la conversion à l’unité est faible, tester un avantage de bienvenue limité à la première pièce, hors packs et hors parrainage, face à une version avec guide seul. N’activer le parrainage qu’avec règles de cumul, seuil et coût par nouvelle cliente mesurés.

## 7 · Plan de décision

1. **Avant campagne** — Réconcilier la fiche, le panier et le paiement sur une unité, deux unités, un lot, un mélange, un lot avec code et un lot avec accessoire. Renseigner les coûts et les preuves produit. Désactiver les démonstrations avant ouverture. Le CSV est en brouillon et le thème local active les démonstrations.
2. **Première mesure** — Suivre les vues de fiche, choix de taille, ajouts, paiements et achats par appareil et canal. Distinguer un lot de trois articles unitaires. Mesurer les retours et la contribution par visite après acquisition sans déduire deux fois la publicité.
3. **Premier essai** — À 64,90 €, comparer l’accroche de rotation à celle des 18,80 € économisés. Garder les autres éléments identiques. Définir le volume nécessaire selon la conversion de départ avant de choisir un gagnant.
4. **Deuxième essai** — Comparer ensuite 64,90 € à 69,90 € si les coûts le justifient. Garder les conditions de port constantes. Recalculer toutes les mentions d’économie et le prix moyen. Si le trafic est insuffisant, conserver le tarif de départ.

### Périmètre et pistes de vérification

Analyse des fichiers locaux, sans accès aux ventes, au devis fournisseur, aux applications, aux règles de remise, aux campagnes ou au paiement en production. Les offres du thème sont des promesses à rapprocher de la configuration réelle.

- [Veille concurrentielle](<comfy-visuals-theme/veille/VEILLE CONCURENTIELLE .xlsx>) et [journal de marge](moonly-v2/JOURNAL-session-2026-12-15.md#L373).
- [Catalogue](moonly-v3/produits-ovela-import.csv), [paramètres](moonly-v3/config/settings_schema.json), [accueil](moonly-v3/templates/index.json), [collection](moonly-v3/templates/collection.json), [offre](moonly-v3/sections/offer.liquid).
- [Sélecteur de pack](moonly-v3/sections/main-product.liquid#L307), [textes produit](moonly-v3/snippets/product-marketing.liquid), [fiche](moonly-v3/templates/product.json), [panier](moonly-v3/sections/cart.liquid), [tiroir](moonly-v3/sections/cart-drawer.liquid), [parrainage](moonly-v3/sections/referral.liquid).
