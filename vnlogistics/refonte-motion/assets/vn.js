/* VN Logistics — comportements communs à toutes les pages */
(() => {
  const root = document.documentElement;
  root.classList.remove("no-js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.getElementById("nav");
  const isHome = !!document.getElementById("track");

  /* Menu mobile et sous-menu Services */
  const burger = nav && nav.querySelector(".burger");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
  }
  nav && nav.querySelectorAll(".has-sub > button").forEach(btn => {
    btn.addEventListener("click", () => {
      const li = btn.parentElement;
      const open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  addEventListener("keydown", e => {
    if (e.key !== "Escape" || !nav) return;
    nav.classList.remove("open");
    nav.querySelectorAll(".has-sub.open").forEach(li => li.classList.remove("open"));
    burger && burger.setAttribute("aria-expanded", "false");
  });

  /* Barre de navigation : fond sombre sur le hero, fond clair sur le contenu (l'accueil gère la sienne) */
  const hero = document.querySelector(".phero");
  const finalSec = document.querySelector(".final");
  if (nav && !isHome) {
    const onScroll = () => {
      const heroEnd = hero ? hero.offsetHeight - 80 : 0;
      const finalTop = finalSec ? finalSec.offsetTop - 60 : Infinity;
      const y = scrollY;
      nav.classList.toggle("solid", y > 30 && (y < heroEnd || y >= finalTop));
      nav.classList.toggle("light", y >= heroEnd && y < finalTop);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
  }

  /* Hero intérieur : la vidéo du train avance au rythme du défilement */
  const video = hero && hero.querySelector("video");
  if (video) {
    const small = innerWidth <= 900 || (navigator.connection && navigator.connection.saveData);
    video.src = small ? video.dataset.sd : video.dataset.hd;
    video.load();
    addEventListener("touchstart", () => { video.play().then(() => video.pause()).catch(() => {}); }, { once: true, passive: true });
    const t0 = parseFloat(hero.dataset.t0 || "0");
    let cur = t0, target = t0;
    const calc = () => {
      const p = Math.min(1, Math.max(0, scrollY / hero.offsetHeight));
      target = t0 + p * 1.1;
    };
    const tick = () => {
      cur = reduce ? target : cur + (target - cur) * 0.2;
      if (video.readyState >= 1 && !video.seeking && Math.abs(video.currentTime - cur) > 1 / 60) video.currentTime = cur;
      if (scrollY < hero.offsetHeight * 1.2) requestAnimationFrame(tick); else idle = true;
    };
    let idle = false;
    calc(); requestAnimationFrame(tick);
    addEventListener("scroll", () => { calc(); if (idle) { idle = false; requestAnimationFrame(tick); } }, { passive: true });
  }

  /* Sommaire : met en évidence la section lue */
  const tocLinks = [...document.querySelectorAll(".toc a")];
  if (tocLinks.length && "IntersectionObserver" in window) {
    const map = new Map(tocLinks.map(a => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        tocLinks.forEach(a => a.classList.remove("on"));
        const a = map.get(en.target.id); a && a.classList.add("on");
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });
  }

  /* Apparition douce des blocs */
  const rev = document.querySelectorAll(".reveal");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    rev.forEach(el => io.observe(el));
  } else rev.forEach(el => el.classList.add("in-view"));

  /* Formulaire de contact : envoi au formulaire Contact Form 7 existant (n° 523) */
  const form = document.getElementById("devis");
  if (form) {
    const msg = form.querySelector(".form-msg");
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true; btn.firstChild.textContent = "Envoi en cours… ";
      msg.className = "form-msg";
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form) });
        const data = await res.json();
        if (data.status === "mail_sent") {
          msg.className = "form-msg ok";
          msg.textContent = "Merci, votre demande est bien envoyée. Nous revenons vers vous rapidement.";
          form.reset();
        } else {
          msg.className = "form-msg err";
          msg.textContent = data.message || "La demande n'a pas pu être envoyée. Vérifiez les champs obligatoires.";
        }
      } catch (_) {
        msg.className = "form-msg err";
        msg.innerHTML = "L'envoi a échoué. Écrivez-nous directement à <a href=\"mailto:contact@vnlogistics.fr\">contact@vnlogistics.fr</a>.";
      }
      btn.disabled = false; btn.firstChild.textContent = "Envoyer ma demande ";
    });
  }
})();
