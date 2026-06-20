/* Classic 4-page birthday story */
document.addEventListener('DOMContentLoaded', () => {
    const bgAudio = document.getElementById('bg-audio');
    const musicOverlay = document.getElementById('music-overlay');
    const musicStartBtn = document.getElementById('music-start-btn');

    const loginForm = document.getElementById('login-form');
    const loginUsername = document.getElementById('login-username');
    const loginPassword = document.getElementById('login-password');
    const loginError = document.getElementById('login-error');
    const btnPlaySong = document.getElementById('btn-play-song');
    const puranpoliTabs = document.querySelectorAll('#page-puranpoli [data-tab]');
    const puranpoliPanels = {
        message: document.getElementById('pp-tab-message'),
        celebrate: document.getElementById('pp-tab-celebrate')
    };
    const celebrateArea = document.getElementById('celebrate-area');
    const cakeEl = document.getElementById('cake');
    const cakeSlicesEl = document.getElementById('cake-slices');
    const balloonsEl = document.getElementById('balloons');
    const confettiEl = document.getElementById('confetti');

    const CAKE_IMG = 'assets/birthday-cake.png';
    const SLICE_COUNT = 16;

    const pageLogin = document.getElementById('page-login');
    const pageDishes = document.getElementById('page-dishes');
    const pagePanipuri = document.getElementById('page-panipuri');
    const pagePuranpoli = document.getElementById('page-puranpoli');
    const pageMangolassi = document.getElementById('page-mangolassi');

    const galaxyCvs = document.getElementById('galaxy-canvas');
    const gCtx = galaxyCvs.getContext('2d');
    const sunflowerLayer = document.getElementById('sunflower-layer');
    const memoryFlash = document.getElementById('memory-flash');

    const pages = {
        login: pageLogin,
        dishes: pageDishes,
        panipuri: pagePanipuri,
        puranpoli: pagePuranpoli,
        mangolassi: pageMangolassi
    };

    function setPuranpoliTab(tabKey) {
        puranpoliTabs.forEach((b) => {
            const isActive = b.getAttribute('data-tab') === tabKey;
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        Object.entries(puranpoliPanels).forEach(([k, el]) => {
            if (!el) return;
            el.classList.toggle('active', k === tabKey);
        });
    }

    function polarToPercent(deg, radius) {
        const rad = (deg * Math.PI) / 180;
        return {
            x: 50 + radius * Math.cos(rad),
            y: 50 + radius * Math.sin(rad)
        };
    }

    function buildCakeSlices() {
        if (!cakeSlicesEl) return;
        cakeSlicesEl.innerHTML = '';
        for (let i = 0; i < SLICE_COUNT; i++) {
            const startAngle = (360 / SLICE_COUNT) * i - 90;
            const endAngle = (360 / SLICE_COUNT) * (i + 1) - 90;
            const p1 = polarToPercent(startAngle, 78);
            const p2 = polarToPercent(endAngle, 78);
            const midAngle = (startAngle + endAngle) / 2;
            const rad = (midAngle * Math.PI) / 180;
            const dist = 70 + Math.random() * 55;
            const tx = Math.cos(rad) * dist;
            const ty = Math.sin(rad) * dist;
            const rot = midAngle * 0.22 + (Math.random() - 0.5) * 18;

            const slice = document.createElement('div');
            slice.className = 'cake-slice';
            slice.style.backgroundImage = `url("${CAKE_IMG}")`;
            slice.style.clipPath = `polygon(50% 50%, ${p1.x}% ${p1.y}%, ${p2.x}% ${p2.y}%)`;
            slice.style.setProperty('--tx', `${tx.toFixed(1)}px`);
            slice.style.setProperty('--ty', `${ty.toFixed(1)}px`);
            slice.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
            slice.style.setProperty('--delay', `${i * 35}ms`);
            cakeSlicesEl.appendChild(slice);
        }
    }

    let celebrateDone = false;

    function resetCelebrate() {
        celebrateDone = false;
        if (celebrateArea) {
            celebrateArea.classList.remove('cut', 'reveal');
        }
        if (confettiEl) confettiEl.innerHTML = '';
        if (balloonsEl) balloonsEl.innerHTML = '';
        buildCakeSlices();
    }
    function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function launchBalloons() {
        if (!balloonsEl) return;
        balloonsEl.innerHTML = '';
        const colors = ['#ff6ec7', '#ffd86a', '#7bdff2', '#b66dff', '#80ed99', '#ffa94d'];
        const count = 18;
        for (let i = 0; i < count; i++) {
            const b = document.createElement('div');
            b.className = 'balloon';
            b.style.left = `${randInt(0, 96)}%`;
            b.style.setProperty('--bx', `${randInt(-60, 60)}px`);
            b.style.setProperty('--bd', `${(3.6 + Math.random() * 1.8).toFixed(2)}s`);
            b.style.setProperty('--bc', colors[i % colors.length]);
            b.style.animationDelay = `${(Math.random() * 0.65).toFixed(2)}s`;
            balloonsEl.appendChild(b);
        }
    }

    function burstConfetti() {
        if (!confettiEl) return;
        confettiEl.innerHTML = '';
        const colors = ['#ff6ec7', '#ffd86a', '#7bdff2', '#b66dff', '#80ed99', '#ffa94d', '#ff3b30', '#34c759'];
        for (let i = 0; i < 46; i++) {
            const p = document.createElement('div');
            p.className = 'confetti-piece';
            p.style.left = `${randInt(12, 88)}%`;
            p.style.top = `${randInt(12, 60)}%`;
            p.style.setProperty('--cc', colors[i % colors.length]);
            p.style.setProperty('--cx', `${randInt(-220, 220)}px`);
            p.style.setProperty('--cy', `${randInt(-320, -90)}px`);
            p.style.setProperty('--cr', `${randInt(180, 820)}deg`);
            p.style.animationDelay = `${(Math.random() * 0.18).toFixed(2)}s`;
            confettiEl.appendChild(p);
        }
        window.setTimeout(() => {
            if (confettiEl) confettiEl.innerHTML = '';
        }, 1600);
    }

    function runCelebrateOnce() {
        if (!celebrateArea || celebrateDone) return;
        celebrateDone = true;
        celebrateArea.classList.add('cut');
        window.setTimeout(() => {
            launchBalloons();
            burstConfetti();
            celebrateArea.classList.add('reveal');
        }, 1200);
    }

    function showPage(key) {
        Object.entries(pages).forEach(([k, el]) => {
            if (!el) return;
            if (k === key) {
                el.classList.remove('hidden');
                el.classList.add('active');
            } else {
                el.classList.remove('active');
                el.classList.add('hidden');
            }
        });

        if (key === 'puranpoli') {
            setPuranpoliTab('message');
        }
    }

    /* Music */
    let musicStarted = false;
    function showMusicOverlay() {
        if (!musicOverlay) return;
        musicOverlay.style.display = 'flex';
        musicOverlay.classList.remove('hidden');
    }
    function hideMusicOverlay() {
        if (!musicOverlay) return;
        musicOverlay.classList.add('hidden');
        musicOverlay.style.display = 'none';
    }
    function startMusic() {
        if (musicStarted) return;
        musicStarted = true;
        hideMusicOverlay();
        if (!bgAudio) return;
        bgAudio.volume = 0.85;
        bgAudio.muted = false;
        bgAudio.play().catch(() => {
            musicStarted = false;
            showMusicOverlay();
        });
    }
    if (musicStartBtn) musicStartBtn.addEventListener('click', () => { musicStarted = false; startMusic(); });
    if (btnPlaySong) btnPlaySong.addEventListener('click', () => startMusic());

    /* Galaxy background (subtle) */
    function resizeGalaxy() {
        galaxyCvs.width = window.innerWidth;
        galaxyCvs.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeGalaxy);
    resizeGalaxy();

    const stars = [];
    function initStars() {
        stars.length = 0;
        const count = Math.floor(Math.min(320, (galaxyCvs.width * galaxyCvs.height) / 6000));
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * galaxyCvs.width,
                y: Math.random() * galaxyCvs.height,
                r: Math.random() * 1.35 + 0.25,
                a: Math.random() * 0.8 + 0.1,
                tw: Math.random() * 0.008 + 0.002
            });
        }
    }
    initStars();

    function drawGalaxy() {
        gCtx.clearRect(0, 0, galaxyCvs.width, galaxyCvs.height);
        for (const s of stars) {
            s.a += (Math.random() - 0.5) * s.tw;
            s.a = Math.max(0.05, Math.min(0.9, s.a));
            gCtx.beginPath();
            gCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            gCtx.fillStyle = `rgba(244,241,234,${s.a})`;
            gCtx.fill();
        }
        requestAnimationFrame(drawGalaxy);
    }
    drawGalaxy();

    /* Sunflower cursor trail */
    function createSunflower(x, y) {
        const wrap = document.createElement('div');
        wrap.className = 'sunflower';
        wrap.style.left = `${x}px`;
        wrap.style.top = `${y}px`;
        wrap.style.transform = `translate(-50%, -50%) scale(.6) rotate(${(Math.random() * 28 - 14).toFixed(1)}deg)`;
        wrap.style.setProperty('--dx', `${(Math.random() - 0.5) * 18}px`);
        wrap.style.setProperty('--dy', `${-24 - Math.random() * 26}px`);

        const petals = document.createElement('div');
        petals.className = 'petals';
        const petalCount = 10;
        for (let i = 0; i < petalCount; i++) {
            const p = document.createElement('div');
            p.className = 'petal';
            const ang = (360 / petalCount) * i;
            p.style.transform = `translate(-50%, -50%) rotate(${ang}deg) translateY(-8px)`;
            petals.appendChild(p);
        }
        const center = document.createElement('div');
        center.className = 'center';

        wrap.appendChild(petals);
        wrap.appendChild(center);
        sunflowerLayer.appendChild(wrap);
        setTimeout(() => wrap.remove(), 3200);
    }

    // Use distance-based sampling + rAF throttling to keep it smooth.
    let lastX = -9999;
    let lastY = -9999;
    let pendingEvt = null;
    let rafId = 0;

    function onPointerMove(e) {
        pendingEvt = e;
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
            rafId = 0;
            const ev = pendingEvt;
            pendingEvt = null;
            if (!ev) return;

            const x = ev.clientX;
            const y = ev.clientY;
            const dx = x - lastX;
            const dy = y - lastY;
            const dist = Math.hypot(dx, dy);
            if (dist < 18) return;

            lastX = x;
            lastY = y;
            createSunflower(x, y);
        });
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    // Fallback for older browsers / odd pointer configurations
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    function showMemory(text) {
        if (!memoryFlash) return;
        memoryFlash.textContent = text;
        memoryFlash.classList.remove('hidden');
        memoryFlash.classList.add('show');
        setTimeout(() => {
            memoryFlash.classList.remove('show');
            memoryFlash.classList.add('hidden');
        }, 850);
    }

    /* Login */
    const expectedUser = 'chalel tula';
    const expectedPass = 'aavdel mala';

    function normalizeCred(v) {
        return String(v || '')
            .trim()
            .replace(/^(he|me)\s*:\s*/i, '')     // allow "HE: " / "ME: "
            .replace(/\s+/g, ' ')               // collapse extra spaces
            .toLowerCase();
    }

    function setLoginError(msg) {
        if (!loginError) return;
        loginError.textContent = msg || '';
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const u = normalizeCred(loginUsername && loginUsername.value);
            const p = normalizeCred(loginPassword && loginPassword.value);

            if (u !== expectedUser || p !== expectedPass) {
                setLoginError('Wrong username or password.');
                return;
            }
            setLoginError('');
            showMemory('Login successful.');
            showPage('dishes');
        });
    }

    /* Navigation */
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-nav]');
        if (!btn) return;
        const key = btn.getAttribute('data-nav');
        if (!key) return;
        showPage(key);
    });

    /* Tabs */
    document.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('#page-puranpoli [data-tab]');
        if (!tabBtn) return;
        const tabKey = tabBtn.getAttribute('data-tab');
        if (!tabKey) return;
        setPuranpoliTab(tabKey);
    });

    /* Dish selection */
    document.addEventListener('click', (e) => {
        const dishBtn = e.target.closest('[data-dish]');
        if (!dishBtn) return;
        const dish = dishBtn.getAttribute('data-dish');
        if (!dish) return;

        if (dish === 'puranpoli') {
            showPage('puranpoli');
            // Try autoplay; if blocked, overlay appears and user can tap.
            startMusic();
            resetCelebrate();
            return;
        }
        if (dish === 'panipuri') {
            showPage('panipuri');
            return;
        }
        if (dish === 'mangolassi') {
            showPage('mangolassi');
            return;
        }
    });

    /* Cake interaction */
    function onCakeActivate() {
        runCelebrateOnce();
    }
    if (cakeEl) {
        cakeEl.addEventListener('click', onCakeActivate);
        cakeEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onCakeActivate();
            }
        });
    }

    // default initial page
    buildCakeSlices();
    showPage('login');
});
