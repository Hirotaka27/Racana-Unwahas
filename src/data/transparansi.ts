export interface ReportItem {
  title: string;
  meta: string;
  desc: string;
  status?: string;
}

export interface ReportDetail {
  title: string;
  eyebrow: string;
  description: string;
  icon: string;
  items: ReportItem[];
}

export const reports: Record<string, ReportDetail> = {
  'laporan-program-kerja': {
    title: 'Laporan Program Kerja',
    eyebrow: 'Transparansi · Program Kerja',
    description: 'Rencana, realisasi, capaian, dan evaluasi setiap program kerja Racana.',
    icon: 'clipboard',
    items: [
      { title: 'Diklat Dasar Anggota Baru', meta: 'Realisasi · November 2026', desc: 'Terlaksana dengan 42 peserta. Capaian 100% dari target.', status: 'Selesai' },
      { title: 'Bakti Sosial Desa Binaan', meta: 'Realisasi · November 2026', desc: 'Melibatkan 36 anggota dan 3 mitra masyarakat.', status: 'Selesai' },
      { title: 'Pelatihan Manajemen Organisasi', meta: 'Realisasi · Agustus 2026', desc: 'Diikuti 31 pengurus dan anggota aktif.', status: 'Selesai' },
      { title: 'Kemah Bakti Racana', meta: 'Rencana · Desember 2026', desc: 'Persiapan mencapai 70%, menunggu finalisasi lokasi.', status: 'Berjalan' },
    ],
  },
  'laporan-pertanggungjawaban': {
    title: 'Laporan Pertanggungjawaban',
    eyebrow: 'Transparansi · LPJ',
    description: 'LPJ kegiatan, kepanitiaan, dan periode kepengurusan Racana.',
    icon: 'file-check',
    items: [
      { title: 'LPJ Pelantikan Pengurus 2026', meta: 'Periode · November 2026', desc: 'Laporan lengkap kegiatan dan penggunaan anggaran.', status: 'Final' },
      { title: 'LPJ Diklat Dasar Anggota Baru', meta: 'Periode · November 2026', desc: 'Laporan kepanitiaan dan evaluasi pelaksanaan.', status: 'Final' },
      { title: 'LPJ Bakti Sosial Desa Binaan', meta: 'Periode · November 2026', desc: 'Laporan kegiatan dan distribusi bantuan.', status: 'Final' },
      { title: 'LPJ Kepengurusan Periode 2025', meta: 'Periode · 2025', desc: 'Pertanggungjawaban akhir kepengurusan sebelumnya.', status: 'Arsip' },
    ],
  },
  'sumber-pendanaan': {
    title: 'Sumber Pendanaan',
    eyebrow: 'Transparansi · Pendanaan',
    description: 'Kas organisasi, iuran, donasi, sponsor, dan hibah yang diterima Racana.',
    icon: 'hand-coins',
    items: [
      { title: 'Iuran Anggota', meta: 'Rp 7.200.000 · 2026', desc: 'Iuran rutin anggota aktif per periode.', status: 'Utama' },
      { title: 'Dana Kegiatan Kampus', meta: 'Rp 5.000.000 · 2026', desc: 'Dukungan dana kegiatan dari universitas.', status: 'Utama' },
      { title: 'Sponsor & Donasi', meta: 'Rp 4.350.000 · 2026', desc: 'Dukungan sponsor kegiatan dan donasi alumni.', status: 'Pendukung' },
      { title: 'Kas Awal Periode', meta: 'Rp 2.200.000 · 2026', desc: 'Saldo kas yang dibawa dari periode sebelumnya.', status: 'Saldo' },
    ],
  },
  'dokumen-organisasi': {
    title: 'Dokumen Organisasi',
    eyebrow: 'Transparansi · Dokumen',
    description: 'AD/ART, GBHK, SK kepengurusan, dan peraturan organisasi yang dapat dipublikasikan.',
    icon: 'file-text',
    items: [
      { title: 'Anggaran Dasar & Anggaran Rumah Tangga', meta: 'Dokumen PDF · 2026', desc: 'Landasan hukum dan aturan dasar organisasi.', status: 'Publik' },
      { title: 'Garis Besar Haluan Kerja (GBHK)', meta: 'Dokumen PDF · 2026', desc: 'Arah kebijakan dan program kerja organisasi.', status: 'Publik' },
      { title: 'SK Kepengurusan 2026', meta: 'Dokumen PDF · 2026', desc: 'Surat keputusan susunan pengurus periode aktif.', status: 'Publik' },
      { title: 'Peraturan Organisasi', meta: 'Dokumen PDF · 2026', desc: 'Tata tertib dan ketentuan internal Racana.', status: 'Publik' },
    ],
  },
  'evaluasi-capaian': {
    title: 'Evaluasi dan Capaian',
    eyebrow: 'Transparansi · Evaluasi',
    description: 'Hasil kegiatan, indikator keberhasilan, kendala, dan tindak lanjut.',
    icon: 'trending-up',
    items: [
      { title: 'Tingkat Partisipasi Anggota', meta: 'Capaian · 87%', desc: 'Partisipasi anggota pada kegiatan periode ini meningkat 12%.', status: 'Naik' },
      { title: 'Jumlah Program Terealisasi', meta: 'Capaian · 8 dari 10', desc: 'Dua program dijadwalkan ulang pada periode berikutnya.', status: 'Baik' },
      { title: 'Kendala Pelaksanaan', meta: 'Evaluasi · Internal', desc: 'Koordinasi jadwal dan keterbatasan anggaran menjadi kendala utama.', status: 'Catatan' },
      { title: 'Tindak Lanjut', meta: 'Rencana · 2027', desc: 'Penguatan sistem administrasi dan penambahan sumber pendanaan.', status: 'Rencana' },
    ],
  },
};
