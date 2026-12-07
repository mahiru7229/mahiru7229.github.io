/**
 * Mahiru7229 Portal Controller
 * Điều hướng tab, chuyển đổi giao diện Sáng/Tối, sao chép Discord và probe ảnh nền.
 */

(() => {
    const COLOR_SCHEME_KEY = 'mahiru_color_scheme';

    // 1. Background image probe (custom_bg.jpg -> fallback user_bg.jpg)
    const customBg = './assets/img/bg/custom_bg.jpg';
    const fallbackBg = './assets/img/bg/user_bg.jpg';
    const heroArtwork = document.getElementById('hero-artwork');
    const applyHeroBg = path => {
        const resolved = new URL(path, window.location.href).href;
        document.documentElement.style.setProperty('--active-bg', `url('${resolved}')`);
        if (heroArtwork) {
            heroArtwork.style.backgroundImage = `url('${resolved}')`;
        }
    };
    const probe = new Image();
    probe.onload = () => applyHeroBg(customBg);
    probe.onerror = () => applyHeroBg(fallbackBg);
    probe.src = customBg;

    // 2. Light / Dark Color Scheme Toggle
    const themeToggleBtn = document.getElementById('btn-color-scheme');
    const themeToggleIcon = document.getElementById('theme-toggle-icon');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyColorScheme(scheme, persist = false) {
        const normalized = scheme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-color-scheme', normalized);

        if (themeToggleIcon) {
            themeToggleIcon.className = normalized === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
        if (themeMeta) {
            themeMeta.setAttribute('content', normalized === 'dark' ? '#0F1726' : '#F5F7FA');
        }
        if (persist) {
            try {
                localStorage.setItem(COLOR_SCHEME_KEY, normalized);
            } catch (e) {}
        }

        window.dispatchEvent(new CustomEvent('mahiru-theme-change', { detail: { scheme: normalized } }));
    }

    const initialScheme = document.documentElement.getAttribute('data-color-scheme') || 'dark';
    applyColorScheme(initialScheme, false);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-color-scheme') || 'dark';
            applyColorScheme(current === 'dark' ? 'light' : 'dark', true);
        });
    }

    // 3. Tab Navigation System
    const tabs = document.querySelectorAll('.nav-tab-btn');
    const tabLinks = document.querySelectorAll('.nav-tab-link');
    const sections = document.querySelectorAll('.view-section');
    const mobileMenuBtn = document.getElementById('btn-mobile-menu');
    const mobileNav = document.getElementById('mobile-nav');

    function parseTabFromHash(rawHash) {
        const clean = (rawHash || '').replace(/^#/, '');
        const [tabPart] = clean.split('?');
        return tabPart || 'profile';
    }

    function closeMobileNav() {
        if (mobileNav) mobileNav.classList.remove('open');
        if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }

    function switchToTab(tabId, pushState = true) {
        const cleanTabId = parseTabFromHash(tabId);
        const targetSection = document.getElementById(`view-${cleanTabId}`);
        if (!targetSection) return;

        tabs.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === cleanTabId);
        });

        sections.forEach(sec => {
            sec.classList.toggle('active', sec.id === `view-${cleanTabId}`);
        });

        if (pushState) {
            if (cleanTabId === 'wiki' && window.mahiruWiki && window.mahiruWiki.activeDocPath) {
                window.location.hash = `wiki?doc=${encodeURIComponent(window.mahiruWiki.activeDocPath)}`;
            } else {
                window.location.hash = cleanTabId;
            }
        }

        closeMobileNav();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    window.switchToTab = switchToTab;
    window.openWikiDoc = docPath => {
        switchToTab('wiki', false);
        if (window.mahiruWiki) {
            window.mahiruWiki.loadDocument(docPath, true);
        }
    };

    tabs.forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            switchToTab(btn.dataset.tab, true);
        });
    });

    tabLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            switchToTab(link.dataset.tab, true);
        });
    });

    window.addEventListener('hashchange', () => {
        const tab = parseTabFromHash(window.location.hash);
        if (['profile', 'wiki', 'projects', 'storage'].includes(tab)) {
            switchToTab(tab, false);
        }
    });

    const initialTab = parseTabFromHash(window.location.hash);
    if (['profile', 'wiki', 'projects', 'storage'].includes(initialTab)) {
        switchToTab(initialTab, false);
    }

    // 4. Mobile Menu Toggle
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileNav.classList.toggle('open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }

    window.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeMobileNav();
        }
    });

    // 5. Copy Discord username button
    const copyDiscordBtn = document.getElementById('copy-discord');
    const copyStatusEl = document.getElementById('discord-copy-status');
    let copyResetTimer = null;

    if (copyDiscordBtn) {
        copyDiscordBtn.addEventListener('click', async () => {
            const username = '@mahiru7229';
            try {
                await navigator.clipboard.writeText(username);
                showCopyStatus(`Đã sao chép ${username}`);
            } catch {
                showCopyStatus(`Discord: ${username}`);
            }
        });
    }

    function showCopyStatus(text) {
        if (!copyStatusEl) return;
        copyStatusEl.textContent = text;
        if (copyResetTimer) clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
            copyStatusEl.textContent = '';
        }, 2500);
    }

    // 6. Hero Read Wiki CTA
    const heroWikiBtn = document.getElementById('hero-open-wiki');
    if (heroWikiBtn) {
        heroWikiBtn.addEventListener('click', e => {
            e.preventDefault();
            switchToTab('wiki', true);
        });
    }
})();
