// Mobile Navigation Drawer
const menuToggle = document.getElementById('mobile-menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');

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

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
}

// Logo Showcase Burst Animation
function pulseLogoShowcase() {
    const squircle = document.getElementById('app-icon-squircle');
    if (!squircle) return;
    squircle.classList.remove('pulse-burst');
    void squircle.offsetWidth;
    squircle.classList.add('pulse-burst');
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

// Android QR Code Modal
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
                    <span>Install the native app for desktop &amp; mobile workflows.</span>
                </div>
                <button type="button" class="btn-poppy-download" id="thrown-dl-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    <span>Download CYANX AI</span>
                </button>
            `;
            chatLog.appendChild(downloadCard);

            const dlBtn = downloadCard.querySelector('#thrown-dl-btn');
            if (dlBtn) {
                dlBtn.addEventListener('click', () => {
                    const dlSection = document.getElementById('download');
                    if (dlSection) dlSection.scrollIntoView({ behavior: 'smooth' });
                    showToast('Choose Windows or click Android App for QR code');
                });
            }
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