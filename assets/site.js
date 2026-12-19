(function () {
  // 0. Privacy-safe B2B event tracking helper (non-blocking if gtag is unavailable)
  function track(name, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, params || {});
      }
    } catch (_) {}
  }

  // 1. Scroll reveal with fallback
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -6% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.in)').forEach((el) => el.classList.add('in'));
    }, 900);
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // 2. Mobile menu toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!open));
    });
  }

  // 3. Project filter tabs (on /projects/)
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const filterCards = document.querySelectorAll('[data-filter-group]');
  if (filterBtns.length && filterCards.length) {
    const applyFilter = (group) => {
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-filter-btn') === group);
      });
      filterCards.forEach((c) => {
        const groups = (c.getAttribute('data-filter-group') || '').split(' ');
        const show = group === 'all' || groups.includes(group);
        c.style.display = show ? '' : 'none';
      });
    };
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter-btn')));
    });
  }

  // 4. Lightbox for [data-zoom] images
  const zoomLinks = document.querySelectorAll('a[data-zoom]');
  if (zoomLinks.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-hidden', 'true');
    lb.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close">&times;</button><img src="" alt="" />';
    document.body.appendChild(lb);
    const lbImg = lb.querySelector('img');
    const closeLb = () => {
      lb.classList.remove('active');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      setTimeout(() => { lbImg.src = ''; }, 200);
    };
    zoomLinks.forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const img = a.querySelector('img');
        lbImg.src = a.href;
        lbImg.alt = img ? img.alt : '';
        lb.classList.add('active');
        lb.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        track('diagram_zoom', { asset: a.getAttribute('href') || '' });
      });
    });
    lb.addEventListener('click', closeLb);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('active')) closeLb();
    });
  }

  // 5. Bind B2B conversion events
  document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
    a.addEventListener('click', () => {
      track('contact_email_click', { link_url: a.getAttribute('href') || '', page: location.pathname });
    });
  });

  document.querySelectorAll('a[href*="dataroom"]').forEach((a) => {
    a.addEventListener('click', () => {
      track('data_room_click', { source_page: location.pathname });
    });
  });

  document.querySelectorAll('a[href^="/animations/"]').forEach((a) => {
    a.addEventListener('click', () => {
      track('fullscreen_walkthrough_click', { target: a.getAttribute('href') || '' });
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      track('workstream_filter', { filter: btn.getAttribute('data-filter-btn') || '' });
    });
  });
})();
