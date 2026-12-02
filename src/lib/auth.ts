import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import { createSession, deleteSession, findUserByEmail, getSessionUser } from './db';
import type { SafeUser } from './types';

export const SESSION_COOKIE = 'racana_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function login(
  email: string,
  password: string,
): Promise<{ token: string; user: SafeUser } | null> {
  const user = await findUserByEmail(email.trim());
  if (!user) return null;

  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) return null;

  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);
  await createSession(token, user.id, expiresAt);

  const { password_hash: _hash, ...safeUser } = user;
  return { token, user: safeUser };
}

export async function logout(token: string | undefined): Promise<void> {
  if (token) await deleteSession(token);
}

export async function getCurrentUser(token: string | undefined): Promise<SafeUser | null> {
  if (!token) return null;
  try {
    return await getSessionUser(token);
  } catch {
    return null;
  }
}
