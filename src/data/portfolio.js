// ─── Data Portfolio Ashafa Multazam ──────────────────────────

export const PERSONAL = {
  name: 'Ashafa Multazam',
  title: 'Data Analyst',
  tagline: 'Mengubah data menjadi keputusan bisnis yang bermakna',
  location: 'Bandung, Jawa Barat, Indonesia',
  email: 'multazam.ashafa@gmail.com',
  phone: '+6283130691888',
  linkedin: 'https://linkedin.com/in/ashafamultazam',
  github: 'https://github.com/ashafamultazam',
  bio: `Lulusan program studi sarjana S1 sains data di Universitas Koperasi Indonesia (IKOPIN) 
        dengan IPK 3.36. Memiliki passion di bidang data analysis dan pengalaman mengikuti Data Analytics and Gen AI 
        dari platform RevoU selama 5 bulan. Mampu problem solving yang baik dan bekerja secara 
        mandiri maupun dalam tim, berminat berkontribusi dalam proyek-proyek yang menantang.`,
}
export const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${PERSONAL.email}&su=${encodeURIComponent('Halo Ashafa, saya tertarik berdiskusi')}`

export const SKILLS = [
  {
    category: 'Data & Database',
    icon: '🗄️',
    color: 'teal',
    items: [
      { name: 'SQL / PostgreSQL', level: 85 },
      { name: 'Google BigQuery', level: 80 },
      { name: 'Data Cleansing', level: 82 },
      { name: 'Basic Statistics', level: 78 },
    ]
  },
  {
    category: 'Programming',
    icon: '🐍',
    color: 'amber',
    items: [
      { name: 'Python', level: 80 },
      { name: 'Google Colaboratory', level: 85 },
      { name: 'Pandas / NumPy', level: 75 },
      { name: 'Data Wrangling', level: 78 },
    ]
  },
  {
    category: 'Visualisasi & Tools',
    icon: '📊',
    color: 'teal',
    items: [
      { name: 'Google Looker Studio', level: 86 },
      { name: 'Data Visualization', level: 86 },
      { name: 'Microsoft Excel', level: 85 },
      { name: 'Power BI', level: 90 },
    ]
  },
  {
    category: 'Soft Skills',
    icon: '🧠',
    color: 'amber',
    items: [
      { name: 'Problem Solving', level: 88 },
      { name: 'Team Collaboration', level: 90 },
      { name: 'Communication', level: 82 },
      { name: 'Leadership', level: 80 },
    ]
  },
]

export const EDUCATION = [
  {
    degree: 'S1 Sains Data',
    institution: 'Universitas Koperasi Indonesia (IKOPIN)',
    location: 'Jatinangor',
    period: 'September 2022 – 2026',
    gpa: '3.36',
    status: 'Lulus',
    icon: '🎓',
    description: `Lulusan S1 Sains Data dengan IPK 3,36 yang dibekali fondasi statistika, pemrograman, dan machine learning. 
    Terbiasa mengolah data mentah menjadi insight melalui pembersihan data, analisis, dan visualisasi. 
    Menyelesaikan tugas akhir tentang Segmentasi produk laptop pada E-Commerce Tokopedia menggunakan K-Means Clustering 
    serta proyek analisis data yang dapat dilihat di bagian Projects.`,
  },
  
]

export const CERTIFICATIONS = [
  {
    title: 'AI Career Readiness Training',
    issuer: 'ASEAN Foundation & LinkedIn',
    period: '5 Oktober 2026',
    topics: ['AI Career Readiness', 'Generative AI', 'Digital Skills'],
    badge: '🌏',
    color: 'teal',
    preview: 'thumbs/asean-ai-career.webp',
    file: 'certificate_AI-career-readiness-ASEAN.pdf',
  },
  {
    title: 'AWS AI Academy 2026',
    issuer: 'Dicoding & AWS',
    period: '1 September 2026',
    topics: ['AWS Cloud Foundation', 'Machine Learning', 'Generative AI', 'Data Analytics', 'Prompt Engineering'],
    badge: '☁️',
    color: 'amber',
    preview: 'thumbs/aws-ai-academy.webp',
    file: 'Sertifikat AWS AI Academy - Ashafa Multazam.pdf',
  },
  {
    title: 'Data Analytics and Gen AI',
    issuer: 'RevoU (MSIB Angkatan 7)',
    period: 'Agustus 6 – Desember 31, 2024',
    topics: ['Data Analysis', 'Python', 'Data Visualization', 'SQL', 'Basic Statistics', 'Data Cleansing', 'Power BI', 'Google Collab'],
    badge: '🥇',
    color: 'amber',
    preview: 'thumbs/sertif-msib.webp',
    file: 'sertif MSIB.pdf',
    link: 'https://drive.google.com/file/d/1Xlvs3Ct9decvMifMKXS2msD485TXeH5z/view?usp=drive_link',
    highlight: true,
  },
  {
    title: 'AI for Work & Career Readiness with Google AI Products',
    issuer: 'Hacktiv8 Indonesia',
    period: 'Maret 7 – Maret 16, 2026',
    topics: ['AI for Work', 'Career Readiness', 'Google AI Products', 'Final Project', 'Gamma AI', 'Gemini'],
    badge: '🤖',
    color: 'teal',
    preview: 'thumbs/hacktiv8-google-ai.webp',
    file: 'AI for Work & Career Readliness with Google AI Products - Hackactive8.pdf',
  },
  {
    title: 'Hackathon: Excel Challenge',
    issuer: 'DQLab & UjiKompetensi.com',
    period: '9 Maret 2026',
    topics: ['Microsoft Excel', 'Data Analysis', 'Hackathon'],
    badge: '📊',
    color: 'amber',
    preview: 'thumbs/dqlab-excel-hackathon.webp',
    file: 'certificate-DQLABHCKPREPLEDL (1).pdf',
  },
  {
    title: 'Cara Lolos Rekrutmen Data Analyst di Indonesia',
    issuer: 'HaloTech Academy',
    period: '31 Maret 2026',
    topics: ['Data Analyst', 'Career Readiness', 'Recruitment'],
    badge: '🎯',
    color: 'teal',
    preview: 'thumbs/halotech-data-analyst.webp',
    file: 'Halo tech academy.pdf',
  },
  {
    title: 'TOEFL ITP / ELT (450)',
    issuer: 'Pusat Bahasa UNPAD',
    period: '25 Juli 2026 – 25 Juli 2028',
    topics: ['TOEFL ITP', 'Listening', 'Structure & Written', 'Reading'],
    badge: '🌐',
    color: 'amber',
    preview: 'thumbs/elt-unpad-toefl.webp',
    file: '261204635 E-Certificate ELT_TKBI 25 Juli 2026 Ashafa Multazam.pdf',
  },
  {
    title: 'Pelatihan Bahasa Jepang (LMS)',
    issuer: 'Disnakertrans Jawa Barat & LPK Graha Navigasi Horizon',
    period: '28 April 2026',
    topics: ['Bahasa Jepang', 'LMS Training', 'Language'],
    badge: '🇯🇵',
    color: 'teal',
    preview: 'thumbs/itsuki-japanese.webp',
    file: 'ITSUKI 2_ASHAFA MULTAZAM.pdf',
  },
  {
    title: 'Practical Class of English for Business',
    issuer: 'Language Center IKOPIN University',
    period: '9 Desember 2025',
    topics: ['Business English', 'Communication', 'Presentation'],
    badge: '🗣️',
    color: 'amber',
    preview: 'thumbs/ikopin-english-business.webp',
    file: 'Sertif LC.pdf',
  },
  {
    title: 'Wakil Ketua Umum Himpunan Mahasiswa S1 Sains Data',
    issuer: 'Universitas Koperasi Indonesia (IKOPIN)',
    period: 'Periode 2023/2024',
    topics: ['Leadership', 'Organization', 'Sains Data'],
    badge: '🏛️',
    color: 'teal',
    preview: 'thumbs/hima-sains-data.webp',
    file: 'Sertif Hinpunan.pdf',
  },
  {
    title: 'Pelatihan Berbasis Kompetensi: Teknik Otomotif (300 JP)',
    issuer: 'BBPVP Bandung – Kemnaker RI',
    period: '7 Juni – 18 Juli 2022',
    topics: ['Kompetensi Kerja', 'Produktivitas', '300 JP'],
    badge: '🔧',
    color: 'amber',
    preview: 'thumbs/bbpvp-otomotif.webp',
    file: 'sertif blk.pdf',
  },
  {
    title: 'MTI English Course & Help Teaching (Intermediate)',
    issuer: 'MTI Sumber Barokah Foundation',
    period: 'Juli 2019 – Juli 2020 (24 Bulan)',
    topics: ['English Course', 'Reading & Writing', 'Speaking & Listening'],
    badge: '📘',
    color: 'teal',
    preview: 'thumbs/mti-english.webp',
    file: 'mti.pdf',
  },
  {
    title: 'Public Speaking Class',
    issuer: 'TOKETIV',
    period: '24 Maret 2018',
    topics: ['Public Speaking', 'Communication'],
    badge: '🎤',
    color: 'amber',
    preview: 'thumbs/toketiv-public-speaking.webp',
    file: 'publik speaking.pdf',
    rotate: 90,
  },
  {
    title: 'English Contest UNSIKA – Lomba Scrabble',
    issuer: 'ASEED Universitas Singaperbangsa Karawang',
    period: '10–11 September 2017',
    topics: ['English Contest', 'Scrabble', 'Competition'],
    badge: '🏆',
    color: 'teal',
    preview: 'thumbs/aseed-scrabble.webp',
    file: 'aseed.pdf',
    rotate: 90,
  },
]

export const ORGANIZATIONS = [
  {
    role: 'Wakil Ketua',
    org: 'Himpunan Mahasiswa Sains Data',
    location: 'Jatinangor',
    period: 'Oktober 2023 – Desember 2024',
    icon: '📚',
    events: [
      `Mengoordinasikan seluruh bidang dan menjaga sinergi antarpengurus 
      dalam pelaksanaan program kerja himpunan selama satu periode kepengurusan.`,
      'Mewakili ketua dalam kegiatan organisasi serta membimbing pengurus internal.',
      `Bertanggung jawab atas 6 program kerja dari 4 bidang yang 
      melibatkan 24 pengurus selama satu periode.`,
    ]
  }
]
export const PROFESSIONAL_EXPERIENCE = [
{
  role: 'Human Capital Intern',
  company: 'Pertamina Patra Niaga RU VI Balongan',
  type: 'Magang',
  period: 'Februari 2026 – Maret 2026',
  location: 'Indramayu',
  icon: '💼',
  points: [
  'Menjadi panitia pelatihan karyawan dengan 300 peserta.', 
  'bertanggung jawab atas administrasi dan dokumentasi kegiatan.',
  `Membangun database sertifikasi dan pelatihan untuk ±300 karyawan di Excel dengan pelacakan masa berlaku sertifikat, 
  sehingga pencarian data dan pemantauan sertifikat yang akan kedaluwarsa jadi lebih cepat.`,
  `Mengaudit dan menstandarkan 1.256 dokumen karyawan dari sistem lama ke struktur folder terstandar dengan checklist kelengkapan, 
  sehingga data siap dimigrasikan ke sistem baru.`,
   ],
  },
]

export const PROJECTS = [
  {
    title: 'Dashboard Kependudukan RT 04 Sawangan Depok',
    description: `Visualisasi demografi kependudukan tingkat RT 
    mencakup distribusi tingkat pendidikan, struktur demografi (usia & gender), 
    komposisi profesi, dan sebaran agama untuk optimalisasi pemetaan serta pelayanan publik lokal.`,
    tech: ['Looker Studio', 'Data Visualization', 'Data Analytics'],
    icon: '👥',
    status: 'Selesai',
    link: 'https://drive.google.com/file/d/14dahu_LZwb-X4_CSLH1pq8QHJZu093mk/view?usp=sharing',
  },
  {
    title: 'HR Analytics Dashboard',
    description: `Dashboard analitik SDM interaktif untuk memetakan metrik attrition karyawan (16.3%), 
    analisis turnover berdasarkan pengalaman kerja, kelompok usia, tingkat gaji (Salary Slab), 
    serta kepuasan tiap peran jabatan (Job Role & Satisfaction).`,
    tech: ['Power BI', 'HR Analytics', 'Business Intelligence', 'Data analysis'],
    icon: '📊',
    status: 'Selesai',
    link: 'https://drive.google.com/file/d/1E2wHb309ozUogUOTJPTbBU0I6-KxNG2A/view?usp=sharing',
  },
  {
    title: 'Dashboard Global Superstore (MSIB RevoU)',
    description: `Analisis performa bisnis ritel global yang mengidentifikasi kendala profitabilitas kategori Furniture, 
    evaluasi pola kerugian (minus profit) pada sub-kategori Tables & Bookcases, 
    efisiensi biaya pengiriman per wilayah, serta rasio metode pengiriman.`,
    tech: ['Power BI','Kaggle', 'Business Analytics', 'Data Visualization', 'SQL','Google Colab'],
    icon: '🛒',
    status: 'Selesai',
    link: 'https://drive.google.com/file/d/1B0Jx9rboy6QGY-j_3TX0e9TzIpFmpfik/view?usp=sharing',
  },
  {
    title: 'Dashboard Proyek Business Intelligence',
    description: `Pengembangan dashboard Business Intelligence multi-dimensi yang mengintegrasikan metrik kinerja operasional, 
    analisis segmentasi pelanggan (Customer Value & Segment), serta pemantauan biaya logistik untuk mendukung pengambilan keputusan strategis.`,
    tech: ['Power BI','Dax', 'BigQuery', 'SQL', 'Data Analytics','Data Visualization'],
    icon: '⚙️',
    status: 'Selesai',
    link: 'https://drive.google.com/file/d/10hv1Oix9vk2277ZK68Tg64ISGRFSk3HA/view?usp=sharing',
  },
]

// Angka diturunkan dari data di atas, jadi selalu sama dengan yang tampil di halaman.
// Tambah proyek/sertifikasi => angka ikut bertambah. 'Jam Bootcamp' diisi manual.
export const STATS = [
  { label: 'IPK', value: 3.36, suffix: '', prefix: '', decimals: 2 },
  { label: 'Sertifikasi', value: CERTIFICATIONS.length, suffix: '', prefix: '' },
  { label: 'Jam Bootcamp', value: 200, suffix: '+', prefix: '' },
  { label: 'Proyek Selesai', value: PROJECTS.length, suffix: '', prefix: '' },
]

// ─── Tech stack untuk bagian Keahlian (ikon dirender di Skills.jsx) ───────────
// `icon` = kunci di Skills.jsx > ICONS. Tambah teknologi baru cukup di sini + ICONS.
export const TECH_GROUPS = [
  {
    title: 'Data & Database',
    items: [
      { name: 'SQL', icon: 'sql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'BigQuery', icon: 'bigquery' },
    ],
  },
  {
    title: 'Programming & Analisis',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'NumPy', icon: 'numpy' },
      { name: 'Matplotlib', icon: 'matplotlib' },
      { name: 'Google Colab', icon: 'colab' },
    ],
  },
  {
    title: 'Visualisasi & BI',
    items: [
      { name: 'Power BI', icon: 'powerbi' },
      { name: 'Looker Studio', icon: 'looker' },
      { name: 'Excel', icon: 'excel' },
    ],
  },
  {
    title: 'Kolaborasi & Presentasi',
    items: [
      { name: 'GitHub', icon: 'github' },
      { name: 'PowerPoint', icon: 'powerpoint' },
      { name: 'Canva', icon: 'canva' },
    ],
  },
]

export const SOFT_SKILLS = ['Problem Solving', 'Team Collaboration', 'Communication', 'Leadership']

export const MUSIC = {
  url: 'https://open.spotify.com/playlist/6C4bnO2NFT2RjNU7CUAW1R?si=dc4f9c5063d648fa',
  heading1: 'A little music.',
  heading2: 'A lot of ideas.',
  description: 'Playlist yang menemani saya mengolah data dan ngoding.',
  label: 'Buka di Spotify',
}
