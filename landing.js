// Mobile Navigation Drawer
const menuToggle = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const navHomeLink = document.getElementById('nav-home-link');

if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

function closeMobileDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
}

function scrollToTopSmooth(event) {
    if (event) event.preventDefault();
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (navHomeLink) {
    navHomeLink.addEventListener('click', scrollToTopSmooth);
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
}

// Ecosystem Coming-Soon Handler (Windows, Desktop, Cloud, API, etc.)
function handleEcosystemComingSoon(platformName) {
    const label = platformName ? `Building the ecosystem for ${platformName} — stay tuned!` : 'Building the CYANX ecosystem soon — stay tuned!';
    showToast(label);
    const modalText = document.getElementById('ecosystem-modal-text');
    if (modalText && platformName) {
        modalText.textContent = `We are currently building the ecosystem for ${platformName}. Stay tuned for upcoming releases.`;
    }
}

// Ecosystem Lock Modal
function openEcosystemModal() {
    const modal = document.getElementById('ecosystem-modal');
    if (modal) modal.classList.add('active');
}

function closeEcosystemModal() {
    const modal = document.getElementById('ecosystem-modal');
    if (modal) modal.classList.remove('active');
}

// Android QR Code Download Modal
function openAndroidQrModal() {
    const modal = document.getElementById('android-qr-modal');
    if (modal) modal.classList.add('active');
}

function closeAndroidQrModal() {
    const modal = document.getElementById('android-qr-modal');
    if (modal) modal.classList.remove('active');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// =====================================================================
// ONE-TIME ALTERNATING LEFT / RIGHT SCROLL REVEAL ON FIRST SCROLL
// =====================================================================
(() => {
    'use strict';

    const revealCards = document.querySelectorAll('.scroll-reveal-card');
    if (!revealCards.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver !== 'function') {
        revealCards.forEach(card => card.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
        });
    }, {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px'
    });

    revealCards.forEach(card => observer.observe(card));
})();

