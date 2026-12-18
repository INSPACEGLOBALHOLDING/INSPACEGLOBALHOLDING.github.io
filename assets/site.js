(function () {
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
      });
    });
    lb.addEventListener('click', closeLb);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lb.classList.contains('active')) closeLb();
    });
  }
})();
