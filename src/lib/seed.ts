import type { Agenda, Member, News, Transaction } from './types';

export const seedMembers: Member[] = [
  { id: 'm-001', name: 'Ahmad Fauzan', nim: '20210101', role: 'Ketua', division: 'Pengurus Inti', angkatan: '2021', status: 'Aktif' },
  { id: 'm-002', name: 'Siti Nur Aisyah', nim: '20210102', role: 'Wakil Ketua', division: 'Pengurus Inti', angkatan: '2021', status: 'Aktif' },
  { id: 'm-003', name: 'Bagas Prakoso', nim: '20220105', role: 'Sekretaris', division: 'Administrasi', angkatan: '2022', status: 'Aktif' },
  { id: 'm-004', name: 'Dewi Lestari', nim: '20220111', role: 'Bendahara', division: 'Keuangan', angkatan: '2022', status: 'Aktif' },
  { id: 'm-005', name: 'Rizky Maulana', nim: '20220118', role: 'Koordinator', division: 'Humas', angkatan: '2022', status: 'Aktif' },
  { id: 'm-006', name: 'Nadia Putri', nim: '20230103', role: 'Anggota', division: 'Pengabdian', angkatan: '2023', status: 'Aktif' },
  { id: 'm-007', name: 'Yoga Pratama', nim: '20230109', role: 'Anggota', division: 'Pelatihan', angkatan: '2023', status: 'Aktif' },
  { id: 'm-008', name: 'Intan Permata', nim: '20230115', role: 'Anggota', division: 'Humas', angkatan: '2023', status: 'Aktif' },
  { id: 'm-009', name: 'Farhan Hakim', nim: '20240112', role: 'Anggota', division: 'Pengabdian', angkatan: '2024', status: 'Aktif' },
  { id: 'm-010', name: 'Alya Ramadhani', nim: '20240120', role: 'Anggota', division: 'Administrasi', angkatan: '2024', status: 'Aktif' },
  { id: 'm-011', name: 'Bima Saputra', nim: '20240127', role: 'Anggota', division: 'Pelatihan', angkatan: '2024', status: 'Aktif' },
  { id: 'm-012', name: 'Citra Ayu', nim: '20250104', role: 'Anggota', division: 'Humas', angkatan: '2025', status: 'Calon' },
];

export const seedNews: News[] = [
  {
    id: 'n-001',
    title: 'Racana Wahid Hasyim Gelar Pelantikan Pengurus Periode 2026',
    excerpt:
      'Pelantikan pengurus baru menjadi momentum penguatan komitmen Racana dalam membangun anggota yang berkarakter, berintegritas, dan berdedikasi.',
    content: '',
    tag: 'Organisasi',
    author: 'Divisi Humas',
    published_at: '2026-11-28',
  },
  {
    id: 'n-002',
    title: 'Pramuka Unwahas Raih Juara 2 Lomba Karya Ilmiah Kepramukaan',
    excerpt: 'Tim Racana membawa pulang prestasi tingkat wilayah melalui inovasi program pengabdian masyarakat.',
    content: '',
    tag: 'Prestasi',
    author: 'Divisi Humas',
    published_at: '2026-11-20',
  },
  {
    id: 'n-003',
    title: 'Bakti Sosial di Desa Binaan: Aksi Nyata Pramuka Peduli',
    excerpt: 'Kegiatan bakti sosial melibatkan puluhan anggota untuk mendukung warga sekitar kampus.',
    content: '',
    tag: 'Pengabdian',
    author: 'Divisi Humas',
    published_at: '2026-11-12',
  },
  {
    id: 'n-004',
    title: 'Pembukaan Diklat Dasar Anggota Baru Angkatan XXV',
    excerpt: 'Diklat dasar menjadi gerbang pembentukan karakter dan keterampilan dasar kepramukaan.',
    content: '',
    tag: 'Kegiatan',
    author: 'Divisi Humas',
    published_at: '2026-11-02',
  },
  {
    id: 'n-005',
    title: 'Racana Jalin Kerja Sama dengan Gugus Depan Wilayah Semarang',
    excerpt: 'Kolaborasi ini memperkuat jejaring kepramukaan dan memperluas ruang belajar anggota.',
    content: '',
    tag: 'Kerja Sama',
    author: 'Divisi Humas',
    published_at: '2026-10-24',
  },
  {
    id: 'n-006',
    title: 'Peringatan Hari Pramuka: Refleksi Nilai dan Pengabdian',
    excerpt: 'Upacara dan rangkaian kegiatan reflektif digelar untuk meneguhkan nilai kepramukaan.',
    content: '',
    tag: 'Organisasi',
    author: 'Divisi Humas',
    published_at: '2026-08-14',
  },
];