// =====================================================================
// FUTURISTIC LOGO STAGE CARD — CANVAS PARTICLES, RIPPLES & 3D PARALLAX
// =====================================================================
(() => {
    'use strict';

    const card = document.getElementById('logo-stage-card');
    const squircle = document.getElementById('app-icon-squircle');
    const burstWave = document.getElementById('burst-wave');
    const logoRig = document.getElementById('logo-rig');
    const orbitalSystem = document.getElementById('orbital-system');
    const canvas = document.getElementById('ambient-canvas');

    if (!card || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    let isReducedMotion = reducedMotionQuery.matches;
    let isPageVisible = !document.hidden;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let lastTimestamp = 0;

    const tilt = {
        currentX: 0,
        currentY: 0,
        targetX: 0,
        targetY: 0,
        shiftX: 0,
        shiftY: 0,
        targetShiftX: 0,
        targetShiftY: 0
    };

    const PARTICLE_COLORS = [
        [255, 255, 255],
        [186, 230, 253],
        [56, 189, 248],
        [96, 165, 250]
    ];

    const particles = [];
    const ripples = [];

    function randomBetween(min, max) {
        return min + Math.random() * (max - min);
    }

    function createParticle(startAnywhere) {
        const color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
        return {
            x: randomBetween(0.06, 0.94) * width,
            y: startAnywhere ? randomBetween(0.06, 0.94) * height : height + randomBetween(6, 26),
            radius: randomBetween(0.65, 1.75),
            speedY: randomBetween(6, 16),
            driftAmp: randomBetween(4, 14),
            driftFreq: randomBetween(0.4, 1.1),
            phase: randomBetween(0, Math.PI * 2),
            baseAlpha: randomBetween(0.18, 0.62),
            twinkleSpeed: randomBetween(0.9, 2.2),
            color
        };
    }

    function initParticles() {
        particles.length = 0;
        const count = width < 480 ? 22 : 34;
        for (let i = 0; i < count; i += 1) {
            particles.push(createParticle(true));
        }
    }

    function renderStaticFrame() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color[0]}, ${p.color[1]}, ${p.color[2]}, ${(p.baseAlpha * 0.7).toFixed(3)})`;
            ctx.fill();
        }
    }

    function resizeCanvas() {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        width = rect.width;
        height = rect.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        initParticles();
        if (isReducedMotion) {
            renderStaticFrame();
        }
    }

    function spawnEnergyRipple(originX, originY) {
        if (isReducedMotion) return;
        ripples.push({
            x: originX,
            y: originY,
            radius: 42,
            maxRadius: Math.max(width, height) * 0.62,
            alpha: 0.42
        });
    }

    function triggerPulseBurst(clientX, clientY) {
        if (isReducedMotion) return;

        if (squircle) {
            squircle.classList.remove('pulse-burst');
            void squircle.offsetWidth;
            squircle.classList.add('pulse-burst');
        }

        if (burstWave) {
            burstWave.classList.remove('is-active');
            void burstWave.offsetWidth;
            burstWave.classList.add('is-active');
        }

        const rect = card.getBoundingClientRect();
        const ox = typeof clientX === 'number' ? clientX - rect.left : width * 0.5;
        const oy = typeof clientY === 'number' ? clientY - rect.top : height * 0.5;
        spawnEnergyRipple(ox, oy);
    }

    function resetTiltTargets() {
        tilt.targetX = 0;
        tilt.targetY = 0;
        tilt.targetShiftX = 0;
        tilt.targetShiftY = 0;
    }

    function applyTiltStyles() {
        if (logoRig) {
            logoRig.style.setProperty('--tilt-x', `${tilt.currentX.toFixed(2)}deg`);
            logoRig.style.setProperty('--tilt-y', `${tilt.currentY.toFixed(2)}deg`);
        }
        if (orbitalSystem) {
            orbitalSystem.style.setProperty('--orbit-shift-x', `${tilt.shiftX.toFixed(2)}px`);
            orbitalSystem.style.setProperty('--orbit-shift-y', `${tilt.shiftY.toFixed(2)}px`);
        }
    }

    function animate(timestamp) {
        if (isReducedMotion || !isPageVisible) {
            rafId = null;
            return;
        }

        const dt = lastTimestamp ? Math.min((timestamp - lastTimestamp) / 1000, 0.05) : 0.016;
        lastTimestamp = timestamp;
        const elapsedSec = timestamp * 0.001;

        const lerp = 1 - Math.exp(-6.5 * dt);
        tilt.currentX += (tilt.targetX - tilt.currentX) * lerp;
        tilt.currentY += (tilt.targetY - tilt.currentY) * lerp;
        tilt.shiftX += (tilt.targetShiftX - tilt.shiftX) * lerp;
        tilt.shiftY += (tilt.targetShiftY - tilt.shiftY) * lerp;
        applyTiltStyles();

        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];
            p.y -= p.speedY * dt;

            if (p.y < -14) {
                particles[i] = createParticle(false);
                continue;
            }

            const swayX = p.x + Math.sin(elapsedSec * p.driftFreq + p.phase) * p.driftAmp;
            const verticalFade =
                Math.min(1, p.y / (height * 0.18)) *
                Math.min(1, (height - p.y) / (height * 0.16));
            const twinkle = 0.65 + 0.35 * Math.sin(elapsedSec * p.twinkleSpeed + p.phase);
            const alpha = Math.max(0, p.baseAlpha * verticalFade * twinkle);

            if (alpha <= 0.01) continue;

            if (p.radius > 1.25) {
                ctx.beginPath();
                ctx.arc(swayX, p.y, p.radius * 2.8, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color[0]}, ${p.color[1]}, ${p.color[2]}, ${(alpha * 0.18).toFixed(3)})`;
                ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(swayX, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color[0]}, ${p.color[1]}, ${p.color[2]}, ${alpha.toFixed(3)})`;
            ctx.fill();
        }

        for (let i = ripples.length - 1; i >= 0; i -= 1) {
            const r = ripples[i];
            r.radius += (r.maxRadius - r.radius) * Math.min(1, dt * 3.8);
            r.alpha *= Math.pow(0.18, dt);

            if (r.alpha < 0.01) {
                ripples.splice(i, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(56, 189, 248, ${r.alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
        }

        rafId = window.requestAnimationFrame(animate);
    }

    function startLoop() {
        if (isReducedMotion || !isPageVisible || rafId !== null) return;
        lastTimestamp = 0;
        rafId = window.requestAnimationFrame(animate);
    }

    function stopLoop() {
        if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    card.addEventListener('pointermove', (event) => {
        if (isReducedMotion || !finePointerQuery.matches) return;
        const rect = card.getBoundingClientRect();
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

        tilt.targetX = -ny * 5.2;
        tilt.targetY = nx * 5.2;
        tilt.targetShiftX = -nx * 7;
        tilt.targetShiftY = -ny * 5;
    });

    card.addEventListener('pointerleave', resetTiltTargets);

    if (squircle) {
        squircle.addEventListener('animationend', () => {
            squircle.classList.remove('pulse-burst');
        });
    }

    if (burstWave) {
        burstWave.addEventListener('animationend', () => {
            burstWave.classList.remove('is-active');
        });
    }

    card.addEventListener('click', (event) => {
        triggerPulseBurst(event.clientX, event.clientY);
    });

    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            triggerPulseBurst();
        }
    });

    const handleReducedMotionChange = (event) => {
        isReducedMotion = event.matches;
        if (isReducedMotion) {
            stopLoop();
            resetTiltTargets();
            tilt.currentX = 0;
            tilt.currentY = 0;
            tilt.shiftX = 0;
            tilt.shiftY = 0;
            applyTiltStyles();
            ripples.length = 0;
            renderStaticFrame();
        } else {
            startLoop();
        }
    };

    if (typeof reducedMotionQuery.addEventListener === 'function') {
        reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    } else if (typeof reducedMotionQuery.addListener === 'function') {
        reducedMotionQuery.addListener(handleReducedMotionChange);
    }

    document.addEventListener('visibilitychange', () => {
        isPageVisible = !document.hidden;
        if (isPageVisible) {
            startLoop();
        } else {
            stopLoop();
        }
    });

    if (typeof ResizeObserver === 'function') {
        const resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(card);
    } else {
        window.addEventListener('resize', resizeCanvas, { passive: true });
    }

    resizeCanvas();
    if (!isReducedMotion) {
        startLoop();
    }
})();

// Continuous Loop Animation for Feature Row 1 (Neural Model Router)
let activeRouterIndex = 0;
setInterval(() => {
    const nodes = document.querySelectorAll('#neural-router-stage .router-node');
    if (!nodes.length) return;
    nodes.forEach(n => n.classList.remove('active'));
    activeRouterIndex = (activeRouterIndex + 1) % nodes.length;
    nodes[activeRouterIndex].classList.add('active');
}, 2200);

// Continuous Loop Timer for Feature Row 3 (Voice Recording Capsule)
let voiceSec = 14;
setInterval(() => {
    const timerEl = document.getElementById('loop-rec-timer');
    if (!timerEl) return;
    voiceSec = voiceSec >= 59 ? 1 : voiceSec + 1;
    timerEl.textContent = '00:' + String(voiceSec).padStart(2, '0');
}, 1000);

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const wasOpen = item.classList.contains('open');

        document.querySelectorAll('.faq-item').forEach(el => {
            el.classList.remove('open');
            const qBtn = el.querySelector('.faq-question');
            if (qBtn) qBtn.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
            item.classList.add('open');
            button.setAttribute('aria-expanded', 'true');
        }
    });
});

// Typewriter Text Effect followed by Thrown Download CTA
function streamReplyWithThrowReveal(chatLog, fullText) {
    const aiMsgWrapper = document.createElement('div');
    aiMsgWrapper.className = 'msg-bubble-ai';
    aiMsgWrapper.innerHTML = `
        <div class="msg-meta">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>CYANX AI</span>
        </div>
        <div class="ai-typed-body"><span class="typed-content"></span><span class="typing-cursor"></span></div>
    `;
    chatLog.appendChild(aiMsgWrapper);

    const textTarget = aiMsgWrapper.querySelector('.typed-content');
    const cursorEl = aiMsgWrapper.querySelector('.typing-cursor');
    let charIndex = 0;

    const typeTimer = setInterval(() => {
        textTarget.textContent += fullText.charAt(charIndex);
        charIndex++;

        if (charIndex >= fullText.length) {
            clearInterval(typeTimer);
            if (cursorEl) cursorEl.remove();

            const downloadCard = document.createElement('div');
            downloadCard.className = 'thrown-download-reveal';
            downloadCard.innerHTML = `
                <div class="poppy-text">
                    <strong>Get the Full CYANX AI Experience</strong>
                    <span>Download the Android APK now for mobile workflows.</span>
                </div>
                <a href="index2.html" class="btn-poppy-download" id="thrown-dl-btn" style="text-decoration:none;">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    <span>Download CYANX AI</span>
                </a>
            `;
            chatLog.appendChild(downloadCard);
        }
    }, 24);
}

// 5-Second Full-Website Earthquake + Matrix Hacker Green Override Sequence
let isSequenceRunning = false;

function triggerHeyCyanxSequence(event) {
    event.preventDefault();
    if (isSequenceRunning) return;

    const inputEl = document.getElementById('demo-prompt-input');
    const sendBtn = document.getElementById('demo-send-btn');
    const chatLog = document.getElementById('wf-chat-log');
    const bannerText = document.getElementById('wf-banner-text');
    const headerStatusText = document.getElementById('header-status-text');
    const botUnit = document.getElementById('holo-bot-unit');
    const botFace = document.getElementById('holo-face');
    const botStatus = document.getElementById('holo-status-text');

    const userMessage = inputEl.value.trim() || 'Hey CYANX AI';
    isSequenceRunning = true;
    sendBtn.disabled = true;

    chatLog.innerHTML = `<div class="msg-bubble-user">${escapeHtml(userMessage)}</div>`;

    document.body.classList.add('hacker-quake-mode');
    botUnit.classList.add('energized');
    bannerText.textContent = '[ROOT@CYANX] OVERCLOCKING NEURAL CORE...';
    botStatus.textContent = 'SYSTEM OVERRIDE';
    if (headerStatusText) headerStatusText.textContent = 'HACKER PROTOCOL ACTIVE';

    const hackerFaces = ['0x1', '◉_◉', '✧Д✧', '>_<', '6-7', '≧▽≦'];
    let step = 0;
    botFace.textContent = hackerFaces[0];

    const faceInterval = setInterval(() => {
        step++;
        botFace.textContent = hackerFaces[step % hackerFaces.length];
        if (step === 4) {
            bannerText.textContent = '[SYS] DECRYPTING WORKSPACE NODES...';
            botStatus.textContent = 'SYNCING NODES...';
        } else if (step === 7) {
            bannerText.textContent = '[OK] COMPILING RESPONSE STREAM...';
            botStatus.textContent = 'READY TO STREAM';
        }
    }, 550);

    setTimeout(() => {
        clearInterval(faceInterval);
        document.body.classList.remove('hacker-quake-mode');
        botUnit.classList.remove('energized');

        botFace.textContent = '^_^';
        botStatus.textContent = 'Ready to assist';
        bannerText.textContent = 'DONE — CYANX AI is online and ready.';
        if (headerStatusText) headerStatusText.textContent = 'All systems operational';

        const replyMessage =
            'Hey! CYANX AI is online and calibrated. Ready to write code, mark up images, or brainstorm your next big build.';
        streamReplyWithThrowReveal(chatLog, replyMessage);

        isSequenceRunning = false;
        sendBtn.disabled = false;
    }, 5000);
}

// Cycle CRT Expressions on Direct Bot Click
const crtExpressions = ['^_^', '6-7', '◉‿◉', '◕‿◕', '✧Д✧', '≧▽≦'];
let exprIndex = 0;
function cycleHoloExpression() {
    if (isSequenceRunning) return;
    exprIndex = (exprIndex + 1) % crtExpressions.length;
    const face = document.getElementById('holo-face');
    const status = document.getElementById('holo-status-text');
    if (face) face.textContent = crtExpressions[exprIndex];
    if (status) status.textContent = 'CYANX standing by';
}