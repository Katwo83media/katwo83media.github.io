/* ==========================================================================
   Logica client-side — Katwo83 blatera, ma non solo...
   Vanilla JS leggero e senza dipendenze esterne.
   ========================================================================== */

(function () {
  "use strict";

  const FALLBACK_ARTICLE_INDEX = 0;

  /* ------------------------------------------------------------------------
     Utility: toast discreto
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-visible");
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     Menu mobile
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.querySelector(".mobile-nav");
    if (!toggle || !drawer) return;

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Apri il menu di navigazione");
    };

    toggle.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Chiudi il menu di navigazione" : "Apri il menu di navigazione"
      );
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Anno corrente nel footer
     ------------------------------------------------------------------------ */
  function initYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Homepage: rendering elenco articoli + filtri per categoria
     ------------------------------------------------------------------------ */
  function createArticleCard(article, index) {
    const el = document.createElement("article");
    const isFeatured = index === 0;
    el.className = isFeatured
      ? "article-card article-card--featured fade-up"
      : "article-card fade-up";
    el.style.animationDelay = `${Math.min(index * 70, 280)}ms`;

    const href = `articolo.html?slug=${encodeURIComponent(article.slug)}`;

    el.innerHTML = `
      <a class="article-card__link" href="${href}">
        <div class="article-card__media">
          <img
            src="${article.cover}"
            alt="${article.coverAlt}"
            loading="${isFeatured ? "eager" : "lazy"}"
          >
        </div>
        <div class="article-card__body">
          <div class="article-card__meta">
            <span class="category-tag">${article.category}</span>
            <span class="meta-sep" aria-hidden="true">/</span>
            <time datetime="${article.isoDate}">${article.date}</time>
          </div>
          <h3 class="article-card__title">${article.title}</h3>
          <p class="article-card__excerpt">${article.excerpt}</p>
          <div class="article-card__footer">
            <span class="read-more">Leggi l'articolo <span aria-hidden="true">→</span></span>
            <span class="read-time">${article.readingTime}</span>
          </div>
        </div>
      </a>
    `;
    return el;
  }

  function initHomePage() {
    const grid = document.getElementById("articles-grid");
    if (!grid || typeof ARTICLES === "undefined") return;

    const countEl = document.getElementById("article-count");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const renderList = (filterKey) => {
      const filtered =
        filterKey === "tutti"
          ? ARTICLES
          : ARTICLES.filter((a) => {
              if (Array.isArray(a.filterKeys)) {
                return a.filterKeys.includes(filterKey);
              }
              return a.filterKey === filterKey;
            });

      grid.innerHTML = "";

      if (filtered.length === 0) {
        grid.innerHTML =
          '<div class="empty-state">Nessun articolo in questa sezione per ora. Arriveranno presto nuovi spunti.</div>';
      } else {
        filtered.forEach((article, idx) => {
          grid.appendChild(createArticleCard(article, idx));
        });
      }

      if (countEl) {
        const label = filtered.length === 1 ? "articolo" : "articoli";
        countEl.textContent = `${filtered.length} ${label}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        renderList(btn.dataset.filter || "tutti");
      });
    });

    renderList("tutti");
  }

  /* ------------------------------------------------------------------------
     Form newsletter dimostrativo (validazione lato client)
     ------------------------------------------------------------------------ */
  function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    const feedback = document.getElementById("newsletter-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : "";

      if (!email || !email.includes("@")) {
        feedback.textContent = "Inserisci un indirizzo email valido.";
        return;
      }

      feedback.textContent =
        "Grazie! Il modulo automatico su GitHub Pages non è ancora collegato a un servizio esterno: per iscriverti scrivi pure a katwo83media@gmail.com.";
      form.reset();
      showToast("Per iscriverti: katwo83media@gmail.com");
    });
  }

  /* ------------------------------------------------------------------------
     Pagina Articolo: caricamento dinamico via ?slug=...
     ------------------------------------------------------------------------ */
  function initArticlePage() {
    const container = document.getElementById("article-root");
    if (!container || typeof ARTICLES === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get("slug");
    const article =
      ARTICLES.find((a) => a.slug === requestedSlug) ||
      ARTICLES[FALLBACK_ARTICLE_INDEX];

    if (!article) return;

    document.title = `${article.title} — Katwo83 blatera, ma non solo...`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", article.excerpt);
    }

    const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug);
    const nextArticle = otherArticles[0] || null;

    const tagsHtml = article.tags
      .map((tag) => `<span class="tag-pill">#${tag}</span>`)
      .join("");

    const relatedHtml = nextArticle
      ? `
        <a class="related-box" href="articolo.html?slug=${encodeURIComponent(
          nextArticle.slug
        )}" style="display:block;">
          <span class="related-box__label">Leggi anche</span>
          <h3 class="related-box__title">${nextArticle.title}</h3>
          <span class="related-box__meta">${nextArticle.category} · ${nextArticle.date} · ${nextArticle.readingTime}</span>
        </a>
      `
      : "";

    container.innerHTML = `
      <header class="article-header fade-up">
        <div class="article-header__meta">
          <span class="category-tag">${article.category}</span>
          <span class="meta-sep" aria-hidden="true">/</span>
          <time datetime="${article.isoDate}">${article.date}</time>
          <span class="meta-sep" aria-hidden="true">/</span>
          <span>${article.readingTime}</span>
        </div>
        <h1 class="article-header__title">${article.title}</h1>
        <p class="article-header__subtitle">${article.subtitle}</p>
        <div class="article-byline">
          <img class="byline-avatar" src="images/autore.jpg" alt="Scrivania editoriale di Katwo83">
          <div class="byline-info">
            <a class="byline-name" href="chi-sono.html">Katwo83</a>
            <span class="byline-role">Attualità, politica e videogiochi</span>
          </div>
        </div>
      </header>

      <figure class="article-cover fade-up">
        <img src="${article.cover}" alt="${article.coverAlt}">
        <figcaption>${article.coverCaption}</figcaption>
      </figure>

      <div class="article-content fade-up">
        ${article.body}
      </div>

      <footer class="article-footer">
        <div class="article-tags">${tagsHtml}</div>
        <div class="article-nav-bottom">
          <a class="btn-secondary" href="index.html">
            <span aria-hidden="true">←</span> Torna alla home
          </a>
          <button type="button" class="btn-secondary" id="copy-link-bottom">
            Condividi link
          </button>
        </div>
        ${relatedHtml}
      </footer>
    `;

    // Copia link
    const bindCopy = (btn) => {
      if (!btn) return;
      btn.addEventListener("click", async () => {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(window.location.href);
          } else {
            const temp = document.createElement("input");
            temp.value = window.location.href;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand("copy");
            document.body.removeChild(temp);
          }
          showToast("Link dell'articolo copiato negli appunti");
        } catch {
          showToast("Copia il link dalla barra degli indirizzi");
        }
      });
    };

    bindCopy(document.getElementById("copy-link-top"));
    bindCopy(document.getElementById("copy-link-bottom"));

    // Scala dimensione carattere
    let scale = 1;
    const decBtn = document.getElementById("font-decrease");
    const incBtn = document.getElementById("font-increase");
    const applyScale = () => {
      document.documentElement.style.setProperty(
        "--article-font-scale",
        scale.toFixed(2)
      );
    };

    if (decBtn) {
      decBtn.addEventListener("click", () => {
        scale = Math.max(0.88, scale - 0.08);
        applyScale();
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", () => {
        scale = Math.min(1.28, scale + 0.08);
        applyScale();
      });
    }

    // Barra di progresso lettura
    const progressBar = document.getElementById("reading-progress-bar");
    if (progressBar) {
      const updateProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initYear();
    initMobileMenu();
    initHomePage();
    initNewsletter();
    initArticlePage();
  });
})();
