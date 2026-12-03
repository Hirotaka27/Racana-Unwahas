export interface Member {
  id: string;
  name: string;
  nim: string;
  role: string;
  division: string;
  angkatan: string;
  status: string;
  created_at?: string;
}

export interface News {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  tag: string;
  author: string;
  published_at: string;
  created_at?: string;
}

export interface Agenda {
  id: string;
  title: string;
  description: string;
  event_date: string;
  event_time: string;
  location: string;
  tag: string;
  created_at?: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: 'Masuk' | 'Keluar';
  amount: number;
  created_at?: string;
}

export type MemberInput = Omit<Member, 'id' | 'created_at'>;
export type NewsInput = Omit<News, 'id' | 'created_at'>;
export type AgendaInput = Omit<Agenda, 'id' | 'created_at'>;
export type TransactionInput = Omit<Transaction, 'id' | 'created_at'>;

export type Resource = 'anggota' | 'berita' | 'agenda' | 'keuangan';

export interface User {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role: string;
  created_at?: string;
}

export type SafeUser = Omit<User, 'password_hash'>;

export interface UserInput {
  name: string;
  email: string;
  role: string;
  password?: string;
}

export type LetterStatus = 'Menunggu' | 'Diproses' | 'Selesai' | 'Ditolak';

export interface LetterRequest {
  id: string;
  name: string;
  nim: string;
  email: string;
  phone: string;
  letter_type: string;
  purpose: string;
  status: LetterStatus;
  created_at?: string;
}

export type LetterRequestInput = Omit<LetterRequest, 'id' | 'status' | 'created_at'>;
