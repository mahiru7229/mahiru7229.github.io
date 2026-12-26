/**
 * The MCW '27: MC Championship - Standalone Bilingual Gameplay Wiki Engine
 * Loads ./manifest.json and ./docs/{en|vi}/, supports EN default + ?lang=vi, Lightbox, video, and Mermaid.
 */

class McwMccWiki {
  constructor() {
    this.manifestPath = './manifest.json';
    this.defaultLang = 'en';
    this.supportedLangs = ['en', 'vi'];
    this.schemeKey = 'mahiru_mcwmcc_scheme';
    this.fontSizeKey = 'mahiru_mcwmcc_font_size';

    this.manifestData = null;
    this.lang = this.resolveRequestedLang();
    this.categories = [];
    this.allDocs = [];
    this.currentView = 'home';
    this.homeFilter = 'all';
    this.homeSearchQuery = '';
    this.activeDocPath = null;
    this.searchQuery = '';
    this.collapsed = new Set();
    this.cache = new Map();
    this.fontSize = 16;

    this.legacyAliases = {
      '01-tong-quan/gioi-thieu.md': '01-overview/overview.md',
      '01-tong-quan/doi-thi-dau.md': '01-overview/teams-and-roles.md',
      '01-tong-quan/decision-dome.md': '01-overview/decision-dome.md',
      '01-tong-quan/he-so-xu-va-luat-thi-dau.md': '01-overview/scoring-and-rules.md',
      '01-tong-quan/ban-quyen-va-ghi-nhan.md': '01-overview/credits-and-legal.md'
    };

    this.i18n = {
      en: {
        homeDocTitle: "The MCW '27: MC Championship - Wiki Home",
        brandTitle: "Back to The MCW '27 home",
        navAria: 'Minigame groups',
        navHome: 'Home',
        navOverview: 'Overview',
        langSwitchAria: 'Language switcher',
        themeToggleAria: 'Toggle light or dark mode',
        portfolioTitle: 'Back to mahiru7229 portfolio',
        heroLead: 'Gameplay reference wiki for the 8-game tournament and Dodgebolt Finale on Minecraft 26.4.1. Look up rules, gear, mechanics, coin multipliers, and notes for all 13 minigames.',
        heroBtnStart: 'Start reading Wiki',
        heroBtnRules: 'Coin multipliers and rules',
        heroBtnFinale: 'View Dodgebolt',
        homeSearchPlaceholder: 'Search minigames, teams, mechanics...',
        homeSearchAria: "Quick search on The MCW '27 home",
        specTitle: 'Tournament Specs',
        specVersionLabel: 'Version',
        specVersionVal: 'Minecraft 26.4.1 (Vanilla)',
        specHudLabel: 'HUD Mod',
        specHudVal: 'mcc_hud v2.1.4 (Fabric, optional)',
        specFormatLabel: 'Standard Format',
        specFormatVal: '8 minigames + Dodgebolt Finale',
        specPoolLabel: 'Game Pool',
        specPoolVal: '13 minigames (4 groups)',
        specTeamsLabel: 'Teams',
        specTeamsVal: '10 teams (up to 4 Players/team)',
        specVoteLabel: 'Game Selection',
        specVoteVal: 'Decision Dome (30s)',
        teamsTitle: '10 Competing Teams',
        teamsLink: 'View roles & details',
        overviewSectionTitle: 'Core Documentation',
        overviewSectionSub: 'Tournament flow, teams and roles, Decision Dome, and coin multipliers.',
        gamesSectionTitle: '13 Minigames',
        filterAria: 'Filter minigames by group',
        filterAll: 'All',
        sidebarTitle: 'Directory',
        sidebarAria: 'Wiki directory',
        closeTreeAria: 'Close directory',
        sidebarSearchPlaceholder: 'Search minigames, rules...',
        sidebarSearchAria: "Search The MCW '27 Wiki",
        treeAria: 'Page list',
        sidebarFoot: 'Gameplay Reference',
        mobileToc: 'Contents',
        crumbAria: 'Breadcrumb',
        toggleSidebarTitle: 'Toggle directory',
        inDocPlaceholder: 'Find in page...',
        inDocAria: 'Find in current page',
        fontSmallerTitle: 'Decrease font size',
        fontLargerTitle: 'Increase font size',
        copyRawTitle: 'Copy Markdown source',
        copyRawLabel: 'Copy Markdown',
        copiedLabel: 'Copied',
        copyBtn: 'Copy',
        printTitle: 'Print page',
        printLabel: 'Print',
        toggleTocTitle: 'Toggle table of contents',
        loading: 'Loading content...',
        prevNextAria: 'Previous and next page',
        prevDir: 'Previous',
        nextDir: 'Next',
        tocTitle: 'On this page',
        closeTocAria: 'Close table of contents',
        tocEmpty: 'No subsections on this page.',
        footerAria: 'Copyright and disclaimer',
        footerDisclaimer: "The MCW '27: MC Championship is a non-commercial fan-made community event inspired by Noxcrew's MC Championship and is not affiliated with or endorsed by Noxcrew.",
        footerOverviewLink: 'Event overview',
        footerCreditsLink: 'Credits & Legal',
        lightboxAria: 'Image preview',
        lightboxCloseAria: 'Close preview',
        pagesUnit: 'pages',
        readMinUnit: 'min read',
        wordsUnit: 'words',
        resultsUnit: 'results',
        noTreeResults: q => `No pages found for "${q}".`,
        noHomeResults: q => `No matching minigames${q ? ` for "${q}"` : ''}.`,
        loadError: (p, msg) => `Could not load ${p} (${msg}).`,
        mermaidError: msg => `Could not render Mermaid diagram: ${msg}`,
        alerts: {
          NOTE: 'Note',
          TIP: 'Tip',
          IMPORTANT: 'Important',
          WARNING: 'Warning',
          CAUTION: 'Caution'
        },
        gameFormats: {
          '02-pvp/battle-box.md': '3-9 rounds',
          '02-pvp/sky-battle.md': '3 rounds, 120-210s',
          '02-pvp/survival-games.md': '1 match, 360s',
          '02-pvp/meltdown.md': '3 rounds, 180s',
          '03-team/sands-of-time.md': '1 match, max 600s',
          '03-team/grid-runners.md': '6 rooms, 300s',
          '04-movement/ace-race.md': '3 laps, 300s',
          '04-movement/tgttosawaf.md': '6 rounds, 9 maps',
          '04-movement/hole-in-the-wall.md': '3 rounds, 160s',
          '04-movement/parkour-tag.md': 'Max 9 rounds',
          '04-movement/parkour-warrior.md': '15 stages + 3 Bonus',
          '04-movement/rocket-spleef-rush.md': '3 rounds, 150s',
          '05-finale/dodgebolt.md': 'BO5 Finale'
        }
      },
      vi: {
        homeDocTitle: "The MCW '27: MC Championship - Trang chủ Wiki",
        brandTitle: "Về trang chủ The MCW '27",
        navAria: 'Nhóm minigame',
        navHome: 'Trang chủ',
        navOverview: 'Tổng quan',
        langSwitchAria: 'Chuyển ngôn ngữ',
        themeToggleAria: 'Chuyển giao diện sáng hoặc tối',
        portfolioTitle: 'Quay về trang cá nhân mahiru7229',
        heroLead: 'Bách khoa tham chiếu gameplay cho giải đấu 8 minigame cùng trận chung kết Dodgebolt trên Minecraft 26.4.1. Tra cứu luật chơi, trang bị, cơ chế, hệ số xu và lưu ý cho cả 13 minigame.',
        heroBtnStart: 'Bắt đầu đọc Wiki',
        heroBtnRules: 'Hệ số xu và luật thi đấu',
        heroBtnFinale: 'Xem trận Dodgebolt',
        homeSearchPlaceholder: 'Tìm minigame, đội, cơ chế...',
        homeSearchAria: "Tìm nhanh trên trang chủ The MCW '27",
        specTitle: 'Thông số giải đấu',
        specVersionLabel: 'Phiên bản',
        specVersionVal: 'Minecraft 26.4.1 (Vanilla)',
        specHudLabel: 'Mod giao diện',
        specHudVal: 'mcc_hud v2.1.4 (Fabric, tùy chọn)',
        specFormatLabel: 'Thể thức chuẩn',
        specFormatVal: '8 minigame + Dodgebolt Finale',
        specPoolLabel: 'Kho minigame',
        specPoolVal: '13 minigame (4 nhóm)',
        specTeamsLabel: 'Đội thi đấu',
        specTeamsVal: '10 đội (tối đa 4 Player/đội)',
        specVoteLabel: 'Chọn game',
        specVoteVal: 'Decision Dome (30s)',
        teamsTitle: '10 Đội thi đấu',
        teamsLink: 'Xem vai trò & chi tiết',
        overviewSectionTitle: 'Tài liệu nền tảng',
        overviewSectionSub: 'Luồng giải đấu, đội thi đấu và vai trò, Decision Dome và hệ số xu.',
        gamesSectionTitle: 'Danh mục 13 Minigame',
        filterAria: 'Lọc minigame theo nhóm',
        filterAll: 'Tất cả',
        sidebarTitle: 'Danh mục',
        sidebarAria: 'Danh mục trang Wiki',
        closeTreeAria: 'Đóng danh mục',
        sidebarSearchPlaceholder: 'Tìm minigame, luật chơi...',
        sidebarSearchAria: "Tìm kiếm trong The MCW '27 Wiki",
        treeAria: 'Danh sách bài viết',
        sidebarFoot: 'Tham chiếu Gameplay',
        mobileToc: 'Mục lục',
        crumbAria: 'Đường dẫn trang',
        toggleSidebarTitle: 'Ẩn hoặc hiện danh mục',
        inDocPlaceholder: 'Tìm trong bài...',
        inDocAria: 'Tìm trong trang hiện tại',
        fontSmallerTitle: 'Giảm cỡ chữ',
        fontLargerTitle: 'Tăng cỡ chữ',
        copyRawTitle: 'Sao chép mã nguồn Markdown',
        copyRawLabel: 'Sao chép Markdown',
        copiedLabel: 'Đã sao chép',
        copyBtn: 'Sao chép',
        printTitle: 'In trang',
        printLabel: 'In trang',
        toggleTocTitle: 'Ẩn hoặc hiện mục lục',
        loading: 'Đang tải nội dung...',
        prevNextAria: 'Điều hướng trang kế tiếp',
        prevDir: 'Trang trước',
        nextDir: 'Trang tiếp theo',
        tocTitle: 'Trên trang này',
        closeTocAria: 'Đóng mục lục',
        tocEmpty: 'Trang không có mục phụ.',
        footerAria: 'Thông tin bản quyền và miễn trừ trách nhiệm',
        footerDisclaimer: "The MCW '27: MC Championship là sự kiện cộng đồng phi thương mại (fan-made), lấy cảm hứng từ MC Championship của Noxcrew và không có liên kết hay được bảo trợ chính thức bởi Noxcrew.",
        footerOverviewLink: 'Giới thiệu giải đấu',
        footerCreditsLink: 'Bản quyền & Ghi nhận nguồn',
        lightboxAria: 'Xem ảnh phóng to',
        lightboxCloseAria: 'Đóng ảnh',
        pagesUnit: 'trang',
        readMinUnit: 'phút đọc',
        wordsUnit: 'từ',
        resultsUnit: 'kết quả',
        noTreeResults: q => `Không tìm thấy trang cho "${q}".`,
        noHomeResults: q => `Không tìm thấy minigame phù hợp${q ? ` cho "${q}"` : ''}.`,
        loadError: (p, msg) => `Không tải được tệp ${p} (${msg}).`,
        mermaidError: msg => `Không thể vẽ sơ đồ Mermaid: ${msg}`,
        alerts: {
          NOTE: 'Ghi chú',
          TIP: 'Mẹo',
          IMPORTANT: 'Lưu ý quan trọng',
          WARNING: 'Cảnh báo',
          CAUTION: 'Chú ý đặc biệt'
        },
        gameFormats: {
          '02-pvp/battle-box.md': '3-9 vòng',
          '02-pvp/sky-battle.md': '3 vòng, 120-210s',
          '02-pvp/survival-games.md': '1 trận, 360s',
          '02-pvp/meltdown.md': '3 vòng, 180s',
          '03-team/sands-of-time.md': '1 trận, tối đa 600s',
          '03-team/grid-runners.md': '6 phòng, 300s',
          '04-movement/ace-race.md': '3 vòng đua, 300s',
          '04-movement/tgttosawaf.md': '6 chặng, 9 map',
          '04-movement/hole-in-the-wall.md': '3 vòng, 160s',
          '04-movement/parkour-tag.md': 'Tối đa 9 vòng',
          '04-movement/parkour-warrior.md': '15 chặng + 3 Bonus',
          '04-movement/rocket-spleef-rush.md': '3 vòng, 150s',
          '05-finale/dodgebolt.md': 'Chung kết BO5'
        }
      }
    };

    this.teamKeywords = 'red rabbits orange ocelots yellow yaks lime llamas green geckos cyan coyotes aqua axolotls blue bats purple pandas pink parrots';

    this.init();
  }

