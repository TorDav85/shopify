// Génère toutes les pages du site à partir d'un gabarit commun.
// Utilisation : node _src/build.js           (liens entre fichiers .html, pour la prévisualisation)
//               node _src/build.js --prod    (liens /slug/ comme sur vnlogistics.fr)
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..");
const PROD = process.argv.includes("--prod");
const SITE = "https://vnlogistics.fr";
const UP = SITE + "/wp-content/uploads/";

const href = slug => PROD ? (slug ? `/${slug}/` : "/") : (slug ? `${slug}.html` : "index.html");
const asset = p => PROD ? `/wp-content/themes/transport-services/refonte/${p}` : p;
// liens internes écrits « @slug » ou « @slug#ancre » dans le contenu
const links = html => html.replace(/href="@([a-z0-9-]*)(#[^"]*)?"/g, (_, s, h) => `href="${href(s)}${h || ""}"`);

const CLIP = {
  hd: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e02bb27f-80d8-445f-a03e-1b609dac4261.mp4",
  sd: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e8eb434f-d097-4b1b-b9e6-c8b46fa43040.mp4",
  poster: "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5e018553-cb8a-420a-819f-fcdfa08e5df0.jpg",
};
const ARROW = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const SERVICES = [
  { slug: "recherche-et-selection-de-fournisseurs-chinois", name: "Recherche de fournisseurs", text: "Plusieurs usines consultées sur le même cahier des charges, pour des offres enfin comparables." },
  { slug: "audit-fournisseur-chine", name: "Audit d'usine", text: "Une visite sur place avant tout acompte, avec un rapport photo pour décider." },
  { slug: "negociation-fournisseur-chine", name: "Négociation", text: "Prix, MOQ, échantillons, délais et paiement confirmés par écrit." },
  { slug: "controle-qualite-en-usine-en-chine", name: "Contrôle qualité", text: "La marchandise vérifiée en usine avant le paiement du solde." },
  { slug: "transport-et-logistique", name: "Transport Chine-France", text: "Bateau, train ou avion, et le dédouanement jusqu'à votre adresse." },
];

/* ---------------- Fragments communs ---------------- */
function nav(active) {
  const cur = s => (s === active ? ' aria-current="page"' : "");
  const inServices = ["agent-sourcing-chine", "agent-sourcing-yiwu", ...SERVICES.map(s => s.slug)].includes(active) && active !== "transport-et-logistique";
  return `<header class="nav" id="nav">
  <a class="brand" href="${href("")}">
    <img src="${UP}2026/10/og-VNLogistics-768x432.png" srcset="${UP}2026/10/og-VNLogistics-768x432.png 768w, ${UP}2026/10/og-VNLogistics-1024x576.png 1024w" sizes="140px" alt="VN Logistics, accueil" width="768" height="432">
  </a>
  <nav aria-label="Navigation principale">
    <ul class="menu" id="menu">
      <li class="has-sub"><button type="button" aria-expanded="false"${inServices ? ' style="opacity:1"' : ""}>Services <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>
        <ul class="sub">
          <li><a href="${href("agent-sourcing-chine")}"${cur("agent-sourcing-chine")}><small>00</small>Agent de sourcing en Chine</a></li>
${SERVICES.filter(s => s.slug !== "transport-et-logistique").map((s, i) => `          <li><a href="${href(s.slug)}"${cur(s.slug)}><small>0${i + 1}</small>${s.name}</a></li>`).join("\n")}
          <li><a href="${href("agent-sourcing-yiwu")}"${cur("agent-sourcing-yiwu")}><small>YW</small>Agent à Yiwu</a></li>
        </ul>
      </li>
      <li><a href="${href("transport-et-logistique")}"${cur("transport-et-logistique")}>Transport</a></li>
      <li><a href="${href("importer-de-chine-en-france")}"${cur("importer-de-chine-en-france")}>Guide import</a></li>
      <li><a href="${href("a-propos")}"${cur("a-propos")}>À propos</a></li>
      <li><a href="${href("contact")}"${cur("contact")}>Contact</a></li>
      <li class="menu-cta"><a class="btn btn-accent" href="${href("contact")}">Demander un devis gratuit ${ARROW}</a></li>
    </ul>
  </nav>
  <div class="nav-cta">
    <a class="btn btn-accent" href="${href("contact")}">Devis gratuit ${ARROW}</a>
    <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="menu"><span></span></button>
  </div>
</header>`;
}

function foot() {
  return `<section class="final" aria-labelledby="t-final">
  <div class="in">
    <h2 id="t-final"><span>Votre prochain</span><span>conteneur</span><span class="g">commence ici.</span></h2>
    <div class="row">
      <a class="btn btn-accent" href="${href("contact")}">Demander un devis gratuit ${ARROW}</a>
      <a class="btn btn-ghost" href="tel:+33769994173">Appeler</a>
    </div>
    <div class="contact">
      <a href="mailto:contact@vnlogistics.fr"><small>E-mail</small><span>contact@vnlogistics.fr</span></a>
      <a href="tel:+33769994173"><small>Téléphone</small><span>+33 7 69 99 41 73</span></a>
      <a href="${href("contact")}"><small>Formulaire</small><span>Décrire mon projet →</span></a>
    </div>
    <div class="foot">
      <div>
        <a class="brand" href="${href("")}"><img src="${UP}2026/10/og-VNLogistics-768x432.png" alt="VN Logistics" width="768" height="432" loading="lazy"></a>
        <p>Agent de sourcing et transitaire entre la Chine et la France. Un seul interlocuteur, en français, de l'usine à votre porte.</p>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          <li><a href="${href("agent-sourcing-chine")}">Agent de sourcing</a></li>
${SERVICES.map(s => `          <li><a href="${href(s.slug)}">${s.name}</a></li>`).join("\n")}
        </ul>
      </div>
      <div>
        <h4>Guides</h4>
        <ul>
          <li><a href="${href("importer-de-chine-en-france")}">Importer de Chine</a></li>
          <li><a href="${href("agent-sourcing-yiwu")}">Acheter à Yiwu</a></li>
          <li><a href="${href("transport-et-logistique")}#incoterms">Comprendre les incoterms</a></li>
        </ul>
      </div>
      <div>
        <h4>Entreprise</h4>
        <ul>
          <li><a href="${href("a-propos")}">À propos</a></li>
          <li><a href="${href("contact")}">Contact et devis</a></li>
          <li><a href="${SITE}/privacy-policy/">Confidentialité</a></li>
        </ul>
      </div>
    </div>
    <div class="legal">
      <span>© VN Logistics · Agent de sourcing et transitaire Chine-France</span>
      <a href="${SITE}/sitemap_index.xml">Plan du site</a>
    </div>
  </div>
</section>`;
}

function head(p) {
  const canonical = SITE + (p.slug ? `/${p.slug}/` : "/");
  const crumbs = [{ name: "Accueil", url: SITE + "/" }, ...(p.crumbs || []).map(c => ({ name: c[0], url: SITE + `/${c[1]}/` })), { name: p.crumb || p.h1.replace(/<[^>]+>/g, ""), url: canonical }];
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })) };
  return `<!doctype html>
<html lang="fr" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:image" content="${UP}2026/10/og-VNLogistics-scaled.png">
<meta name="theme-color" content="#062047">
<link rel="icon" href="${UP}2026/10/og-VNLogistics-150x150.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset("assets/vn.css")}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>${p.faqLd ? `\n<script type="application/ld+json">${JSON.stringify(p.faqLd)}</script>` : ""}
</head>`;
}

function hero(p) {
  const crumbs = [`<li><a href="${href("")}">Accueil</a></li>`, ...(p.crumbs || []).map(c => `<li><a href="${href(c[1])}">${c[0]}</a></li>`), `<li aria-current="page">${p.crumb || p.h1.replace(/<[^>]+>/g, "")}</li>`];
  const [c1, c2] = p.cta || [["Demander un devis gratuit", "contact"], ["Lire la suite", "#contenu"]];
  const to = t => (t.startsWith("#") ? t : t === "tel" ? "tel:+33769994173" : href(t));
  const second = to(c2[1]);
  return `<header class="phero" data-t0="${p.t0 || 0}">
  <img class="poster" src="${CLIP.poster}" alt="" aria-hidden="true">
  <video muted playsinline preload="auto" poster="${CLIP.poster}" data-hd="${CLIP.hd}" data-sd="${CLIP.sd}" aria-hidden="true"></video>
  <div class="in">
    <ol class="crumbs rise" aria-label="Fil d'Ariane">${crumbs.join("")}</ol>
    <p class="pill rise" style="animation-delay:.08s">${p.eyebrow}</p>
    <h1 class="rise" style="animation-delay:.16s">${p.h1}</h1>
    <p class="lead rise" style="animation-delay:.3s">${p.lead}</p>
    <div class="cta rise" style="animation-delay:.42s">
      <a class="btn btn-accent" href="${to(c1[1])}">${c1[0]} ${ARROW}</a>
      <a class="btn btn-ghost" href="${second}">${c2[0]}</a>
    </div>
  </div>
</header>`;
}