export const seedAgenda: Agenda[] = [
  { id: 'a-001', title: 'Rapat Koordinasi Pengurus', description: 'Evaluasi program bulanan dan penyusunan rencana kerja berikutnya.', event_date: '2026-12-06', event_time: '19.30 WIB', location: 'Sekretariat Racana', tag: 'Internal' },
  { id: 'a-002', title: 'Diklat Keterampilan Kepramukaan', description: 'Pelatihan keterampilan dasar dan lanjutan bagi anggota Racana.', event_date: '2026-12-13', event_time: '08.00 WIB', location: 'Kampus Unwahas', tag: 'Pelatihan' },
  { id: 'a-003', title: 'Bakti Sosial Akhir Tahun', description: 'Aksi sosial bersama masyarakat sebagai wujud kepedulian Pramuka.', event_date: '2026-12-20', event_time: '07.00 WIB', location: 'Desa Binaan', tag: 'Pengabdian' },
  { id: 'a-004', title: 'Penerimaan Anggota Baru', description: 'Pembukaan pendaftaran dan pengenalan Racana bagi mahasiswa baru.', event_date: '2027-01-10', event_time: '09.00 WIB', location: 'Gedung Serbaguna', tag: 'Rekrutmen' },
  { id: 'a-005', title: 'Musyawarah Racana Tahunan', description: 'Forum pengambilan keputusan dan evaluasi kepengurusan.', event_date: '2027-01-24', event_time: '13.00 WIB', location: 'Aula Unwahas', tag: 'Organisasi' },
  { id: 'a-006', title: 'Peringatan Hari Jadi Racana', description: 'Rangkaian peringatan hari jadi dan refleksi perjalanan Racana.', event_date: '2027-02-17', event_time: '08.00 WIB', location: 'Kampus Unwahas', tag: 'Seremonial' },
];

export const seedTransactions: Transaction[] = [
  { id: 't-001', date: '2026-11-28', description: 'Iuran anggota periode Desember', category: 'Iuran', type: 'Masuk', amount: 2400000 },
  { id: 't-002', date: '2026-11-26', description: 'Dana kegiatan pelantikan pengurus', category: 'Dana Kegiatan', type: 'Masuk', amount: 3500000 },
  { id: 't-003', date: '2026-11-24', description: 'Konsumsi rapat koordinasi', category: 'Konsumsi', type: 'Keluar', amount: 650000 },
  { id: 't-004', date: '2026-11-20', description: 'Sewa tenda dan perlengkapan diklat', category: 'Logistik', type: 'Keluar', amount: 1800000 },
  { id: 't-005', date: '2026-11-18', description: 'Sponsor kegiatan bakti sosial', category: 'Sponsor', type: 'Masuk', amount: 5000000 },
  { id: 't-006', date: '2026-11-15', description: 'ATK sekretariat dan cetak dokumen', category: 'Administrasi', type: 'Keluar', amount: 420000 },
  { id: 't-007', date: '2026-11-10', description: 'Donasi alumni Racana', category: 'Donasi', type: 'Masuk', amount: 1500000 },
  { id: 't-008', date: '2026-11-06', description: 'Transportasi pengurus', category: 'Kegiatan', type: 'Keluar', amount: 650000 },
];
