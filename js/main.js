(function () {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const waLink = (text, num = CONTACT.whatsapp) =>
        `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
    const esc = s => String(s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // ---------- Header / mobile menu ----------
    const header = $('.header');
    const menu = $('#mobileMenu');
    const burger = $('#burger');
    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 24);
        $('#toTop').classList.toggle('show', window.scrollY > 700);
        const h = document.documentElement;
        $('#progress').style.transform = `scaleX(${window.scrollY / Math.max(h.scrollHeight - h.clientHeight, 1)})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setMenu = open => {
        menu.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', open);
        burger.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    };
    burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
    $('#toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ---------- Scroll reveal ----------
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if ('IntersectionObserver' in window && !reduce) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        $$('.reveal').forEach(el => io.observe(el));
    } else {
        $$('.reveal').forEach(el => el.classList.add('in'));
    }

    // ---------- Counters ----------
    const counters = $$('[data-count]');
    const runCounter = el => {
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        if (reduce) { el.textContent = target + suffix; return; }
        const dur = 1400, start = performance.now();
        const tick = now => {
            const p = Math.min((now - start) / dur, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
        const co = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); } });
        }, { threshold: 0.6 });
        counters.forEach(c => co.observe(c));
    } else counters.forEach(runCounter);

    // ---------- Technician modal ----------
    const overlay = $('#modalOverlay');
    const list = $('#providersList');
    let lastFocus = null;

    function openProviders(key) {
        const data = providers[key];
        if (!data) return;
        lastFocus = document.activeElement;
        $('#modalTitle').innerHTML = `<i class="fas ${data.icon}"></i> ${esc(data.title)}`;
        list.innerHTML = data.list.map(p => `
            <article class="provider-card">
                <div class="provider-top">
                    <div class="provider-avatar">${esc(p.name[0])}</div>
                    <div>
                        <h3>${esc(p.name)} <i class="fas fa-circle-check verified" title="Verified"></i></h3>
                        <p class="provider-exp"><i class="fas fa-clock"></i> ${esc(p.experience)}</p>
                    </div>
                </div>
                <p class="provider-spec">${esc(p.speciality)}</p>
                <div class="provider-tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
                <div class="provider-actions">
                    <a class="btn btn-wa" target="_blank" rel="noopener"
                       href="${waLink(`Namaste, mujhe ${data.title} service chahiye (Sikar).`)}">
                       <i class="fab fa-whatsapp"></i> WhatsApp</a>
                    <a class="btn btn-call" href="tel:+${CONTACT.call2}">
                       <i class="fas fa-phone"></i> Call</a>
                </div>
            </article>`).join('');
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        $('.modal-close').focus();
    }
    function closeModal() {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    }
    $$('[data-provider]').forEach(btn =>
        btn.addEventListener('click', () => openProviders(btn.dataset.provider)));
    if (overlay) {
        overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
        $('.modal-close').addEventListener('click', closeModal);
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
    }

    // ---------- Preselect service (cards, ?service= from service pages) ----------
    const fService = $('#fService');
    $$('[data-book]').forEach(el => el.addEventListener('click', () => {
        if (fService) fService.value = el.dataset.book;
    }));
    const qService = new URLSearchParams(location.search).get('service');
    if (fService && qService) fService.value = qService;

    // ---------- Booking form (Netlify Forms) + WhatsApp option ----------
    const form = $('#bookForm');
    if (form) {
        const status = $('#formStatus');
        const submitBtn = $('#submitBtn');
        const say = (msg, ok) => { status.textContent = msg; status.className = 'form-status ' + (ok ? 'ok' : 'err'); };
        const data = () => Object.fromEntries(new FormData(form).entries());
        const waText = d => [
            'Namaste Sikar Home Services 🙏',
            `Service: ${d.service}`,
            `Naam: ${d.name}`,
            d.phone ? `Mobile: ${d.phone}` : '',
            `Area/Colony: ${d.area}`,
            `Kab chahiye: ${d.when}`,
            d.problem ? `Problem: ${d.problem}` : ''
        ].filter(Boolean).join('\n');

        form.addEventListener('submit', async e => {
            e.preventDefault();
            const d = data();
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Bhej rahe hain...';
            try {
                const res = await fetch('/', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: new URLSearchParams(d).toString()
                });
                if (!res.ok) throw new Error(res.status);
                if (typeof gtag === 'function') gtag('event', 'generate_lead', { service: d.service });
                window.location.href = '/thank-you/';
            } catch (err) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Booking Bhejein';
                say('Form nahi gaya. Kripya neeche "WhatsApp par bhejein" dabayein ya 70232 45600 par call karein.', false);
            }
        });

        $('#waFormBtn').addEventListener('click', () => {
            if (!form.reportValidity()) return;
            const d = data();
            if (typeof gtag === 'function') gtag('event', 'booking_whatsapp', { service: d.service });
            window.open(waLink(waText(d)), '_blank', 'noopener');
        });
    }

    // ---------- Track contact clicks ----------
    document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="tel:"], a[href^="https://wa.me"]');
        if (a && typeof gtag === 'function')
            gtag('event', a.href.startsWith('tel:') ? 'call_click' : 'whatsapp_click', { link: a.href.split('?')[0] });
    });

    // ---------- Card tilt (desktop pointer only) ----------
    if (window.matchMedia('(hover: hover) and (min-width: 1001px)').matches && !reduce) {
        $$('.svc:not(.svc-cta), .why-card, .review').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width - .5;
                const y = (e.clientY - r.top) / r.height - .5;
                card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
                card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
                card.style.setProperty('--mx', `${(x + .5) * 100}%`);
                card.style.setProperty('--my', `${(y + .5) * 100}%`);
            });
            card.addEventListener('pointerleave', () => {
                card.style.setProperty('--rx', '0deg');
                card.style.setProperty('--ry', '0deg');
            });
        });
    }

    $('#year').textContent = new Date().getFullYear();
})();
