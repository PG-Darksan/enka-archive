/* ==========================================================================
   演歌大鑑（ENKA ARCHIVE）— メインアプリケーションロジック
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ENKA_DATA;
  if (!DATA) return;

  const singerMap = new Map(DATA.singers.map((s) => [s.id, s]));
  const songMap = new Map(DATA.songs.map((s) => [s.id, s]));

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function youtubeSearchUrl(query) {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query + " 公式")}`;
  }

  /* ------------------------------------------------------------------------
     Theme & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initThemeAndNav() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    const moonIcon = document.getElementById("theme-icon-moon");
    const sunIcon = document.getElementById("theme-icon-sun");

    function syncThemeIcons() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (moonIcon) {
        moonIcon.style.display = isDark ? "none" : "block";
        if (isDark) moonIcon.setAttribute("hidden", "");
        else moonIcon.removeAttribute("hidden");
      }
      if (sunIcon) {
        sunIcon.style.display = isDark ? "block" : "none";
        if (isDark) sunIcon.removeAttribute("hidden");
        else sunIcon.setAttribute("hidden", "");
      }
    }

    syncThemeIcons();

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const next = isDark ? "light" : "dark";
        if (next === "dark") {
          document.documentElement.setAttribute("data-theme", "dark");
        } else {
          document.documentElement.removeAttribute("data-theme");
        }
        try {
          localStorage.setItem("enka_archive_theme", next);
        } catch (_) {}
        syncThemeIcons();
      });
    }

    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Active section highlight in nav
    const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
    const sectionIds = ["history", "singers", "songs", "music-lab", "quiz"];
    if ("IntersectionObserver" in window && navLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Modal (Singer Profile & Song Detail)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById("detail-modal");
  const modalHead = document.getElementById("modal-head-content");
  const modalBody = document.getElementById("modal-body-content");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  let lastFocusedEl = null;

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openModal(headHtml, bodyHtml) {
    if (!modalBackdrop || !modalHead || !modalBody) return;
    lastFocusedEl = document.activeElement;
    modalHead.innerHTML = headHtml;
    modalBody.innerHTML = bodyHtml;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function openSingerModal(singerId) {
    const s = singerMap.get(singerId);
    if (!s) return;

    const songsHtml = s.songIds
      .map((sid) => songMap.get(sid))
      .filter(Boolean)
      .map(
        (song) => `
        <div class="modal-song-row">
          <div>
            <strong>『${escapeHtml(song.title)}』</strong>
            <span class="tabular" style="font-size:0.78rem; color:var(--ink-muted); margin-left:6px;">(${song.year}年)</span>
            <div style="font-size:0.78rem; color:var(--ink-muted);">作詞：${escapeHtml(song.lyricist)} ／ 作曲：${escapeHtml(song.composer)}</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-open-song="${escapeHtml(song.id)}">曲詳細</button>
        </div>
      `
      )
      .join("");

    const headHtml = `
      <div class="singer-hanko" style="--card-accent:${escapeHtml(s.accent)}; width:54px; height:54px; font-size:1.6rem;">${escapeHtml(s.seal)}</div>
      <div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:2px;">
          <span class="mini-tag">${escapeHtml(s.eraLabel)}</span>
          <span class="mini-tag">${escapeHtml(s.styleLabel)}</span>
        </div>
        <h3 id="modal-title" style="font-size:1.38rem;">${escapeHtml(s.name)}</h3>
        <div style="font-size:0.8rem; color:var(--ink-muted);">${escapeHtml(s.kana)} ／ ${escapeHtml(s.romaji)}</div>
      </div>
    `;

    const bodyHtml = `
      <p style="font-weight:600; color:var(--accent); margin-bottom:14px;">${escapeHtml(s.epithet)}</p>

      <div class="modal-meta-grid">
        <div class="modal-meta-item">
          <span class="modal-meta-label">生年（生没年）</span>
          <span class="modal-meta-val tabular">${escapeHtml(s.birthDeath)}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">出身地</span>
          <span class="modal-meta-val">${escapeHtml(s.prefecture)}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">デビュー年</span>
          <span class="modal-meta-val tabular">${s.debutYear}年</span>
        </div>
      </div>

      <h4 class="modal-section-title">声質・歌唱スタイルの特徴</h4>
      <p style="font-size:0.93rem; color:var(--ink-secondary);">${escapeHtml(s.voiceProfile)}</p>

      <h4 class="modal-section-title">経歴と演歌史における功績</h4>
      <p style="font-size:0.93rem; color:var(--ink-secondary);">${escapeHtml(s.bio)}</p>

      <h4 class="modal-section-title">主な受賞歴・記録</h4>
      <p style="font-size:0.9rem; color:var(--gold); font-weight:600;">${escapeHtml(s.awards)}</p>

      <h4 class="modal-section-title">本サイト収録の代表曲</h4>
      <div class="modal-song-list">${songsHtml || "<p>代表曲アーカイブを参照してください。</p>"}</div>

      <div class="modal-actions">
        <a
          href="${youtubeSearchUrl(s.name + " 演歌")}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-sm"
        >
          YouTubeで公式動画を検索 ↗
        </a>
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close-bottom">閉じる</button>
      </div>
    `;

    openModal(headHtml, bodyHtml);
    bindModalInnerActions();
  }

  function openSongModal(songId) {
    const song = songMap.get(songId);
    if (!song) return;

    const singerObj = song.singerId ? singerMap.get(song.singerId) : null;
    const regionInfo = DATA.regions[song.region];

    const headHtml = `
      <div class="vinyl-disc" style="--disc-color:${escapeHtml(song.labelColor)}; width:58px; height:58px;"></div>
      <div>
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:2px;">
          <span class="song-year">${song.year}年</span>
          <span class="mini-tag">${escapeHtml(song.themeLabel)}</span>
        </div>
        <h3 id="modal-title" style="font-size:1.36rem;">『${escapeHtml(song.title)}』</h3>
        <div style="font-size:0.86rem; color:var(--ink-secondary); font-weight:600;">歌：${escapeHtml(song.singerName)}</div>
      </div>
    `;

    const bodyHtml = `
      <div class="modal-meta-grid">
        <div class="modal-meta-item">
          <span class="modal-meta-label">作詞</span>
          <span class="modal-meta-val">${escapeHtml(song.lyricist)}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">作曲</span>
          <span class="modal-meta-val">${escapeHtml(song.composer)}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">舞台・ご当地</span>
          <span class="modal-meta-val">${escapeHtml(song.regionLabel)}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">音階・曲調</span>
          <span class="modal-meta-val">${escapeHtml(song.scale)}</span>
        </div>
      </div>

      <h4 class="modal-section-title">受賞・歴史的記録</h4>
      <p style="font-size:0.92rem; color:var(--gold); font-weight:600;">${escapeHtml(song.award)}</p>

      <h4 class="modal-section-title">楽曲の背景と聴きどころ</h4>
      <p style="font-size:0.95rem; color:var(--ink-secondary); line-height:1.8;">${escapeHtml(song.note)}</p>

      ${
        regionInfo
          ? `<p style="font-size:0.82rem; color:var(--ink-muted); margin-top:10px;">地方区分：${escapeHtml(regionInfo.name)}（${escapeHtml(regionInfo.desc)}）</p>`
          : ""
      }

      <div class="modal-actions">
        <a
          href="${youtubeSearchUrl(song.singerName + " " + song.title)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-sm"
        >
          YouTubeで公式音源を検索 ↗
        </a>
        ${
          singerObj
            ? `<button type="button" class="btn btn-secondary btn-sm" data-open-singer="${escapeHtml(singerObj.id)}">${escapeHtml(singerObj.name)}のプロフィールを見る</button>`
            : ""
        }
        <button type="button" class="btn btn-ghost btn-sm" id="modal-close-bottom">閉じる</button>
      </div>
    `;

    openModal(headHtml, bodyHtml);
    bindModalInnerActions();
  }

  function bindModalInnerActions() {
    if (!modalBody) return;
    modalBody.querySelectorAll("[data-open-song]").forEach((btn) => {
      btn.addEventListener("click", () => openSongModal(btn.dataset.openSong));
    });
    modalBody.querySelectorAll("[data-open-singer]").forEach((btn) => {
      btn.addEventListener("click", () => openSingerModal(btn.dataset.openSinger));
    });
    const closeBottom = document.getElementById("modal-close-bottom");
    if (closeBottom) closeBottom.addEventListener("click", closeModal);
  }

  function initModalEvents() {
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Section 1: History Timeline
     ------------------------------------------------------------------------ */
  function initHistorySection() {
    const tabsEl = document.getElementById("era-tabs");
    const panelEl = document.getElementById("era-detail-panel");
    if (!tabsEl || !panelEl) return;

    let currentIdx = 0;

    function renderEra() {
      const era = DATA.eras[currentIdx];

      tabsEl.innerHTML = DATA.eras
        .map(
          (item, i) => `
          <button
            type="button"
            role="tab"
            class="era-tab ${i === currentIdx ? "is-active" : ""}"
            id="era-tab-${escapeHtml(item.id)}"
            aria-selected="${i === currentIdx}"
            data-era-idx="${i}"
          >
            <span class="era-tab-period">${escapeHtml(item.period)}</span>
            <span class="era-tab-name">${escapeHtml(item.name)}</span>
          </button>
        `
        )
        .join("");

      tabsEl.querySelectorAll("[data-era-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentIdx = Number(btn.dataset.eraIdx);
          renderEra();
        });
      });

      const milestonesHtml = era.milestones
        .map(
          (m) => `
          <div class="milestone-item">
            <div class="milestone-year">${escapeHtml(m.year)}</div>
            <h4 class="milestone-title">${escapeHtml(m.title)}</h4>
            <p class="milestone-desc">${escapeHtml(m.desc)}</p>
          </div>
        `
        )
        .join("");

      const singersHtml = era.featuredSingers
        .map((id) => singerMap.get(id))
        .filter(Boolean)
        .slice(0, 10)
        .map(
          (s) =>
            `<button type="button" class="era-jump-chip" data-era-singer="${escapeHtml(s.id)}">${escapeHtml(s.name)}</button>`
        )
        .join("");

      const songsHtml = era.featuredSongs
        .map((id) => songMap.get(id))
        .filter(Boolean)
        .slice(0, 10)
        .map(
          (song) =>
            `<button type="button" class="era-jump-chip" data-era-song="${escapeHtml(song.id)}">『${escapeHtml(song.title)}』</button>`
        )
        .join("");

      panelEl.innerHTML = `
        <div class="era-detail-top">
          <div>
            <span class="era-period-tag">第${era.order}章 · ${escapeHtml(era.period)}</span>
            <h3 class="era-detail-title">${escapeHtml(era.name)}</h3>
            <p class="era-detail-subtitle">${escapeHtml(era.subtitle)}</p>
          </div>
          <div class="era-media-box">
            <span class="era-media-label">当時の主な音楽メディア</span>
            <span>${escapeHtml(era.media)}</span>
          </div>
        </div>

        <p class="era-summary">${escapeHtml(era.summary)}</p>

        <div class="era-keywords">
          ${era.keywords.map((k) => `<span class="keyword-chip"># ${escapeHtml(k)}</span>`).join("")}
        </div>

        <div class="era-milestones">${milestonesHtml}</div>

        <div class="era-linked-row">
          <div>
            <span class="era-linked-label">この時代を彩った主な歌手（クリックでプロフィール）</span>
            <div class="era-chip-list">
              ${singersHtml || '<span style="font-size:0.82rem; color:var(--ink-muted);">明治期は街頭の演歌師（川上音二郎・添田唖蝉坊ら）が活躍</span>'}
            </div>
          </div>
          <div>
            <span class="era-linked-label">この時代の代表名曲（クリックで曲詳細）</span>
            <div class="era-chip-list">${songsHtml}</div>
          </div>
        </div>

        <div class="era-nav-footer">
          <button type="button" class="btn btn-ghost btn-sm" id="era-prev-btn" ${currentIdx === 0 ? "disabled" : ""}>← 前の時代へ</button>
          <span class="tabular" style="font-size:0.82rem; color:var(--ink-muted);">${currentIdx + 1} / ${DATA.eras.length}</span>
          <button type="button" class="btn btn-ghost btn-sm" id="era-next-btn" ${currentIdx === DATA.eras.length - 1 ? "disabled" : ""}>次の時代へ →</button>
        </div>
      `;

      panelEl.querySelectorAll("[data-era-singer]").forEach((btn) => {
        btn.addEventListener("click", () => openSingerModal(btn.dataset.eraSinger));
      });
      panelEl.querySelectorAll("[data-era-song]").forEach((btn) => {
        btn.addEventListener("click", () => openSongModal(btn.dataset.eraSong));
      });
      const prevBtn = document.getElementById("era-prev-btn");
      const nextBtn = document.getElementById("era-next-btn");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (currentIdx > 0) {
            currentIdx -= 1;
            renderEra();
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          if (currentIdx < DATA.eras.length - 1) {
            currentIdx += 1;
            renderEra();
          }
        });
      }
    }

    renderEra();
  }

  /* ------------------------------------------------------------------------
     Section 2: Famous Enka Singers Directory
     ------------------------------------------------------------------------ */
  function initSingersSection() {
    const gridEl = document.getElementById("singers-grid");
    const countEl = document.getElementById("singers-result-count");
    const searchInput = document.getElementById("singer-search-input");
    const genderSelect = document.getElementById("singer-gender-select");
    const sortSelect = document.getElementById("singer-sort-select");
    const resetBtn = document.getElementById("singer-filter-reset");
    const eraBtns = document.querySelectorAll("[data-singer-era]");
    const styleBtns = document.querySelectorAll("[data-singer-style]");

    if (!gridEl) return;

    const state = {
      query: "",
      era: "all",
      style: "all",
      gender: "all",
      sort: "debut-asc"
    };

    function renderSingers() {
      const q = state.query.trim().toLowerCase();
      let list = DATA.singers.filter((s) => {
        if (state.era !== "all" && s.era !== state.era) return false;
        if (state.style !== "all" && s.style !== state.style) return false;
        if (state.gender !== "all" && s.gender !== state.gender) return false;
        if (q) {
          const songTitles = s.songIds
            .map((id) => songMap.get(id))
            .filter(Boolean)
            .map((song) => song.title)
            .join(" ");
          const haystack = `${s.name} ${s.kana} ${s.romaji} ${s.prefecture} ${s.epithet} ${s.styleLabel} ${s.bio} ${songTitles}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });

      list = list.slice().sort((a, b) => {
        if (state.sort === "debut-desc") return b.debutYear - a.debutYear;
        if (state.sort === "kana") return a.kana.localeCompare(b.kana, "ja");
        return a.debutYear - b.debutYear;
      });

      if (countEl) {
        countEl.innerHTML = `表示中：<strong>${list.length}</strong> / ${DATA.singers.length}名`;
      }

      if (!list.length) {
        gridEl.innerHTML = `
          <div class="empty-state">
            条件に一致する演歌歌手が見つかりませんでした。検索語やフィルター条件を緩和してください。
          </div>
        `;
        return;
      }

      gridEl.innerHTML = list
        .map((s) => {
          const repSongs = s.songIds
            .map((id) => songMap.get(id))
            .filter(Boolean)
            .map((song) => `『${escapeHtml(song.title)}』`)
            .join(" ");

          return `
            <button
              type="button"
              class="singer-card"
              style="--card-accent:${escapeHtml(s.accent)};"
              data-singer-id="${escapeHtml(s.id)}"
            >
              <div class="singer-card-head">
                <div class="singer-hanko" aria-hidden="true">${escapeHtml(s.seal)}</div>
                <div>
                  <h3 class="singer-name">${escapeHtml(s.name)}</h3>
                  <div class="singer-kana">${escapeHtml(s.kana)} · ${escapeHtml(s.prefecture)}</div>
                </div>
              </div>

              <div class="singer-epithet">${escapeHtml(s.epithet)}</div>

              <div class="singer-tags">
                <span class="mini-tag">${escapeHtml(s.eraLabel)}</span>
                <span class="mini-tag">${escapeHtml(s.styleLabel)}</span>
              </div>

              <div class="singer-card-songs">
                代表曲：<strong>${repSongs}</strong>
              </div>

              <div class="singer-card-foot">
                <span class="tabular">${s.debutYear}年デビュー · ${escapeHtml(s.birthDeath)}</span>
                <span class="singer-more-cue">詳細 →</span>
              </div>
            </button>
          `;
        })
        .join("");

      gridEl.querySelectorAll("[data-singer-id]").forEach((card) => {
        card.addEventListener("click", () => openSingerModal(card.dataset.singerId));
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        renderSingers();
      });
    }
    if (genderSelect) {
      genderSelect.addEventListener("change", () => {
        state.gender = genderSelect.value;
        renderSingers();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderSingers();
      });
    }

    eraBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.era = btn.dataset.singerEra;
        eraBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSingers();
      });
    });

    styleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.style = btn.dataset.singerStyle;
        styleBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSingers();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.query = "";
        state.era = "all";
        state.style = "all";
        state.gender = "all";
        state.sort = "debut-asc";
        if (searchInput) searchInput.value = "";
        if (genderSelect) genderSelect.value = "all";
        if (sortSelect) sortSelect.value = "debut-asc";
        eraBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.singerEra === "all"));
        styleBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.singerStyle === "all"));
        renderSingers();
      });
    }

    renderSingers();
  }

  /* ------------------------------------------------------------------------
     Section 3: Classic Enka Songs Archive, Regional Map & Creators
     ------------------------------------------------------------------------ */
  function initSongsSection() {
    const gridEl = document.getElementById("songs-grid");
    const countEl = document.getElementById("songs-result-count");
    const searchInput = document.getElementById("song-search-input");
    const regionSelect = document.getElementById("song-region-select");
    const sortSelect = document.getElementById("song-sort-select");
    const resetBtn = document.getElementById("song-filter-reset");
    const decadeBtns = document.querySelectorAll("[data-song-decade]");
    const themeBtns = document.querySelectorAll("[data-song-theme]");
    const listViewBtn = document.getElementById("songs-view-list-btn");
    const mapViewBtn = document.getElementById("songs-view-map-btn");
    const mapPanel = document.getElementById("region-map-panel");
    const tileGrid = document.getElementById("region-tile-grid");
    const ledgerMapJump = document.getElementById("ledger-map-jump");

    if (!gridEl) return;

    const state = {
      query: "",
      decade: "all",
      theme: "all",
      region: "all",
      sort: "year-asc"
    };

    // Count songs per region
    const regionCounts = {};
    DATA.songs.forEach((song) => {
      regionCounts[song.region] = (regionCounts[song.region] || 0) + 1;
    });

    function syncMapHighlights() {
      document.querySelectorAll("[data-map-region]").forEach((shape) => {
        shape.classList.toggle("is-selected", shape.dataset.mapRegion === state.region);
      });
      document.querySelectorAll("[data-map-label]").forEach((lbl) => {
        lbl.classList.toggle("is-selected", lbl.dataset.mapLabel === state.region);
      });
      if (tileGrid) {
        tileGrid.querySelectorAll("[data-tile-region]").forEach((tile) => {
          tile.classList.toggle("is-selected", tile.dataset.tileRegion === state.region);
        });
      }
      if (regionSelect) regionSelect.value = state.region;
    }

    function setRegion(regionKey) {
      state.region = state.region === regionKey ? "all" : regionKey;
      syncMapHighlights();
      renderSongs();
    }

    if (tileGrid) {
      tileGrid.innerHTML = Object.entries(DATA.regions)
        .map(
          ([key, meta]) => `
          <button type="button" class="region-tile" data-tile-region="${escapeHtml(key)}">
            <div class="region-tile-head">
              <span class="region-tile-name">${escapeHtml(meta.name)}</span>
              <span class="region-tile-count">${regionCounts[key] || 0}曲</span>
            </div>
            <div class="region-tile-desc">${escapeHtml(meta.desc)}</div>
          </button>
        `
        )
        .join("");

      tileGrid.querySelectorAll("[data-tile-region]").forEach((tile) => {
        tile.addEventListener("click", () => setRegion(tile.dataset.tileRegion));
      });
    }

    document.querySelectorAll("[data-map-region]").forEach((shape) => {
      shape.addEventListener("click", () => setRegion(shape.dataset.mapRegion));
    });

    function setMapMode(openMap) {
      if (!mapPanel || !listViewBtn || !mapViewBtn) return;
      mapPanel.hidden = !openMap;
      listViewBtn.classList.toggle("is-active", !openMap);
      mapViewBtn.classList.toggle("is-active", openMap);
    }

    if (listViewBtn) listViewBtn.addEventListener("click", () => setMapMode(false));
    if (mapViewBtn) mapViewBtn.addEventListener("click", () => setMapMode(true));
    if (ledgerMapJump) {
      ledgerMapJump.addEventListener("click", () => setMapMode(true));
    }

    function renderSongs() {
      const q = state.query.trim().toLowerCase();
      let list = DATA.songs.filter((song) => {
        if (state.decade !== "all" && song.decade !== state.decade) return false;
        if (state.theme !== "all" && song.theme !== state.theme) return false;
        if (state.region !== "all" && song.region !== state.region) return false;
        if (q) {
          const hay = `${song.title} ${song.singerName} ${song.lyricist} ${song.composer} ${song.regionLabel} ${song.themeLabel} ${song.award} ${song.note}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      list = list.slice().sort((a, b) => {
        if (state.sort === "year-desc") return b.year - a.year;
        if (state.sort === "title") return a.title.localeCompare(b.title, "ja");
        return a.year - b.year;
      });

      if (countEl) {
        const regLabel = state.region !== "all" && DATA.regions[state.region] ? `（舞台：${DATA.regions[state.region].name}）` : "";
        countEl.innerHTML = `表示中：<strong>${list.length}</strong> / ${DATA.songs.length}曲${escapeHtml(regLabel)}`;
      }

      if (!list.length) {
        gridEl.innerHTML = `
          <div class="empty-state">
            条件に一致する演歌名曲が見つかりませんでした。検索条件をリセットしてお試しください。
          </div>
        `;
        return;
      }

      gridEl.innerHTML = list
        .map(
          (song) => `
          <button type="button" class="song-card" data-song-id="${escapeHtml(song.id)}">
            <div class="vinyl-disc" style="--disc-color:${escapeHtml(song.labelColor)};" aria-hidden="true"></div>
            <div class="song-body">
              <div class="song-year-row">
                <span class="song-year">${song.year}年</span>
                <span class="song-region-pill">${escapeHtml(song.regionLabel)}</span>
              </div>
              <h3 class="song-title">『${escapeHtml(song.title)}』</h3>
              <div class="song-singer">${escapeHtml(song.singerName)}</div>
              <div class="song-credits">作詞：${escapeHtml(song.lyricist)} ／ 作曲：${escapeHtml(song.composer)}</div>
              <div class="song-award-line">${escapeHtml(song.award)}</div>
            </div>
          </button>
        `
        )
        .join("");

      gridEl.querySelectorAll("[data-song-id]").forEach((card) => {
        card.addEventListener("click", () => openSongModal(card.dataset.songId));
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        renderSongs();
      });
    }
    if (regionSelect) {
      regionSelect.addEventListener("change", () => {
        state.region = regionSelect.value;
        syncMapHighlights();
        renderSongs();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderSongs();
      });
    }

    decadeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.decade = btn.dataset.songDecade;
        decadeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSongs();
      });
    });

    themeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.theme = btn.dataset.songTheme;
        themeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderSongs();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.query = "";
        state.decade = "all";
        state.theme = "all";
        state.region = "all";
        state.sort = "year-asc";
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "year-asc";
        decadeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.songDecade === "all"));
        themeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.songTheme === "all"));
        syncMapHighlights();
        renderSongs();
      });
    }

    renderSongs();

    // Render Master Creators
    const creatorsEl = document.getElementById("creators-grid");
    if (creatorsEl) {
      creatorsEl.innerHTML = DATA.creators
        .map(
          (c) => `
          <article class="creator-card">
            <div class="creator-head">
              <h4 class="creator-name">${escapeHtml(c.name)}</h4>
              <span class="creator-role">${escapeHtml(c.role)}</span>
            </div>
            <div class="creator-years">${escapeHtml(c.years)}</div>
            <div class="creator-works">${escapeHtml(c.works)}</div>
            <p class="creator-desc">${escapeHtml(c.desc)}</p>
          </article>
        `
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Section 4: Glossary Rendering
     ------------------------------------------------------------------------ */
  function initGlossary() {
    const el = document.getElementById("glossary-grid");
    if (!el) return;
    el.innerHTML = DATA.glossary
      .map(
        (g) => `
        <article class="glossary-card">
          <h4 class="glossary-term">${escapeHtml(g.term)}</h4>
          <span class="glossary-kana">${escapeHtml(g.kana)}</span>
          <p class="glossary-desc">${escapeHtml(g.desc)}</p>
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Section 5: Enka Knowledge Quiz (10 random questions out of 15)
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const box = document.getElementById("quiz-container");
    if (!box) return;

    let questions = [];
    let idx = 0;
    let score = 0;
    let answered = false;

    function startQuiz() {
      const pool = DATA.quiz.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      questions = pool.slice(0, 10);
      idx = 0;
      score = 0;
      answered = false;
      renderQuestion();
    }

    function getRank(s) {
      if (s === 10) return { title: "演歌大師匠（皆伝）", msg: "明治から令和まで演歌の魂を知り尽くした完璧な見識です！" };
      if (s >= 8) return { title: "演歌大御所", msg: "歴史・名歌手・音楽理論まで深い教養をお持ちです。" };
      if (s >= 6) return { title: "名曲通（真打）", msg: "名曲と歌手の繋がりをしっかり押さえています。" };
      if (s >= 4) return { title: "流しの一人前", msg: "定番の名曲はバッチリ。年表や音階ラボも巡ってみましょう。" };
      return { title: "演歌見習い", msg: "ここから演歌の奥深い世界へ！名曲アーカイブをぜひ探索してください。" };
    }

    function renderQuestion() {
      if (idx >= questions.length) {
        const rank = getRank(score);
        box.innerHTML = `
          <div class="quiz-result">
            <div class="quiz-rank-badge">${escapeHtml(rank.title)}</div>
            <div class="quiz-score-num tabular">${score} / ${questions.length} 問正解</div>
            <p style="color:var(--ink-secondary); max-width:46ch; margin:0 auto 22px;">${escapeHtml(rank.msg)}</p>
            <button type="button" class="btn btn-primary" id="quiz-retry-btn">別の問題でもう一度挑戦する</button>
          </div>
        `;
        const retry = document.getElementById("quiz-retry-btn");
        if (retry) retry.addEventListener("click", startQuiz);
        return;
      }

      const item = questions[idx];
      const pct = Math.round((idx / questions.length) * 100);

      box.innerHTML = `
        <div class="quiz-progress-row">
          <span class="tabular">第 ${idx + 1} 問 / 全 ${questions.length} 問</span>
          <span class="tabular">現在の正解数：${score}</span>
        </div>
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${pct}%"></div>
        </div>
        <h3 class="quiz-question">${escapeHtml(item.q)}</h3>
        <div class="quiz-options" id="quiz-options">
          ${item.options
            .map(
              (opt, oIdx) => `
              <button type="button" class="quiz-option-btn" data-opt-idx="${oIdx}">
                <span class="tabular" style="margin-right:8px; color:var(--accent); font-weight:700;">${String.fromCharCode(65 + oIdx)}.</span>
                ${escapeHtml(opt)}
              </button>
            `
            )
            .join("")}
        </div>
        <div id="quiz-feedback"></div>
      `;

      box.querySelectorAll("[data-opt-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.optIdx);
          const isCorrect = chosen === item.answer;
          if (isCorrect) score += 1;

          box.querySelectorAll("[data-opt-idx]").forEach((b) => {
            const bIdx = Number(b.dataset.optIdx);
            b.disabled = true;
            if (bIdx === item.answer) b.classList.add("is-correct");
            else if (bIdx === chosen && !isCorrect) b.classList.add("is-wrong");
          });

          const fb = document.getElementById("quiz-feedback");
          if (fb) {
            fb.innerHTML = `
              <div class="quiz-explanation">
                <strong style="color:${isCorrect ? "var(--pine)" : "var(--accent)"};">
                  ${isCorrect ? "正解！" : "惜しい！正解は " + String.fromCharCode(65 + item.answer) + " です。"}
                </strong>
                <div style="margin-top:4px;">${escapeHtml(item.explanation)}</div>
              </div>
              <div style="display:flex; justify-content:flex-end;">
                <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
                  ${idx + 1 < questions.length ? "次の問題へ →" : "結果と称号を見る"}
                </button>
              </div>
            `;
            const nextBtn = document.getElementById("quiz-next-btn");
            if (nextBtn) {
              nextBtn.addEventListener("click", () => {
                idx += 1;
                answered = false;
                renderQuestion();
              });
            }
          }
        });
      });
    }

    startQuiz();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndNav();
    initModalEvents();
    initHistorySection();
    initSingersSection();
    initSongsSection();
    initGlossary();
    initQuiz();

    if (typeof window.initEnkaLab === "function") {
      window.initEnkaLab();
    }
    if (typeof window.initEnkaVisitorCounter === "function") {
      window.initEnkaVisitorCounter();
    }
  });
})();
