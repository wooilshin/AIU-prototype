'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import NewsletterForm from '@/components/NewsletterForm'

export default function Footer() {
  const { language } = useLanguage()

  const translations = {
    en: {
      brandTitle: 'Student B',
      newsletterLabel: 'Subscribe to our newsletter',
      businessTeam: 'Business',
      techLab: 'Creative Tech Lab',
      copyright:
        'Copyright © 2026 Student B. All rights reserved. Student B® and its logos are registered trademarks of Student B.',
    },
    ko: {
      brandTitle: '스튜던트 비',
      newsletterLabel: '뉴스레터 구독',
      businessTeam: '비지니스 문의',
      techLab: '테크랩',
      copyright:
        'Copyright © 2026 Student B. All rights reserved. Student B® 및 관련 로고는 Student B의 등록상표입니다.',
    },
    ja: {
      brandTitle: 'スチューデント・ビー',
      newsletterLabel: 'ニュースレター登録',
      businessTeam: 'ビジネスのお問い合わせ',
      techLab: 'テックラボ',
      copyright:
        'Copyright © 2026 Student B. All rights reserved. Student B® および関連ロゴは Student B の登録商標です。',
    },
  }

  const t = translations[language]

  return (
    <footer className="footer">
      <div className="container footer-shell">
        <div className="footer-layout">
          <div className="footer-left">
            <h2 className="footer-brand-mark">{t.brandTitle}</h2>
            <p className="footer-copyright-text">{t.copyright}</p>
          </div>

          <div className="footer-right">
            <div id="newsletter" className="footer-newsletter-block">
              <strong className="footer-newsletter-label">{t.newsletterLabel}</strong>
              <NewsletterForm variant="footer" />
            </div>

            <div className="footer-contact-row">
              <div className="footer-emails-row">
                <div className="footer-email-item">
                  <strong>{t.businessTeam}</strong>
                  <span>contentdirector [at] student-b.com</span>
                </div>
                <div className="footer-email-item">
                  <strong>{t.techLab}</strong>
                  <span>techlab [at] student-b.com</span>
                </div>
              </div>

              <div className="social-icons">
                <a
                  href="https://www.instagram.com/studentbpress/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="https://x.com/studentbpress"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                >
                  <svg
                    className="x-social-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                    fill="currentColor"
                    width="1em"
                    height="1em"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/studentbpress/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="https://www.linkedin.com/company/animal-intelligence"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href="https://www.youtube.com/@studentbpress"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <i className="fab fa-youtube"></i>
                </a>
                <a
                  href="https://www.tiktok.com/@studentb385"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <i className="fab fa-tiktok"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
