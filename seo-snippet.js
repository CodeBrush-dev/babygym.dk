// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.babygym.dk",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.babygym.dk/","title_tag":"Babygymnastik & børnegymnastik i Nordsjælland | Babygym","meta_description":"Babygymnastik og børnegymnastik i små hold i Hørsholm og Hillerød. Styrk motorisk udvikling hos baby og småbørn med leg, rytmik og personlig vejledning."},{"page_url":"http://www.babygym.dk/","title_tag":"Babygymnastik & børnegymnastik i Nordsjælland | Babygym","meta_description":"Babygymnastik og børnegymnastik i små hold i Hørsholm og Hillerød. Styrk motorisk udvikling hos baby og småbørn med leg, rytmik og personlig vejledning."},{"page_url":"https://www.babygym.dk/malsaetning-baggrund","title_tag":"Motorisk udvikling baby gennem leg & træning | Babygym","meta_description":"Styrk dit barns motoriske udvikling og balance gennem leg, sansemotorik og øvelser. Trygge rammer for baby og småbørn i Hørsholm og Hillerød."},{"page_url":"https://www.babygym.dk/malsaetning","title_tag":"Baby gymnastik & børne gymnastik med fokus på leg | Babygym","meta_description":"Baby gymnastik og børne gymnastik med sanglege, rytmik og motorisk træning. Små hold for babyer 3-18 mdr. og børn 1,5-3 år i Hørsholm og Hillerød."},{"page_url":"https://www.babygym.dk/holdstart-priser","title_tag":"Babyhold & børnegymnastik – priser & holdstart | Babygym","meta_description":"Se priser og holdstart for babyhold og børnegymnastik. Små hold med fokus på motorik, balance og sansemotorik for babyer og småbørn i Nordsjælland."},{"page_url":"https://www.babygym.dk/faq","title_tag":"FAQ om baby gymnastik & børnegymnastik | Babygym","meta_description":"Få svar på spørgsmål om baby gymnastik og børnegymnastik: alder, udstyr og praktiske forhold for babyhold og småbørnsgymnastik i Hørsholm og Hillerød."},{"page_url":"https://www.babygym.dk/horsholm","title_tag":"Babygymnastik & børne gymnastik i Hørsholm | Babygym","meta_description":"Adresse og praktisk info om babygymnastik og børne gymnastik i Hørsholm. Små hold med leg, rytmik og motorisk træning for babyer og småbørn."},{"page_url":"https://www.babygym.dk/hillerod","title_tag":"Babygymnastik & børnegymnastik Hillerød | Babygym","meta_description":"Find babygymnastik og børnegymnastik i Hillerød. Små, trygge babyhold med fokus på motorisk udvikling, balance og sansemotorik for baby og småbørn."},{"page_url":"https://www.babygym.dk/om-mig-og-hvor","title_tag":"Børnefysioterapeut bag babygymnastik & babyhold | Babygym","meta_description":"Mød børnefysioterapeut Lise Lykke Refsgaard, instruktør på babygymnastik, babyhold og børnegymnastik i Hørsholm og Hillerød siden 1994."}],"keywords":["babygymnastik","børnegymnastik","motorisk udvikling baby","baby gym","rytmik for børn","børne gymnastik","træning for babyer","balancetræning","sansemotorik for børn","småbørn gymnastik","baby gymnastik","børnerytmik","babyrytmik","børnegymnastik hillerød","baby hold","babyhold","sanse gymnastik"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.babygym.dk/#localbusiness",
  "name": "Babygym.dk",
  "url": "https://www.babygym.dk/",
  "image": [
    "https://static.wixstatic.com/media/acbd63_0431860084484b3c975d73a314926294~mv2.jpg/v1/crop/x_7,y_16,w_1267,h_454/fill/w_817,h_293,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSCF1191-Billede8%20-%20Kopi_JPG.jpg",
    "https://www.babygym.dk/quality_auto/DSCF1191-Billede8%20-%20Kopi_JPG.jpg"
  ],
  "description": "Babygymnastik og børnegymnastik på hold i Hørsholm og Hillerød med børnefysioterapeut Lise Lykke Refsgaard. Små hold med fokus på ro, nærvær og motorisk udvikling for babyer 3–18 måneder og børn 1,5–3 år.",
  "telephone": "+4529276163",
  "email": "mailto:liselykkerefsgaard@hotmail.com",
  "areaServed": [
    {
      "@type": "City",
      "name": "Hørsholm"
    },
    {
      "@type": "City",
      "name": "Hillerød"
    }
  ],
  "sameAs": [
    "http://www.babygym.dk/"
  ],
  "founder": {
    "@type": "Person",
    "name": "Lise Lykke Refsgaard",
    "jobTitle": "Børnefysioterapeut",
    "email": "mailto:liselykkerefsgaard@hotmail.com",
    "telephone": "+4529276163"
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Babygym hold 8 gange",
      "description": "Babygymnastik for babyer 3–18 måneder på hold med 8 gange.",
      "price": "795",
      "priceCurrency": "DKK"
    },
    {
      "@type": "Offer",
      "name": "Babygym hold 16 gange",
      "description": "Babygymnastik for babyer 3–18 måneder på hold med 16 gange.",
      "price": "1300",
      "priceCurrency": "DKK"
    },
    {
      "@type": "Offer",
      "name": "Individuel behandling 30 minutter",
      "description": "Individuel fysioterapeutisk behandling for børn eller voksne, varighed 30 minutter.",
      "price": "250",
      "priceCurrency": "DKK"
    },
    {
      "@type": "Offer",
      "name": "Individuel behandling 60 minutter",
      "description": "Individuel fysioterapeutisk behandling for børn eller voksne, varighed 60 minutter.",
      "price": "400",
      "priceCurrency": "DKK"
    }
  ],
  "subOrganization": [
    {
      "@type": "SportsActivityLocation",
      "name": "Babygym Hørsholm",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Stadionalle 5",
        "addressLocality": "Rungsted Kyst",
        "postalCode": "2960",
        "addressCountry": "DK"
      }
    },
    {
      "@type": "SportsActivityLocation",
      "name": "Babygym Hillerød",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Kirsebæralle 7",
        "addressLocality": "Hillerød",
        "postalCode": "3400",
        "addressCountry": "DK"
      }
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Babygym og Kidsgym hold og behandlinger",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Babygym (3–18 måneder)",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Babygym hold",
            "description": "Baby gymnastik for helt små børn 3–18 måneder og deres forældre med sanglege, øvelser og motorisk træning."
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Kidsgym (1,5–3 år)",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Kidsgym hold",
            "description": "Børnegymnastik for børn 1,5–3 år med rytmik, fælles øvelser og leg med redskaber, der styrker motorik, balance og koordination."
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Individuel behandling",
        "itemListElement": [
          {
            "@type": "Offer",
            "name": "Individuel behandling børn",
            "description": "Individuel fysioterapeutisk behandling for børn, f.eks. for tidligt fødte børn, børn der ikke vil ligge på maven, eller børn med motoriske udfordringer, inkl. babymassage."
          },
          {
            "@type": "Offer",
            "name": "Individuel behandling voksne",
            "description": "Fysioterapeutisk behandling af idrætsskader, ryg-, nakke- og skulderproblemer, knæ- og ankelskader, bækkentræning og manuel terapi."
          }
        ]
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
