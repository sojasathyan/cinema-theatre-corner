(function () {
  const searchIndex = [
    { title: 'Indian Cinema', keywords: 'indian bollywood hindi films', url: 'pages/indian-cinema.html' },
    { title: 'Malayalam Cinema', keywords: 'malayalam mollywood kerala films', url: 'pages/malayalam-cinema.html' },
    { title: 'Drama & Theatre', keywords: 'drama theatre plays stage performance', url: 'pages/drama-theatre.html' },
    { title: 'Famous Directors', keywords: 'directors filmmakers satyajit ray mani ratnam', url: 'pages/famous-directors.html' },
    { title: 'Actors', keywords: 'actors stars performers mohanlal amitabh', url: 'pages/actors.html' },
    { title: 'Movie Reviews', keywords: 'reviews ratings critique films movies', url: 'pages/movie-reviews.html' },
  ];

  function resolveBase() {
    return window.location.pathname.includes('/pages/') ? '../' : '';
  }

  function initDropdown() {
    const dropdown = document.querySelector('.dropdown');
    const toggle = document.querySelector('.dropdown-toggle');
    if (!dropdown || !toggle) return;

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = dropdown.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', function () {
      dropdown.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const navRight = document.querySelector('.nav-right');
    if (!toggle || !navRight) return;

    toggle.addEventListener('click', function () {
      navRight.classList.toggle('open');
    });
  }

  function initSearchExpand() {
    const form = document.querySelector('.search-form');
    const btn = form && form.querySelector('button');
    const input = form && form.querySelector('input');
    if (!form || !btn || !input) return;

    btn.addEventListener('click', function (e) {
      if (!input.value.trim() && !form.classList.contains('expanded')) {
        e.preventDefault();
        form.classList.add('expanded');
        input.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (!form.contains(e.target)) {
        form.classList.remove('expanded');
      }
    });
  }

  function initSearch() {
    const form = document.querySelector('.search-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input');
      const query = input.value.trim().toLowerCase();
      if (!query) return;

      const base = resolveBase();
      const match = searchIndex.find(function (item) {
        return (
          item.title.toLowerCase().includes(query) ||
          item.keywords.includes(query) ||
          query.split(' ').some(function (word) {
            return item.keywords.includes(word) || item.title.toLowerCase().includes(word);
          })
        );
      });

      if (match) {
        window.location.href = base + match.url;
      } else {
        window.location.href = base + 'search.html?q=' + encodeURIComponent(query);
      }
    });
  }

  function initVideoLazy() {
    function loadVideo(wrapper) {
      if (wrapper.classList.contains('video-lazy--loaded')) return;

      var id = wrapper.dataset.videoid;
      if (!id) return;

      var params = 'autoplay=1&rel=0';
      if (wrapper.dataset.start) {
        params += '&start=' + wrapper.dataset.start;
      }

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/' + id + '?' + params;
      iframe.setAttribute('title', wrapper.getAttribute('aria-label') || 'YouTube video');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute('allowfullscreen', '');

      wrapper.innerHTML = '';
      wrapper.appendChild(iframe);
      wrapper.classList.add('video-lazy--loaded');
      wrapper.removeAttribute('role');
      wrapper.removeAttribute('tabindex');
    }

    document.querySelectorAll('.video-lazy').forEach(function (wrapper) {
      wrapper.addEventListener('click', function () {
        loadVideo(wrapper);
      });
      wrapper.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          loadVideo(wrapper);
        }
      });
    });
  }

  function setActiveNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.main-nav > a').forEach(function (link) {
      const href = link.getAttribute('href');
      if (href === 'index.html' && (path.endsWith('/') || path.endsWith('index.html'))) {
        link.classList.add('active');
      }
    });
    document.querySelectorAll('.dropdown-menu a').forEach(function (link) {
      if (path.includes(link.getAttribute('href'))) {
        link.style.fontWeight = '600';
        link.style.color = 'var(--accent)';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initDropdown();
    initMobileNav();
    initSearch();
    initSearchExpand();
    initVideoLazy();
    setActiveNav();
  });
})();
