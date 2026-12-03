import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { accountsAvailable } from '@/lib/account-mode';

const PROTECTED_PREFIXES = ['/user', '/retailer'];
const AUTH_PAGES = ['/auth/login', '/auth/signup'];
const AUTH_FLOW_PAGES = ['/auth/verify', '/auth/reset', '/auth/callback', '/auth/role-select'];

export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtectedRoute = PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
  const isAuthPage = AUTH_PAGES.includes(pathname);
  const isAuthFlowPage = AUTH_FLOW_PAGES.some((p) => pathname.startsWith(p));

  if (!isProtectedRoute && !isAuthPage && !isAuthFlowPage) {
    return NextResponse.next({ request });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!accountsAvailable() || !supabaseUrl || !supabaseKey) {
    return NextResponse.redirect(new URL('/demo', request.url));
  }

  if (isAuthFlowPage && !isProtectedRoute) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });
  supabaseResponse.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  supabaseResponse.headers.set('Pragma', 'no-cache');

  const supabase = createServerClient(
    supabaseUrl,
    supabaseKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isProtectedRoute && !user) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/login';
    return NextResponse.redirect(url);
  }

  if (isProtectedRoute && user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (!profile) {
      return NextResponse.redirect(new URL('/auth/role-select', request.url));
    } else {
      const isRetailerRoute = pathname.startsWith('/retailer');
      const isUserRoute = pathname.startsWith('/user');

      if (isRetailerRoute && profile.role !== 'retailer') {
        const url = request.nextUrl.clone();
        url.pathname = '/user/dashboard';
        return NextResponse.redirect(url);
      }
      if (isUserRoute && profile.role === 'retailer') {
        const url = request.nextUrl.clone();
        url.pathname = '/retailer/dashboard';
        return NextResponse.redirect(url);
      }
    }
  }

  if (user && isAuthPage) {
    const url = request.nextUrl.clone();
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    url.pathname = profile?.role === 'retailer' ? '/retailer/dashboard' : '/user/dashboard';
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
