/* Этот файл строит страницы из content.js. */

const S = window.SITE;

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function isVideo(src) { return /\.(mp4|webm)$/i.test(src); }

function mediaTag(src, alt) {
  if (isVideo(src)) {
    return `<video src="${esc(src)}" autoplay loop muted playsinline></video>`;
  }
  return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`;
}

function setupSmoothCenterScroll() {
  const centerTargets = new Set(["#past-section", "#experience-section"]);

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const hash = this.getAttribute("href");
      const target = hash && document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      history.pushState(null, "", hash);

      if (centerTargets.has(hash)) {
        const header = document.querySelector(".topbar");
        const headerHeight = header ? header.offsetHeight : 0;
        const rect = target.getBoundingClientRect();
        const availableHeight = window.innerHeight - headerHeight;
        const offset = rect.height < availableHeight
          ? headerHeight + (availableHeight - rect.height) / 2
          : headerHeight + 32;

        const targetY = window.scrollY + rect.top - offset;
        window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function removeSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  const previous = section.previousElementSibling;
  if (previous && previous.classList.contains("divider")) previous.remove();
  section.remove();
}

function contactButtonsMarkup() {
  const buttons = [];
  if (S.email) buttons.push(`<a class="btn" href="mailto:${esc(S.email)}">Email</a>`);
  (S.socials || []).forEach(s => buttons.push(`<a class="btn alt" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`));
  return buttons.join("");
}

function renderChrome(page) {
  document.title = S.pageTitle || S.name;
  document.getElementById("brand").textContent = S.name;

  const base = page === "home" ? "" : "index.html";
  const hasWorks = Boolean(S.featured && S.featured.length);
  const hasPast = Boolean(S.past && S.past.length);
  const hasExperience = Boolean(S.experience && S.experience.length);
  const hasContact = Boolean(S.email || (S.socials && S.socials.length));
  const links = [
    hasWorks ? `<a href="${base}#works">Works</a>` : "",
    hasPast ? `<a href="${base}#past-section">Past</a>` : "",
    hasExperience ? `<a href="${base}#experience-section">Experience</a>` : "",
    `<a href="about.html"${page === "about" ? ' class="active"' : ""}>About</a>`,
    hasContact ? `<a href="#contact">Contact</a>` : ""
  ];
  const linkMarkup = links.join("");
  document.getElementById("nav").innerHTML = linkMarkup;
  const footer = document.getElementById("footer");
  footer.textContent = S.footer || "";

  if (page !== "home" && hasContact) {
    footer.insertAdjacentHTML("beforebegin", `
      <div class="divider wrap"></div>
      <section class="shared-contact" id="contact">
        <div class="wrap">
          <h2 class="section-title">Contact</h2>
          <div class="buttons">${contactButtonsMarkup()}</div>
        </div>
      </section>
    `);
  }

  if (page === "home") {
    setupSmoothCenterScroll();
  }
}

function renderHome() {
  renderChrome("home");

  const logoWrap = document.getElementById("hero-logo-wrap");
  const heroName = document.getElementById("hero-name");
  const heroTagline = document.getElementById("hero-tagline");

  if (S.heroLogo) {
    logoWrap.innerHTML = `<img class="hero-logo" src="${esc(S.heroLogo)}" alt="${esc(S.name)}">`;
    heroName.remove();
    heroTagline.remove();
  } else {
    logoWrap.remove();
    heroName.textContent = S.name;
    heroTagline.textContent = S.tagline || "";
  }

  const about = document.getElementById("hero-about");
  if (S.about) about.textContent = S.about; else about.remove();

  // featured projects
  const featured = S.featured || [];
  document.getElementById("featured").innerHTML = featured.map(p => `
    <a class="card" href="project.html?id=${encodeURIComponent(p.id)}">
      <div class="thumb">${p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.title)}">` : ""}</div>
      <div class="meta">
        <div class="year">${esc(p.year)}</div>
        <h3>${esc(p.title)}</h3>
        <div class="role">${esc(p.role)}</div>
      </div>
    </a>`).join("");
  if (!featured.length) removeSection("works");

  // past work
  const past = S.past || [];
  if (past.length) {
    document.getElementById("past").innerHTML = past.map(p => `
      <li>
        <span class="p-title">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title)}</span>
        <span class="p-year">${esc(p.year)}</span>
        <span class="p-role">${esc(p.role)}</span>
      </li>`).join("");
  } else {
    removeSection("past-section");
  }

  // experience
  const exp = S.experience || [];
  if (exp.length) {
    document.getElementById("experience").innerHTML = exp.map(j => `
      <div class="job">
        <div class="period">${esc(j.period)}</div>
        <div>
          <h4>${esc(j.role)}</h4>
          <div class="place">${esc(j.place)}</div>
          ${j.text ? `<p>${esc(j.text)}</p>` : ""}
        </div>
      </div>`).join("");
  } else {
    removeSection("experience-section");
  }

  // contact + socials
  if (S.email || (S.socials && S.socials.length)) {
    document.getElementById("contact-buttons").innerHTML = contactButtonsMarkup();
  } else {
    removeSection("contact");
  }
}

function renderAbout() {
  renderChrome("about");
  document.title = `About • ${S.name}`;

  const avatarWrap = document.getElementById("avatar-wrap");
  const avatarImg = document.getElementById("about-avatar");
  if (S.avatar) {
    avatarImg.src = S.avatar;
    avatarImg.alt = S.name;
    avatarImg.onerror = () => avatarWrap.remove();
  } else {
    avatarWrap.remove();
  }

  const textContainer = document.getElementById("about-full-text");
  const paragraphs = (S.aboutPageText || S.about || "").split("\n\n").filter(Boolean);
  textContainer.innerHTML = paragraphs.map(p => `<p>${esc(p)}</p>`).join("");

  const emailBox = document.getElementById("about-email-box");
  if (S.email) {
    emailBox.innerHTML = `Direct email: <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`;
  } else {
    emailBox.remove();
  }
}

function renderProject() {
  renderChrome("project");

  const id = new URLSearchParams(location.search).get("id");
  const list = S.featured || [];
  const idx = list.findIndex(p => p.id === id);
  const head = document.getElementById("project-head");

  if (idx < 0) {
    head.innerHTML = `<a class="back" href="index.html">&lt; Back</a><h1>Project not found</h1>`;
    return;
  }

  const p = list[idx];
  document.title = `${p.title} • ${S.name}`;

  head.innerHTML = `
    <a class="back" href="index.html#works">&lt; All works</a>
    <h1>${esc(p.title)}</h1>
    <div class="sub"><b>${esc(p.year)}</b> • ${esc(p.role)}</div>
    ${p.text ? `<p class="desc">${esc(p.text)}</p>` : ""}
    ${p.link ? `<a class="btn visit" href="${esc(p.link)}" target="_blank" rel="noopener">Game Page</a>` : ""}`;

  const images = p.images || [];
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = images.map((src, i) => `<div class="shot" data-idx="${i}">${mediaTag(src, p.title)}</div>`).join("");

  // lightbox с навигацией влево/вправо
  const lb = document.getElementById("lightbox");
  let currentIdx = 0;

  function showSlide(index) {
    if (!images.length) return;
    currentIdx = (index + images.length) % images.length;
    const src = images[currentIdx];
    const mediaHtml = isVideo(src)
      ? `<video src="${esc(src)}" autoplay loop muted playsinline controls></video>`
      : `<img src="${esc(src)}" alt="${esc(p.title)}">`;

    const navHtml = images.length > 1 ? `
      <button class="lb-btn lb-prev" type="button" aria-label="Previous">&#8592;</button>
      <button class="lb-btn lb-next" type="button" aria-label="Next">&#8594;</button>
      <div class="lb-counter">${currentIdx + 1} / ${images.length}</div>
    ` : "";

    lb.innerHTML = `
      <button class="lb-close" type="button" aria-label="Close">&times;</button>
      ${navHtml}
      ${mediaHtml}
    `;
    lb.classList.add("open");
  }

  function closeLb() {
    lb.classList.remove("open");
    lb.innerHTML = "";
  }

  gallery.addEventListener("click", e => {
    const shot = e.target.closest(".shot");
    if (!shot) return;
    showSlide(Number(shot.dataset.idx));
  });

  lb.addEventListener("click", e => {
    if (e.target.closest(".lb-prev")) {
      showSlide(currentIdx - 1);
    } else if (e.target.closest(".lb-next")) {
      showSlide(currentIdx + 1);
    } else if (e.target.closest(".lb-close") || e.target === lb) {
      closeLb();
    }
  });

  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showSlide(currentIdx - 1);
    if (e.key === "ArrowRight") showSlide(currentIdx + 1);
  });

  // свайпы для мобильных
  let touchStartX = 0;
  lb.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  lb.addEventListener("touchend", e => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 40) {
      showSlide(diff > 0 ? currentIdx - 1 : currentIdx + 1);
    }
  }, { passive: true });

  // prev / next project
  const prev = list[idx - 1], next = list[idx + 1];
  document.getElementById("pager").innerHTML =
    (prev ? `<a href="project.html?id=${encodeURIComponent(prev.id)}">&lt; ${esc(prev.title)}</a>` : "<span></span>") +
    (next ? `<a href="project.html?id=${encodeURIComponent(next.id)}">${esc(next.title)} &gt;</a>` : "<span></span>");
}