function related(current) {
  const list = SERVICES.filter(s => s.slug !== current);
  return `<section class="related" aria-labelledby="t-related">
  <h2 id="t-related">Nos autres <span>services</span></h2>
  <div class="cards">
${list.map((s, i) => `    <a class="card reveal" style="transition-delay:${i * 60}ms" href="${href(s.slug)}"><small>${String(SERVICES.indexOf(s) + 1).padStart(2, "0")}</small><b>${s.name}</b><span>${s.text}</span><i>Découvrir →</i></a>`).join("\n")}
  </div>
</section>`;
}

function page(p) {
  const body = p.custom
    ? links(p.custom)
    : `<div class="doc">
  <aside class="toc" aria-label="Sommaire">
    <p>Sur cette page</p>
    <ol>
${p.sections.filter(s => s.title).map(s => `      <li><a href="#${s.id}">${s.toc || s.title}</a></li>`).join("\n")}
    </ol>
    <a class="btn btn-accent" href="${href("contact")}">Devis gratuit ${ARROW}</a>
  </aside>
  <article class="article" id="contenu">
${p.sections.map((s, i) => `    <section id="${s.id}" class="reveal">
${s.title ? `      <span class="num">${String(i + 1).padStart(2, "0")}</span>\n      <h2>${s.title}</h2>\n` : ""}${links(s.html).trim().split("\n").map(l => "      " + l.trim()).join("\n")}
    </section>`).join("\n")}
  </article>
</div>`;
  return `${head(p)}
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
${nav(p.slug)}
<main>
${hero(p)}
<div class="light">
${body}
${p.related === false ? "" : related(p.slug)}
</div>
</main>
${foot()}
<script src="${asset("assets/vn.js")}"></script>
</body>
</html>
`;
}

const fig = (file, alt, cls = "") => `<figure${cls ? ` class="${cls}"` : ""}><img src="${UP}${file}" alt="${alt}" loading="lazy"><figcaption>${alt}</figcaption></figure>`;
const ctaBox = (title, text, btn = "Demander un devis gratuit") => `<div class="cta-box">
<h2>${title}</h2>
<p>${text}</p>
<div class="row"><a class="btn btn-accent" href="@contact">${btn} ${ARROW}</a><a class="btn btn-ghost" href="tel:+33769994173">+33 7 69 99 41 73</a></div>
</div>`;
const faq = items => `<div class="faqs">
${items.map(([q, a]) => `<details><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("\n")}
</div>`;
const faqLd = items => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) });

/* ---------------- Contenus ---------------- */
const pages = [];

pages.push({
  slug: "agent-sourcing-chine", t0: 0.2,
  title: "Agent de sourcing en Chine pour entreprises | VN Logistics",
  desc: "Trouvez un fournisseur chinois adapté à votre produit. VN Logistics vous accompagne dans la comparaison des offres, la négociation de votre commande et le transport.",
  eyebrow: "Bureau d'achat <b>·</b> Guangzhou, Shenzhen, Yiwu",
  h1: "Agent de sourcing <em>en Chine</em>",
  crumb: "Agent de sourcing en Chine",
  lead: "Sécurisez vos achats directs en usine. VN Logistics agit comme votre bureau d'achat dédié sur le terrain : nous éliminons la barrière de la langue, négocions les vrais prix usine et défendons vos intérêts jusqu'à la livraison en France.",
  sections: [
    { id: "pourquoi", title: "Pourquoi faire appel à un agent français sur place ?", toc: "Pourquoi un agent sur place", html: `
<p class="intro">Vous souhaitez acheter en Chine sans passer par des intermédiaires ni risquer des malfaçons coûteuses ?</p>
<p>Acheter seul depuis l'Europe expose les entreprises à des pièges fréquents : des sociétés de négoce déguisées en fabricants, des incompréhensions techniques et l'absence totale de recours en cas de litige. Avoir un partenaire francophone présent dans les usines transforme vos opérations d'importation.</p>
${fig("2026/09/acheter-en-chine-1024x683.jpg", "Acheter en Chine avec un agent de sourcing")}` },
    { id: "mission", title: "Notre mission, de l'idée au conteneur livré", toc: "Notre mission", html: `
<p>Pour sécuriser votre investissement, nous prenons en charge l'intégralité du cycle d'achat en Chine à travers un processus rigoureux et transparent. De la première prise de contact jusqu'à la réception de la marchandise dans vos locaux, nous verrouillons chaque étape clé.</p>
<ol class="steps-ol">
<li><span><a href="@recherche-et-selection-de-fournisseurs-chinois">Recherche et sélection des fournisseurs</a> adaptés à votre produit.</span></li>
<li><span><a href="@audit-fournisseur-chine">Audit de l'usine</a> avant tout acompte.</span></li>
<li><span><a href="@negociation-fournisseur-chine">Négociation</a> et validation des prototypes.</span></li>
<li><span><a href="@controle-qualite-en-usine-en-chine">Contrôle qualité</a> pendant et après la production.</span></li>
<li><span><a href="@transport-et-logistique">Transport et dédouanement</a> jusqu'à votre entrepôt.</span></li>
</ol>` },
    { id: "prototypes", title: "Négociation des prix et validation des prototypes", toc: "Prix et prototypes", html: `
<p>Nous négocions les conditions de fabrication, le coût unitaire réel et les plannings d'exécution avec les directeurs d'usine. Voir notre accompagnement en <a href="@negociation-fournisseur-chine">négociation fournisseur</a>.</p>
<p>Nous faisons réaliser vos échantillons et vous les expédions pour validation physique avant tout lancement en production de masse.</p>
${fig("2026/09/prototype-819x1024.jpg", "Négociation des prix et validation des prototypes", "tall")}` },
    { id: "production", title: "Suivi de production et contrôle qualité en usine", toc: "Suivi et contrôle qualité", html: `
<p>Pendant la fabrication et avant l'emballage final, nos inspecteurs se rendent directement sur les lignes de production.</p>
<p>Ils vérifient les dimensions, les matériaux, le bon fonctionnement et le packaging selon les normes, pour bloquer toute pièce non conforme avant le paiement du solde. Voir notre <a href="@controle-qualite-en-usine-en-chine">contrôle qualité en usine</a>.</p>
${fig("2026/09/suivi-de-production-1024x737.jpg", "Suivi de production et contrôle qualité en usine")}` },
    { id: "serenite", title: "Importer en toute sérénité", toc: "Nos engagements", html: `
<ul class="checks">
<li><b>Présence terrain permanente :</b> nos inspecteurs se déplacent physiquement dans les usines du Guangdong et du Zhejiang.</li>
<li><b>Sécurisation de trésorerie :</b> l'usine n'est payée en totalité qu'après validation formelle de la conformité de vos produits.</li>
<li><b>Transparence tarifaire :</b> aucun coût caché ni marge occulte sur le prix usine négocié.</li>
</ul>` },
    { id: "logistique", title: "Gestion logistique et dédouanement en France", toc: "Logistique et douane", html: `
