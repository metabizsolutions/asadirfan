/* ==========================================================================
   Asad Irfan — Desktop, Mobile & Web App Portfolio
   ========================================================================== */

(function () {
  'use strict';

  const projects = [
    {
      title: 'Baloch Tools Suite — Desktop, Web & Android',
      category: 'desktop',
      categoryLabel: 'Desktop, Web & Mobile',
      icon: 'fa-screwdriver-wrench',
      client: 'Hardware & Machinery Wholesale',
      description:
        'Complete offline-first inventory and multi-user billing platform built with Python/CustomTkinter and SQLite, extended with OneDrive cloud backups, a live online sales web dashboard, and a native Kotlin Android companion app.',
      tags: ['Python', 'SQLite', 'Web Dashboard', 'Kotlin App'],
      liveUrl: ''
    },
    {
      title: 'Shamim Autos Inventory & POS',
      category: 'desktop',
      categoryLabel: 'Desktop & POS',
      icon: 'fa-car-side',
      client: 'Automotive Spare Parts',
      description:
        'Customized Windows spare parts POS and inventory software featuring barcode cataloging, serial tracking, supplier billing ledgers, multi-counter querying, and cashier permission locks.',
      tags: ['C# / WinForms', 'MySQL', 'Barcode', 'Ledgers'],
      liveUrl: 'https://shamim-autos-website.vercel.app'
    },
    {
      title: 'Gasoora Brothers Restaurant & Bakery POS',
      category: 'desktop',
      categoryLabel: 'Desktop & POS',
      icon: 'fa-utensils',
      client: 'Restaurant & Bakery',
      description:
        'Two specialized desktop POS suites covering custom recipe ingredient costing, batch sizing, Kitchen Order Ticket (KOT) routing, sales ledgers, and fast counter checkouts.',
      tags: ['C# Desktop', 'Recipe Costing', 'KOT Routing', 'Billing'],
      liveUrl: ''
    },
    {
      title: 'Al-Shifa Pharmacy Ledger & POS',
      category: 'desktop',
      categoryLabel: 'Desktop & POS',
      icon: 'fa-prescription-bottle-medical',
      client: 'Pharmacy & Medical Retail',
      description:
        'Dedicated medical store POS tracking drug batch codes, automatic expiry notifications, fast salt/formula search, supplier logs, and daily profit reporting.',
      tags: ['C# Desktop', 'SQL Database', 'Expiry Alerts', 'Reporting'],
      liveUrl: ''
    },
    {
      title: 'End-to-End Cloud Automation Suite',
      category: 'web',
      categoryLabel: 'Web & Cloud',
      icon: 'fa-gears',
      client: 'US Dynamic Solutions Client',
      description:
        'Autonomous web automation orchestrator for lead generation, multi-portal synchronization, and automated document workflows built with headless containers and serverless cron jobs.',
      tags: ['Python', 'Selenium', 'AWS Lambda', 'ETL'],
      liveUrl: ''
    },
    {
      title: 'Market Intelligence & Data Pipeline',
      category: 'web',
      categoryLabel: 'Web & Cloud',
      icon: 'fa-chart-line',
      client: 'US E-commerce Logistics Client',
      description:
        'High-throughput web data engine tracking inventory, price changes, and catalog shifts across 50,000+ records per hour with automated normalization and MongoDB storage.',
      tags: ['Scrapy', 'MongoDB', 'Web Data', 'Normalization'],
      liveUrl: ''
    }
  ];

  /* Header Scroll & Mobile Menu */
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  function setMenuOpen(open) {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.toggle('open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.inert = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(!mobileNav.classList.contains('open'));
    });

    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav || e.target.closest('a')) {
        setMenuOpen(false);
      }
    });
  }

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener(
    'scroll',
    () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 12);
      let activeId = '';
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom > 140) {
          activeId = '#' + sec.id;
        }
      });
      if (activeId) {
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === activeId));
      }
    },
    { passive: true }
  );

  /* Render & Filter Projects */
  const projectsGrid = document.getElementById('projectsGrid');
  const filterCount = document.getElementById('projectFilterCount');
  let activeFilter = 'all';

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered =
      activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);

    if (filterCount) {
      filterCount.textContent = `Showing ${filtered.length} application${filtered.length === 1 ? '' : 's'}`;
    }

    projectsGrid.innerHTML = filtered
      .map((p) => {
        const idx = projects.indexOf(p);
        const liveHtml = p.liveUrl
          ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="inline-link" onclick="event.stopPropagation()">Live Site <i class="fas fa-arrow-up-right-from-square"></i></a>`
          : `<button type="button" class="inline-link" style="background:transparent;border:none;" data-specs-idx="${idx}">View Specs <i class="fas fa-arrow-right"></i></button>`;

        return `
          <article class="project-card" data-project-idx="${idx}">
            <div class="pc-top">
              <div class="pc-icon"><i class="fas ${p.icon}"></i></div>
              <span class="pc-cat">${p.categoryLabel}</span>
            </div>
            <h3><button type="button" class="project-title-btn" data-project-idx="${idx}">${p.title}</button></h3>
            <p>${p.description}</p>
            <div class="tag-row">
              ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
            </div>
            <div class="pc-foot">
              <span class="pc-client">${p.client}</span>
              ${liveHtml}
            </div>
          </article>
        `;
      })
      .join('');

    projectsGrid.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openModal(projects[Number(card.dataset.projectIdx)]);
      });
    });
  }

  document.querySelectorAll('#projectFilters .filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#projectFilters .filter-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });

  /* Accessible Modal */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');

  function openModal(p) {
    if (!modal || !p) return;
    document.getElementById('modalCategory').textContent = p.categoryLabel;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalDesc').textContent = p.description;
    document.getElementById('modalClient').textContent = p.client;
    document.getElementById('modalTags').innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join('');

    const liveBtn = document.getElementById('modalLiveBtn');
    if (p.liveUrl) {
      liveBtn.href = p.liveUrl;
      liveBtn.style.display = 'inline-flex';
    } else {
      liveBtn.style.display = 'none';
    }

    const msg = encodeURIComponent(`Hi Asad, I saw your "${p.title}" project on your portfolio and would like to discuss something similar.`);
    document.getElementById('modalWaBtn').href = `https://wa.me/923226527520?text=${msg}`;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modal.inert = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    document.body.style.overflow = '';
  }

  if (modal && modalClose) {
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modal.classList.contains('open')) closeModal();
        if (mobileNav && mobileNav.classList.contains('open')) setMenuOpen(false);
      }
    });
  }

  /* Subtle Scroll Reveal */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  renderProjects();
})();
