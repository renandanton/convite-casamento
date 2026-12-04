// ============================================================
// CONFIGURAÇÕES DO CONVITE — edite aqui, nada precisa mexer no resto
// ============================================================
const config = {
    weddingDate: "2026-12-19T09:30:00-03:00", // data e hora da cerimônia

    // WhatsApp para confirmação de presença
    whatsappNumber: "",      // número direto (ex: "5537999999999") — usado se não houver grupo
    whatsappGroup: "https://chat.whatsapp.com/HTfcQe2wArv1tWdS3onMoZ", // link do grupo dos convidados
    rsvpMessage: "Olá! Vamos confirmar nossa presença no casamento de Bárbara & Renan! 🤍",

    // Links do Google Maps
    mapsCerimonia: "https://maps.google.com/?q=Rua+Ant%C3%B4nio+Miguel+Cerqueira+Neto+627+S%C3%A3o+Pedro+Ribeir%C3%A3o+das+Neves+MG",
    mapsRecepcao: "https://maps.google.com/?q=Bistro+The+House+R.+Jos%C3%A9+Bonif%C3%A1cio+de+Oliveira+348+Veneza+Ribeir%C3%A3o+das+Neves+MG",
};

// ============================================================
// INICIALIZAÇÃO
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    initIntro();
    initLinks();
    initCountdown();
    initAnimations();
});

// TELA DE ABERTURA — envelope fecha/abre com GSAP
function initIntro() {
    const intro = document.getElementById('intro-screen');
    if (!intro) return;

    const fechado = document.getElementById('env-fechado');
    const aberto = document.getElementById('env-aberto');
    const hint = document.getElementById('intro-hint');
    const music = document.getElementById('bg-music');

    let opened = false;

    const startMusic = () => {
        if (!music) return;
        music.volume = 0.6;
        music.play().catch(() => {});
    };

    // dica sutil de "arraste para baixo" depois que o convite abre
    const showScrollHint = () => {
        const hint = document.getElementById('scroll-hint');
        if (!hint || document.body.classList.contains('preview')) return;
        hint.classList.add('show');
        const hideOnScroll = () => {
            if (window.scrollY > window.innerHeight * .5) {
                hint.classList.remove('show');
                window.removeEventListener('scroll', hideOnScroll);
            }
        };
        window.addEventListener('scroll', hideOnScroll, { passive: true });
    };

    function open() {
        if (opened) return;
        opened = true;
        startMusic();

        if (typeof gsap !== 'undefined') {
            gsap.timeline({
                onComplete: () => {
                    intro.style.display = 'none';
                    document.body.style.overflow = '';
                }
            })
            .to(hint, { autoAlpha: 0, duration: .4 })
            .to(fechado, { scale: 1.08, autoAlpha: 0, duration: 1, ease: 'power2.inOut' }, '<')
            .fromTo(aberto,
                { scale: .88, autoAlpha: 0 },
                { scale: 1, autoAlpha: 1, duration: 1.1, ease: 'power2.out' }, '-=.45')
            .to({}, { duration: 1.1 }) // pausa curtindo o envelope aberto
            .to(intro, { autoAlpha: 0, scale: 1.06, duration: .9, ease: 'power2.inOut' })
            .add(showScrollHint); // chama a dica ao final da abertura
        } else {
            // sem GSAP: esconde direto
            intro.classList.add('hidden');
            document.body.style.overflow = '';
            setTimeout(showScrollHint, 500);
        }
    }

    intro.addEventListener('click', open);
    document.body.style.overflow = 'hidden'; // trava o scroll até abrir
}

// LINKS DE MAPA E RSVP
function initLinks() {
    const mapC = document.getElementById('map-btn-cerimonia');
    if (mapC && config.mapsCerimonia) mapC.href = config.mapsCerimonia;

    const mapR = document.getElementById('map-btn-recepcao');
    if (mapR && config.mapsRecepcao) mapR.href = config.mapsRecepcao;

    const rsvp = document.getElementById('rsvp-btn');
    if (rsvp) {
        if (config.whatsappGroup) {
            // cai direto no grupo do WhatsApp
            rsvp.href = config.whatsappGroup;
            rsvp.target = '_blank';
        } else if (config.whatsappNumber) {
            rsvp.href = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.rsvpMessage)}`;
            rsvp.target = '_blank';
        } else {
            rsvp.style.display = 'none'; // sem nada configurado, esconde o botão
        }
    }
}

// CONTAGEM REGRESSIVA
function initCountdown() {
    const targetDate = new Date(config.weddingDate).getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    function updateTimer() {
        const distance = targetDate - Date.now();

        if (distance <= 0) {
            daysEl.innerText = "00";
            hoursEl.innerText = "00";
            minutesEl.innerText = "00";
            secondsEl.innerText = "00";
            clearInterval(interval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.innerText = days.toString().padStart(2, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
        minutesEl.innerText = minutes.toString().padStart(2, '0');
        secondsEl.innerText = seconds.toString().padStart(2, '0');
    }

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
}

// ANIMAÇÕES — GSAP + ScrollTrigger (com fallback via IntersectionObserver)
function initAnimations() {
    const isPreview = location.hash === '#aberto';

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        if (isPreview) document.body.classList.add('preview');

        // PARALLAXE suave nas artes dos quadros
        document.querySelectorAll('.frame-img[data-parallax]').forEach(img => {
            gsap.fromTo(img,
                { yPercent: -3.5, scale: 1.09 },
                {
                    yPercent: 3.5,
                    scale: 1.09,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: img.closest('section'),
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
        });

        // ENTRADA dos conteúdos sobre os quadros e dos cartões
        const reveals = [
            ...document.querySelectorAll('.frame-content'),
            ...document.querySelectorAll('.card-elegant'),
            ...document.querySelectorAll('.presents-letter'),
            ...document.querySelectorAll('.section-rsvp'),
            document.getElementById('rodape')
        ].filter(Boolean);

        reveals.forEach(el => {
            gsap.set(el, { y: 48, autoAlpha: 0 });
            ScrollTrigger.create({
                trigger: el,
                start: 'top 88%',
                once: true,
                onEnter: () => gsap.to(el, { y: 0, autoAlpha: 1, duration: 1, ease: 'power2.out' })
            });
        });

        // Blocos da contagem regressiva entram em cascata
        const blocks = document.querySelectorAll('#countdown .time-block');
        if (blocks.length) {
            gsap.set(blocks, { y: 30, autoAlpha: 0 });
            ScrollTrigger.create({
                trigger: '#countdown',
                start: 'top 88%',
                once: true,
                onEnter: () => gsap.to(blocks, { y: 0, autoAlpha: 1, stagger: .12, duration: .7, ease: 'power2.out' })
            });
        }

        // recalcula posições quando as artes terminam de carregar
        window.addEventListener('load', () => ScrollTrigger.refresh());
    } else {
        // Fallback sem GSAP: fade simples ao entrar na tela
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                entry.target.style.transition = 'opacity 1s ease, transform 1s ease';
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'none';
                }
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

        document.querySelectorAll('.frame-content, .card-elegant, .section-rsvp').forEach(el => {
            el.style.opacity = 0;
            el.style.transform = 'translateY(28px)';
            observer.observe(el);
        });

        if (isPreview) document.body.classList.add('preview');
    }
}