<p>Nous organisons l'enlèvement des marchandises, le groupage ou l'empotage du conteneur, le fret maritime ou aérien, ainsi que l'ensemble des formalités douanières jusqu'à votre entrepôt. Voir notre page <a href="@transport-et-logistique">transport Chine-France</a>.</p>
${fig("2026/09/douane.webp", "Gestion logistique et dédouanement en France")}` },
    { id: "demande", html: ctaBox("Une première étude sans engagement", "Décrivez votre produit, la quantité envisagée et votre budget : nous vous proposons une première sélection de fournisseurs correspondant à votre projet.") },
  ],
});

pages.push({
  slug: "recherche-et-selection-de-fournisseurs-chinois", t0: 0.6,
  title: "Recherche et sélection de fournisseurs chinois | VN Logistics",
  desc: "Recherche et sélection de fournisseurs chinois pour vos achats directs : cahier des charges, comparaison des offres, usines hors Alibaba. Première étude sans engagement.",
  eyebrow: "Service 01 <b>·</b> Sourcing",
  h1: "Recherche de <em>fournisseurs chinois</em>",
  crumbs: [["Agent de sourcing", "agent-sourcing-chine"]], crumb: "Recherche et sélection de fournisseurs",
  lead: "Trouver le bon partenaire de production demande plus qu'une simple recherche sur Internet. Nous identifions, comparons et sélectionnons les usines capables de produire votre marchandise dans de bonnes conditions.",
  sections: [
    { id: "fiable", title: "Comment trouver un fournisseur fiable en Chine ?", toc: "Trouver un fournisseur fiable", html: `
<p class="intro">Un fabricant peut proposer un prix attractif sans disposer des capacités, de l'organisation ou de l'expérience nécessaires pour répondre correctement à votre projet.</p>
<p>VN Logistics commence par analyser votre besoin afin d'orienter la recherche vers des entreprises adaptées : type de produit, matériaux, finitions, personnalisation, quantité envisagée, budget cible, normes applicables, puis délai souhaité. Cette préparation permet de contacter des interlocuteurs pertinents dès le départ, avec une demande claire.</p>
<p>Notre objectif est de vous présenter des fournisseurs capables de produire votre marchandise dans des conditions cohérentes avec votre projet d'importation vers la France. Pour les projets sensibles, la recherche peut être complétée par un <a href="@audit-fournisseur-chine">audit fournisseur</a>.</p>
${fig("2026/10/trouver-un-fournisseur-en-Chine-683x1024.jpg", "Trouver un fournisseur en Chine", "tall")}` },
    { id: "cahier", title: "Une recherche basée sur votre cahier des charges", toc: "Votre cahier des charges", html: `
<p>Un cahier des charges précis facilite la sélection des usines. Il évite les devis impossibles à comparer, les réponses incomplètes et les mauvaises surprises après validation de la commande.</p>
<p>Nous examinons avec vous les caractéristiques essentielles du produit : photos de référence, dimensions, matières, couleurs, options de personnalisation, emballage, marquage, quantité, prix cible et conditions de livraison. Si certains éléments manquent, nous vous aidons à les clarifier avant de solliciter les fabricants.</p>
<p>Cette méthode permet d'obtenir des réponses plus précises, de limiter les incompréhensions et de sélectionner les entreprises les plus adaptées à votre demande.</p>` },
    { id: "terrain", title: "Un travail de terrain, au-delà des plateformes B2B", toc: "Au-delà des plateformes B2B", html: `
<p>Les plateformes B2B sont utiles pour identifier des pistes, mais elles ne suffisent pas toujours pour déterminer si une société fabrique réellement le produit proposé. Certaines entreprises sont des intermédiaires, d'autres présentent un catalogue très large sans disposer de leur propre capacité de production.</p>
<p>Notre réseau local et notre connaissance des zones industrielles de Yiwu, Guangzhou, Shaoxing, Shanghai et Shenzhen permettent d'accéder à des fabricants sérieux, parfois absents des plateformes B2B classiques.</p>
<p>Cette présence facilite les échanges avec les usines, notamment pour les projets de fabrication sur mesure, les produits nécessitant une expertise particulière ou les volumes destinés à être renouvelés.</p>` },
    { id: "comparer", title: "Comparer les fournisseurs sur des critères concrets", toc: "Comparer les offres", html: `
<p>Le prix unitaire ne doit jamais être le seul critère de décision. Une offre moins chère peut cacher une quantité minimale élevée, des frais supplémentaires, une qualité différente, un emballage insuffisant ou un délai difficile à tenir. Les propositions reçues sont comparées sur :</p>
<ul class="checks">
<li>Le prix usine et les conditions de paiement</li>
<li>Les quantités minimales de commande, aussi appelées MOQ</li>
<li>Les délais de fabrication</li>
<li>La capacité de production</li>
<li>Le coût des échantillons, moules ou personnalisations</li>
<li>Le niveau de qualité proposé</li>
<li>L'emballage export, le marquage et l'étiquetage</li>
<li>L'expérience du fabricant sur le produit recherché</li>
</ul>
<p>L'objectif n'est pas de choisir l'offre la moins chère, mais celle qui offre le meilleur équilibre entre coût, qualité, fiabilité et conditions commerciales.</p>` },
    { id: "concurrence", title: "Mettre les usines en concurrence sur des bases objectives", toc: "Mise en concurrence", html: `
<p>La négociation ne concerne pas uniquement le prix. Elle peut aussi porter sur les quantités minimales, la possibilité de commander un échantillon, les coûts de personnalisation, le calendrier de production, les modalités de règlement ou les exigences liées au conditionnement.</p>
<p>Nous mettons les fabricants en concurrence à partir d'une demande identique afin de comparer ce qui est réellement inclus dans chaque proposition. Vous évitez ainsi de sélectionner un devis incomplet ou une offre difficile à appliquer lors du passage en production.</p>
<p>Découvrez également notre service de <a href="@negociation-fournisseur-chine">négociation commerciale avec les usines chinoises</a>, conçu pour sécuriser les conditions de votre commande avant le versement d'un acompte.</p>` },
    { id: "alibaba", title: "Accéder à des fabricants chinois hors Alibaba", toc: "Fabricants hors Alibaba", html: `
<p>Certaines usines fiables ne sont pas présentes sur Alibaba ou les plateformes similaires. Elles travaillent souvent avec des agents locaux, des grossistes, des clients réguliers, ou privilégient simplement le contact direct avec leurs acheteurs.</p>
<p>Notre présence en Chine permet de rechercher des fabricants au-delà des résultats les plus visibles. C'est particulièrement utile pour des produits personnalisés, des fabrications techniques, des achats récurrents ou des demandes exigeant une relation directe avec l'usine.</p>
<p>Cette approche réduit aussi le risque de multiplier les intermédiaires, ce qui améliore la visibilité sur le prix usine, les délais et le suivi de la production.</p>` },
    { id: "reseau", title: "Un réseau de fournisseurs construit sur le terrain", toc: "Notre réseau", html: `
<p>Le sérieux d'une entreprise ne se limite pas à son catalogue, ses photos ou son devis. Sa spécialisation, son organisation, ses équipements, son expérience export et sa capacité à communiquer clairement sont des éléments essentiels avant de s'engager.</p>
<p>Pour les projets sensibles ou les commandes importantes, nous pouvons compléter la recherche par un <a href="@audit-fournisseur-chine">audit de fournisseur en Chine</a>. Cette étape permet de vérifier l'existence de l'usine, ses capacités de production, son organisation et les informations transmises pendant les premiers échanges.</p>
<p>Après le lancement de la fabrication, un <a href="@controle-qualite-en-usine-en-chine">contrôle qualité en usine</a> peut aussi être organisé avant expédition, pour vérifier les quantités, l'état général, le packaging et la conformité de la marchandise avant le paiement du solde.</p>` },
    { id: "demander", title: "Demander une recherche de fournisseur", toc: "Lancer une recherche", html: `
<p>Pour lancer une recherche, décrivez votre produit avec le plus de précision possible : photos, lien de référence, dimensions, caractéristiques techniques, quantité souhaitée, niveau de personnalisation attendu, budget envisagé et délai idéal.</p>
<p>Même si votre projet n'est pas totalement défini, une première analyse permet d'identifier les informations manquantes et d'évaluer la faisabilité de votre demande auprès des fabricants chinois.</p>
<p>Une fois les fournisseurs sélectionnés, VN Logistics peut aussi coordonner le <a href="@transport-et-logistique">transport et la logistique Chine-France</a> selon le volume, le poids, la nature de vos marchandises, votre budget et vos impératifs de délai.</p>
${ctaBox("Une première étude fournisseur sans engagement", "Décrivez votre produit, la quantité envisagée et votre budget : nous vous proposons une première sélection de fournisseurs correspondant à votre projet.")}` },
  ],
});

