# OVELA · Mise en service

Le thème et le catalogue sont deux imports distincts. L’aperçu /?view=apercu présente les fiches de démonstration hors vente. Les campagnes utilisent les URL produit seulement après activation sur le canal Boutique en ligne. Conserver les identifiants du catalogue et vérifier les références existantes avant tout remplacement.

## Stock

Le catalogue propose des SKU pour les 61 variantes, avec suivi Shopify et refus de vente hors stock. Aucune quantité physique inventée. Ne pas écraser les SKU utilisés par un logisticien. Les références suivantes décrivent la nomenclature à relier dans la gestion des lots. Une simple correspondance de SKU ne synchronise pas les stocks.

| Taille | Référence du lot | Référence unitaire | Pièces par lot |
|---|---|---|---:|
| XS/34 | OV-SP3-NR-XS | OV-SP-NR-XS | 3 |
| S/36 | OV-SP3-NR-S | OV-SP-NR-S | 3 |
| M/38 | OV-SP3-NR-M | OV-SP-NR-M | 3 |
| L/40 | OV-SP3-NR-L | OV-SP-NR-L | 3 |
| XL/42 | OV-SP3-NR-XL | OV-SP-NR-XL | 3 |
| 2XL/44 | OV-SP3-NR-2XL | OV-SP-NR-2XL | 3 |

Lier la disponibilité du lot aux composants par taille ou réserver physiquement un stock distinct. Une même pièce ne doit pas compter dans les deux stocks. Vérifier la déduction et la restitution après annulation. Aucun rabais général sur trois articles.

## Informations par modèle

- Guide des tailles — custom.guide_tailles sur le produit, référence de page. Y associer une page contenant les intervalles en cm du fabricant, tour de taille et bassin par taille. La fiche du lot doit utiliser la même page que la pièce. À défaut, le thème affiche la méthode de mesure et les équivalences françaises.
- Flux — custom.absorption, entier validé de 1 à 4. Sans information, le bloc est masqué. Renseigner seulement les niveaux confirmés.
- Renseigner les politiques de livraison et de remboursement et utiliser des photos autorisées du produit vendu. Ne pas diffuser les photos d’illustration si les droits manquent.

## Pilote privé de réachat

Après une première Seconde Peau payée 27,90 €, hors retour et hors lot, sélectionner une partie des clientes pour le pilote. Réserver un code individuel à la cliente concernée, à usage unique et non cumulable, pour une remise totale de 18,80 € appliquée une seule fois à deux unités Seconde Peau à 27,90 €. Le montant attendu pour ces deux pièces est de 37 € hors port. Exclure les autres références et les trios. Contrôler les restrictions dans Shopify au paiement, y compris les paniers mixtes et une quantité différente. Si ces conditions ne peuvent pas être garanties, laisser le pilote éteint.

Après validation, renseigner sur la fiche cliente custom.code_duo (texte sur une ligne) et ajouter le tag ovela-duo-actif. La cliente connectée voit l’offre sur /products/la-seconde-peau#duo. Après usage, expiration ou retour, retirer le tag et le code. Le thème ne crée ni ne valide la réduction. Le tag ne doit jamais être utilisé comme seul contrôle d’éligibilité.

## Avant diffusion

Ouvrir les trois fiches actives de Seconde Peau, Plumetis et Trio, vérifier les six tailles et les prix, le changement de lot avec un autre article au panier, les refus de stock et le paiement final. Vérifier les frais de port réels et la marge avant le pilote. Enregistrer les résultats séparément pour les commandes et les pièces.
