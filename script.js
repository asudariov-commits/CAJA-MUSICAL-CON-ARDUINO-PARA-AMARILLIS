/* ==========================================================================
   VOCES DE AMARILIS — Interactive Cultural Experience Runtime
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Mount Hero & Companion Amarilis + Sidebar / Filigree / Motion Toggles
     ------------------------------------------------------------------------ */
  const heroMount = document.getElementById("heroCharacterMount");
  const compMount = document.getElementById("companionCharacterMount");
  if (window.AmarilisCharacter) {
    window.AmarilisCharacter.mountHero(heroMount);
    window.AmarilisCharacter.mountCompanion(compMount);
  }

  const sidebarCollapseBtn = document.getElementById("sidebarCollapseBtn");
  if (sidebarCollapseBtn) {
    sidebarCollapseBtn.addEventListener("click", () => {
      document.body.classList.toggle("sidebar-collapsed");
    });
  }

  const toggleMotion = document.getElementById("toggleMotion");
  if (toggleMotion) {
    toggleMotion.addEventListener("click", () => {
      const pressed = toggleMotion.getAttribute("aria-pressed") === "true";
      const next = !pressed;
      toggleMotion.setAttribute("aria-pressed", String(next));
      document.body.classList.toggle("motion-off", !next);
    });
  }

  const toggleFiligree = document.getElementById("toggleFiligree");
  if (toggleFiligree) {
    toggleFiligree.addEventListener("click", () => {
      const pressed = toggleFiligree.getAttribute("aria-pressed") === "true";
      const next = !pressed;
      toggleFiligree.setAttribute("aria-pressed", String(next));
      document.body.classList.toggle("filigree-off", !next);
    });
  }

  // Active nav highlighting on scroll
  const navLinks = Array.from(document.querySelectorAll(".nav-item[data-section]"));
  const navSections = navLinks
    .map((a) => document.getElementById(a.dataset.section))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );
    navSections.forEach((sec) => navObs.observe(sec));
  }

  /* ------------------------------------------------------------------------
     2. Hero Interactive Hotspots + Projected Leader Lines + Floating Chronicle
     ------------------------------------------------------------------------ */
  const HOTSPOTS = [
    {
      id: "amarilis",
      label: "Amarilis",
      emblem: "✒",
      kicker: "POETISA HUANUQUEÑA · SIGLO XVII",
      title: "Amarilis (María de Rojas y Garay)",
      badge: "VOZ VIVA",
      badgeClass: "badge-teal",
      xPct: 49.5,
      yPct: 33,
      badgeXPct: 64,
      badgeYPct: 22,
      trackIdx: 0,
      relato:
        "Nacida en León de Huánuco hacia 1594–1595, María de Rojas y Garay escribió bajo el seudónimo poético de Amarilis una de las obras cumbres de la lírica hispanoamericana virreinal.",
      verso:
        "«De León el nombre ilustre y la grandeza / en mis versos conservo, aunque callado / mi verdadero nombre quede oculto.»",
      dato:
        "Desde niña prefirió los libros de la biblioteca de su madre antes que las muñecas, y más tarde se formó en humanidades junto a su hermana Luisa («Belisa»)."
    },
    {
      id: "libro",
      label: "El Libro Iluminado",
      emblem: "📖",
      kicker: "EPÍSTOLA A BELARDO · 335 VERSOS",
      title: "El Libro Iluminado",
      badge: "1621",
      badgeClass: "badge-warn",
      xPct: 48.5,
      yPct: 62,
      badgeXPct: 35,
      badgeYPct: 72,
      trackIdx: 2,
      relato:
        "Entre sus manos reposa el libro abierto donde brillan los versos iniciales de su Epístola a Belardo, escrita en elegantes estancias de silva que cautivaron a toda España.",
      verso:
        "«Tanto como la vista la noticia / de grandes cosas suele las más veces / al alma tiernamente aficionarla.»",
      dato:
        "La Epístola está compuesta por 18 estancias de dieciocho versos cada una y un envío final de once versos, sumando 335 versos endecasílabos y heptasílabos."
    },
    {
      id: "carta",
      label: "Carta a Madrid",
      emblem: "✉",
      kicker: "LA FILOMENA · MADRID 1621",
      title: "La Carta que Cruzó el Océano",
      badge: "HISTORIA",
      badgeClass: "badge-navy",
      xPct: 60,
      yPct: 45,
      badgeXPct: 77,
      badgeYPct: 45,
      trackIdx: 1,
      relato:
        "Sin haber visto jamás a Félix Lope de Vega, Amarilis le envió desde el Perú su poema epistolar. El Fénix de los Ingenios quedó tan admirado que lo publicó en Madrid en 1621.",
      verso:
        "«A veces las palabras llegan más lejos que los ojos, y cruzan mares donde el cuerpo nunca estuvo.»",
      dato:
        "Lope de Vega respondió con otra composición poética titulada «Belardo a Amarilis», incluida también en su libro La Filomena."
    },
    {
      id: "parque",
      label: "Parque de la Salud",
      emblem: "🌳",
      kicker: "PAUCARBAMBA · DISTRITO DE AMARILIS",
      title: "Parque de la Salud Nérida Mori",
      badge: "PATRIMONIO",
      badgeClass: "badge-safe",
      xPct: 16,
      yPct: 50,
      badgeXPct: 20,
      badgeYPct: 83,
      trackIdx: 0,
      relato:
        "En Paucarbamba, corazón del distrito de Amarilis, este parque reúne naturaleza, aire puro, deporte y familia, convirtiéndose en el hogar contemporáneo de la memoria de la poetisa.",
      verso:
        "«Me encanta estar rodeada de estos árboles y ver cómo este lugar reúne lo mejor para el cuerpo y el espíritu.»",
      dato:
        "El distrito de Amarilis fue creado el 1 de junio de 1982 en la provincia y departamento de Huánuco, adoptando el nombre inmortal de su poetisa."
    },
    {
      id: "flor",
      label: "Flor de Amarilis",
      emblem: "❀",
      kicker: "SÍMBOLO DEL VALLE Y CARNAVAL",
      title: "Flor y Canto de Amarilis",
      badge: "TRADICIÓN",
      badgeClass: "badge-warn",
      xPct: 77,
      yPct: 83,
      badgeXPct: 79,
      badgeYPct: 74,
      trackIdx: 3,
      relato:
        "La flor encarnada del amarilis adorna tanto su peinado colonial como las coplas del distrito, símbolo de belleza, alegría primaveral y orgullo huanuqueño.",
      verso:
        "«Amarilis, bellas son tus flores, del arcoíris sus colores; Amarilis, nombre de poeta, de versos llenos de amores.»",
      dato:
        "La tradición musical del distrito celebra sus cielos azules, sus calles pintorescas y las lagunas altoandinas de Parqueincho y Mancapozo."
    }
  ];

  let activeHotspotIdx = 0;
  let activeStoryTab = "relato";
  let showHotspots = true;

  const heroStageWrap = document.getElementById("heroStageWrap");
  const heroCalloutSvg = document.getElementById("heroCalloutSvg");
  const heroHotspotsLayer = document.getElementById("heroHotspotsLayer");
  const heroTopicChips = document.getElementById("heroTopicChips");
  const heroStageGrid = document.querySelector(".hero-stage-grid");
  const btnToggleStoryCard = document.getElementById("btnToggleStoryCard");
  const btnCloseStoryCard = document.getElementById("btnCloseStoryCard");
  const storyToggleGlyph = document.getElementById("storyToggleGlyph");

  function toggleStoryCard(forceOpen) {
    if (!heroStageGrid) return;
    const willHide = forceOpen === true ? false : !heroStageGrid.classList.contains("inspector-hidden");
    heroStageGrid.classList.toggle("inspector-hidden", willHide);
    if (btnToggleStoryCard) btnToggleStoryCard.setAttribute("aria-expanded", String(!willHide));
    if (storyToggleGlyph) storyToggleGlyph.textContent = willHide ? "◂" : "▸";
  }

  if (btnToggleStoryCard) btnToggleStoryCard.addEventListener("click", () => toggleStoryCard());
  if (btnCloseStoryCard) btnCloseStoryCard.addEventListener("click", () => toggleStoryCard());

  function renderStoryCard() {
    const item = HOTSPOTS[activeHotspotIdx];
    const emblem = document.getElementById("storyEmblem");
    const kicker = document.getElementById("storyKicker");
    const title = document.getElementById("storyTitle");
    const badge = document.getElementById("storyBadge");
    const body = document.getElementById("storyBody");
    const counter = document.getElementById("hotspotCounter");

    if (emblem) emblem.textContent = item.emblem;
    if (kicker) kicker.textContent = item.kicker;
    if (title) title.textContent = item.title;
    if (badge) {
      badge.textContent = item.badge;
      badge.className = `badge ${item.badgeClass}`;
    }
    if (counter) counter.textContent = `${activeHotspotIdx + 1} / ${HOTSPOTS.length}`;

    if (body) {
      if (activeStoryTab === "relato") {
        body.innerHTML = `<p style="margin:0;">${item.relato}</p>`;
      } else if (activeStoryTab === "verso") {
        body.innerHTML = `<blockquote>${item.verso}</blockquote>`;
      } else if (activeStoryTab === "dato") {
        body.innerHTML = `<p style="margin:0;"><strong>Dato cultural:</strong> ${item.dato}</p>`;
      } else {
        body.innerHTML = `
          <p style="margin:0 0 12px;">Escucha el pasaje sonoro vinculado a <strong>${item.title}</strong> con la voz de Amarilis.</p>
          <button class="btn-primary btn-sm" id="btnCardListenTrack" type="button">▶ Escuchar grabación relacionada</button>
        `;
        const listenBtn = document.getElementById("btnCardListenTrack");
        if (listenBtn) {
          listenBtn.addEventListener("click", () => {
            playTrackByIndex(item.trackIdx, 0);
            document.getElementById("voces")?.scrollIntoView({ behavior: "smooth" });
          });
        }
      }
    }

    if (heroTopicChips) {
      heroTopicChips.querySelectorAll(".zone-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.hotspot === item.id);
      });
    }
  }

  function renderHotspotsOverlay() {
    if (!heroCalloutSvg || !heroHotspotsLayer || !heroStageWrap) return;
    if (!showHotspots || window.innerWidth <= 768) {
      heroCalloutSvg.innerHTML = "";
      heroHotspotsLayer.innerHTML = "";
      return;
    }

    const w = heroStageWrap.clientWidth || 800;
    const h = heroStageWrap.clientHeight || 470;
    heroCalloutSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);

    let svgHtml = "";
    let cardsHtml = "";

    HOTSPOTS.forEach((hs, idx) => {
      const isAct = idx === activeHotspotIdx;
      const x1 = (hs.xPct / 100) * w;
      const y1 = (hs.yPct / 100) * h;
      const x2 = (hs.badgeXPct / 100) * w;
      const y2 = (hs.badgeYPct / 100) * h;

      svgHtml += `<line class="callout-leader ${isAct ? "active" : ""}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
      svgHtml += `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${isAct ? 6 : 4.5}" fill="${isAct ? "#e5533d" : "#1aa3a1"}" stroke="#fffaf0" stroke-width="1.8" />`;

      cardsHtml += `
        <button class="hotspot-badge ${isAct ? "active" : ""}" type="button" data-hs-idx="${idx}" style="left:${hs.badgeXPct}%;top:${hs.badgeYPct}%;">
          <span class="hotspot-dot"></span>
          <span>${hs.label}</span>
        </button>
      `;
    });

    heroCalloutSvg.innerHTML = svgHtml;
    heroHotspotsLayer.innerHTML = cardsHtml;

    heroHotspotsLayer.querySelectorAll(".hotspot-badge").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeHotspotIdx = Number(btn.dataset.hsIdx);
        toggleStoryCard(true);
        renderStoryCard();
        renderHotspotsOverlay();
      });
    });
  }

  document.querySelectorAll(".tab-btn[data-storytab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStoryTab = btn.dataset.storytab;
      document.querySelectorAll(".tab-btn[data-storytab]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderStoryCard();
    });
  });

  if (heroTopicChips) {
    heroTopicChips.querySelectorAll(".zone-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const idx = HOTSPOTS.findIndex((h) => h.id === chip.dataset.hotspot);
        if (idx >= 0) {
          activeHotspotIdx = idx;
          toggleStoryCard(true);
          renderStoryCard();
          renderHotspotsOverlay();
        }
      });
    });
  }

  document.getElementById("prevHotspotBtn")?.addEventListener("click", () => {
    activeHotspotIdx = (activeHotspotIdx - 1 + HOTSPOTS.length) % HOTSPOTS.length;
    renderStoryCard();
    renderHotspotsOverlay();
  });

  document.getElementById("nextHotspotBtn")?.addEventListener("click", () => {
    activeHotspotIdx = (activeHotspotIdx + 1) % HOTSPOTS.length;
    renderStoryCard();
    renderHotspotsOverlay();
  });

  const btnToggleHotspots = document.getElementById("btnToggleHotspots");
  if (btnToggleHotspots) {
    btnToggleHotspots.addEventListener("click", () => {
      showHotspots = !showHotspots;
      btnToggleHotspots.classList.toggle("active", showHotspots);
      btnToggleHotspots.setAttribute("aria-pressed", String(showHotspots));
      renderHotspotsOverlay();
    });
  }

  const btnTogglePetals = document.getElementById("btnTogglePetals");
  if (btnTogglePetals) {
    btnTogglePetals.addEventListener("click", () => {
      const active = btnTogglePetals.classList.toggle("active");
      btnTogglePetals.setAttribute("aria-pressed", String(active));
      document.body.classList.toggle("petals-off", !active);
    });
  }

  window.addEventListener("resize", renderHotspotsOverlay);
  renderStoryCard();
  setTimeout(renderHotspotsOverlay, 60);

  /* ------------------------------------------------------------------------
     3. Scroll-Following Amarilis Reading Companion
     ------------------------------------------------------------------------ */
  const companionEl = document.getElementById("amarilisCompanion");
  const companionNoteEl = document.getElementById("companionNote");
  const companionMoodTagEl = document.getElementById("companionMoodTag");
  const btnToggleCompanion = document.getElementById("btnToggleCompanion");
  const btnRestoreCompanion = document.getElementById("btnRestoreCompanion");
  const inicioEl = document.getElementById("inicio");

  let audioIsPlaying = false;

  const SECTION_LABELS = {
    inicio: "SALUDO",
    historia: "LEYENDO SU HISTORIA",
    misterio: "EL ENIGMA",
    epistola: "RECITANDO VERSOS",
    voces: "ESCUCHANDO VOZ",
    cultura: "TIERRA DE AMARILIS",
    homenaje: "DESPEDIDA POÉTICA"
  };

  function updateCompanionVisibility() {
    if (!companionEl || !inicioEl) return;
    const heroRect = inicioEl.getBoundingClientRect();
    const pastHero = heroRect.bottom < window.innerHeight * 0.65 || window.scrollY > 480;
    companionEl.classList.toggle("is-visible", pastHero);
    companionEl.setAttribute("aria-hidden", String(!pastHero));
  }

  window.addEventListener("scroll", updateCompanionVisibility, { passive: true });
  updateCompanionVisibility();

  if (btnToggleCompanion && btnRestoreCompanion && companionEl) {
    btnToggleCompanion.addEventListener("click", () => {
      companionEl.classList.add("is-minimized");
      btnRestoreCompanion.hidden = false;
    });
    btnRestoreCompanion.addEventListener("click", () => {
      companionEl.classList.remove("is-minimized");
      btnRestoreCompanion.hidden = true;
    });
  }

  // Track visible story chapters & sections so Amarilis looks at the text she reads
  const watchTargets = Array.from(
    document.querySelectorAll("[data-companion-section], .story-chapter-card")
  );

  if ("IntersectionObserver" in window && watchTargets.length) {
    const storyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;

          if (el.classList.contains("story-chapter-card")) {
            document.querySelectorAll(".story-chapter-card").forEach((c) => c.classList.remove("is-reading-focus"));
            el.classList.add("is-reading-focus");
          }

          if (!audioIsPlaying && window.AmarilisCharacter) {
            const mood = el.dataset.storyMood || "book_look";
            const note = el.dataset.companionNote;
            const gaze = el.dataset.gaze ? parseFloat(el.dataset.gaze) : 0.2;
            const secId = el.dataset.companionSection || "historia";

            window.AmarilisCharacter.setMood(mood);
            window.AmarilisCharacter.setReadingGaze(gaze);

            if (note && companionNoteEl) {
              companionNoteEl.textContent = note;
            }
            if (companionMoodTagEl && SECTION_LABELS[secId]) {
              companionMoodTagEl.textContent = SECTION_LABELS[secId];
            }
          }
        });
      },
      { rootMargin: "-22% 0px -45% 0px", threshold: 0.15 }
    );

    watchTargets.forEach((t) => storyObs.observe(t));
  }

  /* ------------------------------------------------------------------------
     4. Mystery Section: 4 Historical Theories & 5 Hidden Clues Game
     ------------------------------------------------------------------------ */
  const THEORIES = {
    rojas: {
      title: "María de Rojas y Garay (Consenso Histórico Moderno)",
      badge: "Mayor respaldo documental",
      body:
        "Investigada por el historiador Guillermo Lohmann Villena en archivos coloniales de Huánuco y Lima. Nacida a fines de 1594 o inicios de 1595, hija de Diego de Rojas y Beatriz de Garay, tuvo una hermana menor llamada Luisa (posible «Belisa»). Estudió en Lima, se casó en 1617 y murió joven en Huánuco hacia 1622. Coincide en fechas, linaje fundacional y datos familiares con la Epístola."
    },
    alvarado: {
      title: "María de Alvarado (Hipótesis Clásica)",
      badge: "Tradición del siglo XIX",
      body:
        "Propuesta por eruditos como José Toribio Medina y Luis Alberto Sánchez, quienes sugirieron que «Amarilis» ocultaba a una dama de la ilustre familia Alvarado vinculada a los conquistadores del valle del Huallaga y al fundador Gómez de Alvarado."
    },
    tello: {
      title: "María Tello de Lara (Tradición Huanuqueña)",
      badge: "Memoria regional",
      body:
        "Defendida por Ricardo Palma y otros cronistas peruanos durante el siglo XIX y comienzos del XX, señalándola como una noble mujer nacida en León de Huánuco cuyo apellido resonaba en la memoria oral de la ciudad."
    },
    lope: {
      title: "¿Fue el propio Lope de Vega? (Mito Literario)",
      badge: "Descartada por la crítica",
      body:
        "Algunos críticos dudaron de que una mujer en el virreinato escribiera con tal maestría y llegaron a imaginar que Lope había inventado la carta para elogiarse a sí mismo. Hoy, el minucioso conocimiento local de Huánuco y los hallazgos de archivo confirman plenamente su autoría peruana."
    }
  };

  const theoryDetailBox = document.getElementById("theoryDetailBox");
  function renderTheory(key) {
    const t = THEORIES[key] || THEORIES.rojas;
    if (!theoryDetailBox) return;
    theoryDetailBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
        <h3>${t.title}</h3>
        <span class="badge badge-teal">${t.badge}</span>
      </div>
      <p style="margin:0;font-size:0.95rem;">${t.body}</p>
    `;
  }
  renderTheory("rojas");

  document.querySelectorAll(".theory-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".theory-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderTheory(btn.dataset.theory);
    });
  });

  // 5 Hidden Clues Game
  const CLUES = {
    belardo: "<strong>Belardo:</strong> Era el nombre pastoril con el que Félix Lope de Vega se identificaba en sus propias obras poéticas.",
    leon: "<strong>León:</strong> Alude directamente a su patria natal, la ciudad de León de Huánuco de los Caballeros.",
    hermanas: "<strong>Dos hermanas:</strong> Confirma que quedó huérfana muy joven junto con su hermana menor y crecieron unidas.",
    belisa: "<strong>Belisa:</strong> Anagrama poético de Isabel o referencia cariñosa a su hermana Luisa, compañera de claustro.",
    amarilis: "<strong>Amarilis:</strong> Seudónimo clásico que evoca la flor del amarilis y las églogas latinas de Virgilio, protegiendo su identidad."
  };

  const foundClues = new Set();
  const clueCounterBadge = document.getElementById("clueCounterBadge");
  const clueRevealPanel = document.getElementById("clueRevealPanel");
  const waxSealBanner = document.getElementById("waxSealBanner");

  document.querySelectorAll(".clue-word").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.clue;
      btn.classList.add("found");
      foundClues.add(key);

      if (clueRevealPanel && CLUES[key]) {
        clueRevealPanel.innerHTML = CLUES[key];
      }
      if (clueCounterBadge) {
        clueCounterBadge.textContent = `${foundClues.size} / 5 pistas`;
      }
      if (foundClues.size === 5 && waxSealBanner) {
        waxSealBanner.hidden = false;
        if (window.AmarilisCharacter) {
          window.AmarilisCharacter.setMood("wink");
          if (companionNoteEl) {
            companionNoteEl.textContent = "¡Lo lograste! Encontraste todas las pistas que escondí en mis versos.";
          }
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. El Libro Iluminado — Epístola a Belardo Page Flipper & Live Sync
     ------------------------------------------------------------------------ */
  const BOOK_PAGES = [
    {
      num: "ESTANCIA I · APERTURA",
      title: "El Amor que Nace de la Palabra",
      original: [
        "Tanto como la vista, la noticia",
        "de grandes cosas suele las más veces",
        "al alma tiernamente aficionarla,",
        "que no hace el amor siempre justicia,",
        "ni los ojos a veces son jueces",
        "del valor de la cosa para amarla."
      ],
      modern: [
        "Tanto como ver algo con los ojos, lo que nos cuentan",
        "sobre las grandes almas y sus obras suele",
        "despertar en el corazón un afecto profundo,",
        "porque el cariño verdadero no se mide solo por presencia,",
        "ni nuestra mirada física es siempre el único juez",
        "para reconocer lo valioso y admirarlo."
      ],
      comment:
        "Con estos seis versos memorables abre la Epístola a Belardo. Son los mismos versos que Amarilis te invita a leer juntos en el Parque de la Salud: proclaman que la palabra escrita y el espíritu pueden unir a dos almas aunque un océano las separe.",
      quote: "«A veces las palabras llegan más lejos que los ojos.»"
    },
    {
      num: "ESTANCIA V · SU PATRIA",
      title: "Memoria de la Noble Ciudad de León de Huánuco",
      original: [
        "En este imperio oculto que el sur baña,",
        "más de Baco servido que de Palas,",
        "donde el cielo parece más sereno,",
        "tiene su asiento la ciudad de España",
        "que de León conserva nombre y galas,",
        "de heroica fama y de nobleza lleno."
      ],
      modern: [
        "En estas tierras del sur bañadas por el sol andino,",
        "donde la naturaleza generosa brinda sus frutos",
        "y el cielo huanuqueño brilla con luz serena,",
        "se alza la ciudad fundada por nuestros mayores,",
        "León de Huánuco, que guarda con orgullo su nombre",
        "y la memoria noble de quienes la edificaron."
      ],
      comment:
        "Amarilis describe con orgullo su tierra natal, destacando su clima benigno, su cielo despejado y el linaje fundacional de Huánuco. Esta estrofa fue clave para ubicar geográficamente a la misteriosa autora.",
      quote: "«Nací aquí mismo, en la noble ciudad de León de Huánuco...»"
    },
    {
      num: "ESTANCIA IX · NIÑEZ",
      title: "Orfandad, Claustro y Hermandad con Belisa",
      original: [
        "De padres nobles fuimos dos hermanas,",
        "a quien nos dejó el cielo en tierna edad",
        "sin el amparo que el vivir requiere;",
        "mas suplimos las pérdidas humanas",
        "con virtud, con estudio y honestidad,",
        "que es bien que en nosotras siempre impere."
      ],
      modern: [
        "Fuimos dos hermanas nacidas de hogar noble,",
        "a quienes la vida dejó muy jóvenes",
        "sin el abrigo temprano de nuestros padres;",
        "pero transformamos aquella pérdida",
        "en amor por el estudio, la lectura y la virtud,",
        "convirtiendo el saber en nuestro refugio."
      ],
      comment:
        "En un pasaje íntimo y conmovedor, la poetisa recuerda cómo ella y su hermana Luisa («Belisa») perdieron a sus padres siendo muy jóvenes, y cómo las humanidades y los libros iluminaron su juventud.",
      quote: "«Lejos de ser un encierro aburrido, ese lugar fue mi universidad.»"
    },
    {
      num: "ESTANCIA XV · ADMIRACIÓN",
      title: "Afecto Puro Más Allá del Océano",
      original: [
        "Sustentóse mi amor sin esperanza,",
        "y siéndolo el objeto tan distante,",
        "no le pudo faltar perseverancia;",
        "que el alma que a lo sumo se abalanza",
        "en el limpio querer es más constante",
        "cuanto es más pura su correspondencia."
      ],
      modern: [
        "Mi admiración se mantuvo firme aun sin esperar encuentro,",
        "y aunque la distancia entre América y Madrid era inmensa,",
        "jamás perdió fuerza ni constancia;",
        "porque el espíritu que busca la belleza verdadera",
        "ama de forma más pura y duradera",
        "cuando nace de la admiración por el arte."
      ],
      comment:
        "Amarilis define su sentimiento hacia Lope de Vega desde la filosofía platónica del Siglo de Oro: un amor espiritual e intelectual, libre de intereses mundanos, unido por la poesía.",
      quote: "«¡Mi carta cruzó el océano y él la publicó en Madrid en 1621!»"
    },
    {
      num: "ESTANCIA XIX · DESPEDIDA",
      title: "Versos para Vencer al Tiempo",
      original: [
        "Versos cansados, ¿qué furor os lleva",
        "a ser sujetos de simpleza indiana,",
        "y a darle a Belardo nueva prueba?",
        "Id, pues, y si mi ruego os aprueba,",
        "decid que en esta tierra soberana",
        "vive quien su nombre en vos renueva."
      ],
      modern: [
        "Versos míos, ¿qué impulso valiente los empuja",
        "a viajar desde esta tierra peruana",
        "para llevarle a Belardo una muestra de mi voz?",
        "Vayan sin temor, y si llegan a sus manos,",
        "cuéntenle que desde estas montañas de Huánuco",
        "alguien celebra su genio con poesía eterna."
      ],
      comment:
        "En su envío final, la poetisa despide sus versos como mensajeros alados que cruzan el Atlántico. Siglos después, esos mismos versos siguen resonando en el Parque de la Salud de Amarilis.",
      quote: "«Partí joven, pero mi voz logró vencer al tiempo.»"
    }
  ];

  let currentBookPage = 0;
  let showModernText = false;

  function renderBookPage() {
    const page = BOOK_PAGES[currentBookPage];
    const numEl = document.getElementById("bookStanzaNum");
    const titleEl = document.getElementById("bookStanzaTitle");
    const verseEl = document.getElementById("bookVerseContainer");
    const modeTagEl = document.getElementById("bookModeTag");
    const pageIndEl = document.getElementById("bookPageIndicator");
    const commentEl = document.getElementById("bookCommentBody");
    const quoteEl = document.getElementById("bookQuoteCallout");
    const dotsEl = document.getElementById("bookDots");

    if (numEl) numEl.textContent = page.num;
    if (titleEl) titleEl.textContent = page.title;
    if (modeTagEl) modeTagEl.textContent = showModernText ? "EN PALABRAS DE HOY" : "VERSO ORIGINAL EN SILVA";
    if (pageIndEl) pageIndEl.textContent = `PÁG. ${currentBookPage + 1} / ${BOOK_PAGES.length}`;
    if (commentEl) commentEl.textContent = page.comment;
    if (quoteEl) quoteEl.textContent = page.quote;

    const lines = showModernText ? page.modern : page.original;
    if (verseEl) {
      verseEl.innerHTML = lines
        .map((line, i) => `<div class="verse-line" data-verse-idx="${i}">${line}</div>`)
        .join("");
    }

    if (dotsEl) {
      dotsEl.innerHTML = BOOK_PAGES.map(
        (_, i) => `<button class="book-dot ${i === currentBookPage ? "active" : ""}" type="button" data-page-dot="${i}" aria-label="Página ${i + 1}"></button>`
      ).join("");
      dotsEl.querySelectorAll(".book-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          currentBookPage = Number(dot.dataset.pageDot);
          renderBookPage();
        });
      });
    }
  }

  document.getElementById("btnBookPrev")?.addEventListener("click", () => {
    currentBookPage = (currentBookPage - 1 + BOOK_PAGES.length) % BOOK_PAGES.length;
    renderBookPage();
  });

  document.getElementById("btnBookNext")?.addEventListener("click", () => {
    currentBookPage = (currentBookPage + 1) % BOOK_PAGES.length;
    renderBookPage();
  });

  const btnToggleModern = document.getElementById("btnToggleModern");
  if (btnToggleModern) {
    btnToggleModern.addEventListener("click", () => {
      showModernText = !showModernText;
      btnToggleModern.setAttribute("aria-pressed", String(showModernText));
      btnToggleModern.textContent = showModernText ? "Ver verso original (1621)" : "Ver en palabras de hoy";
      renderBookPage();
    });
  }

  document.getElementById("btnReadTogether")?.addEventListener("click", () => {
    currentBookPage = 0;
    showModernText = false;
    if (btnToggleModern) {
      btnToggleModern.setAttribute("aria-pressed", "false");
      btnToggleModern.textContent = "Ver en palabras de hoy";
    }
    renderBookPage();
    playTrackByIndex(2, 0);
  });

  renderBookPage();

  /* ------------------------------------------------------------------------
     6. Las Cuatro Voces de Amarilis (Real Audio Player + Synchronized Libreto)
     ------------------------------------------------------------------------ */
  const TRACKS = [
    {
      numeral: "I",
      title: "Pista I — El Misterio de Amarilis",
      src: "assets/audio/0001.mp3",
      durationText: "01:09",
      isMusic: false,
      cues: [
        { t: 0.0,  mood: "hello",    text: "¡Hola! ¿Quién anda por ahí? Sí, tú, el que está mirando la estatua. Acércate un poquito más..." },
        { t: 7.0,  mood: "warm",     text: "Bienvenido al Parque de la Salud Nérida Mori de Fernández, aquí en Paucarbamba, en nuestro querido distrito de Amarilis." },
        { t: 14.0, mood: "happy",    text: "Qué alegría escuchar pasos nuevos. Me encanta estar rodeada de estos árboles y ver cómo este lugar reúne lo mejor para el cuerpo y el espíritu:" },
        { t: 23.0, mood: "serene",   text: "aire puro, salud, familia y un pedacito de nuestra historia y nuestra poesía." },
        { t: 27.5, mood: "mystery",  text: "Seguro que me conoces como Amarilis, la poetisa. Pero... ¿te cuento un secreto?" },
        { t: 37.5, mood: "wink",     text: "Firmé mis versos con un seudónimo y durante siglos nadie supo quién era yo en realidad." },
        { t: 43.0, mood: "mystery",  text: "La gente inventó mil historias: que me llamaba María Tello de Lara, que era María de Alvarado, y hasta hubo quien juró que yo no existía y que mis poemas los había escrito el mismísimo Lope de Vega." },
        { t: 57.5, mood: "wink",     text: "Y hay quienes dicen que dejé una pista escondida en mis propios versos. ¿Quieres saber quién fui de verdad?" },
        { t: 63.5, mood: "warm",     text: "Quédate conmigo y escucha la segunda parte de mi historia." }
      ]
    },
    {
      numeral: "II",
      title: "Pista II — La Carta que Cruzó el Océano",
      src: "assets/audio/0002.mp3",
      durationText: "01:57",
      isMusic: false,
      cues: [
        { t: 0.0,   mood: "happy",     text: "¡Qué bueno que te quedaste! Mira el libro iluminado que tengo enfrente y escucha..." },
        { t: 10.0,  mood: "book_look", text: "Hoy muchos historiadores creen que mi nombre real fue María de Rojas y Garay." },
        { t: 16.0,  mood: "warm",      text: "Nací aquí mismo, en la noble ciudad de León de Huánuco, a finales de 1594 o principios de 1595, en el seno de una familia criolla descendiente de los primeros fundadores." },
        { t: 31.0,  mood: "excited",   text: "De niña mi juguete favorito no eran las muñecas... ¡eran los libros! Mi madre tenía una gran biblioteca y yo me perdía en ella." },
        { t: 42.0,  mood: "tender",    text: "Pero la vida no fue fácil: perdí a mi madre siendo muy joven y fuimos internadas con mi hermana Luisa —a quien llamé Belisa— en un convento de Lima." },
        { t: 55.0,  mood: "warm",      text: "Lejos de ser un encierro aburrido, ese lugar fue mi universidad. Allí aprendí literatura y humanidades, y en 1617 dejé el convento para casarme." },
        { t: 68.0,  mood: "hello",     text: "Entonces hice algo que cambió mi destino: desde estas tierras tan lejanas de España le escribí una carta en verso a Félix Lope de Vega." },
        { t: 81.0,  mood: "excited",   text: "¡Mi carta cruzó el océano! Y él la publicó en un libro en Madrid en 1621, junto con su propia respuesta." },
        { t: 91.0,  mood: "tender",    text: "Yo no alcancé a verlo: partí de este mundo muy joven en Huánuco, alrededor de 1622, poco antes de que esos libros llegaran al Perú." },
        { t: 102.0, mood: "serene",    text: "Pero mi voz logró vencer al tiempo. Mi carta tiene un comienzo muy especial grabado justo aquí, en este libro luminoso." },
        { t: 112.0, mood: "happy",     text: "¿Quieres leerlo conmigo? Escucha la siguiente pista." }
      ]
    },
    {
      numeral: "III",
      title: "Pista III — Leamos Juntos: Epístola a Belardo",
      src: "assets/audio/0003.mp3",
      durationText: "01:44",
      isMusic: false,
      cues: [
        { t: 0.0,  mood: "warm",      text: "¡Y aquí estamos de nuevo! Acércate al libro que está frente a mí, ese cuyas páginas florecen con claridad." },
        { t: 9.0,  mood: "book_look", text: "Allí está grabado el comienzo de mi obra más querida: la Epístola a Belardo. Belardo era el nombre pastoril de Lope de Vega." },
        { t: 17.0, mood: "serene",    text: "Ahora respira hondo... pon tu vista sobre la primera página y acompaña mi voz, en voz alta o en tu mente:" },
        { t: 25.0, mood: "poetic",    text: "«Tanto como la vista, la noticia / de grandes cosas suele las más veces / al alma tiernamente aficionarla...»", verseIdx: 0 },
        { t: 39.0, mood: "poetic",    text: "«...que no hace el amor siempre justicia, / ni los ojos a veces son jueces / del valor de la cosa para amarla.»", verseIdx: 3 },
        { t: 59.5, mood: "warm",      text: "¿Lo sentiste? Dicho con palabras de hoy: a veces amamos algo solo por lo que nos cuentan de ello, sin haberlo visto jamás. Así admiré yo a Lope." },
        { t: 74.0, mood: "wink",      text: "Y hay quienes dicen que más adelante en esta misma carta escondí mi nombre. ¿Te animas a buscarlo cuando leas el poema completo?" },
        { t: 86.0, mood: "serene",    text: "Recuerda: a veces las palabras llegan más lejos que los ojos." },
        { t: 92.5, mood: "happy",     text: "Gracias por compartir este momento conmigo en el Parque de la Salud. Cuida tu salud y recuerda que Amarilis siempre tendrá un verso guardado para ti. ¡Hasta pronto!" }
      ]
    },
    {
      numeral: "IV",
      title: "Pista IV — Canto a Amarilis (Tierra del Amor)",
      src: "assets/audio/0004.mp3",
      durationText: "03:49",
      isMusic: true,
      cues: [
        { t: 0.0,   mood: "happy",   text: "♪ Preludio andino festivo — Guitarras, quenas y alegría del valle de Amarilis ♪" },
        { t: 26.0,  mood: "excited", text: "«Amarilis, bajo tu cielo yo he crecido con amor y alegría; bellas son tus flores, del arcoíris sus colores...»" },
        { t: 58.0,  mood: "happy",   text: "«Vamos a Amarilis, vamos a mi tierra a bailar el carnaval... a mirar bellos paisajes.»" },
        { t: 100.0, mood: "excited", text: "«Amarilis, nombre de poeta, de versos llenos de amores... llevo en mi alma lugares hermosos de lagunas maravillosas.»" },
        { t: 138.0, mood: "happy",   text: "«¡Y nos vamos a las lagunas de Parqueincho y Mancapozo, bailando, bailando!»" },
        { t: 147.0, mood: "warm",    text: "«Esto es Amarilis, la tierra del amor; hermoso valle de gente amable, emprendedores y valientes. ¡Nosotros somos de Amarilis!»" }
      ]
    }
  ];

  const audioEl = document.getElementById("culturalAudio");
  const headerAudioPill = document.getElementById("headerAudioPill");
  const headerAudioLabel = document.getElementById("headerAudioLabel");
  const btnAudioPlayPause = document.getElementById("btnAudioPlayPause");
  const btnAudioStop = document.getElementById("btnAudioStop");
  const btnAudioPrev = document.getElementById("btnAudioPrev");
  const btnAudioNext = document.getElementById("btnAudioNext");
  const btnAudioMute = document.getElementById("btnAudioMute");
  const audioSeekRange = document.getElementById("audioSeekRange");
  const audioVolRange = document.getElementById("audioVolRange");
  const nowPlayingTitle = document.getElementById("nowPlayingTitle");
  const audioTimeDisplay = document.getElementById("audioTimeDisplay");
  const audioStatusBadge = document.getElementById("audioStatusBadge");
  const libretoContainer = document.getElementById("libretoContainer");
  const libretoMoodBadge = document.getElementById("libretoMoodBadge");
  const heroSpeechText = document.getElementById("heroSpeechText");
  const waveCanvas = document.getElementById("culturalWaveCanvas");
  const waveCtx = waveCanvas ? waveCanvas.getContext("2d") : null;

  let currentTrackIdx = 0;
  let activeCueIdx = -1;

  function formatSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderLibreto() {
    const tr = TRACKS[currentTrackIdx];
    if (!libretoContainer) return;
    libretoContainer.innerHTML = tr.cues
      .map(
        (c, i) => `
        <div class="libreto-line ${i === activeCueIdx ? "active" : ""}" data-cue-idx="${i}">
          <span class="libreto-ts">${formatSec(c.t)}</span>
          <span>${c.text}</span>
        </div>
      `
      )
      .join("");

    libretoContainer.querySelectorAll(".libreto-line").forEach((row) => {
      row.addEventListener("click", () => {
        const idx = Number(row.dataset.cueIdx);
        const targetTime = TRACKS[currentTrackIdx].cues[idx].t;
        playTrackByIndex(currentTrackIdx, targetTime);
      });
    });
  }

  function loadTrack(idx) {
    currentTrackIdx = ((idx % TRACKS.length) + TRACKS.length) % TRACKS.length;
    const tr = TRACKS[currentTrackIdx];
    activeCueIdx = -1;

    if (audioEl) {
      audioEl.src = tr.src;
      audioEl.load();
    }
    if (nowPlayingTitle) nowPlayingTitle.textContent = tr.title;
    if (audioTimeDisplay) audioTimeDisplay.textContent = `00:00 / ${tr.durationText}`;
    if (audioSeekRange) audioSeekRange.value = "0";

    document.querySelectorAll(".roman-track-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.track) === currentTrackIdx);
    });

    if (window.AmarilisCharacter) {
      window.AmarilisCharacter.setMusicMode(tr.isMusic);
    }
    renderLibreto();
  }

  function updatePlayingUI(playing) {
    audioIsPlaying = playing;
    if (btnAudioPlayPause) btnAudioPlayPause.textContent = playing ? "⏸ Pausar" : "▶ Reproducir";
    if (headerAudioPill) headerAudioPill.classList.toggle("is-playing", playing);
    if (headerAudioLabel) {
      headerAudioLabel.textContent = playing ? `SONANDO · PISTA ${TRACKS[currentTrackIdx].numeral}` : "ESCUCHAR A AMARILIS";
    }
    if (audioStatusBadge) {
      audioStatusBadge.textContent = playing ? `Reproduciendo Pista ${TRACKS[currentTrackIdx].numeral}` : "En Pausa / Listo";
    }
    if (!playing && window.AmarilisCharacter) {
      window.AmarilisCharacter.setSpeaking(false, 0);
      window.AmarilisCharacter.setMusicMode(false);
    }
  }

  function playTrackByIndex(idx, seekSec) {
    if (!audioEl) return;
    if (idx !== currentTrackIdx || !audioEl.src) {
      loadTrack(idx);
    }
    const doPlay = () => {
      if (typeof seekSec === "number" && seekSec >= 0) {
        try {
          audioEl.currentTime = seekSec;
        } catch (_) { /* ignore before metadata */ }
      }
      audioEl.play().then(() => {
        updatePlayingUI(true);
      }).catch(() => {
        updatePlayingUI(false);
      });
    };

    if (typeof seekSec === "number" && seekSec > 0 && audioEl.readyState < 1) {
      audioEl.addEventListener("loadedmetadata", doPlay, { once: true });
    } else {
      doPlay();
    }
  }

  // Initialize Track I
  loadTrack(0);
  if (audioEl && audioVolRange) {
    audioEl.volume = parseFloat(audioVolRange.value);
  }

  document.querySelectorAll(".roman-track-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playTrackByIndex(Number(btn.dataset.track), 0);
    });
  });

  btnAudioPlayPause?.addEventListener("click", () => {
    if (!audioEl) return;
    if (audioEl.paused) {
      playTrackByIndex(currentTrackIdx);
    } else {
      audioEl.pause();
      updatePlayingUI(false);
    }
  });

  btnAudioStop?.addEventListener("click", () => {
    if (!audioEl) return;
    audioEl.pause();
    audioEl.currentTime = 0;
    activeCueIdx = -1;
    updatePlayingUI(false);
    renderLibreto();
  });

  btnAudioPrev?.addEventListener("click", () => playTrackByIndex(currentTrackIdx - 1, 0));
  btnAudioNext?.addEventListener("click", () => playTrackByIndex(currentTrackIdx + 1, 0));

  btnAudioMute?.addEventListener("click", () => {
    if (!audioEl) return;
    audioEl.muted = !audioEl.muted;
    btnAudioMute.textContent = audioEl.muted ? "🔇" : "🔊";
  });

  audioVolRange?.addEventListener("input", () => {
    if (audioEl) audioEl.volume = parseFloat(audioVolRange.value);
  });

  audioSeekRange?.addEventListener("input", () => {
    if (!audioEl || !Number.isFinite(audioEl.duration)) return;
    audioEl.currentTime = (parseFloat(audioSeekRange.value) / 100) * audioEl.duration;
  });

  headerAudioPill?.addEventListener("click", () => {
    if (!audioEl) return;
    if (audioEl.paused) {
      playTrackByIndex(currentTrackIdx);
    } else {
      audioEl.pause();
      updatePlayingUI(false);
    }
  });

  document.getElementById("btnPlayGreeting")?.addEventListener("click", () => playTrackByIndex(0, 0));
  document.getElementById("btnQuickAudio1")?.addEventListener("click", () => playTrackByIndex(0, 0));
  document.getElementById("btnQuickAudio2")?.addEventListener("click", () => playTrackByIndex(1, 0));
  document.getElementById("btnQuickAudio3")?.addEventListener("click", () => playTrackByIndex(2, 0));
  document.getElementById("btnQuickAudio4")?.addEventListener("click", () => playTrackByIndex(3, 0));

  document.querySelectorAll(".listen-passage-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tr = Number(btn.dataset.track);
      const seek = Number(btn.dataset.seek) || 0;
      playTrackByIndex(tr, seek);
    });
  });

  if (audioEl) {
    audioEl.addEventListener("timeupdate", () => {
      const t = audioEl.currentTime || 0;
      const dur = Number.isFinite(audioEl.duration) ? audioEl.duration : 0;
      if (audioTimeDisplay) {
        audioTimeDisplay.textContent = `${formatSec(t)} / ${dur ? formatSec(dur) : TRACKS[currentTrackIdx].durationText}`;
      }
      if (audioSeekRange && dur > 0) {
        audioSeekRange.value = String(((t / dur) * 100).toFixed(2));
      }

      // Find active cue
      const cues = TRACKS[currentTrackIdx].cues;
      let nextCue = 0;
      for (let i = 0; i < cues.length; i++) {
        if (t >= cues[i].t) nextCue = i;
      }

      if (nextCue !== activeCueIdx) {
        activeCueIdx = nextCue;
        const cue = cues[activeCueIdx];
        if (libretoMoodBadge) libretoMoodBadge.textContent = (cue.mood || "VOZ").toUpperCase();
        if (heroSpeechText && currentTrackIdx === 0) heroSpeechText.textContent = `«${cue.text}»`;
        if (companionNoteEl) companionNoteEl.textContent = cue.text;
        if (companionMoodTagEl) companionMoodTagEl.textContent = TRACKS[currentTrackIdx].isMusic ? "CANTO FESTIVO" : "HABLANDO CONTIGO";

        document.querySelectorAll(".libreto-line").forEach((row, i) => {
          row.classList.toggle("active", i === activeCueIdx);
        });
        const activeRow = libretoContainer?.querySelector(".libreto-line.active");
        if (activeRow) {
          activeRow.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }

        // Sync illuminated book verse highlights during Track III
        if (currentTrackIdx === 2 && currentBookPage === 0) {
          document.querySelectorAll(".verse-line").forEach((vl, i) => {
            const hl = typeof cue.verseIdx === "number" && i >= cue.verseIdx && i < cue.verseIdx + 3;
            vl.classList.toggle("is-active-verse", hl);
          });
        }
      }
    });

    audioEl.addEventListener("ended", () => {
      updatePlayingUI(false);
    });
  }

  // Smooth Canvas Artistic Visualizer + Character Lip-Sync Loop (works offline & file://)
  function animateVoiceAndWave(nowMs) {
    const tr = TRACKS[currentTrackIdx];
    const tSec = audioEl ? audioEl.currentTime : 0;

    if (audioIsPlaying && window.AmarilisCharacter) {
      const cue = tr.cues[Math.max(0, activeCueIdx)] || tr.cues[0];
      if (tr.isMusic) {
        window.AmarilisCharacter.setMusicMode(true);
        window.AmarilisCharacter.setSpeaking(false, 0, cue.mood);
      } else {
        window.AmarilisCharacter.setMusicMode(false);
        const cadence =
          0.45 +
          0.32 * Math.sin(nowMs * 0.019) +
          0.22 * Math.sin(nowMs * 0.037 + tSec * 3.1);
        window.AmarilisCharacter.setSpeaking(true, Math.max(0.12, Math.min(0.95, cadence)), cue.mood);
      }
    }

    if (waveCtx && waveCanvas) {
      const w = waveCanvas.width;
      const h = waveCanvas.height;
      waveCtx.clearRect(0, 0, w, h);

      const bars = 40;
      const gap = w / bars;
      for (let i = 0; i < bars; i++) {
        const phase = nowMs * (tr.isMusic ? 0.007 : 0.005) + i * 0.42;
        const amp = audioIsPlaying
          ? 0.25 + 0.65 * Math.abs(Math.sin(phase) * Math.cos(phase * 0.53))
          : 0.1 + 0.06 * Math.sin(nowMs * 0.002 + i * 0.4);
        const barH = Math.max(6, amp * (h - 22));
        const x = i * gap + gap * 0.22;
        const y = (h - barH) / 2;

        waveCtx.fillStyle = tr.isMusic
          ? i % 3 === 0 ? "#e5533d" : "#f0a53a"
          : i % 2 === 0 ? "#1aa3a1" : "#f0a53a";
        waveCtx.beginPath();
        waveCtx.roundRect(x, y, Math.max(4, gap * 0.56), barH, 3);
        waveCtx.fill();
      }
    }

    requestAnimationFrame(animateVoiceAndWave);
  }
  requestAnimationFrame(animateVoiceAndWave);

  /* ------------------------------------------------------------------------
     7. Postal Poética de Amarilis (Interactive Quote Card + Copy)
     ------------------------------------------------------------------------ */
  const POSTCARDS = [
    {
      verse: "«Tanto como la vista, la noticia de grandes cosas suele las más veces al alma tiernamente aficionarla.»",
      ref: "— Amarilis, Epístola a Belardo (Estancia I)"
    },
    {
      verse: "«A veces las palabras llegan más lejos que los ojos.»",
      ref: "— Amarilis, Reflexión en el Parque de la Salud"
    },
    {
      verse: "«Partí de este mundo muy joven, pero mi voz logró vencer al tiempo.»",
      ref: "— María de Rojas y Garay (Huánuco, 1594–1622)"
    },
    {
      verse: "«De León el nombre ilustre y la grandeza, de heroica fama y de nobleza lleno.»",
      ref: "— Amarilis, Epístola a Belardo (Estancia V)"
    },
    {
      verse: "«Recuerda que Amarilis siempre tendrá un verso guardado para ti.»",
      ref: "— Voces de Amarilis · Paucarbamba, Huánuco"
    }
  ];

  let postcardIdx = 0;
  const postcardVerseText = document.getElementById("postcardVerseText");
  const postcardVerseRef = document.getElementById("postcardVerseRef");
  const copyToast = document.getElementById("copyToast");

  document.getElementById("btnNextPostcard")?.addEventListener("click", () => {
    postcardIdx = (postcardIdx + 1) % POSTCARDS.length;
    const item = POSTCARDS[postcardIdx];
    if (postcardVerseText) postcardVerseText.textContent = item.verse;
    if (postcardVerseRef) postcardVerseRef.textContent = item.ref;
    if (copyToast) copyToast.textContent = "";
  });

  document.getElementById("btnCopyPostcard")?.addEventListener("click", () => {
    const item = POSTCARDS[postcardIdx];
    const full = `${item.verse} ${item.ref}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(() => {
        if (copyToast) copyToast.textContent = "✓ Verso copiado para compartir.";
      }).catch(() => {
        if (copyToast) copyToast.textContent = "Verso listo: selecciona el texto para copiarlo.";
      });
    } else if (copyToast) {
      copyToast.textContent = "Verso listo para compartir.";
    }
  });
})();