pages.push({
  slug: "audit-fournisseur-chine", t0: 1.0,
  title: "Audit fournisseur en Chine, vérifiez votre usine | VN Logistics",
  desc: "Audit fournisseur en Chine : faites examiner les installations et les informations de votre fournisseur avant de commander. Demandez un devis à VN Logistics.",
  eyebrow: "Service 02 <b>·</b> Vérification",
  h1: "Audit fournisseur <em>en Chine</em>",
  crumbs: [["Agent de sourcing", "agent-sourcing-chine"]], crumb: "Audit fournisseur en Chine",
  lead: "Vous avez reçu une offre intéressante, mais avant de verser un acompte, vous voulez savoir à qui vous confiez votre commande. Nous visitons l'entreprise, observons ses installations et vous transmettons un rapport utile à votre décision.",
  sections: [
    { id: "pourquoi", title: "Pourquoi faire auditer un fournisseur ?", toc: "Pourquoi un audit", html: `
<p class="intro">Vérifier avant de payer un acompte.</p>
<p>Si le fournisseur annonce être fabricant, disposer d'une capacité de production particulière ou détenir certaines certifications, ces points méritent d'être examinés avant le lancement du projet. Nous définissons avec vous les vérifications prioritaires selon le produit, le montant envisagé et les informations déjà obtenues.</p>` },
    { id: "preparer", title: "Comment préparer un audit fournisseur ?", toc: "Préparer l'audit", html: `
${fig("2026/09/Visite-dun-atelier-pour-un-audit-fournisseur-en-Chine-1024x576.jpg", "Visite d'atelier pour un audit fournisseur en Chine")}
<p>Pour organiser une vérification utile, transmettez-nous le nom de l'entreprise, son adresse et les coordonnées de votre interlocuteur. Ajoutez le devis reçu, la description du produit et les affirmations que vous souhaitez contrôler : activité de fabrication, équipements annoncés, capacité de production ou documents présentés.</p>
<p>Précisez aussi ce qui motive votre demande. Vous voulez confirmer l'existence d'une usine avant de payer un acompte ? Comprendre si le fournisseur fabrique lui-même votre produit ? Examiner des installations particulières ? Ces informations nous aident à définir les points à observer pendant la visite, plutôt que d'effectuer un contrôle général qui ne répondrait pas à votre décision d'achat.</p>
<p>Si plusieurs adresses ou entreprises figurent dans vos échanges, signalez-le dès le départ. Cela permet d'identifier le lieu à visiter et de préciser le périmètre de la mission avant son organisation.</p>` },
    { id: "verifie", title: "Que vérifie un audit fournisseur ?", toc: "Ce qui est vérifié", html: `
<p>Le périmètre de l'audit est fixé avant l'intervention. Selon votre demande et les éléments accessibles sur place, la vérification peut porter sur :</p>
<ul class="checks">
<li>L'adresse et l'activité observée de l'entreprise</li>
<li>La visite de l'usine, de l'atelier ou de l'entrepôt</li>
<li>Les équipements, les espaces de travail et l'organisation visibles</li>
<li>Les informations communiquées sur la production et les capacités annoncées</li>
<li>Les documents et certifications que le fournisseur accepte de présenter</li>
</ul>
<div class="note"><b>Un rapport qui distingue les faits.</b> Nous séparons ce qui a été constaté sur place, ce qui a été déclaré par le fournisseur et ce qui n'a pas pu être confirmé. La présentation d'un document ne constitue pas, à elle seule, une certification de l'entreprise par VN Logistics.</div>` },
    { id: "rapport", title: "Un rapport pour décider de la suite", toc: "Le rapport", html: `
<p>Après la visite, vous recevez un rapport comprenant les observations réalisées, des photos et les points qui demandent éventuellement une clarification. Vous pouvez vous en servir pour poursuivre la négociation, demander des justificatifs complémentaires ou renoncer à travailler avec ce fournisseur.</p>
<p>L'audit concerne l'entreprise et ses moyens. Si votre commande est déjà fabriquée et que vous souhaitez vérifier les marchandises avant expédition, consultez notre prestation de <a href="@controle-qualite-en-usine-en-chine">contrôle qualité en usine</a>.</p>
${fig("2026/09/audit-1024x682.jpg", "Audit fournisseur sur place en Chine")}` },
    { id: "apres", title: "Que faire après réception du rapport ?", toc: "Après le rapport", html: `
<p>Le rapport vous aide à confronter les informations commerciales du fournisseur aux observations réalisées sur place. Si un point reste incertain, vous pouvez demander un document complémentaire, une explication écrite ou une modification des conditions de la commande. Voir notre accompagnement en <a href="@negociation-fournisseur-chine">négociation</a>.</p>
<p>Un audit fournisseur ne remplace toutefois ni la validation d'un échantillon, ni le contrôle des produits fabriqués. Si vous décidez de commander, conservez des spécifications écrites sur le produit, les quantités et l'emballage. Vous pourrez ensuite prévoir un contrôle qualité adapté avant l'expédition.</p>` },
    { id: "demande", html: ctaBox("Faire vérifier un fournisseur en Chine", "Envoyez-nous le nom et l'adresse de l'entreprise, le produit concerné, les coordonnées de votre interlocuteur et les points que vous souhaitez contrôler. Nous définirons le périmètre de la mission et vous proposerons un devis adapté. Pas encore de fournisseur ? Notre <a href=\"@agent-sourcing-chine\">agent de sourcing</a> vous accompagne d'abord dans la recherche.", "Demander un audit") },
  ],
});

pages.push({
  slug: "negociation-fournisseur-chine", t0: 1.4,
  title: "Négociation fournisseur en Chine : prix, MOQ, délais | VN Logistics",
  desc: "Négociation fournisseur Chine : clarifiez prix, MOQ, échantillons, délais et spécifications avant de confirmer votre commande professionnelle.",
  eyebrow: "Service 03 <b>·</b> Négociation",
  h1: "Négociation fournisseur <em>en Chine</em>",
  crumbs: [["Agent de sourcing", "agent-sourcing-chine"]], crumb: "Négociation fournisseur en Chine",
  lead: "Une négociation utile ne consiste pas seulement à demander un prix plus bas. Elle fixe des conditions compatibles avec votre produit, vos quantités et votre calendrier, avant de confirmer l'achat.",
  sections: [
    { id: "objectif", title: "Savoir exactement ce que couvre l'offre", toc: "L'objectif", html: `
<p class="intro">Vous avez identifié un fournisseur chinois, mais son premier devis ne répond pas entièrement à vos attentes ?</p>
<p>VN Logistics vous aide à structurer les points à discuter et à clarifier les réponses reçues. L'objectif est de savoir précisément ce que couvre l'offre et quelles conditions devront figurer dans les documents de commande.</p>` },
    { id: "besoin", title: "Partir d'un besoin clair", toc: "Un besoin clair", html: `
<p>Avant de comparer ou de renégocier des prix, rassemblez les caractéristiques du produit : dimensions, matériaux, finition, quantité, emballage et éléments de personnalisation.</p>
<p>Si vous possédez un échantillon ou une fiche technique, indiquez quels points servent de référence. Une offre n'est réellement comparable à une autre que si elle porte sur le même produit et des conditions équivalentes.</p>` },
    { id: "prix", title: "Examiner le prix et les quantités minimales", toc: "Prix et MOQ", html: `
<p>Le prix unitaire peut évoluer selon le volume, les matières, le conditionnement ou certaines options de fabrication. Nous abordons également la quantité minimale de commande, ou MOQ, afin d'évaluer si elle correspond à votre besoin réel.</p>
<div class="note"><b>Attention :</b> une baisse de prix qui impose un volume trop important n'est pas nécessairement un avantage pour votre trésorerie.</div>
${fig("2026/09/prototype-819x1024.jpg", "Validation d'un prototype avant production", "tall")}` },
    { id: "conditions", title: "Clarifier échantillons, délais et conditions", toc: "Échantillons et délais", html: `
<p>Avant la production, il peut être nécessaire de faire réaliser un échantillon ou de confirmer par écrit les caractéristiques attendues. Les dates annoncées doivent être rapprochées de la validation de l'échantillon, du lancement de fabrication et de la disponibilité des marchandises.</p>
<p>Les modalités de paiement et les responsabilités de chaque partie doivent elles aussi être comprises avant accord. Aucun échange oral ne remplace une confirmation écrite des points essentiels.</p>
<p>Si vous avez besoin d'examiner les capacités du fournisseur avant de commander, consultez notre page <a href="@audit-fournisseur-chine">audit fournisseur en Chine</a>.</p>` },
    { id: "apres", title: "Préparer l'étape après la négociation", toc: "Après la négociation", html: `
<p>Une fois les conditions convenues, conservez les spécifications et les références validées. Elles pourront servir à définir les critères d'un <a href="@controle-qualite-en-usine-en-chine">contrôle qualité en usine</a> avant expédition.</p>
<p>Si vous n'avez pas encore identifié les entreprises à consulter, commencez par notre service d'<a href="@agent-sourcing-chine">agent de sourcing en Chine</a>.</p>` },
    { id: "demande", html: ctaBox("Présentez votre offre fournisseur", "Transmettez le devis reçu, le produit, la quantité souhaitée et les points qui bloquent votre décision. Nous étudierons les conditions à clarifier et vous proposerons un accompagnement adapté à votre achat.", "Soumettre mon devis") },
  ],
});

