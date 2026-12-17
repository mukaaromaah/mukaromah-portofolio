/**
 * ABOUT PAGE: Interactive Skills, Experience Timeline, 10 Achievements & Word-Blur Quote
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. INTERACTIVE SKILLS & EXPERTISE
  const skillsData = {
    web: {
      title: 'Web & AI Engineering',
      desc: 'Full-stack web platforms and practical AI workflows',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" x2="12" y1="22" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/><polyline points="2 15.5 12 8.5 22 15.5"/></svg>',
      stack: [
        { name: 'Next.js', core: true },
        { name: 'TypeScript', core: true },
        { name: 'Tailwind CSS', core: true },
        { name: 'Google Gemini API', core: true },
        { name: 'Supabase', core: true },
        { name: 'WordPress', core: true },
        { name: 'HTML / CSS', core: false },
        { name: 'JavaScript', core: false },
        { name: 'Laravel', core: false },
        { name: 'Flutter / Dart', core: false }
      ],
      tools: ['Git', 'GitHub', 'WordPress Custom Plugins', 'Vercel', 'Figma', 'REST APIs']
    },
    iot: {
      title: 'IoT & Embedded Systems',
      desc: 'Multi-sensor hardware and real-time environmental telemetry',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
      stack: [
        { name: 'ESP32', core: true },
        { name: 'C / C++', core: true },
        { name: 'Arduino', core: true },
        { name: 'Firebase', core: true },
        { name: 'Sensor Integration', core: true },
        { name: 'MQ-4 / MH-Z19B / PMS5003', core: false },
        { name: 'SD Card Logging', core: false },
        { name: 'Mobile Robot Integration', core: false }
      ],
      tools: ['Multi-Sensor Calibration', 'Serial Telemetry', 'Networking & Subnetting', 'PID Line Following (EV3)']
    },
    data: {
      title: 'Data & Research',
      desc: 'Spatial interpolation, computer vision, and scientific publishing',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>',
      stack: [
        { name: 'Python', core: true },
        { name: 'Data Processing & Visualization', core: true },
        { name: 'IDW Spatial Interpolation', core: true },
        { name: 'Object Detection', core: true },
        { name: 'Dataset Annotation', core: false },
        { name: 'Model Evaluation', core: false }
      ],
      tools: ['IEEE Scientific Writing', 'Literature Review', 'Field Data Acquisition', 'Technical Documentation']
    },
    leadership: {
      title: 'Coordination & Teaching',
      desc: 'Team administration, mentoring, and multilingual communication',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      stack: [
        { name: 'Leadership', core: true },
        { name: 'Cross-Division Coordination', core: true },
        { name: 'Project Management', core: true },
        { name: 'Technical Presentation', core: true },
        { name: 'Problem Solving', core: false },
        { name: 'Structured Coding Instruction', core: false }
      ],
      tools: ['Indonesian (Native)', 'English (Working Proficiency)', 'Japanese (Basic)']
    }
  };

  const catCardsWrap = document.getElementById('skill-category-cards');
  const detailPanel = document.getElementById('skill-detail-panel');
  let activeKey = 'web';

  function renderSkillCards() {
    if (!catCardsWrap) return;
    catCardsWrap.innerHTML = '';
    Object.entries(skillsData).forEach(([key, item]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `skill-cat-card${key === activeKey ? ' selected' : ''}`;
      btn.innerHTML = `
        <div class="skill-cat-icon">${item.icon}</div>
        <div class="skill-cat-title">${item.title}</div>
        <div class="skill-cat-desc">${item.desc}</div>
      `;
      btn.addEventListener('click', () => {
        activeKey = key;
        renderSkillCards();
        renderSkillDetail();
      });
      catCardsWrap.appendChild(btn);
    });
  }

  function renderSkillDetail() {
    if (!detailPanel) return;
    const data = skillsData[activeKey];
    detailPanel.innerHTML = `
      <div class="skill-stack-box">
        <h3 class="skill-stack-title">Core Stack &amp; Focus</h3>
        <div class="skill-chips-wrap">
          ${data.stack.map(s => `<span class="skill-chip${s.core ? ' is-core' : ''}">${s.core ? '✦ ' : ''}${s.name}</span>`).join('')}
        </div>
      </div>
      <div class="skill-stack-box">
        <h3 class="skill-stack-title">Tools, Workflows &amp; Languages</h3>
        <div class="skill-chips-wrap">
          ${data.tools.map(t => `<span class="skill-chip is-tool">${t}</span>`).join('')}
        </div>
      </div>
    `;
  }

  renderSkillCards();
  renderSkillDetail();

  // 2. EXPERIENCE TIMELINE (Top 3 + Expandable to 6)
  const experiences = [
    {
      start: '2026',
      end: 'Present',
      location: 'Malang, ID',
      company: 'Office of International Affairs (OIA), UM',
      role: 'Web Administrator Intern',
      type: 'Internship',
      desc: 'Manage, update content, and maintain the official WordPress database of OIA UM, while developing custom WordPress plugins to modernize web UI/UX and responsive features.',
      tags: ['WordPress', 'Custom Plugins', 'UI/UX Modernization', 'Web Admin']
    },
    {
      start: '2026',
      end: 'Present',
      location: 'Malang, ID',
      company: 'Universitas Negeri Malang',
      role: 'Research Assistant, Agricultural Pest Detection',
      type: 'Research',
      desc: 'Assist in building an object-detection-based pest monitoring system, handling dataset preparation, image annotation, model training, and detection accuracy testing.',
      tags: ['Object Detection', 'Dataset Annotation', 'Python', 'Testing']
    },
    {
      start: '2026',
      end: 'Present',
      location: 'Malang, ID',
      company: 'Technoprime Academy, New Primagama Cengkeh',
      role: 'Programming Instructor',
      type: 'Teaching',
      desc: 'Teach visual and text-based programming through structured coding exercises (following earlier 2024 vocational high school Computer & Network Engineering tutoring).',
      tags: ['Programming Instruction', 'Algorithms', 'Mentoring', 'Networking']
    },
    {
      start: '2025',
      end: 'Present',
      location: 'Malang, ID',
      company: 'Spektrum Teknologi, UM',
      role: 'Research Assistant',
      type: 'Research',
      desc: 'Conduct field data collection at landfill sites, configure and calibrate multi-sensor hardware, clean sensor datasets, and create spatial visualizations for scientific publications.',
      tags: ['ESP32', 'Multi-Sensor', 'Data Cleaning', 'Spatial Visualization']
    },
    {
      start: '2025',
      end: 'Present',
      location: 'Malang, ID',
      company: 'Dewantara Research Team (DRT)',
      role: 'Secretary General',
      type: 'Organization',
      desc: 'Coordinate research administration, activity schedules, project documentation, and cross-division collaboration for research teams and academic competitions.',
      tags: ['Leadership', 'Coordination', 'Documentation', 'Project Management']
    },
    {
      start: '2024',
      end: 'Present',
      location: 'Malang, ID',
      company: 'KRBAI & LPPM, Universitas Negeri Malang',
      role: 'Division Management & Research Member',
      type: 'Robotics & Research',
      desc: 'Manage robotics division operations for Kontes Robot Pemadam Api Indonesia (KRBAI) and participate in university research initiatives under LPPM UM.',
      tags: ['KRBAI Robotics', 'LPPM UM', 'Operations']
    }
  ];

  const timelineEl = document.getElementById('timeline-entries');
  const timelineFade = document.getElementById('timeline-fade');
  const toggleExpBtn = document.getElementById('toggle-exp-btn');
  let showAllExp = false;

  if (timelineEl) {
    experiences.forEach((exp, idx) => {
      const item = document.createElement('div');
      item.className = `tl-item ${idx % 2 === 0 ? 'is-even' : 'is-odd'}${idx >= 3 ? ' is-extra-exp' : ''}`;
      if (idx >= 3) item.hidden = true;
      item.innerHTML = `
        <div class="tl-dot" aria-hidden="true"></div>
        <div class="tl-date-pill">
          <div class="tl-pill-col"><div class="tl-pill-val">${exp.start}</div><div class="tl-pill-lbl">Start</div></div>
          <div class="tl-pill-div"></div>
          <div class="tl-pill-col"><div class="tl-pill-val">${exp.end}</div><div class="tl-pill-lbl">End</div></div>
          <div class="tl-pill-div"></div>
          <div class="tl-pill-col"><div class="tl-pill-val">${exp.location}</div><div class="tl-pill-lbl">Location</div></div>
        </div>
        <div class="tl-card" data-anim="fade-up">
          <h3 class="tl-company">${exp.company}</h3>
          <div class="tl-role">${exp.role} · ${exp.type}</div>
          <p class="tl-desc">${exp.desc}</p>
          <div class="tl-tags">${exp.tags.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
      `;
      timelineEl.appendChild(item);
    });
    if (window.observeAnimations) window.observeAnimations(timelineEl);
  }

  if (toggleExpBtn) {
    toggleExpBtn.addEventListener('click', () => {
      showAllExp = !showAllExp;
      document.querySelectorAll('.is-extra-exp').forEach(el => {
        el.hidden = !showAllExp;
      });
      timelineFade?.classList.toggle('hidden', showAllExp);
      toggleExpBtn.textContent = showAllExp ? 'Show Less' : 'View More Experience';
      if (showAllExp && window.observeAnimations) window.observeAnimations(timelineEl);
    });
  }

  // 3. 10 VERIFIED ACHIEVEMENTS (Top 6 + Toggle)
  const achievements = [
    { year: '2026', title: 'Poster Category Winner, IKMS 2026', sub: 'PT Pertamina Patra Niaga', badge: '1' },
    { year: '2026', title: 'Honorable Mention, Mawapres Faculty of Engineering', sub: 'Universitas Negeri Malang', badge: '★' },
    { year: '2026', title: "2nd Place, Musabaqah Desain Aplikasi Al-Qur'an (MDAQ)", sub: 'MTQ Universitas Negeri Malang', badge: '2' },
    { year: '2026', title: "3rd Place, English Scientific Debate on Al-Qur'an Content", sub: 'MTQ Universitas Negeri Malang', badge: '3' },
    { year: '2025', title: "1st Place, Musabaqah Desain Aplikasi Al-Qur'an (MDAQ)", sub: 'MTQ Universitas Negeri Malang', badge: '1' },
    { year: '2025', title: '1st Place, Statistics Essay Competition (FESMARO)', sub: 'Universitas Negeri Malang', badge: '1' },
    { year: '2025', title: 'Honorable Mention, International Green Scientific Competition (IGSC)', sub: 'Universitas Negeri Semarang', badge: '★' },
    { year: '2025', title: 'Honorable Mention, National Scientific Writing (LKTIEN)', sub: 'Formadiksi UM', badge: '★' },
    { year: '2024', title: 'Gold Medal, IDEA FEST', sub: 'Dept. of Electrical & Informatics Engineering, UM', badge: '1' },
    { year: '2024', title: '2nd Place, Robofest Electro Modern Creative (EMC)', sub: 'Politeknik Negeri Malang', badge: '2' }
  ];

  const achCards = document.getElementById('ach-cards');
  const achFade = document.getElementById('ach-fade');
  const toggleAchBtn = document.getElementById('toggle-ach-btn');
  let showAllAch = false;

  if (achCards) {
    achievements.forEach((a, idx) => {
      const card = document.createElement('div');
      card.className = `ach-card${idx >= 6 ? ' is-extra-ach' : ''}`;
      if (idx >= 6) card.hidden = true;
      card.innerHTML = `
        <div class="ach-icon" aria-hidden="true">${a.badge}</div>
        <div>
          <div class="ach-title">${a.title}</div>
          <div class="ach-sub">${a.sub}</div>
          <div class="ach-year">${a.year}</div>
        </div>
      `;
      achCards.appendChild(card);
    });
  }

  if (toggleAchBtn) {
    toggleAchBtn.addEventListener('click', () => {
      showAllAch = !showAllAch;
      document.querySelectorAll('.is-extra-ach').forEach(el => {
        el.hidden = !showAllAch;
      });
      achFade?.classList.toggle('hidden', showAllAch);
      toggleAchBtn.textContent = showAllAch ? 'Show Less' : 'Show 4 More';
    });
  }

  // 4. WORD-BY-WORD BLUR QUOTE REVEAL
  const line1 = document.getElementById('quote-line-1');
  const line2 = document.getElementById('quote-line-2');
  const quoteBox = document.querySelector('.quote-inner');

  if (line1 && line2 && quoteBox) {
    const words1 = '"Curiosity opens the door;'.split(' ');
    const words2 = 'consistency builds what lasts."'.split(' ');

    line1.innerHTML = words1.map((w, i) => `<span class="blur-word" style="transition-delay:${i * 90}ms">${w}</span>`).join('');
    line2.innerHTML = words2.map((w, i) => `<span class="blur-word" style="transition-delay:${(words1.length + i) * 90}ms">${w}</span>`).join('');

    const qObs = new IntersectionObserver((entries, observer) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          quoteBox.classList.add('is-visible');
          observer.unobserve(quoteBox);
        }
      });
    }, { threshold: 0.25 });

    qObs.observe(quoteBox);
  }
});
