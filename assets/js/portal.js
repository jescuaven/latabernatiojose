'use strict';
(() => {
    const h = document.querySelector('.header'), b = document.querySelector('.toggle'), n = document.querySelector('.nav');
    if (h && b && n) {
        h.classList.add('enhanced');
        function close(f) {
            h.classList.remove('open');
            b.setAttribute('aria-expanded', 'false');
            b.setAttribute('aria-label', 'Abrir menú');
            if (f) b.focus();
        }
        b.addEventListener('click', () => {
            if (h.classList.contains('open')) close(false);
            else { h.classList.add('open'); b.setAttribute('aria-expanded', 'true'); b.setAttribute('aria-label', 'Cerrar menú'); }
        });
        n.addEventListener('click', e => { if (e.target.closest('a')) close(false); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && h.classList.contains('open')) close(true); });
        document.addEventListener('click', e => { if (!h.contains(e.target)) close(false); });
        window.addEventListener('resize', () => close(false));
    }

    const fila = document.querySelector('.horario tr[data-dia="' + new Date().getDay() + '"]');
    if (fila) fila.classList.add('hoy');

    document.querySelectorAll('.esp').forEach(c => {
        c.addEventListener('click', () => c.classList.toggle('girada'));
        c.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('girada'); }
        });
    });
})();