pages.push({
  slug: "controle-qualite-en-usine-en-chine", t0: 1.8,
  title: "Contrôle qualité en usine en Chine | VN Logistics",
  desc: "Faites vérifier votre commande en Chine selon des critères définis avant l'expédition : produit, quantités, état apparent et emballage.",
  eyebrow: "Service 04 <b>·</b> Inspection",
  h1: "Contrôle qualité <em>en usine</em>",
  crumbs: [["Agent de sourcing", "agent-sourcing-chine"]], crumb: "Contrôle qualité en usine en Chine",
  lead: "Votre fournisseur annonce que la commande est prête : les marchandises correspondent-elles à ce qui était convenu ? Nous les vérifions en Chine, avant l'expédition, selon des critères définis avec vous.",
  sections: [
    { id: "definir", title: "Définir ce qui doit être contrôlé", toc: "Les critères", html: `
<p class="intro">Un contrôle utile commence par une référence claire.</p>
<p>Avant l'intervention, nous recensons les spécifications de votre commande : modèle, dimensions, matériaux, couleurs, marquage, quantité, emballage et points particuliers à vérifier.</p>
<p>Lorsque vous disposez d'un échantillon validé, de photos ou d'une fiche technique, ces éléments servent de base à la mission. Le périmètre du contrôle est fixé selon le produit et les vérifications possibles sur place.</p>` },
    { id: "verifier", title: "Vérifier les marchandises avant l'expédition", toc: "La vérification", html: `
<p>Selon la mission convenue, la vérification peut porter sur :</p>
<ul class="checks">
<li>L'identification des produits et leur aspect</li>
<li>Les quantités présentées</li>
<li>L'état apparent des marchandises</li>
<li>L'étiquetage et le conditionnement</li>
<li>Le fonctionnement de certains articles, si la méthode est définie à l'avance</li>
</ul>
<p>Il ne s'agit pas de promettre qu'aucune pièce ne présentera de défaut. Le contrôle permet de relever des écarts observables dans le cadre convenu et de les signaler avant l'envoi de la marchandise.</p>
${fig("2026/09/controle-qualite-683x1024.jpg", "Contrôle qualité de la marchandise en usine", "tall")}` },
    { id: "constats", title: "Recevoir les constats et décider de la suite", toc: "Les constats", html: `
<p>Les observations vous sont communiquées avec les éléments prévus dans la mission, afin que vous puissiez comparer les marchandises aux critères convenus. Si un écart est constaté, vous pouvez demander des explications ou des corrections au fournisseur avant de confirmer les prochaines étapes.</p>
<div class="note"><b>La décision vous appartient :</b> accepter la commande, solliciter une reprise ou modifier le calendrier. Le contrôle qualité vous donne une base de discussion documentée ; il ne se substitue pas aux obligations de conformité applicables à votre produit.</div>` },
    { id: "quand", title: "À quel moment demander un contrôle ?", toc: "Le bon moment", html: `
<p>Le bon moment dépend de ce que vous cherchez à vérifier. Un contrôle avant expédition permet d'examiner des produits présentés comme terminés ; d'autres points peuvent nécessiter un suivi plus tôt dans la fabrication. Décrivez-nous votre commande pour définir le moment et le périmètre pertinents.</p>
<p>Si votre question concerne d'abord la fiabilité de l'entreprise qui fabrique vos produits, consultez notre page <a href="@audit-fournisseur-chine">audit fournisseur en Chine</a>.</p>` },
    { id: "demande", html: ctaBox("Préparez votre demande de contrôle", "Transmettez-nous le nom du fournisseur, l'adresse de contrôle, les produits, les quantités, vos spécifications et la date prévisionnelle de fin de production. Nous étudierons les vérifications à réaliser avant l'organisation du <a href=\"@transport-et-logistique\">transport Chine-France</a>.", "Demander un contrôle") },
  ],
});

