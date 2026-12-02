import { defineMiddleware } from 'astro:middleware';
import { SESSION_COOKIE, getCurrentUser } from './lib/auth';

export const onRequest = defineMiddleware(async (context, next) => {
  const user = await getCurrentUser(context.cookies.get(SESSION_COOKIE)?.value);
  context.locals.user = user;

  const { pathname } = context.url;
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
  const isUserAdmin = pathname.startsWith('/admin/pengguna');

  if (isAdmin && !user) {
    const target = encodeURIComponent(pathname + context.url.search);
    return context.redirect(`/login?next=${target}`);
  }

  if (isAdmin && isUserAdmin && user?.role !== 'admin') {
    return context.redirect('/admin');
  }

  if (pathname === '/login' && user) {
    return context.redirect('/admin');
  }

  return next();
});
