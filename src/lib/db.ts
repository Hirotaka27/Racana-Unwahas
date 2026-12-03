import mysql, { type Pool, type RowDataPacket } from 'mysql2/promise';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { seedAgenda, seedMembers, seedNews, seedTransactions } from './seed';
import type {
  Agenda,
  AgendaInput,
  LetterRequest,
  LetterRequestInput,
  LetterStatus,
  Member,
  MemberInput,
  News,
  NewsInput,
  SafeUser,
  Transaction,
  TransactionInput,
  User,
  UserInput,
} from './types';

const env = import.meta.env as Record<string, string | undefined>;

const readEnv = (key: string, fallback = '') => process.env[key] || env[key] || fallback;

const DB_HOST = readEnv('TIDB_HOST', readEnv('DB_HOST', readEnv('MYSQL_HOST')));
const DB_PORT = Number(
  readEnv('TIDB_PORT', readEnv('DB_PORT', readEnv('MYSQL_PORT', '4000'))),
);
const DB_USER = readEnv('TIDB_USER', readEnv('DB_USER', readEnv('MYSQL_USER')));
const DB_PASSWORD = readEnv('TIDB_PASSWORD', readEnv('DB_PASSWORD', readEnv('MYSQL_PASSWORD')));
const DB_NAME = readEnv('TIDB_DATABASE', readEnv('DB_NAME', readEnv('MYSQL_DATABASE')));

const SSL_FLAG = readEnv('TIDB_ENABLE_SSL', readEnv('DB_SSL', ''));
const DB_SSL = SSL_FLAG
  ? SSL_FLAG === 'true'
  : (/tidbcloud\.com$/i.test(DB_HOST) || DB_PORT === 4000);
const CA_PATH = readEnv('TIDB_CA_PATH', readEnv('DB_SSL_CA'));

export const isDatabaseConfigured = Boolean(DB_HOST && DB_USER && DB_NAME);

let pool: Pool | null = null;

function getPool(): Pool | null {
  if (!isDatabaseConfigured) return null;
  if (!pool) {
    pool = mysql.createPool({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      maxIdle: 5,
      enableKeepAlive: true,
      dateStrings: true,
      charset: 'utf8mb4',
      ssl: DB_SSL
        ? {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: true,
            ...(CA_PATH ? { ca: readFileSync(CA_PATH) } : {}),
          }
        : undefined,
    });
  }
  return pool;
}

function requirePool(): Pool {
  const db = getPool();
  if (!db) {
    throw new Error(
      'Database belum dikonfigurasi. Isi TIDB_HOST, TIDB_PORT, TIDB_USER, TIDB_PASSWORD, dan TIDB_DATABASE pada file .env terlebih dahulu.',
    );
  }
  return db;
}

async function query<T extends RowDataPacket>(sql: string, params: unknown[] = []): Promise<T[]> {
  const db = requirePool();
  const [rows] = await db.query<T[]>(sql, params);
  return rows;
}

/* ------------------------------ Anggota ------------------------------ */

export async function getMembers(): Promise<Member[]> {
  if (!isDatabaseConfigured) return seedMembers;
  try {
    return await query<Member & RowDataPacket>('SELECT * FROM members ORDER BY name ASC');
  } catch (error) {
    console.error('[mysql] getMembers:', (error as Error).message);
    return seedMembers;
  }
}

export async function getMember(id: string): Promise<Member | null> {
  if (!isDatabaseConfigured) return seedMembers.find((m) => m.id === id) ?? null;
  const rows = await query<Member & RowDataPacket>('SELECT * FROM members WHERE id = ? LIMIT 1', [id]);
  return rows[0] ?? null;
}

export async function createMember(input: MemberInput): Promise<void> {
  await query(
    'INSERT INTO members (id, name, nim, role, division, angkatan, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [randomUUID(), input.name, input.nim, input.role, input.division, input.angkatan, input.status],
  );
}

export async function updateMember(id: string, input: MemberInput): Promise<void> {
  await query(
    'UPDATE members SET name = ?, nim = ?, role = ?, division = ?, angkatan = ?, status = ? WHERE id = ?',
    [input.name, input.nim, input.role, input.division, input.angkatan, input.status, id],
  );
}

export async function deleteMember(id: string): Promise<void> {
  await query('DELETE FROM members WHERE id = ?', [id]);
}