const transportFaq = [
  ["Comment choisir un transitaire Chine France ?", "Comparez les devis ligne par ligne : fret, frais au départ, frais à l'arrivée, dédouanement et livraison finale. Un bon transitaire précise ce qui est inclus, annonce les frais susceptibles de varier et reste joignable pendant tout le trajet."],
  ["Combien de temps prend un transport de la Chine vers la France ?", "Comptez environ 5 à 10 jours en aérien, 20 à 30 jours en ferroviaire et 35 à 50 jours en maritime, de l'usine à l'adresse de livraison."],
  ["Quel volume minimum pour le fret maritime ?", "Il n'y a pas de minimum strict : le groupage permet d'expédier un ou deux mètres cubes. En dessous, l'aérien ou l'express devient souvent plus intéressant."],
  ["Pouvez-vous regrouper les commandes de plusieurs fournisseurs ?", "Oui. Les marchandises de plusieurs usines peuvent être réunies dans un même entrepôt avant le départ, pour ne payer qu'une seule expédition."],
];
pages.push({
  slug: "transport-et-logistique", t0: 0.6,
  title: "Transitaire Chine France : transport maritime, aérien et ferroviaire | VN Logistics",
  desc: "Transitaire Chine France : transport de marchandises porte-à-porte par fret maritime, aérien ou ferroviaire, dédouanement import. Cotation sur devis.",
  eyebrow: "Service 05 <b>·</b> Transitaire",
  h1: "Transitaire <em>Chine France</em>",
  crumb: "Transport Chine-France",
  lead: "Vos marchandises sont prêtes chez un fournisseur chinois ? Nous comparons les solutions de fret et coordonnons tous les intervenants, de l'enlèvement à l'usine jusqu'à votre adresse en France.",
  cta: [["Demander un devis de transport", "contact"], ["Comparer les modes", "#modes"]],
  faqLd: faqLd(transportFaq),
  sections: [
    { id: "role", title: "Le rôle de votre transitaire entre la Chine et la France", toc: "Le rôle du transitaire", html: `
<p class="intro">Vous recevez une cotation détaillée, établie selon le volume, le poids, la nature des produits et le délai recherché.</p>
<p>Un transitaire organise le transport international pour le compte de l'importateur. Il réserve le fret, prépare les documents, s'occupe des formalités d'exportation et de dédouanement, puis fait livrer la marchandise à l'adresse convenue. Vous n'avez qu'un interlocuteur, en français, à la place d'une chaîne de transporteurs, d'agents portuaires et de déclarants en douane.</p>
<p>Notre particularité : nous intervenons aussi en amont, auprès de l'usine. La même équipe peut contrôler la marchandise avant son départ, regrouper les commandes de plusieurs fournisseurs et suivre l'expédition jusqu'à la livraison.</p>` },
    { id: "modes", title: "Quel mode de transport choisir ?", toc: "Bateau, train ou avion", html: `
<p>Trois solutions couvrent la grande majorité des importations. Le bon choix dépend du volume, de la valeur de la marchandise et de l'urgence.</p>
<table class="tbl">
<thead><tr><th>Mode</th><th>Délai porte-à-porte</th><th>Adapté pour</th></tr></thead>
<tbody>
<tr><td>Maritime</td><td class="big">35–50 j</td><td>Volumes importants, marchandises lourdes ou encombrantes, budget transport serré</td></tr>
<tr><td>Ferroviaire</td><td class="big">20–30 j</td><td>Compromis entre coût et délai, réassorts planifiés</td></tr>
<tr><td>Aérien</td><td class="big">5–10 j</td><td>Petits volumes, produits à forte valeur, urgences et échantillons</td></tr>
</tbody>
</table>
<p>Ces délais sont des ordres de grandeur. Ils varient selon la ville de départ, la saison, les contrôles douaniers et la disponibilité des capacités de transport.</p>` },
    { id: "maritime", title: "Fret maritime Chine France", toc: "Fret maritime", html: `
<p>Le transport maritime reste la solution la plus économique dès que le volume dépasse quelques mètres cubes. Les marchandises partent des grands ports chinois, comme Shanghai, Ningbo, Shenzhen ou Guangzhou, vers Le Havre ou Fos-sur-Mer, puis sont livrées par la route.</p>
<ul class="checks">
<li><b>Conteneur complet (FCL) :</b> un conteneur de 20 ou 40 pieds réservé à votre commande. C'est la formule la plus simple lorsque le volume le justifie.</li>
<li><b>Groupage maritime (LCL) :</b> votre marchandise partage un conteneur avec d'autres expéditions. Vous payez au volume, ce qui convient aux commandes de quelques mètres cubes.</li>
</ul>
${fig("2026/09/photo-1494412574643-ff11b0a5c1c3-1024x683.jpg", "Conteneurs au port, fret maritime Chine France")}` },
    { id: "aerien", title: "Fret aérien Chine France", toc: "Fret aérien", html: `
<p>Le fret aérien répond aux expéditions urgentes ou de faible volume. Il est facturé au poids taxable, c'est-à-dire le plus élevé entre le poids réel et le poids volumétrique.</p>
<div class="note"><b>Conseil :</b> un colis léger mais volumineux peut coûter plus cher que prévu. Communiquez toujours les dimensions exactes des cartons pour obtenir une cotation fiable.</div>` },
    { id: "ferroviaire", title: "Fret ferroviaire Chine France", toc: "Fret ferroviaire", html: `
<p>Le train relie plusieurs plateformes chinoises à l'Europe. Plus rapide que le bateau et moins coûteux que l'avion, il convient aux réassorts planifiés et aux marchandises dont la valeur ne justifie pas l'aérien. Sa disponibilité dépend de la ville de départ et du type de produit.</p>` },
    { id: "etapes", title: "De l'enlèvement en Chine à la livraison en France", toc: "Les étapes", html: `
<p>Une expédition porte-à-porte enchaîne plusieurs étapes. Le devis précise celles qui sont incluses, afin que « porte-à-porte » ne laisse aucune incertitude sur ce qui est compris dans le prix.</p>
<ol class="steps-ol">
<li><span>Enlèvement chez le fournisseur ou regroupement de plusieurs commandes.</span></li>
<li><span>Formalités d'exportation en Chine.</span></li>
<li><span>Transport principal par bateau, train ou avion.</span></li>
<li><span>Dédouanement à l'arrivée en France, avec paiement des droits et taxes.</span></li>
<li><span>Livraison à votre entrepôt, votre boutique ou votre plateforme logistique.</span></li>
</ol>` },
    { id: "incoterms", title: "Incoterms : ce que couvre le prix de votre fournisseur", toc: "Les incoterms", html: `
<p>L'incoterm indiqué sur le devis du fournisseur détermine qui organise et paie chaque partie du trajet.</p>
<ul class="checks">
<li><b>EXW :</b> la marchandise est mise à disposition à l'usine. Tout le transport reste à votre charge.</li>
<li><b>FOB :</b> le fournisseur livre la marchandise au port chinois et s'occupe de l'exportation. C'est le cas le plus fréquent.</li>
<li><b>CIF :</b> le fournisseur paie le fret jusqu'au port d'arrivée, mais les frais à destination et la livraison restent à prévoir.</li>
<li><b>DAP / DDP :</b> la livraison à votre adresse est incluse, avec ou sans les droits et taxes.</li>
</ul>
<p>Un prix CIF attractif peut cacher des frais portuaires élevés à l'arrivée. Nous vous aidons à comparer les offres sur une base identique avant de confirmer la commande.</p>` },
    { id: "douane", title: "Douane, droits et TVA à l'importation", toc: "Douane et TVA", html: `
<p>Pour importer en France, votre entreprise doit disposer d'un numéro EORI. Le dossier douanier repose sur la facture commerciale, la liste de colisage et le document de transport. Les droits de douane dépendent du code douanier du produit, et la TVA à l'importation s'applique sur la valeur de la marchandise, transport et droits compris.</p>
<p>Selon le produit, d'autres exigences peuvent s'appliquer : marquage CE, normes, étiquetage en français. Vérifiez ces points avant de commander : le transport ne suffit pas à établir qu'une marchandise peut être vendue en France.</p>
${fig("2026/09/douane.webp", "Dédouanement des marchandises importées de Chine")}` },
    { id: "controle", title: "Faire contrôler la marchandise avant le départ", toc: "Contrôle avant départ", html: `
<p>Une fois le conteneur parti, corriger un défaut devient long et coûteux. Un <a href="@controle-qualite-en-usine-en-chine">contrôle qualité en usine</a> avant l'expédition permet de vérifier les quantités, l'aspect et l'emballage. Si vous n'avez pas encore choisi de fournisseur, notre service d'<a href="@agent-sourcing-chine">agent de sourcing en Chine</a> vous accompagne dès la recherche.</p>` },
    { id: "faq", title: "Questions fréquentes sur le transport Chine France", toc: "Questions fréquentes", html: faq(transportFaq) },
    { id: "cotation", html: ctaBox("Obtenir une cotation pour votre trajet", "Indiquez la ville de départ en Chine, l'adresse de livraison en France, le type de produits, le nombre de colis, leur poids, leurs dimensions, l'incoterm proposé par le fournisseur et la date de disponibilité. Nous vous répondons avec une cotation claire.", "Demander un devis de transport") },
  ],
});

