/**
 * Mahiru7229 // Experimental Anti-Design Stage Controller
 * Live Discord Presence (Lanyard), YouTube BGM Player (Hr2XKDeHHIY),
 * Typewriter cycling text, Katakana hover scramble, Scroll reveal,
 * Spatial Works Strip (4 items), Void overlay, Discord copy, Command HUD.
 */

(() => {
    const COLOR_SCHEME_KEY = 'mahiru_color_scheme';
    const HUD_FX_KEY = 'mahiru_hud_fx';
    const DISCORD_ID = '748439531761434676';
    const YT_VIDEO_ID = 'Hr2XKDeHHIY';
    const KATAKANA_GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノマミムメモラリルレロ729';

    const TYPEWRITER_PHRASES = [
        'Mình thích làm mạch điện tử',
        'Mình thích chơi game',
        'Mình thích nghe nhạc',
        'Mình thích anime'
    ];

    const WORKS_LIST = [
        { title: 'MCW Launcher: Rust Edition (v1.4.0)', sub: 'Rust / egui / 8 Loaders', run: () => window.open('https://mcwlauncher.pages.dev/', '_blank', 'noopener') },
        { title: 'MCW Web Portal & Edge CDN (v1.4.0)', sub: 'React / Vite / Cloudflare Pages', run: () => window.open('https://github.com/mahiru7229/mcw-web', '_blank', 'noopener') },
        { title: 'Beyond the Horizon (Java 25)', sub: 'PaperMC / 6 Roles / Datapacks', run: () => { document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' }); } },
        { title: "The MCW '27 Wiki (EN/VI)", sub: '13 Minigames / Static Wiki', run: () => { window.location.href = './mcwmcc/'; } }
    ];

    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const finePointerQuery = window.matchMedia ? window.matchMedia('(pointer: fine)') : null;

    function isFxActive() {
        return document.documentElement.getAttribute('data-fx') === 'on' && !(reducedMotionQuery && reducedMotionQuery.matches);
    }

    // 1. Live Vietnam Clock (Asia/Ho_Chi_Minh)
    const clockEl = document.getElementById('hud-clock');
    let clockFmt = null;
    try {
        clockFmt = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Ho_Chi_Minh',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
    } catch (e) {}

    function updateClock() {
        if (!clockEl) return;
        const now = new Date();
        clockEl.textContent = `${clockFmt ? clockFmt.format(now) : now.toTimeString().slice(0, 8)} ICT`;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // 2. Dark / Light Scheme Switch
    const themeBtn = document.getElementById('btn-color-scheme');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyColorScheme(scheme, persist = false) {
        const normalized = scheme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-color-scheme', normalized);
        if (themeBtn) themeBtn.textContent = normalized === 'dark' ? '[DARK]' : '[LIGHT]';
        if (themeMeta) themeMeta.setAttribute('content', normalized === 'dark' ? '#080712' : '#F4F2FA');
        if (persist) {
            try { localStorage.setItem(COLOR_SCHEME_KEY, normalized); } catch (e) {}
        }
    }

    function toggleColorScheme() {
        const cur = document.documentElement.getAttribute('data-color-scheme') || 'dark';
        applyColorScheme(cur === 'dark' ? 'light' : 'dark', true);
    }

    applyColorScheme(document.documentElement.getAttribute('data-color-scheme') || 'dark', false);
    themeBtn?.addEventListener('click', toggleColorScheme);

    // 3. FX Switch (on / off)
    const fxBtn = document.getElementById('btn-toggle-fx');
    const heroArtwork = document.getElementById('hero-artwork');
    const crossX = document.getElementById('crosshair-x');
    const crossY = document.getElementById('crosshair-y');
    const telemetryEl = document.getElementById('cursor-telemetry');
    const twEl = document.getElementById('typewriter-text');

    function applyFxMode(mode, persist = false) {
        const normalized = mode === 'off' ? 'off' : 'on';
        document.documentElement.setAttribute('data-fx', normalized);
        if (fxBtn) {
            fxBtn.setAttribute('aria-pressed', normalized === 'on' ? 'true' : 'false');
            fxBtn.textContent = normalized === 'on' ? '[FX:ON]' : '[FX:OFF]';
        }
        if (normalized === 'off') {
            if (heroArtwork) heroArtwork.style.transform = '';
            if (crossX) crossX.style.opacity = '0';
            if (crossY) crossY.style.opacity = '0';
            if (twEl) twEl.textContent = TYPEWRITER_PHRASES[0];
            document.querySelectorAll('.reveal-el').forEach(el => {
                el.classList.remove('pending-reveal');
                el.classList.add('is-visible');
            });
        }
        if (persist) {
            try { localStorage.setItem(HUD_FX_KEY, normalized); } catch (e) {}
        }
    }

    function toggleFxMode() {
        const cur = document.documentElement.getAttribute('data-fx') || 'on';
        applyFxMode(cur === 'on' ? 'off' : 'on', true);
    }

    applyFxMode(document.documentElement.getAttribute('data-fx') || 'on', false);
    fxBtn?.addEventListener('click', toggleFxMode);

    // 4. Live Discord Presence via Lanyard REST + WebSocket
    const discordAvatarEl = document.getElementById('discord-avatar');
    const discordHandleEl = document.getElementById('discord-handle');
    const discordDotEl = document.getElementById('discord-status-dot');
    const discordStatusEl = document.getElementById('discord-status-text');
    const discordActivityEl = document.getElementById('discord-activity');
    const discordCopyLabel = document.getElementById('discord-copy-label');
    let lastDiscordStatus = 'OFFLINE';
    let lastDiscordHandle = '@mahiru7229';

    function applyDiscordPresence(data) {
        if (!data || !data.discord_user) return;
        const user = data.discord_user;
        const status = ['online', 'idle', 'dnd', 'offline'].includes(data.discord_status)
            ? data.discord_status
            : 'offline';
        const statusUpper = status.toUpperCase();
        lastDiscordStatus = statusUpper;

        if (user.username) {
            lastDiscordHandle = `@${user.username}`;
            if (discordHandleEl) discordHandleEl.textContent = `@${user.username.toUpperCase()}`;
        }

        if (discordAvatarEl && user.avatar) {
            const ext = user.avatar.startsWith('a_') ? 'gif' : 'webp';
            const nextSrc = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=128`;
            discordAvatarEl.onerror = () => {
                discordAvatarEl.onerror = null;
                discordAvatarEl.src = './assets/img/avatar/user_avatar.webp';
            };
            discordAvatarEl.src = nextSrc;
        }

        if (discordDotEl) discordDotEl.setAttribute('data-status', status);
        if (discordStatusEl) discordStatusEl.textContent = statusUpper;

        let activityText = '待機中 // DANANG 16.05N';
        if (data.listening_to_spotify && data.spotify) {
            activityText = `♪ ${data.spotify.song} - ${data.spotify.artist}`;
        } else if (Array.isArray(data.activities) && data.activities.length > 0) {
            const rich = data.activities.find(a => a.type === 0 || a.type === 1 || a.type === 3);
            const custom = data.activities.find(a => a.type === 4 && a.state);
            if (rich && rich.name) {
                activityText = `PLAYING ${rich.name}`;
            } else if (custom && custom.state) {
                activityText = custom.state;
            }
        }
        if (discordActivityEl) discordActivityEl.textContent = activityText;
        if (discordCopyLabel && !discordCopyLabel.dataset.copied) {
            discordCopyLabel.textContent = `${statusUpper} - ${lastDiscordHandle} [COPY]`;
        }
    }

    let lanyardWs = null;
    let lanyardHeartbeat = null;
    let lanyardRetries = 0;

    function connectLanyardSocket() {
        if (typeof WebSocket === 'undefined') return;
        try {
            lanyardWs = new WebSocket('wss://api.lanyard.rest/socket');
        } catch (e) {
            return;
        }

        lanyardWs.addEventListener('message', event => {
            try {
                const msg = JSON.parse(event.data);
                if (msg.op === 1 && msg.d && msg.d.heartbeat_interval) {
                    if (lanyardHeartbeat) clearInterval(lanyardHeartbeat);
                    lanyardHeartbeat = setInterval(() => {
                        if (lanyardWs && lanyardWs.readyState === WebSocket.OPEN) {
                            lanyardWs.send(JSON.stringify({ op: 3 }));
                        }
                    }, msg.d.heartbeat_interval);
                    lanyardWs.send(JSON.stringify({
                        op: 2,
                        d: { subscribe_to_id: DISCORD_ID }
                    }));
                } else if (msg.op === 0 && (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE')) {
                    applyDiscordPresence(msg.d);
                }
            } catch (e) {}
        });

        lanyardWs.addEventListener('close', () => {
            if (lanyardHeartbeat) {
                clearInterval(lanyardHeartbeat);
                lanyardHeartbeat = null;
            }
            if (lanyardRetries < 3) {
                lanyardRetries += 1;
                setTimeout(connectLanyardSocket, 10000);
            }
        });

        lanyardWs.addEventListener('error', () => {
            try { lanyardWs?.close(); } catch (e) {}
        });
    }

    async function initDiscordPresence() {
        try {
            const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);
            if (res.ok) {
                const json = await res.json();
                if (json && json.success && json.data) {
                    applyDiscordPresence(json.data);
                }
            }
        } catch (e) {}
        connectLanyardSocket();
    }
    initDiscordPresence();

    // 5. Typewriter Cycling Engine (JP + VI)
    if (twEl) {
        let phraseIdx = 0;
        let charIdx = TYPEWRITER_PHRASES[0].length;
        let isDeleting = true;

        function tickTypewriter() {
            if (!isFxActive()) {
                twEl.textContent = TYPEWRITER_PHRASES[0];
                setTimeout(tickTypewriter, 900);
                return;
            }
            const target = TYPEWRITER_PHRASES[phraseIdx];
            if (isDeleting) {
                charIdx -= 1;
                twEl.textContent = target.slice(0, Math.max(0, charIdx));
                if (charIdx <= 0) {
                    isDeleting = false;
                    phraseIdx = (phraseIdx + 1) % TYPEWRITER_PHRASES.length;
                    setTimeout(tickTypewriter, 320);
                    return;
                }
                setTimeout(tickTypewriter, 24);
            } else {
                charIdx += 1;
                twEl.textContent = target.slice(0, charIdx);
                if (charIdx >= target.length) {
                    isDeleting = true;
                    setTimeout(tickTypewriter, 2200);
                    return;
                }
                setTimeout(tickTypewriter, 50);
            }
        }
        setTimeout(tickTypewriter, 1800);
    }

    // 6. Katakana Hover Scramble on Portal Titles
    document.querySelectorAll('[data-scramble]').forEach(el => {
        const original = el.dataset.scramble;
        let scrambleTimer = null;

        el.closest('.portal-slash')?.addEventListener('pointerenter', () => {
            if (!isFxActive() || (finePointerQuery && !finePointerQuery.matches)) return;
            if (scrambleTimer) clearInterval(scrambleTimer);
            let step = 0;
            scrambleTimer = setInterval(() => {
                step += 1;
                const out = original.split('').map((ch, idx) => {
                    if (ch === ' ' || ch === "'") return ch;
                    if (idx < step / 1.5) return ch;
                    return KATAKANA_GLYPHS[Math.floor(Math.random() * KATAKANA_GLYPHS.length)];
                }).join('');
                el.textContent = out;
                if (step >= original.length * 1.6) {
                    clearInterval(scrambleTimer);
                    scrambleTimer = null;
                    el.textContent = original;
                }
            }, 26);
        });
    });

    // 7. Scroll-Reveal Observer (keeps horizontal monoliths always visible + fast-scroll safety net)
    const revealEls = Array.from(document.querySelectorAll('.reveal-el:not(.work-monolith)'));
    function revealInView() {
        const vh = window.innerHeight || 800;
        revealEls.forEach(el => {
            if (!el.classList.contains('pending-reveal')) return;
            const rect = el.getBoundingClientRect();
            if (rect.top < vh + 80) {
                el.classList.remove('pending-reveal');
                el.classList.add('is-visible');
            }
        });
    }
    if (isFxActive() && 'IntersectionObserver' in window) {
        revealEls.forEach(el => el.classList.add('pending-reveal'));
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('pending-reveal');
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
        revealEls.forEach(el => io.observe(el));
        window.addEventListener('scroll', revealInView, { passive: true });
        revealInView();
    }

    // 8. Desktop Pointer Crosshair + Telemetry + Hero Parallax
    let pointerRaf = null;
    let lastClientX = 0;
    let lastClientY = 0;

    window.addEventListener('pointermove', e => {
        if (!isFxActive() || (finePointerQuery && !finePointerQuery.matches)) return;
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        if (pointerRaf) return;
        pointerRaf = requestAnimationFrame(() => {
            if (crossX) {
                crossX.style.opacity = '1';
                crossX.style.transform = `translateY(${lastClientY}px)`;
            }
            if (crossY) {
                crossY.style.opacity = '1';
                crossY.style.transform = `translateX(${lastClientX}px)`;
            }
            if (telemetryEl) {
                const px = String(Math.round(lastClientX)).padStart(4, '0');
                const py = String(Math.round(lastClientY)).padStart(4, '0');
                telemetryEl.textContent = `X:${px} Y:${py} // 観測中`;
            }
            if (heroArtwork) {
                const relX = lastClientX / (window.innerWidth || 1) - 0.5;
                const relY = lastClientY / (window.innerHeight || 1) - 0.5;
                const tx = Math.max(-14, Math.min(14, relX * -24));
                const ty = Math.max(-10, Math.min(10, relY * -18));
                heroArtwork.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
            }
            pointerRaf = null;
        });
    });

    document.addEventListener('pointerleave', () => {
        if (crossX) crossX.style.opacity = '0';
        if (crossY) crossY.style.opacity = '0';
        if (heroArtwork) heroArtwork.style.transform = '';
    });

    // 9. YouTube BGM Player (Hr2XKDeHHIY - Lazy loads IFrame API on first Play click)
    const bgmToggleBtn = document.getElementById('btn-bgm-toggle');
    const bgmToggleIcon = document.getElementById('bgm-toggle-icon');
    const bgmMuteBtn = document.getElementById('btn-bgm-mute');
    const bgmMuteIcon = document.getElementById('bgm-mute-icon');
    const bgmVolumeInput = document.getElementById('bgm-volume');
    const bgmEqEl = document.getElementById('bgm-eq');
    const bgmStateEl = document.getElementById('bgm-state-label');
    const bgmTitleEl = document.getElementById('bgm-title');

    let ytPlayer = null;
    let ytReady = false;
    let ytLoading = false;
    let ytFallbackTimeout = null;
    let bgmPlaying = false;
    let bgmMuted = false;

    function syncBgmUi(stateLabel, playing) {
        bgmPlaying = Boolean(playing);
        if (bgmStateEl) bgmStateEl.textContent = stateLabel;
        if (bgmToggleBtn) bgmToggleBtn.setAttribute('aria-pressed', bgmPlaying ? 'true' : 'false');
        if (bgmToggleIcon) bgmToggleIcon.className = bgmPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play';
        if (bgmEqEl) bgmEqEl.classList.toggle('is-playing', bgmPlaying);
    }

    function createYtPlayer() {
        if (ytFallbackTimeout) {
            clearTimeout(ytFallbackTimeout);
            ytFallbackTimeout = null;
        }
        const config = {
            height: '1',
            width: '1',
            videoId: YT_VIDEO_ID,
            playerVars: {
                autoplay: 1,
                controls: 0,
                loop: 1,
                playlist: YT_VIDEO_ID,
                playsinline: 1,
                rel: 0
            },
            events: {
                onReady: event => {
                    ytReady = true;
                    ytLoading = false;
                    const vol = bgmVolumeInput ? Number(bgmVolumeInput.value) : 45;
                    event.target.setVolume(vol);
                    if (bgmMuted) event.target.mute();
                    event.target.playVideo();
                    syncBgmUi('BGM // 再生中', true);
                },
                onStateChange: event => {
                    if (!window.YT || !window.YT.PlayerState) return;
                    const st = event.data;
                    if (st === window.YT.PlayerState.PLAYING) {
                        syncBgmUi('BGM // 再生中', true);
                        try {
                            const info = event.target.getVideoData && event.target.getVideoData();
                            if (info && info.title && bgmTitleEl) {
                                bgmTitleEl.textContent = info.title;
                            }
                        } catch (e) {}
                    } else if (st === window.YT.PlayerState.PAUSED) {
                        syncBgmUi('BGM // 一時停止', false);
                    } else if (st === window.YT.PlayerState.BUFFERING) {
                        syncBgmUi('BGM // 読込中', true);
                    } else if (st === window.YT.PlayerState.ENDED) {
                        event.target.playVideo();
                    }
                },
                onError: () => {
                    ytLoading = false;
                    syncBgmUi('BGM // YTで再生 ↗', false);
                }
            }
        };
        if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
            config.playerVars.origin = window.location.origin;
        }
        ytPlayer = new window.YT.Player('yt-bgm-mount', config);
    }

    function toggleBgmPlay() {
        if (ytReady && ytPlayer) {
            if (bgmPlaying) {
                ytPlayer.pauseVideo();
            } else {
                ytPlayer.playVideo();
            }
            return;
        }
        if (ytLoading) return;
        ytLoading = true;
        syncBgmUi('BGM // 読込中', false);

        if (window.YT && window.YT.Player) {
            createYtPlayer();
            return;
        }

        const prevReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
            if (typeof prevReady === 'function') prevReady();
            createYtPlayer();
        };

        ytFallbackTimeout = setTimeout(() => {
            if (!ytReady && ytLoading) {
                ytLoading = false;
                syncBgmUi('BGM // YTで再生 ↗', false);
            }
        }, 6000);

        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = () => {
            if (ytFallbackTimeout) {
                clearTimeout(ytFallbackTimeout);
                ytFallbackTimeout = null;
            }
            ytLoading = false;
            syncBgmUi('BGM // YTで再生 ↗', false);
        };
        document.head.appendChild(tag);
    }

    bgmToggleBtn?.addEventListener('click', toggleBgmPlay);

    bgmMuteBtn?.addEventListener('click', () => {
        bgmMuted = !bgmMuted;
        bgmMuteBtn.setAttribute('aria-pressed', bgmMuted ? 'true' : 'false');
        if (bgmMuteIcon) {
            bgmMuteIcon.className = bgmMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
        }
        if (ytReady && ytPlayer) {
            if (bgmMuted) ytPlayer.mute();
            else ytPlayer.unMute();
        }
    });

    bgmVolumeInput?.addEventListener('input', e => {
        const vol = Number(e.target.value);
        if (ytReady && ytPlayer) {
            ytPlayer.setVolume(vol);
            if (vol === 0 && !bgmMuted) {
                bgmMuted = true;
                bgmMuteBtn?.setAttribute('aria-pressed', 'true');
                if (bgmMuteIcon) bgmMuteIcon.className = 'fa-solid fa-volume-xmark';
            } else if (vol > 0 && bgmMuted) {
                bgmMuted = false;
                ytPlayer.unMute();
                bgmMuteBtn?.setAttribute('aria-pressed', 'false');
                if (bgmMuteIcon) bgmMuteIcon.className = 'fa-solid fa-volume-high';
            }
        }
    });

    // 10. Horizontal Spatial Works Track (04 monoliths)
    const worksTrack = document.getElementById('works-track');
    const worksCounter = document.getElementById('works-counter');
    const btnPrev = document.getElementById('btn-works-prev');
    const btnNext = document.getElementById('btn-works-next');
    const monoliths = worksTrack ? Array.from(worksTrack.querySelectorAll('.work-monolith')) : [];

    function getStepWidth() {
        return monoliths.length > 0 ? monoliths[0].getBoundingClientRect().width : 360;
    }

    function updateWorksCounter() {
        if (!worksTrack || !worksCounter || monoliths.length === 0) return;
        const step = Math.max(1, getStepWidth());
        const idx = Math.min(monoliths.length, Math.max(1, Math.round(worksTrack.scrollLeft / step) + 1));
        worksCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(monoliths.length).padStart(2, '0')}`;
    }

    btnPrev?.addEventListener('click', () => {
        worksTrack?.scrollBy({ left: -getStepWidth(), behavior: 'smooth' });
    });
    btnNext?.addEventListener('click', () => {
        worksTrack?.scrollBy({ left: getStepWidth(), behavior: 'smooth' });
    });
    worksTrack?.addEventListener('scroll', updateWorksCounter, { passive: true });
    updateWorksCounter();

    if (worksTrack) {
        let isDown = false;
        let dragStartX = 0;
        let startScrollLeft = 0;
        let dragged = false;

        worksTrack.addEventListener('pointerdown', e => {
            if (e.pointerType !== 'mouse' || e.target.closest('a, button')) return;
            isDown = true;
            dragged = false;
            dragStartX = e.clientX;
            startScrollLeft = worksTrack.scrollLeft;
            worksTrack.classList.add('is-dragging');
        });

        window.addEventListener('pointermove', e => {
            if (!isDown) return;
            const dx = e.clientX - dragStartX;
            if (Math.abs(dx) > 6) dragged = true;
            worksTrack.scrollLeft = startScrollLeft - dx;
        });

        window.addEventListener('pointerup', () => {
            if (!isDown) return;
            isDown = false;
            worksTrack.classList.remove('is-dragging');
        });

        worksTrack.addEventListener('click', e => {
            if (dragged) {
                e.preventDefault();
                dragged = false;
            }
        }, true);
    }

    // 11. Empty Storage Void Overlay
    const voidOverlay = document.getElementById('void-overlay');
    const btnOpenVoid = document.getElementById('btn-open-void');
    const btnCloseVoid = document.getElementById('btn-close-void');
    let lastFocusBeforeVoid = null;

    function openVoid() {
        if (!voidOverlay) return;
        lastFocusBeforeVoid = document.activeElement;
        voidOverlay.hidden = false;
        btnCloseVoid?.focus();
    }

    function closeVoid() {
        if (!voidOverlay || voidOverlay.hidden) return;
        voidOverlay.hidden = true;
        if (lastFocusBeforeVoid && typeof lastFocusBeforeVoid.focus === 'function') {
            lastFocusBeforeVoid.focus();
        }
    }

    btnOpenVoid?.addEventListener('click', openVoid);
    btnCloseVoid?.addEventListener('click', closeVoid);
    if (window.location.hash === '#storage' || window.location.hash === '#void') {
        openVoid();
    }

    // 12. Copy Discord Username
    const copyDiscordBtn = document.getElementById('copy-discord');
    const copyStatus = document.getElementById('discord-copy-status');
    let copyTimer = null;

    async function copyDiscord() {
        const username = lastDiscordHandle || '@mahiru7229';
        try {
            await navigator.clipboard.writeText(username);
            if (discordCopyLabel) {
                discordCopyLabel.dataset.copied = '1';
                discordCopyLabel.textContent = `[COPIED ${username}]`;
            }
            if (copyStatus) copyStatus.textContent = `Đã sao chép Discord ${username}`;
        } catch {
            if (discordCopyLabel) {
                discordCopyLabel.dataset.copied = '1';
                discordCopyLabel.textContent = `Discord: ${username}`;
            }
            if (copyStatus) copyStatus.textContent = `Discord: ${username}`;
        }
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
            if (discordCopyLabel) {
                delete discordCopyLabel.dataset.copied;
                discordCopyLabel.textContent = `${lastDiscordStatus} - ${lastDiscordHandle} [COPY]`;
            }
            if (copyStatus) copyStatus.textContent = '';
        }, 2400);
    }
    copyDiscordBtn?.addEventListener('click', copyDiscord);

    // 13. Command HUD (Ctrl+K)
    const cmdModal = document.getElementById('cmd-hud-modal');
    const cmdInput = document.getElementById('cmd-hud-input');
    const cmdResults = document.getElementById('cmd-hud-results');
    const cmdCloseBtn = document.getElementById('btn-close-cmd');
    let cmdItems = [];
    let cmdFiltered = [];
    let cmdSelectedIdx = 0;
    let lastFocusBeforeCmd = null;

    function norm(s) {
        return String(s || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
    }

    function buildCommandItems() {
        const items = [
            { title: '01 // WIKI (記録)', sub: 'Mở trang /wiki/', kind: 'PORTAL', run: () => { window.location.href = './wiki/'; } },
            { title: '02 // WORKS (作品)', sub: 'Cuộn xuống dải dự án ngang', kind: 'PORTAL', run: () => { document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' }); } },
            { title: "03 // MCW '27 (大会)", sub: 'Bách khoa giải đấu song ngữ /mcwmcc/', kind: 'PORTAL', run: () => { window.location.href = './mcwmcc/'; } },
            { title: '04 // SIGNAL (信号)', sub: 'Thông tin & Discord', kind: 'PORTAL', run: () => { document.getElementById('signal')?.scrollIntoView({ behavior: 'smooth' }); } },
            { title: '05 // VOID (虚無)', sub: 'Mở kho lưu trữ trống', kind: 'VOID', run: openVoid }
        ];

        WORKS_LIST.forEach(w => {
            items.push({ title: w.title, sub: w.sub, kind: 'WORK', run: w.run });
        });

        items.push(
            { title: 'Phát / Tạm dừng nhạc nền', sub: '君にピエロ - LiSA (YouTube)', kind: 'BGM', run: toggleBgmPlay },
            { title: 'Bật / tắt hiệu ứng (FX)', sub: 'Crosshair, typewriter, scramble', kind: 'ACTION', run: toggleFxMode },
            { title: 'Chuyển giao diện Sáng / Tối', sub: 'Dark / Light scheme', kind: 'ACTION', run: toggleColorScheme },
            { title: `Sao chép Discord ${lastDiscordHandle}`, sub: 'Copy vào clipboard', kind: 'ACTION', run: copyDiscord }
        );
        return items;
    }

    function renderCommandResults() {
        if (!cmdResults) return;
        cmdResults.innerHTML = '';
        if (cmdFiltered.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'cmd-empty';
            empty.textContent = 'Không tìm thấy mục phù hợp.';
            cmdResults.appendChild(empty);
            return;
        }
        const frag = document.createDocumentFragment();
        cmdFiltered.forEach((item, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `cmd-result-item${idx === cmdSelectedIdx ? ' selected' : ''}`;
            btn.setAttribute('role', 'option');
            btn.setAttribute('aria-selected', idx === cmdSelectedIdx ? 'true' : 'false');

            const main = document.createElement('span');
            main.className = 'cmd-result-main';
            const title = document.createElement('span');
            title.className = 'cmd-result-title';
            title.textContent = item.title;
            const sub = document.createElement('span');
            sub.className = 'cmd-result-sub';
            sub.textContent = item.sub;
            main.append(title, sub);

            const kind = document.createElement('span');
            kind.className = 'cmd-result-kind';
            kind.textContent = item.kind;

            btn.append(main, kind);
            btn.addEventListener('click', () => executeCommand(idx));
            frag.appendChild(btn);
        });
        cmdResults.appendChild(frag);
        cmdResults.querySelector('.cmd-result-item.selected')?.scrollIntoView({ block: 'nearest' });
    }

    function filterCommands(q) {
        const clean = norm(q).trim();
        cmdFiltered = clean
            ? cmdItems.filter(it => norm(`${it.title} ${it.sub} ${it.kind}`).includes(clean))
            : cmdItems.slice();
        cmdSelectedIdx = 0;
        renderCommandResults();
    }

    function openCommandHud() {
        if (!cmdModal) return;
        lastFocusBeforeCmd = document.activeElement;
        cmdItems = buildCommandItems();
        cmdModal.hidden = false;
        if (cmdInput) {
            cmdInput.value = '';
            filterCommands('');
            setTimeout(() => cmdInput.focus(), 10);
        }
    }

    function closeCommandHud(restoreFocus = true) {
        if (!cmdModal || cmdModal.hidden) return;
        cmdModal.hidden = true;
        if (restoreFocus && lastFocusBeforeCmd && typeof lastFocusBeforeCmd.focus === 'function') {
            lastFocusBeforeCmd.focus();
        }
    }

    function executeCommand(idx) {
        const item = cmdFiltered[idx];
        if (!item) return;
        closeCommandHud(false);
        item.run();
    }

    document.querySelectorAll('[data-open-cmd]').forEach(btn => btn.addEventListener('click', openCommandHud));
    cmdCloseBtn?.addEventListener('click', () => closeCommandHud(true));
    cmdModal?.addEventListener('click', e => {
        if (e.target === cmdModal) closeCommandHud(true);
    });
    cmdInput?.addEventListener('input', e => filterCommands(e.target.value));
    cmdInput?.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' && cmdFiltered.length > 0) {
            e.preventDefault();
            cmdSelectedIdx = (cmdSelectedIdx + 1) % cmdFiltered.length;
            renderCommandResults();
        } else if (e.key === 'ArrowUp' && cmdFiltered.length > 0) {
            e.preventDefault();
            cmdSelectedIdx = (cmdSelectedIdx - 1 + cmdFiltered.length) % cmdFiltered.length;
            renderCommandResults();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            executeCommand(cmdSelectedIdx);
        }
    });

    window.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdModal && !cmdModal.hidden) closeCommandHud(true);
            else openCommandHud();
            return;
        }
        if (e.key === 'Escape') {
            if (cmdModal && !cmdModal.hidden) {
                e.preventDefault();
                closeCommandHud(true);
            } else if (voidOverlay && !voidOverlay.hidden) {
                e.preventDefault();
                closeVoid();
            }
        }
    });
})();
