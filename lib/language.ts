export type Language = 'en' | 'ko' | 'ja'

export const LANGUAGE_COOKIE = 'sb_lang'
export const LANGUAGE_HEADER = 'x-sb-lang'

export function isKoreanHostname(hostname: string): boolean {
  return hostname.includes('student-b.co.kr')
}

export function languageFromHost(hostname: string, preference?: string | null): Language {
  if (!isKoreanHostname(hostname)) return 'en'
  return preference === 'ja' ? 'ja' : 'ko'
}

export function detectLanguageFromHostname(hostname?: string): Language {
  if (!hostname) {
    if (typeof window === 'undefined') return 'en'
    hostname = window.location.hostname
  }
  return isKoreanHostname(hostname) ? 'ko' : 'en'
}

export function siteClassFor(language: Language): 'site-ko' | 'site-en' {
  return language === 'en' ? 'site-en' : 'site-ko'
}

export function applyDocumentLanguage(language: Language): void {
  if (typeof document === 'undefined') return
  document.documentElement.lang = language
  document.documentElement.classList.remove('site-ko', 'site-en')
  document.documentElement.classList.add(siteClassFor(language))
}

export function writeLanguageCookie(language: Language): void {
  if (typeof document === 'undefined') return
  if (language === 'ja') {
    document.cookie = `${LANGUAGE_COOKIE}=ja; path=/; max-age=31536000; samesite=lax`
    return
  }
  document.cookie = `${LANGUAGE_COOKIE}=; path=/; max-age=0; samesite=lax`
}
