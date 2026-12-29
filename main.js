/* ==========================================================================
   Asad Irfan — Portfolio Interactive Logic & Verified Projects
   ========================================================================== */

(function () {
  'use strict';

  const projects = [
    {
      title: 'Automated Batching PLC & HMI Control Suite',
      category: 'plc',
      categoryLabel: 'PLC & HMI',
      icon: 'fa-microchip',
      client: 'Industrial Manufacturing & Processing',
      description:
        'Full PLC routine sequencing written in Ladder Logic and Structured Text with custom operator HMI touch panels, PID process control, live diagnostic telemetry, and alarm management.',
      tags: ['Siemens TIA Portal', 'WinCC HMI', 'Ladder Logic', 'Modbus TCP'],
      repoUrl: '',
      liveUrl: ''
    },
    {
      title: 'Industrial SCADA & High-Frequency Data Logger',
      category: 'plc',
      categoryLabel: 'PLC & HMI',
      icon: 'fa-chart-line',
      client: 'Smart Factory & Industrial IoT Hub',
      description:
        'Continuous industrial data acquisition gateway bridging shop-floor PLCs to SQL historians via OPC-UA and Modbus protocols for yield auditing, cycle analysis, and predictive upkeep.',
      tags: ['C# / .NET', 'OPC-UA', 'SQL Server', 'IoT Gateway'],
      repoUrl: '',
      liveUrl: ''
    },
    {
      title: 'End-to-End Cloud Automation Suite',
      category: 'automation',
      categoryLabel: 'Automation & Data',
      icon: 'fa-gears',
      client: 'US Dynamic Solutions Client',
      description:
        'Autonomous software bot orchestrator for lead generation, multi-portal synchronization, and automated document workflow management using headless containers and serverless cron jobs.',
      tags: ['Python', 'Selenium', 'AWS Lambda', 'ETL Automation'],
      repoUrl: '',
      liveUrl: ''
    },
    {
      title: 'Market Intelligence & Data Pipeline',
      category: 'automation',
      categoryLabel: 'Automation & Data',
      icon: 'fa-database',
      client: 'US E-commerce Logistics Client',
      description:
        'High-throughput distributed scraping engine tracking inventory, price variations, and catalog shifts across 50,000+ data points hourly with automated normalization and NoSQL persistence.',
      tags: ['Scrapy', 'MongoDB', 'Data Cleansing', 'Data Warehousing'],
      repoUrl: '',
      liveUrl: ''
    },
    {
      title: 'Shamim Autos Industrial Inventory & POS',
      category: 'pos',
      categoryLabel: 'POS & Inventory',
      icon: 'fa-car-side',
      client: 'Industrial & Automotive Supplies',
      description:
        'Industrial-grade POS and inventory software handling complex barcode cataloging, supplier ledger reconciliations, multi-counter querying, and real-time stock forecasting.',
      tags: ['C# / WinForms', 'MySQL', 'Inventory Auditing', 'Barcode'],
      repoUrl: '',
      liveUrl: 'https://shamim-autos-website.vercel.app'
    },
    {
      title: 'Baloch Tools Data Management & POS',
      category: 'pos',
      categoryLabel: 'POS & Inventory',
      icon: 'fa-screwdriver-wrench',
      client: 'Hardware & Machinery Wholesale',
      description:
        'Offline-first retail inventory and billing platform built for zero-latency checkout, automated invoice printing, OneDrive backups, and warehouse stock tracking—extended with a web dashboard and Kotlin Android companion app.',
      tags: ['Python / Tkinter', 'SQLite', 'Thermal Print', 'Kotlin App'],
      repoUrl: '',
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
      filterCount.textContent = `Showing ${filtered.length} deployment${filtered.length === 1 ? '' : 's'}`;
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
