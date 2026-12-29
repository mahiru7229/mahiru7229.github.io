/**
 * Mahiru7229 // Seasonal Weighted Random YouTube BGM Engine + Per-Track Themes & Easter Eggs
 * Default volume: 30%. Autoplay on entry with graceful first-gesture unlock.
 * 10 tracks, each driving its own site-wide theme (data-bgm-theme) + canvas FX + Easter Eggs.
 * All Easter Eggs trigger identically on random roll AND direct selection from the playlist drawer.
 */

(() => {
    const VOLUME_KEY = 'mahiru_bgm_volume';
    const DEFAULT_VOLUME = 30;

    const TRACKS = [
        {
            id: 'Hr2XKDeHHIY',
            title: '君にピエロ - LiSA',
            baseWeight: 20,
            theme: 'piero',
            mode: 'piero',
            tag: 'ANIME'
        },
        {
            id: '7HgJIAUtICU',
            title: '踊り子 (Odoriko) - Vaundy',
            baseWeight: 20,
            theme: 'odoriko',
            mode: 'odoriko',
            tag: 'VINYL'
        },
        {
            id: 'VxbTy9tfkvw',
            title: 'Sakana~ - MISTERK',
            baseWeight: 18,
            theme: 'sakana',
            mode: 'sakana',
            tag: 'AQUA'
        },
        {
            id: 'rbIGUF9QmXg',
            title: 'Dreiton - C418',
            baseWeight: 14,
            startSeconds: 240,
            theme: 'dreiton',
            mode: 'minecraft',
            tag: '4:00 // MC'
        },
        {
            id: 'KdOD0fZs_XU',
            title: 'Mice on Venus - C418',
            baseWeight: 12,
            theme: 'mice-venus',
            mode: 'mice-venus',
            tag: 'BETA 1.7'
        },
        {
            id: 'Xs0Lxif1u9E',
            title: 'すずめ (Suzume) feat. Toaka - RADWIMPS',
            baseWeight: 5,
            theme: 'suzume',
            mode: 'suzume',
            bpm: 78,
            tag: 'RARE // BEAT',
            bgImage: 'https://i.ytimg.com/vi/Xs0Lxif1u9E/maxresdefault.jpg',
            bgFallback: 'https://i.ytimg.com/vi/Xs0Lxif1u9E/hqdefault.jpg'
        },
        {
            id: 'b0A0d_Q8I40',
            title: 'Happy Journey - Genshin Impact',
            baseWeight: 5,
            theme: 'genshin',
            mode: 'genshin',
            tag: 'RARE // GENSHIN'
        },
        {
            id: 'HSLwh_KOVBk',
            title: 'Tender Strength - HOYO-MiX',
            baseWeight: 5,
            theme: 'tender',
            mode: 'tender',
            tag: 'RARE // 追憶'
        },
        {
            id: 'ViFHruS6oO8',
            title: 'おつかれSUMMER - HALCALI',
            baseWeight: 9,
            season: 'summer',
            seasonWeight: 48,
            theme: 'summer',
            mode: 'summer',
            tag: '夏 // SUMMER'
        },
        {
            id: 'JHrqe17XLz4',
            title: "Snow Halation - μ's",
            baseWeight: 8,
            season: 'winter',
            seasonWeight: 52,
            theme: 'winter',
            mode: 'winter',
            tag: '冬 // XMAS'
        }
    ];

    const MC_BLOCKS = [
        { id: 'grass', name: 'GRASS BLOCK' },
        { id: 'diamond', name: 'DIAMOND ORE' },
        { id: 'redstone', name: 'REDSTONE ORE' },
        { id: 'amethyst', name: 'AMETHYST BLOCK' },
        { id: 'obsidian', name: 'CRYING OBSIDIAN' }
    ];

    const MC_SPLASHES = [
        'Minecraft Beta 1.7.3!',
        'Nostalgia intensifies!',
        'Also try Terraria!',
        'Punching wood since 2011!',
        'C418 forever!',
        'Don\'t dig straight down!'
    ];

    const GENSHIN_DROPS = [
        { rarity: 5, text: '★★★★★ Keqing (Electro) - Driving Thunder!' },
        { rarity: 5, text: '★★★★★ Ganyu (Cryo) - Plenilune Gaze!' },
        { rarity: 5, text: '★★★★★ Mistsplitter Reforged - Sword!' },
        { rarity: 4, text: '★★★★ Fischl (Electro) - Prinzessin!' },
        { rarity: 4, text: '★★★★ +160 Primogems ✦ (Bonus Drop!)' },
        { rarity: 4, text: '★★★★ The Widsith - Catalyst!' }
    ];

    const TENDER_QUOTES = [
        'Có những buổi chiều mưa cũ, chỉ cần một khúc nhạc vang lên là ký ức lại quay về.',
        '静かな雨音の中で、懐かしい日々を思い出す。',
        'Đừng quên những ngày bạn đã cố gắng âm thầm một mình.',
        '風の街モンド - Dịu dàng, nhưng chẳng bao giờ yếu đuối.',
        'Thời gian trôi qua rất nhanh, may mà âm nhạc vẫn giữ lại nguyên vẹn cảm giác ấy.'
    ];

    // DOM references
    const toggleBtn = document.getElementById('btn-bgm-toggle');
    const toggleIcon = document.getElementById('bgm-toggle-icon');
    const nextBtn = document.getElementById('btn-bgm-next');
    const listBtn = document.getElementById('btn-bgm-list');
    const muteBtn = document.getElementById('btn-bgm-mute');
    const muteIcon = document.getElementById('bgm-mute-icon');
    const volumeInput = document.getElementById('bgm-volume');
    const eqEl = document.getElementById('bgm-eq');
    const bgmBarEl = document.querySelector('.bgm-bar');
    const stateEl = document.getElementById('bgm-state-label');
    const modeTagEl = document.getElementById('bgm-mode-tag');
    const titleEl = document.getElementById('bgm-title');
    const ytLinkEl = document.getElementById('bgm-yt-link');
    const drawerEl = document.getElementById('bgm-drawer');
    const drawerListEl = document.getElementById('bgm-drawer-list');
    const drawerYtEl = document.getElementById('bgm-drawer-yt');
    const seasonLabelEl = document.getElementById('bgm-season-label');

    // Easter Egg DOM
    const suzumeBackdrop = document.getElementById('suzume-backdrop');
    const canvas = document.getElementById('easter-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const mcWidget = document.getElementById('mc-cube-widget');
    const mcScene = document.getElementById('mc-scene');
    const mcCube = document.getElementById('mc-cube');
    const mcKicker = document.getElementById('mc-label-kicker');
    const mcBlockName = document.getElementById('mc-block-name');
    const btnCloseMc = document.getElementById('btn-close-mc');
    const mcSplashBtn = document.getElementById('mc-splash-btn');
    const genshinEgg = document.getElementById('genshin-egg');
    const genshinWishBtn = document.getElementById('btn-genshin-wish');
    const genshinResultEl = document.getElementById('genshin-wish-result');
    const btnCloseGenshin = document.getElementById('btn-close-genshin');
    const tenderEgg = document.getElementById('tender-egg');
    const tenderQuoteEl = document.getElementById('tender-quote');
    const tenderMemBtn = document.getElementById('btn-tender-memory');
    const btnCloseTender = document.getElementById('btn-close-tender');

    // Entry Gate & Water-Ripple Canvas
    const entryGate = document.getElementById('entry-gate');
    const gateTrackEl = document.getElementById('gate-track-name');
    const gateMuteBtn = document.getElementById('btn-gate-mute');
    const rippleCanvas = document.getElementById('entry-ripple-canvas');
    const rippleCtx = rippleCanvas ? rippleCanvas.getContext('2d') : null;

    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

    function isFxActive() {
        return document.documentElement.getAttribute('data-fx') === 'on' && !(reducedMotionQuery && reducedMotionQuery.matches);
    }

    function getCurrentSeason() {
        const m = new Date().getMonth() + 1;
        if (m >= 5 && m <= 8) return 'summer';
        if (m === 11 || m === 12 || m === 1) return 'winter';
        return 'standard';
    }

    function getTrackWeight(track, season) {
        if (track.season && track.season === season && typeof track.seasonWeight === 'number') {
            return track.seasonWeight;
        }
        return track.baseWeight;
    }

    function pickWeightedTrack(excludeId = null) {
        const season = getCurrentSeason();
        const pool = TRACKS.filter(t => t.id !== excludeId);
        const total = pool.reduce((sum, t) => sum + getTrackWeight(t, season), 0);
        let roll = Math.random() * total;
        for (const t of pool) {
            roll -= getTrackWeight(t, season);
            if (roll <= 0) return t;
        }
        return pool[0] || TRACKS[0];
    }

    function buildWatchUrl(track) {
        const base = `https://youtu.be/${track.id}`;
        return track.startSeconds ? `${base}?t=${track.startSeconds}` : base;
    }

    // Load saved volume (default 30%)
    let savedVolume = DEFAULT_VOLUME;
    try {
        const raw = parseInt(localStorage.getItem(VOLUME_KEY), 10);
        if (!Number.isNaN(raw) && raw >= 0 && raw <= 100) savedVolume = raw;
    } catch (e) {}
    if (volumeInput) volumeInput.value = String(savedVolume);

    let currentTrack = pickWeightedTrack();
    let ytPlayer = null;
    let ytReady = false;
    let ytLoading = false;
    let ytFallbackTimer = null;
    let autoplayCheckTimer = null;
    let bgmPlaying = false;
    let bgmMuted = false;
    let userInteracted = false;
    let userPaused = false;
    let awaitingUnlock = false;
    let gateDismissed = !entryGate;
    let gateTriggered = false;
    let gateMuted = false;
    let trackStartEpoch = performance.now();

    function playWaterRipple(originX, originY) {
        if (!rippleCanvas || !rippleCtx || (reducedMotionQuery && reducedMotionQuery.matches)) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        rippleCanvas.width = w;
        rippleCanvas.height = h;
        const maxR = Math.hypot(Math.max(originX, w - originX), Math.max(originY, h - originY)) + 60;
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim() || '#22D3EE';
        const violet = getComputedStyle(document.documentElement).getPropertyValue('--violet-hi').trim() || '#C084FC';
        const rings = [
            { delay: 0, dur: 820, lw: 4.5, color: '#FFFFFF' },
            { delay: 95, dur: 860, lw: 3.5, color: accent },
            { delay: 195, dur: 900, lw: 2.5, color: violet },
            { delay: 300, dur: 920, lw: 1.6, color: accent }
        ];
        const start = performance.now();

        function frame(now) {
            const elapsed = now - start;
            rippleCtx.clearRect(0, 0, w, h);

            // Brief soft glow flash at click point
            if (elapsed < 340) {
                const p = elapsed / 340;
                const gr = 12 + p * 120;
                const grad = rippleCtx.createRadialGradient(originX, originY, 0, originX, originY, gr);
                grad.addColorStop(0, `rgba(255, 255, 255, ${(1 - p) * 0.42})`);
                grad.addColorStop(0.45, `rgba(34, 211, 238, ${(1 - p) * 0.25})`);
                grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
                rippleCtx.fillStyle = grad;
                rippleCtx.beginPath();
                rippleCtx.arc(originX, originY, gr, 0, Math.PI * 2);
                rippleCtx.fill();
            }

            let active = false;
            rings.forEach(ring => {
                const t = (elapsed - ring.delay) / ring.dur;
                if (t < 0) { active = true; return; }
                if (t >= 1) return;
                active = true;
                const eased = 1 - Math.pow(1 - t, 3);
                const r = 10 + eased * maxR;
                rippleCtx.save();
                rippleCtx.globalAlpha = Math.max(0, (1 - t) * 0.9);
                rippleCtx.strokeStyle = ring.color;
                rippleCtx.lineWidth = ring.lw * (1 - t * 0.65);
                rippleCtx.beginPath();
                rippleCtx.arc(originX, originY, r, 0, Math.PI * 2);
                rippleCtx.stroke();
                rippleCtx.restore();
            });

            if (active) {
                requestAnimationFrame(frame);
            } else {
                rippleCtx.clearRect(0, 0, w, h);
            }
        }
        requestAnimationFrame(frame);
    }

    function enterSite(originX, originY, muted = false) {
        if (gateDismissed) return;
        gateDismissed = true;
        gateTriggered = true;
        gateMuted = Boolean(muted);
        userInteracted = true;

        playWaterRipple(originX, originY);
        document.documentElement.classList.remove('gate-locked');
        document.body.classList.remove('gate-locked');
        if (entryGate) {
            entryGate.classList.add('is-opening');
            setTimeout(() => { entryGate.hidden = true; }, 760);
        }

        if (gateMuted) {
            bgmMuted = true;
            userPaused = true;
            setUnlockPrompt(false);
            if (muteBtn) muteBtn.setAttribute('aria-pressed', 'true');
            if (muteIcon) muteIcon.className = 'fa-solid fa-volume-xmark';
            if (ytReady && ytPlayer) {
                try { ytPlayer.mute(); } catch (e) {}
            }
            syncUiState('BGM // ĐÃ TẮT TIẾNG', false);
            return;
        }

        // Trigger unmuted playback at 30% synchronously inside the click gesture
        bgmMuted = false;
        userPaused = false;
        setUnlockPrompt(false);
        if (ytReady && ytPlayer) {
            try { ytPlayer.unMute(); } catch (e) {}
            try { ytPlayer.setVolume(savedVolume); } catch (e) {}
            try { ytPlayer.playVideo(); } catch (e) {}
            syncUiState(`BGM // 再生中 ${savedVolume}%`, true);
        } else {
            syncUiState(`BGM // 読込中 ${savedVolume}%`, false);
            ensureYouTubeApi();
        }
    }

    if (entryGate) {
        entryGate.addEventListener('click', e => {
            if (e.target && e.target.closest && e.target.closest('#btn-gate-mute')) return;
            const x = typeof e.clientX === 'number' && e.clientX > 0 ? e.clientX : window.innerWidth / 2;
            const y = typeof e.clientY === 'number' && e.clientY > 0 ? e.clientY : window.innerHeight / 2;
            enterSite(x, y, false);
        });
        entryGate.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                enterSite(window.innerWidth / 2, window.innerHeight / 2, false);
            }
        });
    }
    gateMuteBtn?.addEventListener('click', e => {
        e.stopPropagation();
        const x = typeof e.clientX === 'number' && e.clientX > 0 ? e.clientX : window.innerWidth - 90;
        const y = typeof e.clientY === 'number' && e.clientY > 0 ? e.clientY : window.innerHeight - 40;
        enterSite(x, y, true);
    });

    function setUnlockPrompt(needed) {
        awaitingUnlock = Boolean(needed);
        if (bgmBarEl) bgmBarEl.classList.toggle('needs-unlock', awaitingUnlock);
    }

    function syncUiState(label, playing) {
        bgmPlaying = Boolean(playing);
        if (stateEl) stateEl.textContent = label;
        if (toggleBtn) toggleBtn.setAttribute('aria-pressed', bgmPlaying ? 'true' : 'false');
        if (toggleIcon) toggleIcon.className = bgmPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play';
        if (eqEl) eqEl.classList.toggle('is-playing', bgmPlaying);
    }

    function unlockAndPlayUnmuted() {
        if (!ytReady || !ytPlayer) return;
        userPaused = false;
        setUnlockPrompt(false);
        if (!bgmMuted) {
            try { ytPlayer.unMute(); } catch (e) {}
            try { ytPlayer.setVolume(savedVolume); } catch (e) {}
        }
        try { ytPlayer.playVideo(); } catch (e) {}
        syncUiState(`BGM // 再生中 ${savedVolume}%`, true);
    }

    // Attach immediate capture-phase gesture listeners at boot (after gate dismissal)
    const onGlobalGesture = e => {
        if (!gateDismissed) return;
        userInteracted = true;
        if (e.target && e.target.closest && e.target.closest('#btn-bgm-toggle, #btn-bgm-mute, #entry-gate, #btn-gate-mute')) return;
        if (ytReady && ytPlayer && (awaitingUnlock || (!bgmPlaying && !userPaused))) {
            unlockAndPlayUnmuted();
        }
    };
    window.addEventListener('pointerdown', onGlobalGesture, { capture: true, passive: true });
    window.addEventListener('click', onGlobalGesture, { capture: true });
    window.addEventListener('keydown', onGlobalGesture, { capture: true });
    window.addEventListener('touchstart', onGlobalGesture, { capture: true, passive: true });

    function renderDrawer() {
        if (!drawerListEl) return;
        const season = getCurrentSeason();
        if (seasonLabelEl) {
            seasonLabelEl.textContent = season === 'winter'
                ? 'PLAYLIST // 冬 BOOST'
                : season === 'summer'
                    ? 'PLAYLIST // 夏 BOOST'
                    : 'PLAYLIST // RANDOM';
        }
        drawerListEl.innerHTML = '';
        const frag = document.createDocumentFragment();
        TRACKS.forEach(track => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `bgm-track-item${track.id === currentTrack.id ? ' active' : ''}`;

            const name = document.createElement('span');
            name.className = 'bgm-track-name';
            name.textContent = track.title;

            const badge = document.createElement('span');
            badge.className = 'bgm-track-badge';
            const boosted = track.season && track.season === season;
            badge.textContent = boosted ? `${track.tag} ★` : track.tag;

            btn.append(name, badge);
            btn.addEventListener('click', () => {
                selectTrack(track, true);
                closeDrawer();
            });
            frag.appendChild(btn);
        });
        drawerListEl.appendChild(frag);
    }

    function openDrawer() {
        if (!drawerEl || !listBtn) return;
        renderDrawer();
        drawerEl.hidden = false;
        listBtn.setAttribute('aria-expanded', 'true');
    }

    function closeDrawer() {
        if (!drawerEl || !listBtn) return;
        drawerEl.hidden = true;
        listBtn.setAttribute('aria-expanded', 'false');
    }

    listBtn?.addEventListener('click', () => {
        if (drawerEl?.hidden) openDrawer();
        else closeDrawer();
    });

    document.addEventListener('click', e => {
        if (drawerEl && !drawerEl.hidden && !e.target.closest('#bgm-dock')) {
            closeDrawer();
        }
    });

    // =========================================================================
    // EASTER EGG VISUAL ENGINE (Canvas + Per-Track Mood FX)
    // =========================================================================
    let particles = [];
    let ripples = [];
    let comets = [];
    let wishMeteors = [];
    let clouds = [];
    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastCometTime = 0;
    let vinylAngle = 0;

    function resizeCanvas() {
        if (!canvas) return;
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function seedParticles(mode) {
        particles = [];
        ripples = [];
        comets = [];
        clouds = [];

        if (mode === 'winter') {
            for (let i = 0; i < 65; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 1.2 + Math.random() * 2.8,
                    vx: -0.35 + Math.random() * 0.7,
                    vy: 0.65 + Math.random() * 1.4,
                    alpha: 0.35 + Math.random() * 0.55,
                    warm: Math.random() < 0.18
                });
            }
        } else if (mode === 'summer') {
            for (let i = 0; i < 34; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 2 + Math.random() * 5,
                    vx: -0.2 + Math.random() * 0.4,
                    vy: -0.3 - Math.random() * 0.5,
                    alpha: 0.16 + Math.random() * 0.36
                });
            }
        } else if (mode === 'suzume') {
            for (let i = 0; i < 42; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 1 + Math.random() * 2.4,
                    vx: -0.15 + Math.random() * 0.3,
                    vy: -0.25 - Math.random() * 0.45,
                    alpha: 0.25 + Math.random() * 0.55,
                    pink: Math.random() < 0.5
                });
            }
        } else if (mode === 'genshin') {
            for (let i = 0; i < 48; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 1 + Math.random() * 2.4,
                    phase: Math.random() * Math.PI * 2,
                    gold: Math.random() < 0.55
                });
            }
        } else if (mode === 'tender') {
            // Slanted melancholic rain streaks + sepia dust
            for (let i = 0; i < 72; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    len: 12 + Math.random() * 18,
                    vy: 5.5 + Math.random() * 4.5,
                    vx: -1.1 - Math.random() * 0.8,
                    alpha: 0.14 + Math.random() * 0.26
                });
            }
        } else if (mode === 'mice-venus') {
            // Drifting retro pixelated Minecraft clouds + fireflies
            for (let i = 0; i < 6; i++) {
                clouds.push({
                    x: Math.random() * width,
                    y: 44 + Math.random() * (height * 0.36),
                    w: 96 + Math.floor(Math.random() * 4) * 32,
                    h: 22 + Math.floor(Math.random() * 2) * 10,
                    vx: 0.25 + Math.random() * 0.25
                });
            }
            for (let i = 0; i < 24; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    size: 4,
                    vx: -0.2 + Math.random() * 0.4,
                    vy: -0.15 - Math.random() * 0.25,
                    alpha: 0.25 + Math.random() * 0.4
                });
            }
        } else if (mode === 'sakana') {
            // Rising bioluminescent ocean bubbles
            for (let i = 0; i < 32; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 3 + Math.random() * 8,
                    vy: -0.55 - Math.random() * 0.9,
                    wobble: Math.random() * Math.PI * 2,
                    alpha: 0.14 + Math.random() * 0.28
                });
            }
        } else if (mode === 'odoriko') {
            // Warm late-night dust motes
            for (let i = 0; i < 28; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 1.5 + Math.random() * 3,
                    vx: -0.15 + Math.random() * 0.3,
                    vy: -0.1 - Math.random() * 0.25,
                    alpha: 0.18 + Math.random() * 0.32
                });
            }
        } else if (mode === 'piero') {
            // Subtle ascending neon magenta/cyan sparks
            for (let i = 0; i < 22; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: 1 + Math.random() * 2,
                    vy: -0.45 - Math.random() * 0.6,
                    pink: Math.random() < 0.5,
                    alpha: 0.18 + Math.random() * 0.36
                });
            }
        }
    }

    function spawnRipple(x, y, maxR = 110, warm = false) {
        ripples.push({ x, y, r: 4, maxR, alpha: 0.55, warm });
        ensureFxLoop();
    }

    function spawnPixelBurst(originX, originY, color) {
        if (!isFxActive()) return;
        for (let i = 0; i < 18; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2.2 + Math.random() * 5.2;
            particles.push({
                pixel: true,
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1.5,
                size: 4 + Math.floor(Math.random() * 5),
                life: 1,
                color
            });
        }
    }

    function spawnWishMeteor(isFiveStar) {
        wishMeteors.push({
            x: -80,
            y: height * (0.12 + Math.random() * 0.25),
            vx: Math.max(12, width * 0.02),
            vy: Math.max(4, height * 0.008),
            life: 1,
            gold: isFiveStar
        });
        ensureFxLoop();
    }

    function spawnComet() {
        comets.push({
            x: -100,
            y: Math.random() * height * 0.45,
            vx: 6 + Math.random() * 5,
            vy: 1.6 + Math.random() * 1.4,
            len: 140 + Math.random() * 120,
            life: 1,
            pink: Math.random() < 0.5
        });
    }

    function getSongElapsedSeconds() {
        if (ytReady && ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
            try {
                const t = ytPlayer.getCurrentTime();
                if (t > 0) return t;
            } catch (e) {}
        }
        return (performance.now() - trackStartEpoch) / 1000;
    }

    function drawEasterFrame(now) {
        rafId = null;
        if (!ctx || !canvas) return;
        ctx.clearRect(0, 0, width, height);
        if (!isFxActive()) return;

        const mode = currentTrack.mode;
        let keepRunning = false;

        if (mode === 'suzume') {
            keepRunning = true;
            const elapsed = getSongElapsedSeconds();
            const bpm = currentTrack.bpm || 78;
            const beatDur = 60 / bpm;
            const beatFrac = (elapsed % beatDur) / beatDur;
            const beatPulse = Math.pow(1 - beatFrac, 3);
            const isChorus = elapsed > 60 && elapsed < 210;

            const doorX = width * 0.76;
            const doorY = height * 0.48;
            const doorW = Math.min(92, width * 0.14);
            const doorH = doorW * 1.85;
            const glowR = 110 + beatPulse * (isChorus ? 130 : 75);

            const rad = ctx.createRadialGradient(doorX, doorY, 10, doorX, doorY, glowR);
            rad.addColorStop(0, `rgba(255, 196, 130, ${0.28 + beatPulse * 0.34})`);
            rad.addColorStop(0.5, `rgba(244, 114, 182, ${0.14 + beatPulse * 0.18})`);
            rad.addColorStop(1, 'rgba(8, 7, 18, 0)');
            ctx.fillStyle = rad;
            ctx.beginPath();
            ctx.arc(doorX, doorY, glowR, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = `rgba(255, 224, 178, ${0.42 + beatPulse * 0.5})`;
            ctx.lineWidth = 2 + beatPulse * 2;
            ctx.strokeRect(doorX - doorW / 2, doorY - doorH / 2, doorW, doorH);

            if (now - lastCometTime > (isChorus ? 2400 : 4800)) {
                spawnComet();
                lastCometTime = now;
            }
            comets = comets.filter(c => c.life > 0 && c.x < width + c.len);
            comets.forEach(c => {
                c.x += c.vx; c.y += c.vy; c.life -= 0.006;
                const grad = ctx.createLinearGradient(c.x, c.y, c.x - c.len, c.y - c.len * (c.vy / c.vx));
                grad.addColorStop(0, c.pink ? `rgba(255, 168, 210, ${c.life})` : `rgba(125, 232, 255, ${c.life})`);
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.strokeStyle = grad;
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.moveTo(c.x, c.y);
                ctx.lineTo(c.x - c.len, c.y - c.len * (c.vy / c.vx));
                ctx.stroke();
            });

            particles.forEach(p => {
                if (p.pixel) return;
                p.x += p.vx; p.y += p.vy;
                if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
                ctx.fillStyle = p.pink
                    ? `rgba(255, 168, 210, ${Math.min(1, p.alpha + beatPulse * 0.25)})`
                    : `rgba(245, 184, 65, ${Math.min(1, p.alpha + beatPulse * 0.25)})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r * (1 + beatPulse * 0.35), 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (mode === 'tender') {
            keepRunning = true;
            // Rain streaks
            ctx.lineWidth = 1.1;
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.y > height + 20) {
                    if (Math.random() < 0.08) spawnRipple(p.x, height - 20 - Math.random() * 140, 68, false);
                    p.y = -20; p.x = Math.random() * (width + 120);
                }
                if (p.x < -30) p.x = width + 30;
                ctx.strokeStyle = `rgba(147, 181, 211, ${p.alpha})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x + p.vx * 2.2, p.y + p.len);
                ctx.stroke();
            });
            // Expanding memory / rain ripples
            ripples = ripples.filter(r => r.alpha > 0.01);
            ripples.forEach(r => {
                r.r += 1.4;
                r.alpha *= 0.965;
                ctx.strokeStyle = r.warm
                    ? `rgba(217, 182, 140, ${r.alpha})`
                    : `rgba(147, 181, 211, ${r.alpha})`;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.ellipse(r.x, r.y, r.r, r.r * 0.42, 0, 0, Math.PI * 2);
                ctx.stroke();
            });
        } else if (mode === 'mice-venus') {
            keepRunning = true;
            // Retro pixel clouds
            clouds.forEach(c => {
                c.x += c.vx;
                if (c.x > width + 20) c.x = -c.w - 20;
                ctx.fillStyle = 'rgba(242, 240, 230, 0.08)';
                ctx.fillRect(Math.round(c.x), Math.round(c.y), c.w, c.h);
                ctx.fillRect(Math.round(c.x + 18), Math.round(c.y - 10), Math.round(c.w * 0.6), 10);
            });
            // Nostalgic square fireflies
            particles.forEach(p => {
                if (p.pixel) return;
                p.x += p.vx; p.y += p.vy;
                if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
                ctx.fillStyle = `rgba(255, 255, 85, ${p.alpha})`;
                ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
            });
        } else if (mode === 'winter') {
            keepRunning = true;
            const bloom = ctx.createRadialGradient(width * 0.5, height * 0.92, 20, width * 0.5, height * 0.92, width * 0.55);
            bloom.addColorStop(0, 'rgba(255, 158, 66, 0.16)');
            bloom.addColorStop(1, 'rgba(255, 158, 66, 0)');
            ctx.fillStyle = bloom;
            ctx.fillRect(0, 0, width, height);

            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.y > height + 8) { p.y = -8; p.x = Math.random() * width; }
                if (p.x < -8) p.x = width + 8;
                if (p.x > width + 8) p.x = -8;
                ctx.fillStyle = p.warm ? `rgba(255, 184, 92, ${p.alpha})` : `rgba(235, 244, 255, ${p.alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (mode === 'summer') {
            keepRunning = true;
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width; }
                ctx.fillStyle = `rgba(251, 146, 60, ${p.alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (mode === 'genshin') {
            keepRunning = true;
            particles.forEach(p => {
                p.phase += 0.03;
                const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));
                ctx.fillStyle = p.gold ? `rgba(245, 184, 65, ${alpha})` : `rgba(192, 132, 252, ${alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (mode === 'sakana') {
            keepRunning = true;
            particles.forEach(p => {
                p.wobble += 0.025;
                p.y += p.vy;
                const bx = p.x + Math.sin(p.wobble) * 14;
                if (p.y < -16) { p.y = height + 16; p.x = Math.random() * width; }
                ctx.strokeStyle = `rgba(56, 248, 226, ${p.alpha})`;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(bx, p.y, p.r, 0, Math.PI * 2);
                ctx.stroke();
            });
        } else if (mode === 'odoriko') {
            keepRunning = true;
            vinylAngle += 0.008;
            // Subtle vinyl record rings on far right
            const vx = width * 0.88;
            const vy = height * 0.24;
            ctx.save();
            ctx.translate(vx, vy);
            ctx.rotate(vinylAngle);
            [56, 78, 102].forEach((r, idx) => {
                ctx.strokeStyle = idx === 1 ? 'rgba(255, 107, 107, 0.16)' : 'rgba(244, 211, 94, 0.12)';
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(0, 0, r, 0, Math.PI * 1.65);
                ctx.stroke();
            });
            ctx.restore();
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
                ctx.fillStyle = `rgba(244, 211, 94, ${p.alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
        } else if (mode === 'piero') {
            keepRunning = true;
            particles.forEach(p => {
                p.y += p.vy;
                if (p.y < -8) { p.y = height + 8; p.x = Math.random() * width; }
                ctx.fillStyle = p.pink ? `rgba(255, 77, 141, ${p.alpha})` : `rgba(34, 211, 238, ${p.alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        // Pixel burst particles (Minecraft cube click)
        const remaining = [];
        particles.forEach(p => {
            if (!p.pixel) { remaining.push(p); return; }
            p.x += p.vx; p.y += p.vy; p.vy += 0.16; p.life -= 0.035;
            if (p.life > 0) {
                ctx.globalAlpha = p.life;
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size);
                ctx.globalAlpha = 1;
                remaining.push(p);
                keepRunning = true;
            }
        });
        particles = remaining;

        // Genshin Wish Meteors
        wishMeteors = wishMeteors.filter(m => m.life > 0 && m.x < width + 220);
        wishMeteors.forEach(m => {
            keepRunning = true;
            m.x += m.vx; m.y += m.vy; m.life -= 0.018;
            const tail = 220;
            const grad = ctx.createLinearGradient(m.x, m.y, m.x - tail, m.y - tail * (m.vy / m.vx));
            grad.addColorStop(0, m.gold ? '#FFF5C2' : '#E9D5FF');
            grad.addColorStop(0.35, m.gold ? '#F5B841' : '#A855F7');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(m.x - tail, m.y - tail * (m.vy / m.vx));
            ctx.stroke();
            ctx.fillStyle = m.gold ? '#FFF5C2' : '#E9D5FF';
            ctx.beginPath();
            ctx.arc(m.x, m.y, 7, 0, Math.PI * 2);
            ctx.fill();
        });

        if (keepRunning) {
            rafId = requestAnimationFrame(drawEasterFrame);
        }
    }

    function ensureFxLoop() {
        if (!rafId && isFxActive()) {
            rafId = requestAnimationFrame(drawEasterFrame);
        }
    }

    function applyEasterEggs(track) {
        trackStartEpoch = performance.now();
        // Always update global site theme for EVERY track (random OR manual!)
        document.documentElement.setAttribute('data-bgm-theme', track.theme || 'piero');

        // Suzume backdrop
        if (suzumeBackdrop) {
            if (track.mode === 'suzume' && track.bgImage) {
                const probe = new Image();
                probe.onload = () => {
                    if (currentTrack.id === track.id) {
                        suzumeBackdrop.style.backgroundImage = `url('${track.bgImage}')`;
                        suzumeBackdrop.classList.add('active');
                    }
                };
                probe.onerror = () => {
                    if (currentTrack.id === track.id && track.bgFallback) {
                        suzumeBackdrop.style.backgroundImage = `url('${track.bgFallback}')`;
                        suzumeBackdrop.classList.add('active');
                    }
                };
                probe.src = track.bgImage;
            } else {
                suzumeBackdrop.classList.remove('active');
            }
        }

        // Minecraft 3D Block (Dreiton & Mice on Venus)
        const isMc = track.mode === 'minecraft' || track.mode === 'mice-venus';
        if (mcWidget) mcWidget.hidden = !isMc;
        if (isMc && mcKicker) {
            mcKicker.textContent = track.mode === 'mice-venus' ? 'BETA 1.7.3 // MC' : 'DREITON // 4:00+';
        }
        if (track.mode === 'mice-venus') {
            mcBlockIdx = 0;
            if (mcCube) mcCube.setAttribute('data-block', 'grass');
            if (mcBlockName) mcBlockName.textContent = 'GRASS BLOCK';
        }
        if (mcSplashBtn) mcSplashBtn.hidden = track.mode !== 'mice-venus';

        // Genshin Wish Widget (Happy Journey)
        if (genshinEgg) genshinEgg.hidden = track.mode !== 'genshin';

        // Tender Strength Nostalgia Widget
        if (tenderEgg) tenderEgg.hidden = track.mode !== 'tender';

        seedParticles(track.mode);
        ensureFxLoop();
    }

    window.addEventListener('mahiru-fx-change', () => {
        if (isFxActive()) {
            seedParticles(currentTrack.mode);
            ensureFxLoop();
        } else if (ctx && canvas) {
            ctx.clearRect(0, 0, width, height);
        }
    });

    // =========================================================================
    // INTERACTIVE 3D MINECRAFT CUBE & SPLASH TEXT
    // =========================================================================
    let mcRotX = -22;
    let mcRotY = 34;
    let mcBlockIdx = 0;
    let mcSplashIdx = 0;
    let mcDragging = false;
    let mcDragged = false;
    let mcStartX = 0;
    let mcStartY = 0;
    const mcBurstColors = {
        grass: '#5CB338',
        diamond: '#22D3EE',
        redstone: '#EF4444',
        amethyst: '#C084FC',
        obsidian: '#A855F7'
    };

    function updateMcTransform() {
        if (mcCube) {
            mcCube.style.transform = `rotateX(${mcRotX.toFixed(1)}deg) rotateY(${mcRotY.toFixed(1)}deg)`;
        }
    }

    function cycleMcBlock() {
        mcBlockIdx = (mcBlockIdx + 1) % MC_BLOCKS.length;
        const blk = MC_BLOCKS[mcBlockIdx];
        if (mcCube) {
            mcCube.setAttribute('data-block', blk.id);
            mcCube.classList.remove('is-popping');
            void mcCube.offsetWidth;
            mcCube.classList.add('is-popping');
        }
        if (mcBlockName) mcBlockName.textContent = blk.name;
        if (mcScene) {
            const rect = mcScene.getBoundingClientRect();
            spawnPixelBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, mcBurstColors[blk.id] || '#22D3EE');
            ensureFxLoop();
        }
    }

    mcScene?.addEventListener('pointerdown', e => {
        mcDragging = true;
        mcDragged = false;
        mcStartX = e.clientX;
        mcStartY = e.clientY;
        mcScene.setPointerCapture?.(e.pointerId);
    });
    mcScene?.addEventListener('pointermove', e => {
        if (!mcDragging) return;
        const dx = e.clientX - mcStartX;
        const dy = e.clientY - mcStartY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) mcDragged = true;
        mcRotY += dx * 0.7;
        mcRotX = Math.max(-85, Math.min(85, mcRotX - dy * 0.7));
        mcStartX = e.clientX;
        mcStartY = e.clientY;
        updateMcTransform();
    });
    mcScene?.addEventListener('pointerup', () => {
        if (!mcDragging) return;
        mcDragging = false;
        if (!mcDragged) cycleMcBlock();
    });
    mcScene?.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            cycleMcBlock();
        }
    });
    mcSplashBtn?.addEventListener('click', () => {
        mcSplashIdx = (mcSplashIdx + 1) % MC_SPLASHES.length;
        mcSplashBtn.textContent = MC_SPLASHES[mcSplashIdx];
    });
    setInterval(() => {
        if (mcWidget && !mcWidget.hidden && !mcDragging && isFxActive()) {
            mcRotY += 0.65;
            updateMcTransform();
        }
    }, 32);
    btnCloseMc?.addEventListener('click', () => {
        if (mcWidget) mcWidget.hidden = true;
    });

    // =========================================================================
    // GENSHIN IMPACT WISH & TENDER STRENGTH MEMORY WIDGETS
    // =========================================================================
    genshinWishBtn?.addEventListener('click', () => {
        const isFive = Math.random() < 0.45;
        const pool = GENSHIN_DROPS.filter(d => d.rarity === (isFive ? 5 : 4));
        const pick = pool[Math.floor(Math.random() * pool.length)];
        if (genshinResultEl && pick) {
            genshinResultEl.textContent = pick.text;
            genshinResultEl.classList.toggle('is-5star', pick.rarity === 5);
            genshinResultEl.classList.toggle('is-4star', pick.rarity === 4);
        }
        spawnWishMeteor(isFive);
    });
    btnCloseGenshin?.addEventListener('click', () => {
        if (genshinEgg) genshinEgg.hidden = true;
    });

    let tenderIdx = 0;
    tenderMemBtn?.addEventListener('click', () => {
        tenderIdx = (tenderIdx + 1) % TENDER_QUOTES.length;
        if (tenderQuoteEl) tenderQuoteEl.textContent = TENDER_QUOTES[tenderIdx];
        spawnRipple(width * 0.52, height * 0.46, 220, true);
        spawnRipple(width * 0.38, height * 0.62, 160, false);
    });
    btnCloseTender?.addEventListener('click', () => {
        if (tenderEgg) tenderEgg.hidden = true;
    });

    // =========================================================================
    // TRACK DISPLAY & YOUTUBE IFRAME API (AUTOPLAY 30% + GESTURE UNLOCK)
    // =========================================================================
    function displayTrackMeta(track) {
        if (titleEl) titleEl.textContent = track.title;
        if (gateTrackEl) gateTrackEl.textContent = `♪ ${track.title} [${track.tag}]`;
        if (modeTagEl) modeTagEl.textContent = track.tag;
        const url = buildWatchUrl(track);
        if (ytLinkEl) ytLinkEl.href = url;
        if (drawerYtEl) drawerYtEl.href = url;
        if (drawerEl && !drawerEl.hidden) renderDrawer();
        applyEasterEggs(track);
    }

    function loadTrackIntoPlayer(track, autoPlay = true) {
        if (!ytReady || !ytPlayer) return;
        const payload = { videoId: track.id, startSeconds: track.startSeconds || 0 };
        ytPlayer.setVolume(savedVolume);
        if (autoPlay) {
            userPaused = false;
            if (!bgmMuted) {
                try { ytPlayer.unMute(); } catch (e) {}
            }
            setUnlockPrompt(false);
            ytPlayer.loadVideoById(payload);
        } else {
            ytPlayer.cueVideoById(payload);
        }
    }

    function selectTrack(track, playNow = true) {
        currentTrack = track;
        displayTrackMeta(track);
        if (ytReady && ytPlayer) {
            syncUiState(playNow ? 'BGM // 読込中' : 'BGM // 再生待機', playNow);
            loadTrackIntoPlayer(track, playNow);
        } else {
            ensureYouTubeApi();
        }
    }

    function nextRandomTrack() {
        selectTrack(pickWeightedTrack(currentTrack.id), true);
    }

    function togglePlay() {
        if (ytReady && ytPlayer) {
            if (awaitingUnlock) {
                unlockAndPlayUnmuted();
                return;
            }
            if (bgmPlaying) {
                userPaused = true;
                ytPlayer.pauseVideo();
            } else {
                unlockAndPlayUnmuted();
            }
            return;
        }
        userPaused = false;
        syncUiState('BGM // 読込中', false);
        ensureYouTubeApi();
    }

    function setIframeAllowAttr(player) {
        try {
            const iframe = player && typeof player.getIframe === 'function' ? player.getIframe() : null;
            if (iframe) {
                iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
            }
        } catch (e) {}
    }

    function createYtPlayer() {
        if (ytFallbackTimer) { clearTimeout(ytFallbackTimer); ytFallbackTimer = null; }
        const config = {
            height: '2',
            width: '2',
            videoId: currentTrack.id,
            playerVars: {
                autoplay: 0,
                mute: 0,
                controls: 0,
                playsinline: 1,
                enablejsapi: 1,
                rel: 0,
                start: currentTrack.startSeconds || 0
            },
            events: {
                onReady: event => {
                    ytReady = true;
                    ytLoading = false;
                    setIframeAllowAttr(event.target);
                    event.target.setVolume(savedVolume);

                    // If user already clicked the Entry Gate before YouTube finished booting
                    if (gateTriggered) {
                        if (gateMuted) {
                            event.target.mute();
                            syncUiState('BGM // ĐÃ TẮT TIẾNG', false);
                        } else {
                            event.target.unMute();
                            event.target.playVideo();
                            syncUiState(`BGM // 再生中 ${savedVolume}%`, true);
                        }
                    } else if (!entryGate) {
                        event.target.unMute();
                        event.target.playVideo();
                    } else {
                        syncUiState(`BGM // 接続待機 (${savedVolume}%)`, false);
                    }
                },
                onStateChange: event => {
                    if (!window.YT || !window.YT.PlayerState) return;
                    const st = event.data;
                    if (st === window.YT.PlayerState.PLAYING) {
                        const playerMuted = typeof event.target.isMuted === 'function' && event.target.isMuted();
                        if (awaitingUnlock || (playerMuted && !bgmMuted && !userInteracted)) {
                            setUnlockPrompt(true);
                            syncUiState(`BGM // BẤM ĐỂ BẬT TIẾNG (${savedVolume}%)`, false);
                        } else {
                            setUnlockPrompt(false);
                            syncUiState(`BGM // 再生中 ${savedVolume}%`, true);
                        }
                    } else if (st === window.YT.PlayerState.PAUSED) {
                        if (!awaitingUnlock) syncUiState('BGM // 一時停止', false);
                    } else if (st === window.YT.PlayerState.BUFFERING) {
                        if (!awaitingUnlock) syncUiState('BGM // 読込中', true);
                    } else if (st === window.YT.PlayerState.ENDED) {
                        nextRandomTrack();
                    }
                },
                onError: () => {
                    ytLoading = false;
                    setUnlockPrompt(false);
                    syncUiState('BGM // YTで再生 ↗', false);
                }
            }
        };
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            config.playerVars.origin = window.location.origin;
        }
        ytPlayer = new window.YT.Player('yt-bgm-mount', config);
        setIframeAllowAttr(ytPlayer);
    }

    function ensureYouTubeApi() {
        if (ytReady || ytLoading) return;
        ytLoading = true;
        if (window.YT && window.YT.Player) {
            createYtPlayer();
            return;
        }
        const prevReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
            if (typeof prevReady === 'function') prevReady();
            createYtPlayer();
        };
        ytFallbackTimer = setTimeout(() => {
            if (!ytReady && ytLoading) {
                ytLoading = false;
                syncUiState('BGM // YTで再生 ↗', false);
            }
        }, 6500);
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = () => {
            if (ytFallbackTimer) { clearTimeout(ytFallbackTimer); ytFallbackTimer = null; }
            ytLoading = false;
            syncUiState('BGM // YTで再生 ↗', false);
        };
        document.head.appendChild(tag);
    }

    // Bind controls
    toggleBtn?.addEventListener('click', togglePlay);
    nextBtn?.addEventListener('click', nextRandomTrack);
    muteBtn?.addEventListener('click', () => {
        bgmMuted = !bgmMuted;
        muteBtn.setAttribute('aria-pressed', bgmMuted ? 'true' : 'false');
        if (muteIcon) muteIcon.className = bgmMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
        if (ytReady && ytPlayer) {
            if (bgmMuted) ytPlayer.mute();
            else ytPlayer.unMute();
        }
    });
    volumeInput?.addEventListener('input', e => {
        savedVolume = Number(e.target.value);
        try { localStorage.setItem(VOLUME_KEY, String(savedVolume)); } catch (err) {}
        if (bgmPlaying && stateEl) stateEl.textContent = `BGM // 再生中 ${savedVolume}%`;
        if (ytReady && ytPlayer) {
            ytPlayer.setVolume(savedVolume);
            if (savedVolume === 0 && !bgmMuted) {
                bgmMuted = true;
                muteBtn?.setAttribute('aria-pressed', 'true');
                if (muteIcon) muteIcon.className = 'fa-solid fa-volume-xmark';
            } else if (savedVolume > 0 && bgmMuted) {
                bgmMuted = false;
                ytPlayer.unMute();
                muteBtn?.setAttribute('aria-pressed', 'false');
                if (muteIcon) muteIcon.className = 'fa-solid fa-volume-high';
            }
        }
    });

    window.mahiruBgm = {
        togglePlay,
        nextRandom: nextRandomTrack,
        selectTrackById: id => {
            const found = TRACKS.find(t => t.id === id);
            if (found) selectTrack(found, true);
        },
        getTracks: () => TRACKS.slice(),
        getCurrentTrack: () => currentTrack,
        getSeason: getCurrentSeason
    };

    displayTrackMeta(currentTrack);
    syncUiState(`BGM // 読込中 ${savedVolume}%`, false);
    ensureYouTubeApi();
})();
