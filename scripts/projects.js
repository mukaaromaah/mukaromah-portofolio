/**
 * PROJECTS PAGE: Hover-Reveal Cards (Newest First), Category Filters, Modal & Archive
 */

document.addEventListener('DOMContentLoaded', () => {
  const projects = [
    {
      id: 'synqra',
      year: '2026',
      title: 'SYNQRA',
      subtitle: 'AI-Powered Industrial Knowledge Management System (IKMS 2026)',
      domain: 'Web & AI',
      cats: ['web', 'ai-iot'],
      highlight: true,
      img: 'assets/projects/synqra.png',
      liveUrl: 'https://synqra-iota.vercel.app/',
      summary: 'Full-stack AI knowledge platform for the Unit 11 CDU Kilang RU VI Balongan case study. Awarded Poster Category Winner at IKMS 2026.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Google Gemini API'],
      highlights: [
        'Developed Lapor Cepat for structured extraction of technician text and audio field reports.',
        'Implemented AI Vision equipment nameplate scanning linked to an interactive asset Knowledge Graph.',
        'Built Tanya SYNQRA, a search assistant grounded in verified operational evidence.',
        'Awarded Poster Category Winner at IKMS 2026 organized by PT Pertamina Patra Niaga.'
      ]
    },
    {
      id: 'oia',
      year: '2026',
      title: 'OIA UM Web Modernization',
      subtitle: 'Custom WordPress Plugins & UI/UX (Office of International Affairs UM)',
      domain: 'Web Development',
      cats: ['web'],
      highlight: false,
      img: 'assets/projects/oia-um.png',
      liveUrl: 'https://oia.um.ac.id/',
      summary: 'Modernizing the official OIA Universitas Negeri Malang website through custom WordPress plugins, responsive layout updates, and content management.',
      tech: ['WordPress', 'Custom Plugins', 'UI/UX', 'Database Maintenance'],
      highlights: [
        'Managed content updates and maintained the WordPress database for international information services.',
        'Developed custom WordPress plugins to modernize page interfaces, navigation, and responsive user experience at oia.um.ac.id.'
      ]
    },
    {
      id: 'pest',
      year: '2026',
      title: 'Agricultural Pest Detection',
      subtitle: 'Object Detection Research Assistant (Universitas Negeri Malang)',
      domain: 'Computer Vision',
      cats: ['ai-iot', 'research'],
      highlight: false,
      img: 'assets/projects/pest-placeholder.svg',
      summary: 'Object-detection-based agricultural pest monitoring covering dataset preparation, image annotation, model training, and accuracy testing.',
      tech: ['Object Detection', 'Python', 'Image Annotation', 'Model Evaluation'],
      highlights: [
        'Prepared and annotated agricultural pest image datasets.',
        'Assisted in model training and detection accuracy benchmarking.'
      ]
    },
    {
      id: 'methane',
      year: '2025',
      title: 'Methane & Air Quality System',
      subtitle: 'Multi-Sensor Environmental Monitoring (TPA Supit Urang, Malang)',
      domain: 'IoT & Research',
      cats: ['ai-iot', 'research'],
      highlight: false,
      img: 'assets/projects/methane-placeholder.svg',
      summary: 'ESP32 multi-sensor array with Firebase Wi-Fi telemetry, SD card logging, IDW spatial mapping, and semi-autonomous mobile robot integration.',
      tech: ['ESP32', 'Firebase', 'IDW Interpolation', 'Multi-Sensor'],
      highlights: [
        'Integrated MQ-4, MH-Z19B, MQ-135, PMS5003, and HTU21D sensors on ESP32 with Wi-Fi streaming to Firebase and SD card backup.',
        'Applied Inverse Distance Weighting (IDW) interpolation for spatial mapping of air quality parameters.',
        'Integrated the module into a semi-autonomous mobile robot for field sampling.',
        'Co-authored and presented in IEEE proceedings at The 5th ISMEE (DOI: 10.1109/ISMEE68179.2025.11473224).'
      ]
    },
    {
      id: 'brakseng',
      year: '2025',
      title: 'IoT Air Quality Dashboard',
      subtitle: 'Web Telemetry Visualization (TPS3R Brakseng, Kota Batu)',
      domain: 'Web & IoT',
      cats: ['web', 'ai-iot'],
      highlight: false,
      img: 'assets/projects/brakseng-placeholder.svg',
      summary: 'Web-based software dashboard built for structured environmental air quality monitoring and data visualization.',
      tech: ['Web Dashboard', 'Data Visualization', 'IoT Telemetry'],
      highlights: [
        'Developed structured web dashboard views for monitoring air quality parameters at TPS3R Brakseng, Kota Batu.',
        'Organized incoming environmental readings into clean visual summaries.'
      ]
    },
    {
      id: 'spektrum',
      year: '2025',
      title: 'Spektrum Teknologi',
      subtitle: 'Company Profile Website',
      domain: 'Web Development',
      cats: ['web'],
      highlight: false,
      img: 'assets/projects/spektrum-placeholder.svg',
      summary: 'Corporate profile website structured for clear service presentation and responsive access across desktop and mobile.',
      tech: ['HTML / CSS', 'Responsive UI', 'Information Architecture'],
      highlights: [
        'Structured multi-section service hierarchy for institutional visibility.',
        'Built responsive layouts using semantic HTML and clean CSS.'
      ]
    },
    {
      id: 'eksas',
      year: '2025',
      title: 'Eksas Bakes',
      subtitle: 'Artisanal Bakery Website',
      domain: 'Web Development',
      cats: ['web'],
      highlight: false,
      img: 'assets/projects/eksas-placeholder.svg',
      summary: 'Product catalog and showcase website designed for an artisanal bakery to present seasonal offerings and customer inquiries.',
      tech: ['Frontend Design', 'Product Catalog', 'UI / UX'],
      highlights: [
        'Designed product browsing layouts for daily and seasonal baked goods.',
        'Simplified customer inquiry pathways across mobile and desktop.'
      ]
    },
    {
      id: 'bigdata',
      year: '2025',
      title: 'Big Data Web Project',
      subtitle: 'Data Research Contribution (Data Research Team)',
      domain: 'Data & Research',
      cats: ['research', 'web'],
      highlight: false,
      img: 'assets/projects/bigdata-placeholder.svg',
      summary: 'Collaborative data research contribution covering dataset preprocessing, analytical validation, and web visualization.',
      tech: ['Data Preprocessing', 'Visualization', 'Web Research'],
      highlights: [
        'Executed dataset preparation and cleaning steps for web research workflows.',
        'Contributed visual summaries for analytical interpretation.'
      ]
    }
  ];

  const cardsGrid = document.getElementById('hover-cards-grid');
  const catTabs = document.querySelectorAll('.cat-tab');
  const archiveBtn = document.getElementById('toggle-archive-btn');
  const archiveWrap = document.getElementById('archive-table-wrap');
  const archiveBody = document.getElementById('archive-table-body');

  // Render hover-reveal cards sorted newest -> oldest
  const otherProjects = projects.filter(p => !p.highlight);
  if (cardsGrid) {
    otherProjects.forEach((p, idx) => {
      const card = document.createElement('article');
      card.className = 'hover-card';
      card.setAttribute('data-cats', p.cats.join(' '));
      card.setAttribute('data-anim', 'fade-left');
      card.setAttribute('data-delay', String((idx % 2) * 100));
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View details for ${p.title}`);

      const shortDesc = p.summary.length > 120
        ? p.summary.slice(0, 120).replace(/\s+\S*$/, '') + '...'
        : p.summary;

      card.innerHTML = `
        <img src="${p.img}" alt="${p.title}" class="hover-card-bg" loading="lazy">
        <span class="hover-card-year">${p.year}</span>
        <div class="hover-card-content">
          <h3 class="hover-card-title">${p.title}</h3>
          <p class="hover-card-desc">${shortDesc}</p>
          <div class="hover-card-tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
      `;

      card.addEventListener('click', () => openProjectModal(p.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(p.id);
        }
      });

      cardsGrid.appendChild(card);
    });

    if (window.observeAnimations) window.observeAnimations(cardsGrid);
  }

  // Category filter tabs
  catTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-cat');
      catTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      document.querySelectorAll('.hover-card').forEach(card => {
        const cats = (card.getAttribute('data-cats') || '').split(' ');
        const match = cat === 'all' || cats.includes(cat);
        card.hidden = !match;
        if (match) card.classList.add('is-visible');
      });
    });
  });

  // Archive table
  if (archiveBody) {
    projects.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.year}</td>
        <td><strong>${p.title}</strong></td>
        <td>${p.domain}</td>
        <td>${p.tech.join(', ')}</td>
      `;
      archiveBody.appendChild(tr);
    });
  }

  if (archiveBtn && archiveWrap) {
    archiveBtn.addEventListener('click', () => {
      const open = !archiveWrap.hidden;
      archiveWrap.hidden = open;
      archiveBtn.setAttribute('aria-expanded', String(!open));
      archiveBtn.textContent = open ? 'View In Archive' : 'Hide Archive';
    });
  }

  // Modal
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-project-title');
  const modalSubtitle = document.getElementById('modal-project-subtitle');
  const modalCategory = document.getElementById('modal-project-category');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalHighlights = document.getElementById('modal-project-highlights');
  const modalTags = document.getElementById('modal-project-tags');
  const modalLiveLink = document.getElementById('modal-live-link');
  const closeBtn = document.getElementById('modal-close-btn');

  function openProjectModal(id) {
    const p = projects.find(item => item.id === id);
    if (!p || !modal) return;

    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.subtitle;
    modalCategory.textContent = p.domain;
    modalDesc.textContent = p.summary;

    modalHighlights.innerHTML = '';
    p.highlights.forEach(h => {
      const li = document.createElement('li');
      li.textContent = h;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    p.tech.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = t;
      modalTags.appendChild(span);
    });

    if (modalLiveLink) {
      if (p.liveUrl) {
        modalLiveLink.href = p.liveUrl;
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.hidden = true;
      }
    }

    modal.showModal();
  }

  document.querySelectorAll('.open-project-modal').forEach(btn => {
    btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project-id')));
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }
});
