-- ============================================================
-- Racana Wahid Hasyim — Skema Database MySQL (kompatibel TiDB Cloud Serverless)
-- Jalankan file ini di TiDB Cloud: SQL Editor (atau mysql client dengan TLS).
-- ============================================================

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS members (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  nim VARCHAR(30) NOT NULL UNIQUE,
  role VARCHAR(100) NOT NULL DEFAULT 'Anggota',
  division VARCHAR(100) NOT NULL DEFAULT 'Umum',
  angkatan VARCHAR(10) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Aktif',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS news (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  content MEDIUMTEXT NOT NULL,
  tag VARCHAR(60) NOT NULL DEFAULT 'Organisasi',
  author VARCHAR(100) NOT NULL DEFAULT 'Humas',
  published_at DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS agenda (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  event_date DATE NOT NULL,
  event_time VARCHAR(40) NOT NULL DEFAULT '',
  location VARCHAR(150) NOT NULL DEFAULT '',
  tag VARCHAR(60) NOT NULL DEFAULT 'Kegiatan',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS transactions (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  `date` DATE NOT NULL,
  description VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL DEFAULT 'Umum',
  `type` VARCHAR(10) NOT NULL,
  amount DECIMAL(14, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS letter_requests (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  nim VARCHAR(30) NOT NULL,
  email VARCHAR(190) NOT NULL,
  phone VARCHAR(40) NOT NULL DEFAULT '',
  letter_type VARCHAR(100) NOT NULL,
  purpose TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Menunggu',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'editor',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
  token VARCHAR(64) NOT NULL PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sessions_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- Data contoh (opsional, aman dijalankan berulang)
-- ------------------------------------------------------------
-- Akun admin bawaan (email: admin@racana.unwahas.id / password: racana2026)
-- Segera ganti password setelah login pertama.
INSERT IGNORE INTO users (id, name, email, password_hash, role) VALUES
  ('u-001', 'Admin Racana', 'admin@racana.unwahas.id', '$2b$10$WkuHKoV8pvJoh2V.noWYtu0VUNLtwY/X/syFQjuNxYlMBcVPKPduS', 'admin');

INSERT IGNORE INTO members (id, name, nim, role, division, angkatan, status) VALUES
  ('m-001', 'Ahmad Fauzan', '20210101', 'Ketua', 'Pengurus Inti', '2021', 'Aktif'),
  ('m-002', 'Siti Nur Aisyah', '20210102', 'Wakil Ketua', 'Pengurus Inti', '2021', 'Aktif'),
  ('m-003', 'Bagas Prakoso', '20220105', 'Sekretaris', 'Administrasi', '2022', 'Aktif'),
  ('m-004', 'Dewi Lestari', '20220111', 'Bendahara', 'Keuangan', '2022', 'Aktif'),
  ('m-005', 'Rizky Maulana', '20220118', 'Koordinator', 'Humas', '2022', 'Aktif'),
  ('m-006', 'Nadia Putri', '20230103', 'Anggota', 'Pengabdian', '2023', 'Aktif');

INSERT IGNORE INTO news (id, title, excerpt, content, tag, author, published_at) VALUES
  ('n-001', 'Racana Wahid Hasyim Gelar Pelantikan Pengurus Periode 2026', 'Pelantikan pengurus baru menjadi momentum penguatan komitmen Racana dalam membangun anggota yang berkarakter, berintegritas, dan berdedikasi.', '', 'Organisasi', 'Divisi Humas', '2026-11-28'),
  ('n-002', 'Pramuka Unwahas Raih Juara 2 Lomba Karya Ilmiah Kepramukaan', 'Tim Racana membawa pulang prestasi tingkat wilayah melalui inovasi program pengabdian masyarakat.', '', 'Prestasi', 'Divisi Humas', '2026-11-20'),
  ('n-003', 'Bakti Sosial di Desa Binaan: Aksi Nyata Pramuka Peduli', 'Kegiatan bakti sosial melibatkan puluhan anggota untuk mendukung warga sekitar kampus.', '', 'Pengabdian', 'Divisi Humas', '2026-11-12');

INSERT IGNORE INTO agenda (id, title, description, event_date, event_time, location, tag) VALUES
  ('a-001', 'Rapat Koordinasi Pengurus', 'Evaluasi program bulanan dan penyusunan rencana kerja berikutnya.', '2026-12-06', '19.30 WIB', 'Sekretariat Racana', 'Internal'),
  ('a-002', 'Diklat Keterampilan Kepramukaan', 'Pelatihan keterampilan dasar dan lanjutan bagi anggota Racana.', '2026-12-13', '08.00 WIB', 'Kampus Unwahas', 'Pelatihan'),
  ('a-003', 'Bakti Sosial Akhir Tahun', 'Aksi sosial bersama masyarakat sebagai wujud kepedulian Pramuka.', '2026-12-20', '07.00 WIB', 'Desa Binaan', 'Pengabdian');

INSERT IGNORE INTO transactions (id, `date`, description, category, `type`, amount) VALUES
  ('t-001', '2026-11-28', 'Iuran anggota periode Desember', 'Iuran', 'Masuk', 2400000),
  ('t-002', '2026-11-26', 'Dana kegiatan pelantikan pengurus', 'Dana Kegiatan', 'Masuk', 3500000),
  ('t-003', '2026-11-24', 'Konsumsi rapat koordinasi', 'Konsumsi', 'Keluar', 650000),
  ('t-004', '2026-11-20', 'Sewa tenda dan perlengkapan diklat', 'Logistik', 'Keluar', 1800000),
  ('t-005', '2026-11-18', 'Sponsor kegiatan bakti sosial', 'Sponsor', 'Masuk', 5000000),
  ('t-006', '2026-11-15', 'ATK sekretariat dan cetak dokumen', 'Administrasi', 'Keluar', 420000);
