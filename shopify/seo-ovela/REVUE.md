# OVELA · Revue SEO et GEO
22 décembre 2026 · Périmètre local du thème v3 et du catalogue français

La méthode de VN Logistics relie chaque question à une page, une réponse vérifiable et une action. Ici, GEO désigne la visibilité dans les réponses des moteurs génératifs. Les intentions sont des hypothèses de travail sans données Search Console. Aucune implantation locale documentée ne justifie de créer des pages par ville.

## Carte des intentions

| Question | Page cible | Réponse et preuve | Action |
|---|---|---|---|
| Quelle culotte menstruelle choisir ? | / | Cinq coupes décrites dans le catalogue. Le premier paragraphe compare trois usages. | Choisir ma coupe |
| Quels modèles sont disponibles ? | /collections/all | Grille du catalogue Shopify, variantes et tarifs à contrôler après import | Ouvrir une fiche |
| Que porter sous un legging ? | /products/la-seconde-peau | Bords coupés à vif sur les photos et la fiche | Choisir la taille |
| Quelle coupe à mi-hauteur ? | /products/la-classique | Coupe peu échancrée, deux coloris au catalogue | Choisir le coloris |
| Quel modèle a du tulle ? | /products/la-plumetis | Empiècements sur les hanches | Voir les photos |
| Quelle taille haute couvre le ventre ? | /products/la-taille-haute-dentelle | Large ceinture en dentelle | Comparer avec L’Asymétrique |
| Quelle coupe a une dentelle en diagonale ? | /products/l-asymetrique | Détail sur le devant | Voir les photos |
| Combien de pièces dans le lot ? | /products/le-trio-seconde-peau | Trois exemplaires noirs de même taille | Sélectionner un lot |

Ces chemins sont déduits des identifiants du CSV. Leur disponibilité publique reste à vérifier. Les fiches de la bouillotte et des deux maillots ciblent chacune leur propre type de produit.

## Corrections réalisées

- Le titre principal nomme le produit. Deux FAQ distinctes couvrent la comparaison des coupes et le choix des variantes. Les coordonnées WhatsApp vides ne génèrent plus de bouton.
- Les volets produit sans contenu restent modifiables. Les sections sur les couches et les engagements incomplets sont désactivées. Les réponses et délais fictifs ont été retirés des modèles principaux.
- Le titre et la description alimentent aussi les aperçus sociaux. Le thème conserve le balisage produit Shopify, ajoute celui des articles et relie la marque au site sur l’accueil. Les vues de démonstration, le panier, la recherche et la page protégée demandent la non-indexation.
- Les neuf fiches restent en brouillon. Le fichier CSV doit être importé séparément du ZIP. Sur une boutique existante, comparer les identifiants et les données de stock avant toute mise à jour.

## Priorités de lancement

1. **Avant ouverture** — Valider les compositions, consignes d’entretien, niveaux d’absorption et durées avec le fournisseur. Renseigner les volets par modèle et réactiver uniquement les sections justifiées. Vérifier les conditions de retour et les délais. Contrôler le prix du trio au panier, la remise automatique et le parrainage de 10 € avant de conserver ces offres.
2. **Catalogue** — Configurer le nom OVELA dans Shopify. Vérifier les collections essentielles, plumetis, dentelle, sans-couture et trios, leurs descriptions et leurs photos. Désactiver les produits de démonstration une fois le catalogue prêt. Les anciens modèles alternatifs et les aperçus contiennent encore du texte de travail.
3. **Recette** — Tester sur mobile et ordinateur les liens, le guide des tailles et l’achat. Vérifier sur le HTML Shopify un H1 par page, une URL canonique publique, les prix et disponibilités du JSON-LD, les balises ajoutées par les applications et l’absence de noindex sur les pages commerciales. Contrôler le sitemap après ouverture.
4. **Suivi à 28 jours** — Comparer impressions, clics et ajouts au panier par page. Rejouer les huit questions du tableau avec le même moteur et la même langue. Consigner date, réponse, URL citée et erreurs factuelles. Aucune progression de classement ou de citation ne peut être déduite des tests locaux.

## Tests locaux

Depuis le dossier moonly-v3, exécuter `shopify theme check --fail-level error` puis `node ../seo-ovela/test-meta.cjs` avec liquidjs installé dans le dossier de tests. Le test vérifie les branches du thème avec des données fictives. Les filtres propres à Shopify sont simulés et leur sortie réelle reste à vérifier.