  t() {
    return this.i18n[this.lang] || this.i18n.en;
  }

  resolveRequestedLang() {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param && param.toLowerCase() === 'vi') return 'vi';
    return 'en';
  }

  resolveLegacyPath(rawPath) {
    if (!rawPath) return null;
    return this.legacyAliases[rawPath] || rawPath;
  }

  resolveRequestedDoc() {
    const searchDoc = new URLSearchParams(window.location.search).get('doc');
    if (searchDoc) return this.resolveLegacyPath(searchDoc);
    const hash = window.location.hash || '';
    if (hash.startsWith('#doc=')) {
      return this.resolveLegacyPath(decodeURIComponent(hash.slice(5)));
    }
    return null;
  }

  buildUrl(docPath = null, lang = this.lang) {
    const url = new URL(window.location.href);
    if (docPath) {
      url.searchParams.set('doc', docPath);
    } else {
      url.searchParams.delete('doc');
    }
    if (lang === 'vi') {
      url.searchParams.set('lang', 'vi');
    } else {
      url.searchParams.delete('lang');
    }
    url.hash = '';
    return url;
  }

  getDocsBasePath() {
    const info = this.manifestData?.languages?.[this.lang];
    const base = info?.basePath || `./docs/${this.lang}`;
    return base.endsWith('/') ? base : `${base}/`;
  }

  async init() {
    this.syncThemeUI(document.documentElement.getAttribute('data-color-scheme') || 'dark');
    this.loadFontSize();
    this.configureMermaid();
    await this.loadManifest();
    this.applyLanguageState();
    this.bindEvents();
    this.renderTree();
    this.renderHome();

    const homeView = document.getElementById('mcc-home-view');
    if (homeView) this.applyTeamSwatches(homeView);

    const requested = this.resolveRequestedDoc();
    if (requested && this.allDocs.some(d => d.path === requested)) {
      await this.loadDoc(requested, false);
    } else {
      this.showHome(false);
    }
  }

  syncThemeUI(scheme) {
    const normalized = scheme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color-scheme', normalized);
    const icon = document.getElementById('theme-toggle-icon');
    if (icon) {
      icon.className = normalized === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', normalized === 'dark' ? '#11151B' : '#F4F6F8');
    }
  }

  toggleTheme() {
    const root = document.documentElement;
    const current = root.getAttribute('data-color-scheme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-switching');
    this.syncThemeUI(next);
    void root.offsetWidth;
    requestAnimationFrame(() => root.classList.remove('theme-switching'));
    try { localStorage.setItem(this.schemeKey, next); } catch (e) {}
    this.refreshMermaidTheme();
  }

  loadFontSize() {
    try {
      const saved = parseInt(localStorage.getItem(this.fontSizeKey), 10);
      if (!Number.isNaN(saved) && saved >= 13 && saved <= 22) {
        this.fontSize = saved;
      }
    } catch (e) {}
    this.applyFontSize();
  }

  applyFontSize() {
    const body = document.getElementById('mcc-content');
    if (body) body.style.fontSize = `${this.fontSize}px`;
  }

  configureMermaid() {
    if (!window.mermaid) return;
    const isLight = document.documentElement.getAttribute('data-color-scheme') === 'light';
    mermaid.initialize({
      startOnLoad: false,
      theme: isLight ? 'neutral' : 'dark',
      securityLevel: 'loose',
      flowchart: { useMaxWidth: false }
    });
  }

  async loadManifest() {
    let data = null;
    try {
      const res = await fetch(this.manifestPath);
      if (res.ok) data = await res.json();
    } catch (e) {
      console.warn('Could not fetch ./manifest.json:', e);
    }
    this.manifestData = data || { defaultLang: 'en', languages: {} };
    this.syncManifestLanguage();
  }

  syncManifestLanguage() {
    const langs = this.manifestData?.languages || {};
    const entry = langs[this.lang] || langs[this.manifestData?.defaultLang || 'en'] || langs.en || langs.vi;
    this.categories = entry?.categories || [];
    this.allDocs = [];
    this.categories.forEach(cat => {
      const grp = cat.group || 'overview';
      (cat.items || []).forEach(item => {
        this.allDocs.push({
          ...item,
          categoryId: cat.id,
          categoryName: cat.name,
          group: grp
        });
      });
    });
  }

  applyLanguageState() {
    const dict = this.t();
    document.documentElement.setAttribute('lang', this.lang);

    document.querySelectorAll('.lang-btn[data-set-lang]').forEach(btn => {
      const isActive = btn.dataset.setLang === this.lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (typeof dict[key] === 'string') {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (typeof dict[key] === 'string') {
        el.setAttribute('title', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (typeof dict[key] === 'string') {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    const docCount = document.getElementById('mcc-doc-count');
    if (docCount) docCount.textContent = `${this.allDocs.length} ${dict.pagesUnit}`;
    const mobileCount = document.getElementById('mcc-mobile-count');
    if (mobileCount) mobileCount.textContent = String(this.allDocs.length);
  }

  async setLanguage(nextLang, pushState = true) {
    const normalized = this.supportedLangs.includes(nextLang) ? nextLang : this.defaultLang;
    if (normalized === this.lang && !pushState) return;
    if (normalized === this.lang) return;

    this.lang = normalized;
    this.syncManifestLanguage();
    this.applyLanguageState();
    this.renderTree();
    this.renderHome();

    const targetDoc = this.currentView === 'wiki' ? this.activeDocPath : null;
    if (pushState) {
      const url = this.buildUrl(targetDoc, this.lang);
      window.history.pushState({ view: targetDoc ? 'wiki' : 'home', doc: targetDoc, lang: this.lang }, '', url);
    }

    if (targetDoc && this.allDocs.some(d => d.path === targetDoc)) {
      await this.loadDoc(targetDoc, false);
    } else {
      this.showHome(false);
    }
  }

  renderTree() {
    const container = document.getElementById('mcc-tree');
    if (!container) return;
    const dict = this.t();

    const query = this.searchQuery.toLowerCase().trim();
    let html = '';

    this.categories.forEach(cat => {
      const items = cat.items || [];
      const grp = cat.group || 'overview';
      const filtered = items.filter(item => {
        if (!query) return true;
        return (
          item.title.toLowerCase().includes(query) ||
          item.path.toLowerCase().includes(query) ||
          (item.description || '').toLowerCase().includes(query)
        );
      });

      if (query && filtered.length === 0) return;

      const hasActive = items.some(i => i.path === this.activeDocPath);
      const isCollapsed = query ? false : (this.collapsed.has(cat.id) && !hasActive);
      const chevron = isCollapsed ? 'fa-chevron-right' : 'fa-chevron-down';

      html += `
        <div class="tree-cat" data-cat-id="${this.escapeHtml(cat.id)}">
          <button type="button" class="tree-cat-btn" data-cat-toggle="${this.escapeHtml(cat.id)}" aria-expanded="${!isCollapsed}">
            <span class="tree-cat-left">
              <i class="fa-solid ${chevron} tree-chevron" aria-hidden="true"></i>
              <span class="group-dot" data-group="${this.escapeHtml(grp)}" aria-hidden="true"></span>
              <span>${this.escapeHtml(cat.name)}</span>
            </span>
            <span class="tree-cat-count">${filtered.length}</span>
          </button>
          <div class="tree-items ${isCollapsed ? 'collapsed' : ''}">
            ${filtered.map(item => {
              const active = item.path === this.activeDocPath ? 'active' : '';
              return `
                <button type="button" class="tree-item-btn ${active}" data-doc-path="${this.escapeHtml(item.path)}" data-group="${this.escapeHtml(grp)}">
                  <span class="tree-item-label" title="${this.escapeHtml(item.title)}">${this.escapeHtml(item.title)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    if (!html && query) {
      container.innerHTML = `<div class="empty-search">${this.escapeHtml(dict.noTreeResults(query))}</div>`;
      return;
    }

    container.innerHTML = html;
  }

  updateNavActive(group) {
    document.querySelectorAll('.mcc-nav-btn').forEach(btn => {
      if (btn.dataset.nav === 'home') {
        btn.classList.toggle('active', group === 'home');
      } else {
        btn.classList.toggle('active', btn.dataset.jumpGroup === group);
      }
    });
  }

  showHome(pushState = true) {
    this.closeMobileDrawers();
    this.currentView = 'home';
    this.activeDocPath = null;

    const homeView = document.getElementById('mcc-home-view');
    const wikiView = document.getElementById('mcc-wiki-view');
    if (homeView) homeView.hidden = false;
    if (wikiView) wikiView.hidden = true;

    this.updateNavActive('home');
    document.title = this.t().homeDocTitle;

    if (pushState) {
      const url = this.buildUrl(null, this.lang);
      window.history.pushState({ view: 'home', doc: null, lang: this.lang }, '', url);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  matchesHomeQuery(item, query) {
    if (!query) return true;
    const format = this.t().gameFormats[item.path] || '';
    const extra = item.path === '01-overview/teams-and-roles.md' ? this.teamKeywords : '';
    const haystack = `${item.title} ${item.description || ''} ${item.path} ${format} ${extra}`.toLowerCase();
    return haystack.includes(query);
  }

  renderHome() {
    const dict = this.t();
    const overviewEl = document.getElementById('mcc-home-overview');
    const overviewSection = document.getElementById('mcc-home-overview-section');
    const gamesEl = document.getElementById('mcc-home-games');
    const countEl = document.getElementById('mcc-home-search-count');
    if (!overviewEl || !gamesEl) return;

    const query = this.homeSearchQuery.toLowerCase().trim();
    const overviewCat = this.categories.find(c => c.id === '01-overview');
    const overviewItems = (overviewCat?.items || []).filter(item => this.matchesHomeQuery(item, query));

    if (overviewSection) {
      overviewSection.hidden = Boolean(query) && overviewItems.length === 0;
    }

    overviewEl.innerHTML = overviewItems.map(item => `
      <button type="button" class="home-doc-card" data-open-doc="${this.escapeHtml(item.path)}">
        <span class="home-card-title">${this.escapeHtml(item.title)}</span>
        <span class="home-card-desc">${this.escapeHtml(item.description || '')}</span>
      </button>
    `).join('');

    const gameCats = this.categories.filter(c => c.id !== '01-overview');
    let gameMatchCount = 0;
    let gamesHtml = '';

    gameCats.forEach(cat => {
      const grp = cat.group || 'overview';
      if (this.homeFilter !== 'all' && grp !== this.homeFilter) return;

      const filtered = (cat.items || []).filter(item => this.matchesHomeQuery(item, query));
      if (!filtered.length) return;

      gameMatchCount += filtered.length;
      gamesHtml += `
        <div class="home-group-block">
          <div class="home-group-head">
            <span class="group-dot" data-group="${this.escapeHtml(grp)}" aria-hidden="true"></span>
            <span>${this.escapeHtml(cat.name)}</span>
            <span class="home-group-count">${filtered.length}</span>
          </div>
          <div class="home-games-grid">
            ${filtered.map(item => {
              const fmt = dict.gameFormats[item.path] || '';
              return `
                <button type="button" class="home-game-card" data-group="${this.escapeHtml(grp)}" data-open-doc="${this.escapeHtml(item.path)}">
                  <span class="home-game-head">
                    <span class="home-card-title">${this.escapeHtml(item.title)}</span>
                    ${fmt ? `<span class="home-game-meta">${this.escapeHtml(fmt)}</span>` : ''}
                  </span>
                  <span class="home-card-desc">${this.escapeHtml(item.description || '')}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    if (!gamesHtml) {
      gamesEl.innerHTML = `<div class="home-empty">${this.escapeHtml(dict.noHomeResults(query))}</div>`;
    } else {
      gamesEl.innerHTML = gamesHtml;
    }

    if (countEl) {
      const totalMatches = overviewItems.length + gameMatchCount;
      countEl.textContent = query ? `${totalMatches} ${dict.resultsUnit}` : '';
    }
  }

  async loadDoc(docPath, pushState = true) {
    if (!docPath) return;
    docPath = this.resolveLegacyPath(docPath);
    const dict = this.t();

    this.closeMobileDrawers();
    this.currentView = 'wiki';

    const homeView = document.getElementById('mcc-home-view');
    const wikiView = document.getElementById('mcc-wiki-view');
    if (homeView) homeView.hidden = true;
    if (wikiView) wikiView.hidden = false;

    this.activeDocPath = docPath;
    this.renderTree();

    const meta = this.allDocs.find(d => d.path === docPath) || {
      title: docPath.split('/').pop().replace(/\.md$/i, ''),
      categoryName: dict.navOverview,
      group: 'overview',
      readTime: 2
    };

    const crumbCat = document.getElementById('mcc-crumb-cat');
    const crumbDoc = document.getElementById('mcc-crumb-doc');
    const artCat = document.getElementById('mcc-article-cat');
    const artTitle = document.getElementById('mcc-article-title');
    const artRead = document.getElementById('mcc-article-readtime');
    const artWords = document.getElementById('mcc-article-words');
    const contentEl = document.getElementById('mcc-content');

    if (crumbCat) crumbCat.textContent = meta.categoryName;
    if (crumbDoc) crumbDoc.textContent = meta.title;
    if (artCat) {
      artCat.textContent = meta.categoryName;
      artCat.setAttribute('data-group', meta.group);
    }
    if (artTitle) artTitle.textContent = meta.title;
    if (artRead) artRead.textContent = `${meta.readTime || 2} ${dict.readMinUnit}`;
    this.updateNavActive(meta.group);

    document.title = `${meta.title} - The MCW '27 Wiki`;

    const inDocInput = document.getElementById('mcc-in-doc-search');
    const matchBadge = document.getElementById('mcc-match-count');
    if (inDocInput) inDocInput.value = '';
    if (matchBadge) matchBadge.textContent = '';

    if (contentEl) contentEl.innerHTML = `<p class="loading-state">${this.escapeHtml(dict.loading)}</p>`;

    const cacheKey = `${this.lang}:${docPath}`;
    let raw = '';
    try {
      if (this.cache.has(cacheKey)) {
        raw = this.cache.get(cacheKey);
      } else {
        const res = await fetch(`${this.getDocsBasePath()}${docPath}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        raw = await res.text();
        this.cache.set(cacheKey, raw);
      }
    } catch (err) {
      if (contentEl) {
        contentEl.innerHTML = `<div class="error-box">${this.escapeHtml(dict.loadError(docPath, err.message))}</div>`;
      }
      this.renderPrevNext(docPath);
      return;
    }

    const { fm, body } = this.parseFrontmatter(raw);
    if (fm.title) {
      if (artTitle) artTitle.textContent = fm.title;
      if (crumbDoc) crumbDoc.textContent = fm.title;
      document.title = `${fm.title} - The MCW '27 Wiki`;
    }

    const plainText = body.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, ' ').replace(/[#*`~>|\-\[\]()]/g, ' ');
    const words = (plainText.match(/\S+/g) || []).length;
    const readMins = Math.max(1, Math.ceil(words / 200));
    if (artWords) artWords.textContent = `${words} ${dict.wordsUnit}`;
    if (artRead) artRead.textContent = `${readMins} ${dict.readMinUnit}`;

    let html = '';
    try {
      const enhanced = this.transformGitHubAlerts(body);
      if (window.marked) {
        marked.setOptions({ gfm: true, breaks: false, headerIds: false });
        html = marked.parse(enhanced);
      } else {
        html = `<pre>${this.escapeHtml(body)}</pre>`;
      }

      if (window.DOMPurify) {
        html = DOMPurify.sanitize(html, {
          ADD_TAGS: ['figure', 'figcaption', 'video', 'source', 'iframe'],
          ADD_ATTR: ['target', 'rel', 'controls', 'playsinline', 'preload', 'allowfullscreen', 'data-swatch', 'loading']
        });
      }
    } catch (e) {
      html = `<pre>${this.escapeHtml(body)}</pre>`;
    }

    let headings = [];
    if (contentEl) {
      contentEl.innerHTML = html;
      this.applyTeamSwatches(contentEl);
      headings = this.processHeadingsInDOM(contentEl);
      this.enhanceMedia(contentEl, docPath);
      this.enhanceCodeBlocks(contentEl);
      await this.renderMermaidDiagrams(contentEl);
      this.renderKaTeXMath(contentEl);
      this.enhanceInternalLinks(contentEl, docPath);
    }

    this.renderTOC(headings);
    this.renderPrevNext(docPath);
    this.initScrollSpy();

    if (pushState) {
      const url = this.buildUrl(docPath, this.lang);
      window.history.pushState({ view: 'wiki', doc: docPath, lang: this.lang }, '', url);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  parseFrontmatter(raw) {
    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    if (!match) return { fm: {}, body: raw };
    const fm = {};
    match[1].split(/\r?\n/).forEach(line => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const idx = trimmed.indexOf(':');
      if (idx !== -1) {
        fm[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
      }
    });
    return { fm, body: raw.slice(match[0].length) };
  }

  transformGitHubAlerts(text) {
    const titles = this.t().alerts;
    const types = {
      NOTE: { icon: 'fa-solid fa-circle-info', title: titles.NOTE, cls: 'callout-note' },
      TIP: { icon: 'fa-solid fa-lightbulb', title: titles.TIP, cls: 'callout-tip' },
      IMPORTANT: { icon: 'fa-solid fa-circle-exclamation', title: titles.IMPORTANT, cls: 'callout-important' },
      WARNING: { icon: 'fa-solid fa-triangle-exclamation', title: titles.WARNING, cls: 'callout-warning' },
      CAUTION: { icon: 'fa-solid fa-skull-crossbones', title: titles.CAUTION, cls: 'callout-caution' }
    };

    const regex = /^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*\r?\n((?:>[^\r\n]*(?:\r?\n|$))*)/gim;
    return text.replace(regex, (_, type, content) => {
      const cfg = types[type.toUpperCase()] || types.NOTE;
      const body = content.split(/\r?\n/).map(line => line.replace(/^>\s?/, '')).join('\n').trim();
      return `\n\n<div class="wiki-callout ${cfg.cls}">\n<div class="callout-head"><i class="${cfg.icon}" aria-hidden="true"></i> <span>${cfg.title}</span></div>\n<div class="callout-content">\n\n${body}\n\n</div>\n</div>\n\n`;
    });
  }

  applyTeamSwatches(container) {
    container.querySelectorAll('.team-swatch[data-swatch]').forEach(el => {
      const color = el.getAttribute('data-swatch');
      if (/^#[0-9a-fA-F]{3,8}$/.test(color || '')) {
        el.style.backgroundColor = color;
      }
    });
  }

  processHeadingsInDOM(container) {
    const headings = [];
    const counts = {};
    container.querySelectorAll('h2, h3, h4').forEach((el, idx) => {
      const text = el.textContent.replace(/[*_~`]/g, '').trim();
      let slug = text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      if (!slug) slug = `section-${idx + 1}`;
      if (counts[slug]) {
        counts[slug]++;
        slug = `${slug}-${counts[slug]}`;
      } else {
        counts[slug] = 1;
      }
      el.id = slug;
      headings.push({ level: parseInt(el.tagName.slice(1), 10), text, id: slug });
    });
    return headings;
  }

  resolveMediaSrc(rawSrc, docPath) {
    if (!rawSrc || /^(https?:|data:|\/)/i.test(rawSrc)) return rawSrc;
    if (rawSrc.startsWith('./media/') || rawSrc.startsWith('media/')) {
      return './' + rawSrc.replace(/^\.\//, '');
    }
    const baseParts = (`docs/${this.lang}/${docPath}`).split('/');
    baseParts.pop();
    rawSrc.split('/').forEach(part => {
      if (part === '.' || part === '') return;
      if (part === '..') baseParts.pop();
      else baseParts.push(part);
    });
    return './' + baseParts.join('/');
  }

  extractYouTubeId(url) {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  enhanceMedia(container, docPath) {
    container.querySelectorAll('img').forEach(img => {
      const rawSrc = img.getAttribute('src') || '';
      const alt = img.getAttribute('alt') || '';
      const resolvedSrc = this.resolveMediaSrc(rawSrc, docPath);

      const ytId = this.extractYouTubeId(rawSrc);
      if (ytId) {
        const fig = document.createElement('figure');
        fig.className = 'wiki-figure';
        const wrap = document.createElement('div');
        wrap.className = 'video-embed-16x9';
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${ytId}`;
        iframe.title = alt || 'YouTube Video';
        iframe.loading = 'lazy';
        iframe.allowFullscreen = true;
        wrap.appendChild(iframe);
        fig.appendChild(wrap);
        if (alt) {
          const cap = document.createElement('figcaption');
          cap.textContent = alt;
          fig.appendChild(cap);
        }
        img.replaceWith(fig);
        return;
      }

      if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(rawSrc)) {
        const fig = document.createElement('figure');
        fig.className = 'wiki-figure';
        const video = document.createElement('video');
        video.src = resolvedSrc;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        fig.appendChild(video);
        if (alt) {
          const cap = document.createElement('figcaption');
          cap.textContent = alt;
          fig.appendChild(cap);
        }
        img.replaceWith(fig);
        return;
      }

      if (img.classList.contains('wiki-item-icon')) {
        img.src = resolvedSrc;
        img.loading = 'lazy';
        return;
      }

      img.src = resolvedSrc;
      img.loading = 'lazy';
      const fig = document.createElement('figure');
      fig.className = 'wiki-figure';
      img.parentNode.insertBefore(fig, img);
      fig.appendChild(img);
      if (alt) {
        const cap = document.createElement('figcaption');
        cap.textContent = alt;
        fig.appendChild(cap);
      }
      img.addEventListener('click', () => this.openLightbox(img.src, alt));
    });
  }

  openLightbox(src, caption) {
    const box = document.getElementById('mcc-lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!box || !img) return;
    img.src = src;
    img.alt = caption || '';
    if (cap) cap.textContent = caption || '';
    box.hidden = false;
  }

  closeLightbox() {
    const box = document.getElementById('mcc-lightbox');
    const img = document.getElementById('lightbox-img');
    if (box) box.hidden = true;
    if (img) img.src = '';
  }

  enhanceCodeBlocks(container) {
    const dict = this.t();
    container.querySelectorAll('pre').forEach(pre => {
      const code = pre.querySelector('code');
      if (!code) return;
      let lang = 'code';
      code.classList.forEach(cls => {
        if (cls.startsWith('language-')) lang = cls.slice(9);
      });
      if (window.hljs && lang !== 'mermaid') hljs.highlightElement(code);

      const wrapper = document.createElement('div');
      wrapper.className = 'wiki-code-block';
      const header = document.createElement('div');
      header.className = 'wiki-code-header';
      header.innerHTML = `<span>${this.escapeHtml(lang)}</span><button type="button" class="btn-copy-code"><i class="fa-regular fa-copy" aria-hidden="true"></i> <span>${this.escapeHtml(dict.copyBtn)}</span></button>`;

      const btn = header.querySelector('.btn-copy-code');
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(code.innerText);
          btn.classList.add('copied');
          btn.innerHTML = `<i class="fa-solid fa-check" aria-hidden="true"></i> <span>${this.escapeHtml(this.t().copiedLabel)}</span>`;
          setTimeout(() => {
            btn.classList.remove('copied');
            btn.innerHTML = `<i class="fa-regular fa-copy" aria-hidden="true"></i> <span>${this.escapeHtml(this.t().copyBtn)}</span>`;
          }, 1800);
        } catch (e) {}
      });

      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(header);
      wrapper.appendChild(pre);
    });
  }

  async renderMermaidDiagrams(container) {
    if (!window.mermaid) return;
    const blocks = container.querySelectorAll('.wiki-code-block code.language-mermaid, pre code.language-mermaid');
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      const source = block.innerText;
      const parent = block.closest('.wiki-code-block') || block.closest('pre');
      const div = document.createElement('div');
      div.className = 'wiki-mermaid-diagram';
      div.dataset.mermaidSource = source;
      try {
        const { svg } = await mermaid.render(`mcc-mermaid-${Date.now()}-${i}`, source);
        div.innerHTML = svg;
      } catch (err) {
        div.innerHTML = `<div class="error-box">${this.escapeHtml(this.t().mermaidError(err.message))}</div>`;
      }
      if (parent && parent.parentNode) parent.parentNode.replaceChild(div, parent);
    }
  }

  async refreshMermaidTheme() {
    const content = document.getElementById('mcc-content');
    if (!content || !window.mermaid) return;
    this.configureMermaid();
    const nodes = content.querySelectorAll('.wiki-mermaid-diagram[data-mermaid-source]');
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      try {
        const { svg } = await mermaid.render(`mcc-mermaid-theme-${Date.now()}-${i}`, node.dataset.mermaidSource);
        node.innerHTML = svg;
      } catch (e) {}
    }
  }

  renderKaTeXMath(container) {
    if (!window.renderMathInElement) return;
    try {
      renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch (e) {}
  }

  resolveRelativePath(basePath, relativePath) {
    const parts = basePath.split('/');
    parts.pop();
    relativePath.split('/').forEach(p => {
      if (p === '.' || p === '') return;
      if (p === '..') parts.pop();
      else parts.push(p);
    });
    return parts.join('/');
  }

  enhanceInternalLinks(container, currentPath) {
    container.querySelectorAll('a[href]').forEach(a => {
      const href = a.getAttribute('href') || '';
      if (href.startsWith('#')) {
        a.addEventListener('click', e => {
          e.preventDefault();
          document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
        });
        return;
      }
      if (/\.md(#.*)?$/i.test(href)) {
        const [targetPath, hash] = href.split('#');
        const resolved = this.resolveRelativePath(currentPath, targetPath);
        const doc = this.allDocs.find(d => d.path.toLowerCase() === resolved.toLowerCase() || d.path.endsWith(targetPath));
        if (doc) {
          const langSuffix = this.lang === 'vi' ? '&lang=vi' : '';
          a.href = `?doc=${encodeURIComponent(doc.path)}${langSuffix}`;
          a.addEventListener('click', e => {
            e.preventDefault();
            this.loadDoc(doc.path, true).then(() => {
              if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
            });
          });
          return;
        }
      }
      if (/^https?:\/\//i.test(href)) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }

  renderTOC(headings) {
    const list = document.getElementById('mcc-toc-list');
    if (!list) return;
    if (!headings || headings.length === 0) {
      list.innerHTML = `<div class="toc-empty">${this.escapeHtml(this.t().tocEmpty)}</div>`;
      return;
    }
    list.innerHTML = headings
      .map(h => `<a href="#${h.id}" class="toc-link toc-level-${h.level}" data-target="${h.id}">${this.escapeHtml(h.text)}</a>`)
      .join('');
    list.querySelectorAll('.toc-link').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        this.closeMobileDrawers();
        document.getElementById(link.dataset.target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  renderPrevNext(docPath) {
    const el = document.getElementById('mcc-prev-next');
    if (!el) return;
    const dict = this.t();
    const idx = this.allDocs.findIndex(d => d.path === docPath);
    if (idx === -1) { el.innerHTML = ''; return; }
    const prev = idx > 0 ? this.allDocs[idx - 1] : null;
    const next = idx < this.allDocs.length - 1 ? this.allDocs[idx + 1] : null;
    let html = '';
    if (prev) {
      html += `<button type="button" class="prev-next-btn prev" data-nav-doc="${this.escapeHtml(prev.path)}"><span class="prev-next-dir">${this.escapeHtml(dict.prevDir)}</span><span class="prev-next-title">${this.escapeHtml(prev.title)}</span></button>`;
    }
    if (next) {
      html += `<button type="button" class="prev-next-btn next" data-nav-doc="${this.escapeHtml(next.path)}"><span class="prev-next-dir">${this.escapeHtml(dict.nextDir)}</span><span class="prev-next-title">${this.escapeHtml(next.title)}</span></button>`;
    }
    el.innerHTML = html;
    el.querySelectorAll('[data-nav-doc]').forEach(btn => {
      btn.addEventListener('click', () => this.loadDoc(btn.dataset.navDoc, true));
    });
  }

  initScrollSpy() {
    if (this.scrollHandler) window.removeEventListener('scroll', this.scrollHandler);
    const headings = Array.from(document.querySelectorAll('#mcc-content h2[id], #mcc-content h3[id], #mcc-content h4[id]'));
    const links = Array.from(document.querySelectorAll('#mcc-toc-list .toc-link'));
    if (!headings.length || !links.length) return;

    this.scrollHandler = () => {
      const y = window.scrollY + 140;
      let activeId = headings[0].id;
      for (const h of headings) {
        if (h.offsetTop <= y) activeId = h.id;
        else break;
      }
      links.forEach(l => l.classList.toggle('active', l.dataset.target === activeId));
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    this.scrollHandler();
  }

  closeMobileDrawers() {
    document.getElementById('mcc-sidebar')?.classList.remove('mobile-open');
    document.getElementById('mcc-toc-sidebar')?.classList.remove('mobile-open');
    document.getElementById('mcc-backdrop')?.classList.remove('active');
  }

  searchInDoc(term) {
    const container = document.getElementById('mcc-content');
    if (!container) return;
    container.querySelectorAll('.wiki-highlight-text').forEach(el => {
      const p = el.parentNode;
      p.replaceChild(document.createTextNode(el.textContent), el);
      p.normalize();
    });

    const badge = document.getElementById('mcc-match-count');
    if (!term || !term.trim()) {
      if (badge) badge.textContent = '';
      return;
    }
    const q = term.trim().toLowerCase();
    let count = 0;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      const tag = n.parentNode?.nodeName;
      if (tag !== 'SCRIPT' && tag !== 'STYLE' && !n.parentNode?.closest('.wiki-code-block') && !n.parentNode?.closest('.wiki-mermaid-diagram')) {
        nodes.push(n);
      }
    }
    nodes.forEach(node => {
      const idx = node.nodeValue.toLowerCase().indexOf(q);
      if (idx !== -1) {
        const span = document.createElement('span');
        span.className = 'wiki-highlight-text';
        span.textContent = node.nodeValue.slice(idx, idx + q.length);
        const after = node.splitText(idx);
        after.nodeValue = after.nodeValue.slice(q.length);
        node.parentNode.insertBefore(span, after);
        count++;
      }
    });
    if (badge) badge.textContent = `${count} ${this.t().resultsUnit}`;
    container.querySelector('.wiki-highlight-text')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  bindEvents() {
    document.getElementById('btn-color-scheme')?.addEventListener('click', () => this.toggleTheme());

    document.querySelectorAll('.lang-btn[data-set-lang]').forEach(btn => {
      btn.addEventListener('click', () => this.setLanguage(btn.dataset.setLang, true));
    });

    document.getElementById('mcc-brand-home')?.addEventListener('click', e => {
      e.preventDefault();
      this.showHome(true);
    });

    document.getElementById('mcc-crumb-root')?.addEventListener('click', () => {
      this.showHome(true);
    });

    document.querySelectorAll('.mcc-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.nav === 'home') {
          this.showHome(true);
          return;
        }
        const grp = btn.dataset.jumpGroup;
        const firstDoc = this.allDocs.find(d => d.group === grp);
        if (firstDoc) this.loadDoc(firstDoc.path, true);
      });
    });

    document.getElementById('mcc-home-view')?.addEventListener('click', e => {
      const openBtn = e.target.closest('[data-open-doc]');
      if (openBtn) {
        this.loadDoc(openBtn.dataset.openDoc, true);
        return;
      }
      const filterBtn = e.target.closest('.home-filter-btn[data-filter]');
      if (filterBtn) {
        this.homeFilter = filterBtn.dataset.filter;
        document.querySelectorAll('.home-filter-btn[data-filter]').forEach(b => {
          b.classList.toggle('active', b === filterBtn);
        });
        this.renderHome();
      }
    });

    document.getElementById('mcc-global-footer')?.addEventListener('click', e => {
      const openBtn = e.target.closest('[data-open-doc]');
      if (openBtn) this.loadDoc(openBtn.dataset.openDoc, true);
    });

    document.getElementById('mcc-home-search')?.addEventListener('input', e => {
      this.homeSearchQuery = e.target.value;
      this.renderHome();
    });

    document.getElementById('mcc-tree')?.addEventListener('click', e => {
      const toggle = e.target.closest('[data-cat-toggle]');
      if (toggle) {
        const id = toggle.dataset.catToggle;
        const box = toggle.closest('.tree-cat');
        const items = box?.querySelector('.tree-items');
        const icon = toggle.querySelector('.tree-chevron');
        if (this.collapsed.has(id)) {
          this.collapsed.delete(id);
          items?.classList.remove('collapsed');
          icon?.classList.replace('fa-chevron-right', 'fa-chevron-down');
          toggle.setAttribute('aria-expanded', 'true');
        } else {
          this.collapsed.add(id);
          items?.classList.add('collapsed');
          icon?.classList.replace('fa-chevron-down', 'fa-chevron-right');
          toggle.setAttribute('aria-expanded', 'false');
        }
        return;
      }
      const item = e.target.closest('[data-doc-path]');
      if (item) this.loadDoc(item.dataset.docPath, true);
    });

    document.getElementById('mcc-search')?.addEventListener('input', e => {
      this.searchQuery = e.target.value;
      this.renderTree();
    });

    document.getElementById('mcc-in-doc-search')?.addEventListener('input', e => {
      this.searchInDoc(e.target.value);
    });

    document.getElementById('btn-font-smaller')?.addEventListener('click', () => {
      if (this.fontSize > 13) {
        this.fontSize--;
        this.applyFontSize();
        try { localStorage.setItem(this.fontSizeKey, String(this.fontSize)); } catch (e) {}
      }
    });

    document.getElementById('btn-font-larger')?.addEventListener('click', () => {
      if (this.fontSize < 22) {
        this.fontSize++;
        this.applyFontSize();
        try { localStorage.setItem(this.fontSizeKey, String(this.fontSize)); } catch (e) {}
      }
    });

    const copyBtn = document.getElementById('btn-copy-raw');
    copyBtn?.addEventListener('click', async () => {
      const text = this.cache.get(`${this.lang}:${this.activeDocPath}`);
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const label = copyBtn.querySelector('.tool-label');
        if (label) label.textContent = this.t().copiedLabel;
        setTimeout(() => { if (label) label.textContent = this.t().copyRawLabel; }, 1800);
      } catch (e) {}
    });

    document.getElementById('btn-print-doc')?.addEventListener('click', () => window.print());

    const layout = document.getElementById('mcc-layout');
    document.getElementById('btn-toggle-sidebar')?.addEventListener('click', () => layout?.classList.toggle('hide-sidebar'));
    document.getElementById('btn-toggle-toc')?.addEventListener('click', () => layout?.classList.toggle('hide-toc'));

    document.getElementById('btn-open-tree')?.addEventListener('click', () => {
      this.closeMobileDrawers();
      document.getElementById('mcc-sidebar')?.classList.add('mobile-open');
      document.getElementById('mcc-backdrop')?.classList.add('active');
    });

    document.getElementById('btn-open-toc')?.addEventListener('click', () => {
      this.closeMobileDrawers();
      document.getElementById('mcc-toc-sidebar')?.classList.add('mobile-open');
      document.getElementById('mcc-backdrop')?.classList.add('active');
    });

    document.getElementById('btn-close-tree')?.addEventListener('click', () => this.closeMobileDrawers());
    document.getElementById('btn-close-toc')?.addEventListener('click', () => this.closeMobileDrawers());
    document.getElementById('mcc-backdrop')?.addEventListener('click', () => this.closeMobileDrawers());

    document.getElementById('lightbox-close')?.addEventListener('click', () => this.closeLightbox());
    document.getElementById('lightbox-backdrop')?.addEventListener('click', () => this.closeLightbox());

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        this.closeMobileDrawers();
        this.closeLightbox();
      }
    });

    window.addEventListener('popstate', () => {
      const nextLang = this.resolveRequestedLang();
      const langChanged = nextLang !== this.lang;
      if (langChanged) {
        this.lang = nextLang;
        this.syncManifestLanguage();
        this.applyLanguageState();
        this.renderTree();
        this.renderHome();
      }
      const requested = this.resolveRequestedDoc();
      if (requested && this.allDocs.some(d => d.path === requested)) {
        if (langChanged || this.currentView !== 'wiki' || requested !== this.activeDocPath) {
          this.loadDoc(requested, false);
        }
      } else {
        this.showHome(false);
      }
    });
  }

  escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.mccWiki = new McwMccWiki();
});
