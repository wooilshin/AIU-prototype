'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { isKoreanHostname, writeLanguageCookie, type Language } from '@/lib/language'

export default function Header() {
  const { language, setLanguage } = useLanguage()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false)

  const translations = {
    en: {
      home: 'Home',
      books: 'Books',
      aiuProject: 'About',
      creativeTechLab: 'Creative Lab',
      store: 'Store',
      newsletter: 'Newsletter',
    },
    ko: {
      home: '홈',
      books: '출판물',
      aiuProject: '소개',
      creativeTechLab: '테크랩',
      store: '스토어',
      newsletter: '뉴스레터',
    },
    ja: {
      home: 'ホーム',
      books: '出版物',
      aiuProject: '紹介',
      creativeTechLab: 'テックラボ',
      store: 'ストア',
      newsletter: 'ニュースレター',
    },
  }

  const t = translations[language]

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleMenuLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  const handleNewsletterClick = () => {
    const newsletterSection = document.getElementById('newsletter')
    if (newsletterSection) {
      newsletterSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    router.push('/#newsletter')
  }

  const handleLanguageChoice = (next: Language) => {
    setIsLanguageMenuOpen(false)
    const url = new URL(window.location.href)
    url.searchParams.delete('lang')
    const path = `${url.pathname}${url.search}${url.hash}`
    const onKoreanHost = isKoreanHostname(window.location.hostname)

    if (next === 'en') {
      writeLanguageCookie('en')
      window.location.href = `https://www.student-b.com${path}`
      return
    }

    if (next === 'ko') {
      writeLanguageCookie('ko')
      if (onKoreanHost) {
        setLanguage('ko')
        window.history.replaceState(null, '', path)
        return
      }
      window.location.href = `https://www.student-b.co.kr${path}`
      return
    }

    writeLanguageCookie('ja')
    if (onKoreanHost) {
      setLanguage('ja')
      window.history.replaceState(null, '', path)
      return
    }
    const joiner = url.search ? '&' : '?'
    window.location.href = `https://www.student-b.co.kr${url.pathname}${url.search}${joiner}lang=ja${url.hash}`
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link href="/" className="logo-link" aria-label="Student B Home">
              <img src="/images/header/Logo.svg" alt="Student B" className="logo-image" />
            </Link>
          </div>
          <nav className="nav-menu">
            <Link href="/">{t.home}</Link>
            <Link href="/books">{t.books}</Link>
            <Link href="/store">{t.store}</Link>
            <Link href="/aiu-project">{t.aiuProject}</Link>
            {language === 'en' ? (
              <span className="nav-disabled" aria-disabled="true">
                {t.creativeTechLab}
              </span>
            ) : (
              <Link href="/creative-tech-lab">{t.creativeTechLab}</Link>
            )}
          </nav>
          <div className="header-actions">
            <button className="newsletter-btn" onClick={handleNewsletterClick}>
              {t.newsletter}
            </button>
            <div className="lang-menu">
              <button
                className="search-btn"
                onClick={() => setIsLanguageMenuOpen((open) => !open)}
                aria-label="Choose language"
                aria-expanded={isLanguageMenuOpen}
              >
                <i className="fas fa-globe"></i>
              </button>
              {isLanguageMenuOpen && (
                <div className="lang-menu-list" role="menu">
                  {(
                    [
                      ['ko', '한국어'],
                      ['en', 'English'],
                      ['ja', '日本語'],
                    ] as const
                  ).map(([code, label]) => (
                    <button
                      key={code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={language === code}
                      className={language === code ? 'is-current' : undefined}
                      onClick={() => handleLanguageChoice(code)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              className="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>
      <div className={`mobile-menu-drawer ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <button
            className="mobile-menu-close"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        <nav className="mobile-menu-nav">
          <Link href="/" onClick={handleMenuLinkClick}>
            {t.home}
          </Link>
          <Link href="/books" onClick={handleMenuLinkClick}>
            {t.books}
          </Link>
          <Link href="/store" onClick={handleMenuLinkClick}>
            {t.store}
          </Link>
          <Link href="/aiu-project" onClick={handleMenuLinkClick}>
            {t.aiuProject}
          </Link>
          {language === 'en' ? (
            <span className="mobile-nav-disabled" aria-disabled="true">
              {t.creativeTechLab}
            </span>
          ) : (
            <Link href="/creative-tech-lab" onClick={handleMenuLinkClick}>
              {t.creativeTechLab}
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