pages.push({
  slug: "importer-de-chine-en-france", t0: 2.0, related: true,
  title: "Importer de Chine en France : étapes, coûts et douane | VN Logistics",
  desc: "Comment importer de Chine en France : trouver un fournisseur, sécuriser la commande, transport, droits de douane et TVA. Le guide pas à pas de VN Logistics.",
  eyebrow: "Guide <b>·</b> Pas à pas",
  h1: "Importer de Chine <em>en France</em>",
  crumb: "Importer de Chine en France",
  lead: "Entre le choix du fournisseur, le paiement, le transport et la douane, chaque étape comporte des risques pour une première importation. Voici le déroulement complet et les points à vérifier avant d'engager votre trésorerie.",
  cta: [["Présenter mon projet", "contact"], ["Lire le guide", "#contenu"]],
  sections: [
    { id: "produit", title: "Définir précisément le produit", toc: "1. Le produit", html: `
<p class="intro">Importer de Chine donne accès à des prix usine et à une capacité de production difficile à trouver ailleurs.</p>
<p>Une importation réussie commence par un cahier des charges clair : dimensions, matériaux, finitions, couleurs, emballage, marquage, quantité et prix cible. Plus la demande est précise, plus les devis reçus sont comparables. C'est aussi à ce stade qu'il faut identifier les normes applicables au produit en France, comme le marquage CE, les règles sur les jouets, le contact alimentaire ou les produits électriques.</p>` },
    { id: "fournisseur", title: "Trouver un fournisseur fiable", toc: "2. Le fournisseur", html: `
<p>Les plateformes B2B donnent accès à des milliers d'entreprises, mais elles ne permettent pas de distinguer facilement un fabricant d'une société de négoce. Comparez plusieurs offres sur une base identique et méfiez-vous d'un prix nettement inférieur aux autres. Notre service de <a href="@recherche-et-selection-de-fournisseurs-chinois">recherche de fournisseurs chinois</a> s'appuie sur un réseau local pour identifier des usines adaptées à votre projet.</p>` },
    { id: "usine", title: "Vérifier l'usine avant de payer", toc: "3. L'usine", html: `
<p>Avant de verser un acompte, assurez-vous que l'entreprise existe, qu'elle fabrique réellement le produit et qu'elle dispose des capacités annoncées. Un <a href="@audit-fournisseur-chine">audit fournisseur en Chine</a> consiste à visiter le site et à confronter les informations commerciales à ce qui est observé sur place.</p>` },
    { id: "negocier", title: "Négocier et valider un échantillon", toc: "4. Négociation", html: `
<p>La négociation porte sur le prix, mais aussi sur la quantité minimale de commande, les délais, les conditions de paiement et l'emballage. Faites toujours réaliser un échantillon avant la production en série, et confirmez par écrit les caractéristiques validées. Voir notre accompagnement en <a href="@negociation-fournisseur-chine">négociation avec les fournisseurs chinois</a>.</p>` },
    { id: "payer", title: "Payer en limitant le risque", toc: "5. Le paiement", html: `
<p>Le schéma le plus courant consiste à verser un acompte au lancement de la production, puis le solde avant l'expédition.</p>
<div class="note"><b>Règle d'or :</b> ne réglez jamais le solde sans avoir vérifié la marchandise. Une fois le paiement effectué, vos moyens de pression sur le fournisseur disparaissent.</div>` },
    { id: "qualite", title: "Contrôler la qualité avant l'expédition", toc: "6. Le contrôle", html: `
<p>Un <a href="@controle-qualite-en-usine-en-chine">contrôle qualité en usine</a> permet de vérifier les quantités, l'aspect, le fonctionnement et l'emballage pendant que la marchandise est encore en Chine. Corriger un défaut à ce stade est bien plus simple qu'après la livraison en France.</p>` },
    { id: "transport", title: "Organiser le transport", toc: "7. Le transport", html: `
<p>Le fret maritime convient aux volumes importants, le fret aérien aux petites quantités urgentes, et le train offre un compromis entre les deux. L'incoterm négocié avec le fournisseur détermine qui prend en charge chaque partie du trajet. Tous les détails figurent sur notre page <a href="@transport-et-logistique">transport Chine France</a>.</p>` },
    { id: "douane", title: "Dédouaner la marchandise en France", toc: "8. La douane", html: `
<p>À l'arrivée, la marchandise fait l'objet d'une déclaration en douane. Vous devez disposer d'un numéro EORI et fournir une facture commerciale, une liste de colisage et le document de transport.</p>` },
    { id: "cout", title: "Combien coûte une importation de Chine ?", toc: "Le coût réel", html: `
<p>Le prix d'achat à l'usine ne représente qu'une partie du coût réel. Pour calculer votre prix de revient, additionnez :</p>
<ul class="checks">
<li>Le prix des marchandises, échantillons et éventuels moules compris</li>
<li>Le transport international et la livraison finale</li>
<li>Les droits de douane, dont le taux dépend du code douanier du produit</li>
<li>La TVA à l'importation, calculée sur la valeur de la marchandise, transport et droits de douane inclus</li>
<li>Les frais de dédouanement, de contrôle qualité et d'accompagnement</li>
</ul>
<p>Faites ce calcul avant de commander : un produit rentable sur le papier peut cesser de l'être une fois les frais ajoutés.</p>` },
    { id: "erreurs", title: "Les erreurs fréquentes des premières importations", toc: "Les erreurs à éviter", html: `
<ol class="steps-ol">
<li><span>Choisir le fournisseur le moins cher sans vérifier son existence ni ses capacités.</span></li>
<li><span>Lancer la production sans échantillon validé.</span></li>
<li><span>Payer la totalité avant d'avoir contrôlé la marchandise.</span></li>
<li><span>Oublier les normes et l'étiquetage obligatoires en France.</span></li>
<li><span>Sous-estimer les délais : fabrication et transport maritime dépassent souvent deux à trois mois au total.</span></li>
</ol>` },
    { id: "accompagnement", html: ctaBox("Se faire accompagner pour importer de Chine", "VN Logistics intervient à chaque étape ou sur une mission précise : recherche de fournisseurs, audit, négociation, contrôle qualité et transport. Vous échangez en français avec un interlocuteur qui connaît le terrain.", "Présenter mon projet d'importation") },
  ],
});

const yiwuFaq = [
  ["Faut-il se déplacer à Yiwu pour acheter ?", "Non. Nous effectuons la recherche sur place et vous transmettons photos, prix et conditions. Vous validez à distance chaque étape."],
  ["Peut-on commander de petites quantités ?", "Oui, c'est l'un des intérêts du marché. Les minimums dépendent du produit et de l'exposant, et augmentent lorsqu'une personnalisation est demandée."],
  ["Comment les marchandises arrivent-elles en France ?", "Les achats sont regroupés puis expédiés en une seule fois. Le mode de transport est choisi selon le volume et le délai souhaité."],
];
pages.push({
  slug: "agent-sourcing-yiwu", t0: 2.2,
  title: "Agent de sourcing à Yiwu : achats et export | VN Logistics",
  desc: "Agent français à Yiwu : recherche de produits sur le marché de gros, négociation, regroupement des achats, contrôle et export vers la France.",
  eyebrow: "Zhejiang <b>·</b> Marché de gros",
  h1: "Agent de sourcing <em>à Yiwu</em>",
  crumbs: [["Agent de sourcing", "agent-sourcing-chine"]], crumb: "Agent de sourcing à Yiwu",
  lead: "Yiwu abrite le plus grand marché de gros de petits articles au monde. Nous vous y représentons : recherche des produits, négociation avec les exposants, regroupement de vos achats et export vers la France.",
  cta: [["Demander une recherche", "contact"], ["Pourquoi Yiwu", "#pourquoi"]],
  faqLd: faqLd(yiwuFaq),
  sections: [
    { id: "pourquoi", title: "Pourquoi acheter à Yiwu ?", toc: "Pourquoi Yiwu", html: `
<p class="intro">Des dizaines de milliers de stands y présentent accessoires, décoration, jouets, bijoux fantaisie, papeterie, articles de fête ou objets du quotidien.</p>
<ul class="checks">
<li><b>Un choix immense au même endroit :</b> des milliers de références visibles et comparables sur place.</li>
<li><b>Des quantités minimales accessibles :</b> beaucoup d'exposants acceptent de petites séries, ce qui convient aux commerçants, aux boutiques en ligne et aux tests de produits.</li>
<li><b>Des commandes mixtes :</b> plusieurs produits de fournisseurs différents peuvent être regroupés dans un même conteneur.</li>
<li><b>Une logistique rodée :</b> la ville est proche du port de Ningbo et dispose d'une liaison ferroviaire vers l'Europe.</li>
</ul>
${fig("2026/09/sourcingyiwu-541x1024.jpg", "Sourcing de produits au marché de Yiwu", "tall")}` },
    { id: "limites", title: "Les limites du marché de Yiwu", toc: "Les limites", html: `
<p>Yiwu n'est pas adapté à tous les projets. De nombreux stands sont tenus par des revendeurs et non par les usines. La qualité varie fortement d'un exposant à l'autre, et les produits techniques ou réglementés demandent des vérifications particulières.</p>
<p>Pour une fabrication sur mesure ou un produit soumis à des normes strictes, une <a href="@recherche-et-selection-de-fournisseurs-chinois">recherche de fabricants dans d'autres régions industrielles</a> est souvent préférable. Nous vous orientons vers la solution la plus cohérente avec votre produit.</p>` },
    { id: "role", title: "Notre rôle d'agent à Yiwu", toc: "Notre rôle", html: `
<ol class="steps-ol">
<li><span>Recherche des produits à partir de vos photos, références et prix cibles.</span></li>
<li><span>Comparaison des exposants et <a href="@negociation-fournisseur-chine">négociation</a> des prix, des quantités et des délais.</span></li>
<li><span>Suivi des commandes passées auprès de chaque fournisseur.</span></li>
<li><span>Réception et regroupement des marchandises avant le départ.</span></li>
<li><span><a href="@controle-qualite-en-usine-en-chine">Contrôle</a> des quantités, de l'aspect et de l'emballage.</span></li>
<li><span><a href="@transport-et-logistique">Transport vers la France</a>, par bateau, train ou avion.</span></li>
</ol>` },
    { id: "qui", title: "À qui s'adresse ce service ?", toc: "Pour qui", html: `
<p>Commerçants, grossistes, boutiques en ligne, enseignes de décoration ou de cadeaux, organisateurs d'événements : Yiwu convient aux entreprises qui recherchent une gamme variée de produits standards, avec ou sans personnalisation simple comme un logo ou un emballage.</p>` },
    { id: "faq", title: "Questions fréquentes", toc: "Questions fréquentes", html: faq(yiwuFaq) },
    { id: "demande", html: ctaBox("Lancer une recherche à Yiwu", "Envoyez-nous la liste des produits recherchés, des photos ou des liens de référence, les quantités envisagées et votre budget. Nous revenons vers vous avec une première sélection.", "Demander une recherche de produits") },
  ],
});