/* ------------------------------- Berita ------------------------------ */

export async function getNews(): Promise<News[]> {
  if (!isDatabaseConfigured) return byDateDesc(seedNews, 'published_at');
  try {
    return await query<News & RowDataPacket>('SELECT * FROM news ORDER BY published_at DESC, created_at DESC');
  } catch (error) {
    console.error('[mysql] getNews:', (error as Error).message);
    return byDateDesc(seedNews, 'published_at');
  }
}

export async function getNewsItem(id: string): Promise<News | null> {
  if (!isDatabaseConfigured) return seedNews.find((n) => n.id === id) ?? null;
  const rows = await query<News & RowDataPacket>('SELECT * FROM news WHERE id = ? LIMIT 1', [id]);
  return rows[0] ?? null;
}

export async function createNews(input: NewsInput): Promise<void> {
  await query(
    'INSERT INTO news (id, title, excerpt, content, tag, author, published_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [randomUUID(), input.title, input.excerpt, input.content, input.tag, input.author, input.published_at],
  );
}

export async function updateNews(id: string, input: NewsInput): Promise<void> {
  await query(
    'UPDATE news SET title = ?, excerpt = ?, content = ?, tag = ?, author = ?, published_at = ? WHERE id = ?',
    [input.title, input.excerpt, input.content, input.tag, input.author, input.published_at, id],
  );
}

export async function deleteNews(id: string): Promise<void> {
  await query('DELETE FROM news WHERE id = ?', [id]);
}

/* ------------------------------- Agenda ------------------------------ */

export async function getAgendaList(): Promise<Agenda[]> {
  if (!isDatabaseConfigured) return seedAgenda;
  try {
    return await query<Agenda & RowDataPacket>('SELECT * FROM agenda ORDER BY event_date ASC, created_at ASC');
  } catch (error) {
    console.error('[mysql] getAgendaList:', (error as Error).message);
    return seedAgenda;
  }
}

export async function getAgendaItem(id: string): Promise<Agenda | null> {
  if (!isDatabaseConfigured) return seedAgenda.find((a) => a.id === id) ?? null;
  const rows = await query<Agenda & RowDataPacket>('SELECT * FROM agenda WHERE id = ? LIMIT 1', [id]);
  return rows[0] ?? null;
}

export async function createAgenda(input: AgendaInput): Promise<void> {
  await query(
    'INSERT INTO agenda (id, title, description, event_date, event_time, location, tag) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [randomUUID(), input.title, input.description, input.event_date, input.event_time, input.location, input.tag],
  );
}

export async function updateAgenda(id: string, input: AgendaInput): Promise<void> {
  await query(
    'UPDATE agenda SET title = ?, description = ?, event_date = ?, event_time = ?, location = ?, tag = ? WHERE id = ?',
    [input.title, input.description, input.event_date, input.event_time, input.location, input.tag, id],
  );
}

export async function deleteAgenda(id: string): Promise<void> {
  await query('DELETE FROM agenda WHERE id = ?', [id]);
}

/* ----------------------------- Keuangan ------------------------------ */

export async function getTransactions(): Promise<Transaction[]> {
  if (!isDatabaseConfigured) return byDateDesc(seedTransactions, 'date');
  try {
    const rows = await query<Transaction & RowDataPacket>(
      'SELECT * FROM transactions ORDER BY `date` DESC, created_at DESC',
    );
    return rows.map((t) => ({ ...t, amount: Number(t.amount) }));
  } catch (error) {
    console.error('[mysql] getTransactions:', (error as Error).message);
    return byDateDesc(seedTransactions, 'date');
  }
}

export async function getTransaction(id: string): Promise<Transaction | null> {
  if (!isDatabaseConfigured) return seedTransactions.find((t) => t.id === id) ?? null;
  const rows = await query<Transaction & RowDataPacket>('SELECT * FROM transactions WHERE id = ? LIMIT 1', [id]);
  const row = rows[0];
  return row ? { ...row, amount: Number(row.amount) } : null;
}

export async function createTransaction(input: TransactionInput): Promise<void> {
  await query(
    'INSERT INTO transactions (id, `date`, description, category, type, amount) VALUES (?, ?, ?, ?, ?, ?)',
    [randomUUID(), input.date, input.description, input.category, input.type, input.amount],
  );
}

