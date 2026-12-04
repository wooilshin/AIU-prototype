import { NextResponse, type NextRequest } from 'next/server'
import { LANGUAGE_COOKIE, LANGUAGE_HEADER } from '@/lib/language'

// Set KO_MAINTENANCE=on in the hosting environment to show the construction page on www.student-b.co.kr.
const KO_MAINTENANCE = process.env.KO_MAINTENANCE === 'on'

export function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? ''
  const onKoreanHost = host.includes('student-b.co.kr')
  const queryJa = req.nextUrl.searchParams.get('lang') === 'ja'
  const cookieJa = req.cookies.get(LANGUAGE_COOKIE)?.value === 'ja'
  const japanese = onKoreanHost && (queryJa || cookieJa)

  if (KO_MAINTENANCE && onKoreanHost && req.nextUrl.pathname !== '/under-construction') {
    return NextResponse.rewrite(new URL('/under-construction', req.url))
  }

  const labPaths = ['/creative-tech-lab', '/notes', '/techpost']
  if (!onKoreanHost && labPaths.includes(req.nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  const requestHeaders = new Headers(req.headers)
  if (japanese) requestHeaders.set(LANGUAGE_HEADER, 'ja')

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  if (onKoreanHost && queryJa) {
    response.cookies.set(LANGUAGE_COOKIE, 'ja', {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
    })
  }
  return response
}

export const config = {
  matcher: ['/((?!_next|images|favicon).*)'],
}