pages.push({
  slug: "a-propos", t0: 2.6,
  title: "À propos de VN Logistics, agent de sourcing en Chine",
  desc: "Qui est VN Logistics ? Un interlocuteur français, un réseau de partenaires en Chine et une méthode claire pour sécuriser vos achats et vos importations.",
  eyebrow: "L'entreprise <b>·</b> Chine → France",
  h1: "Votre interlocuteur <em>français</em> en Chine",
  crumb: "À propos",
  lead: "VN Logistics accompagne les entreprises, commerçants et grossistes français dans leurs achats en Chine : recherche de fournisseurs, audit d'usine, négociation, contrôle qualité et transport jusqu'en France.",
  cta: [["Présenter mon projet", "contact"], ["Notre méthode", "#methode"]],
  sections: [
    // À COMPLÉTER : ajoutez ici une section « Notre histoire » (date de création, fondateur, parcours)
    // et, si vous en avez, « Quelques chiffres » et « Ils nous ont fait confiance » avec de vrais témoignages.
    { id: "presence", title: "Notre présence en Chine", toc: "Notre présence", html: `
<p class="intro">Un réseau de partenaires dans les principales zones de production et de négoce chinoises.</p>
<ul class="checks">
<li><b>Yiwu :</b> articles de gros et petites marchandises</li>
<li><b>Guangzhou :</b> textile, équipement, électronique</li>
<li><b>Shenzhen :</b> électronique et high-tech</li>
<li><b>Shaoxing :</b> tissus</li>
<li><b>Shanghai :</b> industrie et export</li>
</ul>
${fig("2026/09/carte-chine-1920x1080-1-edited-1024x427.png", "Nos zones d'intervention en Chine")}` },
    { id: "methode", title: "Notre méthode", toc: "Notre méthode", html: `
<ul class="checks">
<li><b>Un interlocuteur francophone</b> qui suit votre dossier du premier échange à la livraison.</li>
<li><b>Des prestations à la carte :</b> une mission précise ou un accompagnement complet, selon votre projet.</li>
<li><b>Un périmètre et un tarif précisés avant engagement</b>, avec les frais inclus, optionnels ou à confirmer clairement distingués.</li>
<li><b>Des constats documentés :</b> rapports, photos et confirmations écrites à chaque étape.</li>
</ul>` },
    { id: "services", title: "Ce que nous faisons pour vous", toc: "Nos services", html: `
<p>Chaque prestation peut être demandée seule ou combinée aux autres : un audit avant de verser un acompte, un contrôle qualité avant expédition, une simple cotation de transport, ou un accompagnement complet avec notre <a href="@agent-sourcing-chine">agent de sourcing en Chine</a>.</p>` },
    { id: "contact", html: ctaBox("Nous contacter", "Téléphone : +33 7 69 99 41 73 · E-mail : <a href=\"mailto:contact@vnlogistics.fr\" style=\"color:#fff\">contact@vnlogistics.fr</a>", "Présenter mon projet") },
  ],
});

pages.push({
  slug: "contact", t0: 3.2, related: false,
  title: "Contact et devis sourcing Chine | VN Logistics",
  desc: "Décrivez votre produit : VN Logistics étudie votre besoin, compare les offres de fournisseurs chinois et vous accompagne jusqu'à l'import en France.",
  eyebrow: "Contact <b>·</b> Réponse en français",
  h1: "Parlons de votre <em>projet</em>",
  crumb: "Contact",
  lead: "Décrivez le produit que vous recherchez. VN Logistics étudie votre besoin pour identifier les premières étapes de votre recherche de fournisseur ou de votre transport.",
  cta: [["Remplir le formulaire", "#formulaire"], ["Appeler", "tel"]],
  custom: `<div class="doc contact-doc" id="contenu">
  <aside class="article reveal">
    <span class="num">Étude gratuite</span>
    <h2>Demander une étude de sourcing</h2>
    <ul class="checks">
      <li>Recherche adaptée à votre produit et à vos quantités</li>
      <li>Étude des conditions proposées par les fournisseurs</li>
      <li>Accompagnement possible jusqu'à l'importation en France</li>
    </ul>
    <div class="note"><b>Vous avez déjà une photo, une fiche technique ou un devis fournisseur ?</b> Joignez-le à votre demande.</div>
    <p><b>Téléphone :</b> <a href="tel:+33769994173">+33 7 69 99 41 73</a><br><b>E-mail :</b> <a href="mailto:contact@vnlogistics.fr">contact@vnlogistics.fr</a></p>
  </aside>
  <section class="article reveal" id="formulaire" aria-label="Formulaire de demande">
    <form class="form" id="devis" action="https://vnlogistics.fr/wp-json/contact-form-7/v1/contact-forms/523/feedback" method="post" enctype="multipart/form-data">
      <input type="hidden" name="_wpcf7" value="523"><input type="hidden" name="_wpcf7_version" value="6.2.6"><input type="hidden" name="_wpcf7_locale" value="fr_FR"><input type="hidden" name="_wpcf7_unit_tag" value="wpcf7-f523-p522-o1"><input type="hidden" name="_wpcf7_container_post" value="522">
      <div class="field"><label for="vn-nom">Nom et prénom <span>*</span></label><input id="vn-nom" name="votre-nom" autocomplete="name" required placeholder="Votre nom"></div>
      <div class="field"><label for="vn-email">E-mail professionnel <span>*</span></label><input id="vn-email" name="votre-email" type="email" autocomplete="email" required placeholder="vous@entreprise.fr"></div>
      <div class="field"><label for="vn-entreprise">Entreprise</label><input id="vn-entreprise" name="votre-entreprise" autocomplete="organization" placeholder="Nom de votre entreprise"></div>
      <div class="field"><label for="vn-telephone">Téléphone</label><input id="vn-telephone" name="votre-telephone" type="tel" autocomplete="tel" placeholder="+33 ..."></div>
      <div class="field full"><label for="vn-produit">Quel produit recherchez-vous ? <span>*</span></label><input id="vn-produit" name="votre-produit" required placeholder="Ex. : sacs en coton personnalisés"></div>
      <div class="field"><label for="vn-quantite">Quantité envisagée</label><input id="vn-quantite" name="votre-quantite" placeholder="Ex. : 2 000 pièces"></div>
      <div class="field"><label for="vn-perso">Personnalisation souhaitée</label><select id="vn-perso" name="votre-personnalisation"><option value="">Choisir une option</option><option>Non</option><option>Logo</option><option>Packaging</option><option>Produit sur mesure</option><option>À définir</option></select></div>
      <div class="field full"><label for="vn-message">Précisions sur votre projet <span>*</span></label><textarea id="vn-message" name="votre-message" required placeholder="Matériaux, dimensions, budget, délai, lieu de livraison…"></textarea></div>
      <div class="field full"><label for="vn-doc">Photo ou document utile</label><input id="vn-doc" name="votre-document" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx"><small>Facultatif, 5 Mo maximum.</small></div>
      <label class="agree"><input type="checkbox" name="votre-accord" value="1" required> J'accepte d'être recontacté au sujet de ma demande.</label>
      <p class="form-msg" role="status" aria-live="polite"></p>
      <button class="btn btn-accent" type="submit">Envoyer ma demande ${ARROW}</button>
    </form>
  </section>
</div>`,
});

/* ---------------- Écriture ---------------- */
for (const p of pages) {
  const html = page(p);
  const file = path.join(OUT, `${p.slug}.html`);
  fs.writeFileSync(file, html);
  console.log("✓", path.basename(file));
}

// Accueil : on y injecte la même navigation et le même pied de page, et on rend ses liens locaux
const homeFile = path.join(OUT, "index.html");
let home = fs.readFileSync(homeFile, "utf8");
home = home.replace(/<!--NAV-->[\s\S]*?<!--\/NAV-->/, `<!--NAV-->\n${nav("")}\n<!--/NAV-->`)
           .replace(/<!--FOOT-->[\s\S]*?<!--\/FOOT-->/, `<!--FOOT-->\n${foot()}\n<!--/FOOT-->`)
           .replace(/href="(?:https:\/\/vnlogistics\.fr)?\/([a-z0-9-]+)\/"/g, (m, s) => pages.some(p => p.slug === s) ? `href="${href(s)}"` : m)
           .replace(/href="[a-z0-9-]+\.html"/g, m => PROD ? m.replace(/href="([a-z0-9-]+)\.html"/, 'href="/$1/"') : m);
fs.writeFileSync(homeFile, home);
console.log("✓ index.html (navigation et pied de page mis à jour)");
