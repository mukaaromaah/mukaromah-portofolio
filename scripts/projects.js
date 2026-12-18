/*
 * Case study content for the "Selected work" overlay.
 *
 * Any value set to null is rendered as a visible SLOT on the page,
 * with its `hint` telling you what to write. Replace null with real text
 * (or an image path) once the material from bahan/ is ready.
 *
 * Only facts from the official CV are filled in. Everything else is a slot.
 */
window.PROJECTS = [
  {
    slug: 'aiot-robot',
    category: 'Research grant · AIoT & robotics',
    title: 'AIoT-based smart mobile robot for pollution detection and landfill mapping',
    lead: 'A mobile robot that combines IoT sensing with on-board intelligence to detect pollution and map landfill areas. Funded by a Universitas Negeri Malang research grant.',
    meta: [
      { label: 'Role', value: null, hint: 'peranmu, misal: ketua tim / programmer embedded' },
      { label: 'Team', value: null, hint: 'jumlah anggota / dosen pembimbing' },
      { label: 'Year', value: null, hint: 'tahun' },
      { label: 'Funding', value: 'Research grant, Universitas Negeri Malang' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'masalah apa yang diselesaikan, di landfill mana, kenapa penting' },
      { heading: 'What I did', body: null, hint: 'bagianmu sendiri: sensor, firmware, mapping, AI, dll.' },
      { heading: 'Outcome', body: null, hint: 'hasil: prototipe jalan? data terkumpul? lanjut ke lomba/paper?' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
  {
    slug: 'ismee-methane',
    category: 'Paper · ISMEE 2025',
    title: 'Multi-sensor methane and air quality monitoring at Supit Urang Landfill',
    lead: '“Effectiveness of a Multi-Sensor System for Methane and Air Quality Monitoring in Supit Urang Landfill.” Presented at the International Symposium on Material and Electrical Engineering (ISMEE) 2025, hosted by Universitas Pendidikan Indonesia.',
    meta: [
      { label: 'Role', value: 'Presenter & co-author' },
      { label: 'Venue', value: 'ISMEE 2025, Universitas Pendidikan Indonesia' },
      { label: 'Year', value: '2025' },
      { label: 'Co-authors', value: null, hint: 'nama penulis lain' },
    ],
    cover: null,
    sections: [
      { heading: 'Question', body: null, hint: 'pertanyaan riset: seberapa efektif sistem multi-sensor untuk metana?' },
      { heading: 'Method', body: null, hint: 'sensor yang dipakai, lokasi, durasi pengambilan data' },
      { heading: 'Findings', body: null, hint: 'temuan utama (angka kalau ada)' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
  {
    slug: 'gas-robot',
    category: 'Research grant · Robotics',
    title: 'Autonomous environmental monitoring robot for hazardous gas detection',
    lead: 'An autonomous robot for detecting hazardous gases and supporting environmental mitigation. Funded by a Universitas Negeri Malang research grant.',
    meta: [
      { label: 'Role', value: null, hint: 'peranmu' },
      { label: 'Team', value: null, hint: 'tim / pembimbing' },
      { label: 'Year', value: null, hint: 'tahun' },
      { label: 'Funding', value: 'Research grant, Universitas Negeri Malang' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'gas apa, di lingkungan seperti apa' },
      { heading: 'What I did', body: null, hint: 'bagianmu sendiri' },
      { heading: 'Outcome', body: null, hint: 'hasil' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
  {
    slug: 'smart-weighing',
    category: 'Research grant · IoT',
    title: 'Smart weighing for waste management with IoT integration',
    lead: 'An IoT-connected weighing system for waste management, designed to support a circular economy. Funded by a Universitas Negeri Malang research grant.',
    meta: [
      { label: 'Role', value: null, hint: 'peranmu' },
      { label: 'Team', value: null, hint: 'tim / pembimbing' },
      { label: 'Year', value: null, hint: 'tahun' },
      { label: 'Funding', value: 'Research grant, Universitas Negeri Malang' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'siapa penggunanya (bank sampah?), masalahnya apa' },
      { heading: 'What I did', body: null, hint: 'bagianmu sendiri' },
      { heading: 'Outcome', body: null, hint: 'hasil' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
  {
    slug: 'air-quality-app',
    category: 'Mobile app',
    title: 'Mobile air quality monitoring app for landfill areas',
    lead: 'A mobile application for monitoring air quality in landfill areas.',
    meta: [
      { label: 'Role', value: null, hint: 'peranmu' },
      { label: 'Platform', value: null, hint: 'Flutter? Android?' },
      { label: 'Year', value: null, hint: 'tahun' },
      { label: 'Team', value: null, hint: 'tim' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'data dari mana, siapa yang pakai aplikasinya' },
      { heading: 'What I did', body: null, hint: 'bagianmu sendiri' },
      { heading: 'Outcome', body: null, hint: 'hasil' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
  {
    slug: 'big-data-web',
    category: 'Web · Data Research Team · Ongoing',
    title: 'Web-based big data project',
    lead: 'An ongoing team project involving web-based big data, where I contribute as a data researcher.',
    meta: [
      { label: 'Role', value: 'Data researcher' },
      { label: 'Team', value: 'Data Research Team' },
      { label: 'Status', value: 'Ongoing' },
      { label: 'Year', value: null, hint: 'tahun mulai' },
    ],
    cover: null,
    sections: [
      { heading: 'Context', body: null, hint: 'data apa, tujuan proyek' },
      { heading: 'What I do', body: null, hint: 'bagianmu sendiri' },
      { heading: 'Progress', body: null, hint: 'sejauh mana sekarang' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
  {
    slug: 'spektrum',
    category: 'Website · Academic project',
    title: 'Spektrum Teknologi company profile website',
    lead: 'A company profile website for Spektrum Teknologi, built as part of an academic project.',
    meta: [
      { label: 'Role', value: null, hint: 'peranmu' },
      { label: 'Built with', value: null, hint: 'WordPress / HTML-CSS / Laravel?' },
      { label: 'Year', value: null, hint: 'tahun' },
      { label: 'Link', value: null, hint: 'URL live (kalau ada)' },
    ],
    cover: null,
    sections: [
      { heading: 'Brief', body: null, hint: 'apa yang diminta / tujuan situs' },
      { heading: 'What I did', body: null, hint: 'bagianmu sendiri' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
  {
    slug: 'eksas-bakes',
    category: 'Website · Class project',
    title: 'Eksas Bakes bakery website',
    lead: 'A bakery website built for a class project, focused on presenting the business and its products.',
    meta: [
      { label: 'Role', value: null, hint: 'peranmu' },
      { label: 'Built with', value: null, hint: 'WordPress / HTML-CSS?' },
      { label: 'Year', value: null, hint: 'tahun' },
      { label: 'Link', value: null, hint: 'URL live (kalau ada)' },
    ],
    cover: null,
    sections: [
      { heading: 'Brief', body: null, hint: 'apa yang diminta / tujuan situs' },
      { heading: 'What I did', body: null, hint: 'bagianmu sendiri' },
    ],
    stack: null,
    gallery: [null, null, null],
  },
];
