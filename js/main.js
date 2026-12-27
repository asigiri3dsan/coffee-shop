(() => {
  'use strict';

  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');

  if (burger && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      burger.classList.toggle('is-active', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };

    burger.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('.nav__link')) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        burger.focus();
      }
    });
    const desktop = window.matchMedia('(min-width: 1025px)');
    const onDesktop = (e) => {
      if (e.matches) setOpen(false);
    };
    if (desktop.addEventListener) desktop.addEventListener('change', onDesktop);
    else desktop.addListener(onDesktop);
  }

  const slider = document.querySelector('.quote');

  if (slider) {
    const slides = [...slider.querySelectorAll('.quote__slide')];
    const dots = [...slider.querySelectorAll('.dots__dot')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = slides.findIndex((s) => s.classList.contains('is-active'));
    if (current < 0) current = 0;
    let timer = null;

    const show = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        if (active) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };

    const stop = () => clearInterval(timer);
    const start = () => {
      if (reduceMotion) return;
      stop();
      if (slider.matches(':hover, :focus-within')) return;
      timer = setInterval(() => show(current + 1), 7000);
    };

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        show(i);
        start();
      });
      dot.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = current + (e.key === 'ArrowRight' ? 1 : -1);
        show(next);
        dots[current].focus();
        start();
      });
    });

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', () => setTimeout(start, 0));
    start();
  }

  const form = document.querySelector('.subscribe__form');
  const message = document.querySelector('.subscribe__msg');

  if (form && message) {
    const email = form.elements.email;
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const valid = email.validity.valid && EMAIL_RE.test(email.value.trim());
      message.hidden = false;
      message.classList.toggle('is-error', !valid);
      message.textContent = valid ? 'Valid e-mail. Demo only.' : 'Please enter a valid e-mail.';
      email.setAttribute('aria-invalid', String(!valid));
      if (valid) form.reset();
    });
  }

  document.querySelectorAll('.product-card__tags').forEach((group) => {
    group.addEventListener('click', (e) => {
      const tag = e.target.closest('.tag');
      if (!tag) return;
      group.querySelectorAll('.tag').forEach((t) => {
        const on = t === tag && !t.classList.contains('is-active');
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-pressed', String(on));
      });
    });
  });

  const track = document.querySelector('[data-slider-track]');
  const galleryDots = [...document.querySelectorAll('.provide__dots .dots__dot')];

  if (track && galleryDots.length) {
    const items = [...track.children];
    const setActive = (index) => {
      galleryDots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === index);
        if (i === index) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    };
    const scrollable = () => track.scrollWidth > track.clientWidth + 1;

    galleryDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        setActive(i);
        if (scrollable()) {
          const item = items[i];
          track.scrollTo({ left: item.offsetLeft - (track.clientWidth - item.clientWidth) / 2, behavior: 'smooth' });
        }
      });
    });

    track.addEventListener('scroll', () => {
      if (!scrollable()) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      items.forEach((item, i) => {
        const d = Math.abs(item.offsetLeft + item.clientWidth / 2 - center);
        if (d < Math.abs(items[best].offsetLeft + items[best].clientWidth / 2 - center)) best = i;
      });
      setActive(best);
    }, { passive: true });
  }
})();
