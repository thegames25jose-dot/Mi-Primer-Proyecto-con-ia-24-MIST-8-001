document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const htmlEl = document.documentElement;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const charCounter = document.getElementById('charCounter');
    const inputMensaje = document.getElementById('inputMensaje');
    const backToTop = document.getElementById('backToTop');
    const readingProgress = document.getElementById('readingProgress');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    const downloadCV = document.getElementById('downloadCV');

    // ── Theme ──
    setTheme(localStorage.getItem('theme') || 'light');

    themeToggle.addEventListener('click', () => {
        const next = htmlEl.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
        setTheme(next);
        localStorage.setItem('theme', next);
    });

    function setTheme(t) {
        htmlEl.setAttribute('data-bs-theme', t);
        metaTheme.setAttribute('content', t === 'light' ? '#ffffff' : '#12121e');
        themeToggle.innerHTML = t === 'light'
            ? '<i class="bi bi-moon-fill"></i>'
            : '<i class="bi bi-sun-fill"></i>';
    }

    // ── Reading progress bar ──
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const total = document.body.scrollHeight - window.innerHeight;
        readingProgress.style.width = total > 0 ? (scrolled / total * 100) + '%' : '0%';

        // Back to top visibility
        if (scrolled > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }, { passive: true });

    // ── Back to top ──
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ── Fade-in on scroll ──
    const fadeEls = document.querySelectorAll('.fade-in-up');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.15 });
    fadeEls.forEach(el => observer.observe(el));

    // ── Character counter ──
    if (inputMensaje) {
        inputMensaje.addEventListener('input', () => {
            const len = inputMensaje.value.length;
            const max = parseInt(inputMensaje.getAttribute('maxlength')) || 500;
            charCounter.textContent = `${len} / ${max}`;
            charCounter.className = 'char-counter';
            if (len > max * 0.85) charCounter.classList.add('warning');
            if (len > max * 0.95) charCounter.classList.add('danger');
        });
    }

    // ── Contact form ──
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoading = submitBtn.querySelector('.btn-loading');

            // Show loading state
            btnText.classList.add('d-none');
            btnLoading.classList.remove('d-none');
            submitBtn.disabled = true;

            // Simulate sending (replace with real fetch/EmailJS etc.)
            await new Promise(r => setTimeout(r, 1500));

            // Reset
            contactForm.reset();
            charCounter.textContent = '0 / 500';
            charCounter.className = 'char-counter'; // limpia warning/danger
            btnText.classList.remove('d-none');
            btnLoading.classList.add('d-none');
            submitBtn.disabled = false;

            showToast('¡Mensaje enviado con éxito! 🎉', 'success');
        });
    }

    // ── Download CV ──
    if (downloadCV) {
        downloadCV.addEventListener('click', () => {
            showToast('Descargando tu CV... 📄', 'info');
        });
    }

    // ── Toast notification ──
    let toastTimeout;
    function showToast(msg, type = 'success') {
        if (!toast || !toastMsg) return;
        clearTimeout(toastTimeout);
        toastMsg.textContent = msg;
        toast.style.background = type === 'success' ? '#22c55e' : '#6366f1';
        toast.classList.add('show');
        toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // ── Smooth scroll for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ── Navbar: hide/show on scroll direction ──
    let lastScroll = 0;
    const navbar = document.querySelector('.glass-nav');
    // Set transition BEFORE attaching the scroll listener so the first scroll event animates
    navbar.style.transition = 'transform 0.3s cubic-bezier(0.4,0,0.2,1), background 0.3s, box-shadow 0.3s';
    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        if (current > 80 && current > lastScroll) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScroll = current;
    }, { passive: true });
});
