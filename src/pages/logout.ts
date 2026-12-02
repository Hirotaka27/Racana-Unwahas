import type { APIRoute } from 'astro';
import { SESSION_COOKIE, logout } from '../lib/auth';

export const POST: APIRoute = async ({ cookies, redirect }) => {
  const token = cookies.get(SESSION_COOKIE)?.value;
  try {
    await logout(token);
  } catch {
    // tetap hapus cookie meskipun database gagal
  }
  cookies.delete(SESSION_COOKIE, { path: '/' });
  return redirect('/login');
};
