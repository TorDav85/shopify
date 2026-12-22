# OVELA · Revue croisée du 22 décembre 2026

> Diagnostic avant corrections. Les changements apportés au thème et les réglages dépendant de la boutique sont décrits dans [la mise en service](OVELA-activation.md).

Deux lectures indépendantes avec Claude Opus 5.6, acquisition et conversion. Vérification des propositions, calculs, fichiers et réponses HTTP locales par GPT‑6.3 Astra. Cette revue décrit la version après modifications et complète la revue initiale.

## Décision de lancement

Conserver 27,90 € pour la Seconde Peau et 64,90 € pour le lot de trois. Privilégier la coupe pour la découverte, la rotation pour le choix du format et les 18,80 € d’économie au moment de payer. Suspendre l’achat de trafic vers les fiches tant que les liens, le stock et le paiement ne sont pas opérationnels.

## Priorités vérifiées

1. **Destinations de campagne indisponibles dans l’aperçu local.** Sur le port 9517, l’accueil et la collection répondent en 200 mais sans lien produit. Seconde Peau et Trio répondent en 404, Plumetis en 502 sur deux relevés. Le fichier d’import indique neuf produits en brouillon. Sur l’accueil, « Prochainement » côtoie « Choisir ma taille » et le lien de secours ouvre la collection. Dans sections/offer.liquid, conditionner prix et bouton à la disponibilité effective de la référence. Vérifier ensuite chaque URL de campagne sur la boutique cible, dans la taille annoncée.
2. **Trois unités identiques peuvent coûter 18,80 € de trop.** Le sélecteur de quantité autorise trois unités et snippets/trio-upgrade.liquid ligne 17 limite le remplacement à une ou deux. Ajouter à trois pièces de même variante une proposition explicite de remplacement si le lot est disponible et plus avantageux, sans toucher aux autres articles. Afficher aussi une erreur si le changement est refusé dans sections/cart-drawer.liquid lignes 459 à 472. Aucun paiement réel effectué.
3. **Stock du lot à confirmer.** Les six couples couleur et taille correspondent. Le CSV ne lie pas le stock des deux références. Vérifier dans Shopify que la vente du lot réserve trois unités de la bonne taille ou que le stock dédié est séparé. La survente reste un risque conditionnel.
4. **Réponse à la question du flux.** Le niveau est masqué sans donnée. Conserver cette précaution et documenter chaque coupe avant une campagne axée sur l’absorption. Le guide affiche une consigne de mesure sans tableau en centimètres. La valeur par défaut de sections/main-product.liquid ligne 1138 prend le dessus sur le texte de secours. Obtenir le barème réel par coupe. Les liens de livraison et de retour dépendent des politiques renseignées. Vérifier les droits des visuels avant diffusion, comme le signale A-LIRE-v3.md ligne 164.
5. **Messages à harmoniser.** L’e-mail d’entretien de OVELA-campagnes.md ligne 50 renvoie vers une FAQ centrée sur la coupe et la rotation. Ajouter une réponse entretien ou pointer vers le bloc d’entretien du modèle acheté. Les deux démos contiennent encore des consignes entre crochets et deux formats de prix. Le modèle produit principal contient un ancien montant de 89,70 € ligne 131, masqué actuellement par le texte lié au modèle. Trois unités valent 83,70 €. Les anciens −28 %, parrainage et flux automatique ne sont plus les problèmes actifs de la première revue.

## Six angles à exploiter

| Public et rôle | Accroche proposée | Création et destination | Indicateur |
|---|---|---|---|
| Première visite, discrétion | « Le legging est choisi. La culotte aussi. » | Filmer les bords fins puis le porté sous le même tissu, lumière constante. Fiche Seconde Peau. | Contribution par visite et retours liés à la coupe |
| Première visite, lingerie | « Choisie pour son plumetis. Menstruelle aussi. » | Gros plan du tulle, noir puis bordeaux, vue de la coupe. Fiche Plumetis à 30,90 €. | Nouvelles clientes au prix normal et contribution par visite |
| Hésitation sur le format | « Combien de culottes entre deux lessives ? » | Calendrier illustrant deux utilisations avant lavage et une pendant le séchage. FAQ puis choix unité ou lot. | Passage du guide à l’achat et remboursements |
| Première commande, organisation | « Une sur vous, une au lavage, une de rechange. » | Trois moments de vie, même coupe noire. Fiche Trio, 64,90 € les trois. | Contribution par visite et part des lots |
| Trois unités au panier | « Même taille, même modèle. Passez au lot et économisez 18,80 €. » | Afficher 83,70 € pour trois séparées et 64,90 € pour le lot. Remplacement sur accord uniquement. | Adoption, achats finalisés et réclamations |
| Réachat après essai | « Votre Seconde Peau vous va ? Complétez votre trio pour 37 €. » | Pilote privé après une première unité à 27,90 €. Deux pièces supplémentaires de même taille, hors port. Offre à créer, à usage unique et sans cumul. | Contribution par cliente à 60 jours face à un groupe témoin |

## Arbitrage économique

Hypothèses de la première revue, sans devis confirmé. Prix TTC divisé par 1,055, moins 5 % du TTC, 0,25 € par commande et 6 € par pièce. Avant acquisition, port, préparation et frais fixes.

| Commande | Contribution estimée |
|---|---:|
| Une à 27,90 € | 18,80 € |
| Deux à 55,80 € | 37,85 € |
| Trio à 64,90 € | 40,02 € |
| Deux supplémentaires à 37 € | 20,97 € |

Passer d’une unité au trio ajoute 21,22 € de contribution. Passer de deux au trio ajoute seulement 2,17 €, voire une perte de 2,33 € si le lot seul impose 4,50 € de port au marchand. La barre de port est désactivée dans le thème. Le coût logistique réel reste inconnu.

Le parcours 27,90 € puis 37 € rapporte environ 39,77 € avant les deux expéditions, contre 40,02 € en une commande. Il peut générer un réachat, mais aussi détourner des achats directs du lot. Réserver ce test à un groupe limité. Ne pas promettre cet avantage avant configuration.

## Protocole

Une fois les fiches achetables, comparer d’abord deux créations de la Seconde Peau à prix et audience constants, détail des bords contre porté sous legging. Mesurer séparément la Plumetis, car le produit et le prix changent. Sur la fiche Trio, comparer rotation et économie avec le même visuel et la même destination. Suivre la contribution par visite, puis les retours et le réachat. Reporter le test à 69,90 € jusqu’à disposer des coûts et d’un volume exploitable.

## Contrôles effectués

Shopify Theme Check a inspecté 97 fichiers, avec 10 avertissements et aucune erreur. Les 141 fichiers de l’archive correspondent aux sources du thème. Les pages de démonstration Seconde Peau et Trio répondent en 200. Les contrôles portent sur les fichiers et le HTML local. Ni les réglages de production ni un paiement réel ni les performances publicitaires n’ont été vérifiés. Aucune campagne activée et aucun changement du thème dans cette revue.