export async function updateTransaction(id: string, input: TransactionInput): Promise<void> {
  await query(
    'UPDATE transactions SET `date` = ?, description = ?, category = ?, type = ?, amount = ? WHERE id = ?',
    [input.date, input.description, input.category, input.type, input.amount, id],
  );
}

export async function deleteTransaction(id: string): Promise<void> {
  await query('DELETE FROM transactions WHERE id = ?', [id]);
}

/* ------------------------------- Users ------------------------------- */

export async function getUsers(): Promise<SafeUser[]> {
  if (!isDatabaseConfigured) return [];
  return query<SafeUser & RowDataPacket>(
    'SELECT id, name, email, role, created_at FROM users ORDER BY created_at ASC',
  );
}

export async function getUserById(id: string): Promise<SafeUser | null> {
  if (!isDatabaseConfigured) return null;
  const rows = await query<SafeUser & RowDataPacket>(
    'SELECT id, name, email, role, created_at FROM users WHERE id = ? LIMIT 1',
    [id],
  );
  return rows[0] ?? null;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  if (!isDatabaseConfigured) return null;
  const rows = await query<User & RowDataPacket>('SELECT * FROM users WHERE email = ? LIMIT 1', [
    email.toLowerCase(),
  ]);
  return rows[0] ?? null;
}

export async function createUser(input: UserInput, passwordHash: string): Promise<void> {
  await query(
    'INSERT INTO users (id, name, email, password_hash, role) VALUES (?, ?, ?, ?, ?)',
    [randomUUID(), input.name, input.email.toLowerCase(), passwordHash, input.role],
  );
}

export async function updateUser(
  id: string,
  input: UserInput,
  passwordHash?: string,
): Promise<void> {
  if (passwordHash) {
    await query('UPDATE users SET name = ?, email = ?, role = ?, password_hash = ? WHERE id = ?', [
      input.name,
      input.email.toLowerCase(),
      input.role,
      passwordHash,
      id,
    ]);
  } else {
    await query('UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?', [
      input.name,
      input.email.toLowerCase(),
      input.role,
      id,
    ]);
  }
}

export async function deleteUser(id: string): Promise<void> {
  await query('DELETE FROM sessions WHERE user_id = ?', [id]);
  await query('DELETE FROM users WHERE id = ?', [id]);
}

/* ------------------------------ Sessions ----------------------------- */

export async function createSession(token: string, userId: string, expiresAt: Date): Promise<void> {
  await query('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)', [
    token,
    userId,
    expiresAt,
  ]);
}

export async function getSessionUser(token: string): Promise<SafeUser | null> {
  if (!isDatabaseConfigured) return null;
  const rows = await query<SafeUser & RowDataPacket>(
    `SELECT u.id, u.name, u.email, u.role, u.created_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
      WHERE s.token = ? AND s.expires_at > NOW()
      LIMIT 1`,
    [token],
  );
  return rows[0] ?? null;
}

export async function deleteSession(token: string): Promise<void> {
  await query('DELETE FROM sessions WHERE token = ?', [token]);
}

/* -------------------------- Permohonan Surat ------------------------- */

export async function getLetterRequests(): Promise<LetterRequest[]> {
  if (!isDatabaseConfigured) return [];
  try {
    return await query<LetterRequest & RowDataPacket>(
      'SELECT * FROM letter_requests ORDER BY created_at DESC',
    );
  } catch (error) {
    console.error('[mysql] getLetterRequests:', (error as Error).message);
    return [];
  }
}

export async function createLetterRequest(input: LetterRequestInput): Promise<void> {
  await query(
    'INSERT INTO letter_requests (id, name, nim, email, phone, letter_type, purpose, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [randomUUID(), input.name, input.nim, input.email, input.phone, input.letter_type, input.purpose, 'Menunggu'],
  );
}

export async function updateLetterStatus(id: string, status: LetterStatus): Promise<void> {
  await query('UPDATE letter_requests SET status = ? WHERE id = ?', [status, id]);
}

export async function deleteLetterRequest(id: string): Promise<void> {
  await query('DELETE FROM letter_requests WHERE id = ?', [id]);
}

/* ------------------------------ Helper ------------------------------- */

function byDateDesc<T extends { [key: string]: unknown }>(rows: T[], key: keyof T): T[] {
  return [...rows].sort((a, b) => String(b[key]).localeCompare(String(a[key])));
}

