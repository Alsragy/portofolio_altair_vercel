import fotoAltair from '../assets/foto-altair.jpg';
import pilatessweatImg from '../assets/pilatessweat-domain-model.jpg';
import peseninImg from '../assets/pesenin-figma.jpg';

export const profile = {
  name: 'Altair Reksa Ali',
  shortRole: 'Information Systems',
  university: 'BINUS University',
  stream: 'Digital Technology Automation',
  eyebrow: 'Information Systems • BINUS University',
  avatar: fotoAltair,
  avatarAlt: 'Foto Altair Reksa Ali',
  avatarWidth: 220,
  avatarHeight: 220,
  bio: 'Mahasiswa Information Systems BINUS University dengan prioritas karier sebagai Data Analyst, serta terbuka di peran Systems Analyst, Application Developer, dan Web Developer. Saya terbiasa mengolah data, memetakan kebutuhan sistem, dan menerjemahkannya ke produk digital yang mudah dipahami pengguna.',
  footer: 'Altair Reksa Ali · Information Systems, BINUS UNIVERSITY',
};

export const kpiItems = [
  { value: '2', label: 'Sertifikat' },
  { value: '2', label: 'Proyek' },
  { value: '8', label: 'Tools' },
  { value: '2029', label: 'Target lulus (fast track S2)' },
];

export const projectItems = [
  {
    id: 'pilatessweat',
    title: 'PilatesSweat',
    tags: ['Mendix', 'Studio Pro'],
    description:
      'Aplikasi simpel untuk kelas pilates. Pelanggan bisa memesan kelas, memilih membership, dan ikut forum. Domain model-nya memuat Customer, Membership, Pilates_Class, Instructor, Forum, dan Reply, lengkap dengan kuota kelas per pelanggan.',
    image: pilatessweatImg,
    imageAlt: 'Domain model aplikasi PilatesSweat di Mendix Studio Pro',
    imageWidth: 1000,
    imageHeight: 509,
    isLightPreview: false,
    objectPositionClass: 'object-cover object-[80%_center]',
  },
  {
    id: 'pesenin',
    title: 'PesenIn',
    tags: ['Figma', 'UI/UX'],
    description:
      'Desain aplikasi pre-order makanan kantin untuk banyak lokasi: kampus, sekolah, dan tempat lain. Sasaran utamanya mahasiswa yang malas mengantri. Pesan dari HP, lalu ambil makanan sesuai estimasi waktu.',
    image: peseninImg,
    imageAlt: 'Desain aplikasi PesenIn di Figma: detail makanan, kantin, dan tenant',
    imageWidth: 865,
    imageHeight: 574,
    isLightPreview: true,
    objectPositionClass: 'object-cover object-top',
  },
];

export const certificateItems = [
  {
    title: 'Mendix Rapid Developer Certification',
    issuer: 'Mendix, No. 110583',
    date: '11 Jun 2026',
  },
  {
    title: 'Self-Paced Azure AI Basic Fundamental',
    issuer: 'elevAIte, GreatNusa by Bina Nusantara bersama Microsoft dan KOMDIGI',
    credentialId: 'No. bea1fe47-4b3c-4680-b130-13015238fb21',
    date: '27 Mei 2025',
  },
];

export const toolItems = [
  'Mendix',
  'Microsoft Excel',
  'UiPath',
  'VS Code',
  'Figma',
  'Canva',
  'Github',
  'Microsoft Word',
];

export const careerItems = [
  {
    title: 'Data Analyst',
    description:
      'Mengolah, membersihkan, dan memvisualisasikan data untuk menemukan pola bisnis serta membantu pengambilan keputusan yang lebih terukur.',
  },
  {
    title: 'Systems Analyst',
    description:
      'Menerjemahkan kebutuhan pengguna jadi rancangan sistem, seperti domain model dan alur layar.',
  },
  {
    title: 'Application Developer',
    description:
      'Tertarik membuat rapid test aplikasi dan website low code.',
  },
  {
    title: 'Web Developer',
    description:
      'Tertarik menjadi front-end developer dan bisa menggunakan Vite React.',
  },
];

export const roadmapItems = [
  {
    period: 'Mei 2025',
    label: 'Azure AI Basic Fundamental',
    completed: true,
  },
  {
    period: 'Juni 2026',
    label: 'Mendix Rapid Developer',
    completed: true,
  },
  {
    period: '2028',
    label: 'Perkiraan lulus',
    completed: false,
  },
  {
    period: '2029',
    label: 'Target lulus lewat program fast track S2',
    completed: false,
  },
];
