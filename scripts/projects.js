/*
 * Case study content for the "Selected work" overlay.
 *
 * Values set to null are rendered as visible SLOT placeholders on the page
 * with hints showing what details or media can still be added.
 * Only verified project and CV facts are filled in.
 */
window.PROJECTS = [
  {
    slug: 'synqra',
    category: '2026 · Web & AI · Poster Winner',
    title: 'SYNQRA, AI-powered industrial knowledge management system',
    lead: 'An AI-assisted knowledge management web application for industrial maintenance teams, built around a case study of Unit 11 CDU at Kilang RU VI Balongan and recognized as Poster Category Winner at IKMS 2026.',
    meta: [
      { label: 'Context', value: 'IKMS 2026 · Poster Category Winner' },
      { label: 'Case study', value: 'Unit 11 CDU, Kilang RU VI Balongan' },
      { label: 'Year', value: '2026' },
      { label: 'Live URL', value: 'synqra-iota.vercel.app', href: 'https://synqra-iota.vercel.app/' },
    ],
    cover: 'assets/projects/synqra.png',
    coverRatio: 'slot--card',
    webCover: true,
    sections: [
      {
        heading: 'Scope',
        body: 'Centralizes operational handover logs, equipment nameplate scanning via AI Vision, structured Asset Knowledge Graph navigation, and Tanya SYNQRA evidence-grounded troubleshooting for shift engineers.',
      },
      {
        heading: 'Architecture',
        body: 'Built with a Next.js and TypeScript frontend styled in Tailwind CSS, backed by Supabase storage and Google Gemini API workflows including Lapor Cepat audio and text extraction.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Google Gemini API'],
    gallery: [
      {
        src: 'assets/about-cover.jpg',
        alt: 'Mukaromah with Poster Category Winner recognition for SYNQRA at IKMS 2026',
        ratio: 'slot--photo',
        pos: 'center 25%',
      },
      {
        src: 'assets/projects/synqra-2.png',
        alt: 'SYNQRA Tanya SYNQRA AI assistant grounded on technical records',
        ratio: 'slot--card',
        web: true,
      },
      {
        src: 'assets/projects/synqra-3.png',
        alt: 'SYNQRA Asset Knowledge Graph and equipment workflow interface',
        ratio: 'slot--card',
        web: true,
      },
    ],
  },
  {
    slug: 'oia-um',
    category: '2026 · Web · Internship',
    title: 'Office of International Affairs (OIA) UM web modernization',
    lead: 'Ongoing web administration and custom WordPress plugin development for the official Office of International Affairs website at Universitas Negeri Malang.',
    meta: [
      { label: 'Role', value: 'Web Administrator Intern' },
      { label: 'Organization', value: 'OIA, Universitas Negeri Malang' },
      { label: 'Year', value: '2026 - present' },
      { label: 'Live URL', value: 'oia.um.ac.id', href: 'https://oia.um.ac.id/' },
    ],
    cover: 'assets/projects/oia-um.png',
    coverRatio: 'slot--card',
    webCover: true,
    sections: [
      {
        heading: 'Scope',
        body: 'Maintaining WordPress database integrity, publishing institutional program updates, and improving site structure for international students and partner universities.',
      },
      {
        heading: 'What I do',
        body: 'Developing custom WordPress plugins and front-end layout refinements to modernize UI/UX components without disrupting existing institutional workflows.',
      },
    ],
    stack: ['WordPress', 'PHP', 'HTML', 'CSS', 'JavaScript'],
    gallery: [null, null, null],
  },
  {
    slug: 'ismee-methane',
    category: '2025 · IEEE Paper · ISMEE',
    title: 'Multi-sensor methane and air quality monitoring at Supit Urang Landfill',
    lead: '"Effectiveness of a Multi-Sensor System for Methane and Air Quality Monitoring in Supit Urang Landfill." Presented as presenter and co-author at The 5th ISMEE, hosted by Universitas Pendidikan Indonesia and published in IEEE.',
    meta: [
      { label: 'Role', value: 'Presenter & co-author' },
      { label: 'Venue', value: 'The 5th ISMEE, UPI Bandung' },
      { label: 'Year', value: '2025' },
      {
        label: 'DOI',
        value: '10.1109/ISMEE68179.2025.11473224',
        href: 'https://doi.org/10.1109/ISMEE68179.2025.11473224',
      },
    ],
    cover: 'assets/projects/ismee-presentation-1.jpg',
    coverRatio: 'slot--card',
    sections: [
      {
        heading: 'System design',
        body: 'Integrated an ESP32 node carrying MQ-4, MH-Z19B, MQ-135, PMS5003, and HTU21D sensors with dual telemetry: Wi-Fi sync to Firebase and local SD card backup, deployed aboard a semi-autonomous mobile robot.',
      },
      {
        heading: 'Data & spatial mapping',
        body: 'Performed field sampling at TPA Supit Urang in Malang, cleaned and calibrated sensor streams, and applied Inverse Distance Weighting (IDW) interpolation to visualize gas and particulate concentration gradients.',
      },
    ],
    stack: ['ESP32', 'MQ-4', 'MH-Z19B', 'MQ-135', 'PMS5003', 'HTU21D', 'Firebase', 'IDW Interpolation'],
    gallery: [
      {
        src: 'assets/projects/ismee-presentation-2.jpg',
        alt: 'Mukaromah explaining the autonomous sampling and Firebase/SD logging workflow at The 5th ISMEE 2025',
        ratio: 'slot--landscape',
      },
      {
        src: 'assets/projects/ismee-presentation-1.jpg',
        alt: 'Presenting multi-sensor methane and air quality monitoring research at The 5th ISMEE 2025',
        ratio: 'slot--landscape',
      },
      null,
    ],
  },
  {
    slug: 'pest-detection',
    category: '2026 · Computer Vision · Research',
    title: 'Agricultural pest detection using object detection',
    lead: 'University research assistant work building and evaluating an automated object-detection pipeline for agricultural pest monitoring.',
    meta: [
      { label: 'Role', value: 'Research Assistant' },
      { label: 'Institution', value: 'Universitas Negeri Malang' },
      { label: 'Period', value: '2026 - present' },
      { label: 'Status', value: 'Ongoing' },
    ],
    cover: null,
    sections: [
      {
        heading: 'What I do',
        body: 'Curating agricultural field image datasets, annotating target pest classes, training computer vision object-detection models, and running validation metrics on detection accuracy.',
      },
      {
        heading: 'Outcome',
        body: null,
        hint: 'add benchmark results or deployment notes once publication/release is ready',
      },
    ],
    stack: ['Python', 'Object Detection', 'Dataset Annotation', 'Computer Vision'],
    gallery: [null, null, null],
  },
  {
    slug: 'brakseng-dashboard',
    category: '2025 · Web Dashboard · IoT',
    title: 'IoT air quality monitoring dashboard at TPS3R Brakseng',
    lead: 'A web-based monitoring dashboard designed to visualize environmental air quality readings collected from TPS3R Brakseng in Kota Batu.',
    meta: [
      { label: 'Site', value: 'TPS3R Brakseng, Kota Batu' },
      { label: 'Type', value: 'Environmental IoT Web Dashboard' },
      { label: 'Year', value: '2025' },
      { label: 'Role', value: null, hint: 'your specific frontend/backend contribution' },
    ],
    cover: null,
    sections: [
      {
        heading: 'Context',
        body: 'Built to present structured air quality telemetry from community waste-sorting operations at TPS3R Brakseng in an accessible web view.',
      },
      {
        heading: 'What I did',
        body: null,
        hint: 'describe charts, data pipeline, or UI layout implemented',
      },
    ],
    stack: ['Web Dashboard', 'IoT Telemetry', 'Data Visualization'],
    gallery: [null, null, null],
  },
  {
    slug: 'aiot-robot',
    category: 'Research grant · AIoT & robotics',
    title: 'AIoT-based smart mobile robot for pollution detection and landfill mapping',
    lead: 'A mobile robot combining IoT environmental sensing and embedded control to survey pollution across landfill terrain, developed under a Universitas Negeri Malang research grant.',
    meta: [
      { label: 'Role', value: 'Research Assistant' },
      { label: 'Host', value: 'Spektrum Teknologi / UM' },
      { label: 'Year', value: null, hint: 'grant year' },
      { label: 'Funding', value: 'Research grant, Universitas Negeri Malang' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'survey site & gas/particulate parameters measured' },
      { heading: 'What I did', body: null, hint: 'sensor integration, telemetry, or spatial data preparation' },
    ],
    stack: ['ESP32', 'IoT Sensors', 'Embedded Systems', 'Spatial Mapping'],
    gallery: [null, null, null],
  },
  {
    slug: 'gas-robot',
    category: 'Research grant · Robotics',
    title: 'Autonomous environmental monitoring robot for hazardous gas detection',
    lead: 'An autonomous robot designed to detect hazardous gases and support environmental mitigation, developed under a Universitas Negeri Malang research grant.',
    meta: [
      { label: 'Role', value: 'Research Assistant' },
      { label: 'Team', value: null, hint: 'team / supervisor' },
      { label: 'Year', value: null, hint: 'grant year' },
      { label: 'Funding', value: 'Research grant, Universitas Negeri Malang' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'target hazardous gases and testing environment' },
      { heading: 'What I did', body: null, hint: 'embedded control, sensors, or testing work' },
    ],
    stack: ['Arduino / ESP32', 'Gas Sensors', 'Autonomous Robotics'],
    gallery: [null, null, null],
  },
  {
    slug: 'smart-weighing',
    category: 'Research grant · IoT',
    title: 'Smart weighing for waste management with IoT integration',
    lead: 'An IoT-connected weighing system for waste management designed to support circular-economy record keeping under a Universitas Negeri Malang research grant.',
    meta: [
      { label: 'Role', value: 'Research Assistant' },
      { label: 'Team', value: null, hint: 'team / supervisor' },
      { label: 'Year', value: null, hint: 'grant year' },
      { label: 'Funding', value: 'Research grant, Universitas Negeri Malang' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'operational problem & waste-management workflow' },
      { heading: 'What I did', body: null, hint: 'load-cell / IoT telemetry / software contribution' },
    ],
    stack: ['IoT', 'Embedded Systems', 'Telemetry'],
    gallery: [null, null, null],
  },
  {
    slug: 'air-quality-app',
    category: 'Mobile app · Environmental monitoring',
    title: 'Mobile air quality monitoring app for landfill areas',
    lead: 'A mobile application built with Flutter and Dart to surface landfill air quality measurements in the field.',
    meta: [
      { label: 'Platform', value: 'Flutter / Dart' },
      { label: 'Scope', value: 'Landfill environmental monitoring' },
      { label: 'Year', value: null, hint: 'project year' },
      { label: 'Team', value: null, hint: 'team details' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'how sensor data feeds into the mobile app' },
      { heading: 'What I did', body: null, hint: 'screens, data binding, or testing you implemented' },
    ],
    stack: ['Flutter', 'Dart', 'Firebase'],
    gallery: [null, null, null],
  },
  {
    slug: 'big-data-web',
    category: 'Web · Data Research Team · Ongoing',
    title: 'Web-based big data project',
    lead: 'An ongoing collaborative Data Research Team project focused on web-based big data processing and exploration.',
    meta: [
      { label: 'Role', value: 'Data researcher' },
      { label: 'Team', value: 'Data Research Team' },
      { label: 'Status', value: 'Ongoing' },
      { label: 'Year', value: null, hint: 'start year' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'dataset domain and research objective' },
      { heading: 'What I do', body: null, hint: 'data preparation, modeling, or web integration' },
    ],
    stack: ['Python', 'Data Analysis', 'Web'],
    gallery: [null, null, null],
  },
];
