document.addEventListener('DOMContentLoaded', () => {

    // ── Animación de entrada de las tarjetas al hacer scroll ──
    const cards = document.querySelectorAll('.attr-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const delay = card.dataset.delay || 0;

                setTimeout(() => {
                    card.classList.add('is-visible');
                }, delay);

                observer.unobserve(card); // solo anima una vez
            }
        });
    }, {
        threshold: 0.15 // se activa cuando el 15% de la card es visible
    });

    cards.forEach((card, index) => {
        card.dataset.delay = index * 150;
        observer.observe(card);
    });

    // ── Desplegables Battery Versatility ────────────
    document.querySelectorAll('.bv-item__header').forEach((header) => {
        header.addEventListener('click', () => {
            const item = header.closest('.bv-item');
            const isOpen = item.classList.contains('is-open');

            // Cierra todos, abre el clickeado
            document.querySelectorAll('.bv-item').forEach(i => i.classList.remove('is-open'));
            if (!isOpen) item.classList.add('is-open');
        });
    });

    // ── Interactive Features (hotspots) ─────────────
    const hotspots = document.querySelectorAll('.if-hotspot');
    const ifItems  = document.querySelectorAll('.if-item');

    function activateItem(index) {
        ifItems.forEach(el => el.classList.remove('is-active'));
        hotspots.forEach(el => el.classList.remove('is-active'));
        if (ifItems[index])  ifItems[index].classList.add('is-active');
        if (hotspots[index]) hotspots[index].classList.add('is-active');
    }

    hotspots.forEach((btn, i) => {
        btn.addEventListener('click', () => activateItem(i));

        btn.addEventListener('mouseenter', () => {
            ifItems[i]?.classList.add('is-hovered');
        });
        btn.addEventListener('mouseleave', () => {
            ifItems[i]?.classList.remove('is-hovered');
        });
    });

    // ── Animación de entrada foto destacada ──────────
    const fotoDestacada = document.querySelector('.foto-destacada');

    if (fotoDestacada) {
        const fotoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    fotoObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        fotoObserver.observe(fotoDestacada);
    }

});