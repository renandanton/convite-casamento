// ============================================================
// CONFIGURAÇÕES DO CONVITE — edite aqui, nada precisa mexer no resto
// ============================================================
const config = {
    weddingDate: "2026-12-19T09:30:00-03:00", // data e hora da cerimônia

    // WhatsApp para confirmação de presença (DDD + número, só dígitos)
    whatsappNumber: "", // ex: "5537999999999" — deixe "" para o botão sair do site
    rsvpMessage: "Olá! Vamos confirmar nossa presença no casamento de Bárbara & Renan! 🤍",

    // Links do Google Maps (cole o endereço ou coordenadas entre aspas)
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
    initScrollAnimations();
});

// TELA DE ABERTURA
function initIntro() {
    const intro = document.getElementById('intro-screen');
    if (!intro) return;

    const open = () => {
        intro.classList.add('hidden');
        document.body.style.overflow = '';

        // música de fundo começa junto com a abertura do convite
        const music = document.getElementById('bg-music');
        if (music) {
            music.volume = 0.6;
            music.play().catch(() => {});
        }
    };
    intro.addEventListener('click', open);

    if (location.hash === '#aberto') {
        document.body.classList.add('preview'); // usado só em testes de screenshot
        open();
    }
    else document.body.style.overflow = 'hidden'; // trava o scroll até abrir
}

// LINKS DE MAPA E RSVP
function initLinks() {
    const mapC = document.getElementById('map-btn-cerimonia');
    if (mapC && config.mapsCerimonia) mapC.href = config.mapsCerimonia;

    const mapR = document.getElementById('map-btn-recepcao');
    if (mapR && config.mapsRecepcao) mapR.href = config.mapsRecepcao;

    const rsvp = document.getElementById('rsvp-btn');
    if (rsvp) {
        if (config.whatsappNumber) {
            rsvp.href = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.rsvpMessage)}`;
            rsvp.target = '_blank';
        } else {
            rsvp.style.display = 'none'; // sem número configurado, esconde o botão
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
            daysEl.innerText = "000";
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

        daysEl.innerText = days.toString().padStart(3, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
        minutesEl.innerText = minutes.toString().padStart(2, '0');
        secondsEl.innerText = seconds.toString().padStart(2, '0');
    }

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
}

// ANIMAÇÕES DE SCROLL (fade-up ao entrar na tela)
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('in-view');
            else entry.target.classList.remove('in-view');
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}