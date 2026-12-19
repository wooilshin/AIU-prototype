'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import NewsUpdateSection from '@/components/NewsUpdateSection'
import { useLanguage } from '@/contexts/LanguageContext'

const translations = {
  en: {
    title: 'Animal Intelligence',
    paragraphs: [
      'Think you know animals? Think again.',
      'What if animals secretly learned everything humans knew—and built a civilization of their own? It all begins with a group of secret animal agents on a mission to observe humans and learn their secrets.',
    ],
    agentsTitle: 'Meet the Animal Agents',
    clickHint: '← Click to find out',
    agentsBody:
      "Meet AIU's animal agents, each with their own field of knowledge, personality, and reason for studying humans.",
  },
  ko: {
    title: '동물지능',
    paragraphs: [
      '동물을 안다고 생각하시나요? 다시 생각해 보세요.',
      '만약 동물들이 인간이 아는 모든 것을 몰래 배우고, 스스로의 문명을 세웠다면 어떨까요? 모든 것은 인간을 관찰하고 그들의 비밀을 배우라는 임무를 띤 비밀 동물 요원들로부터 시작됩니다.',
    ],
    agentsTitle: '동물 요원 소개',
    clickHint: '← 클릭해서 보기',
    agentsBody:
      '제1세대로부터 제5세대에 이르는 다양한 동물 요원들을 만나보세요.',
  },
  ja: {
    title: '動物知能',
    paragraphs: [
      '動物のことを知っていると思いますか。もう一度、考えてみてください。',
      'もし動物たちが、人間の知るすべてを密かに学び、自分たち自身の文明を築いていたとしたらどうでしょう。すべては、人間を観察し、その秘密を学ぶ任務を負った秘密の動物エージェントたちから始まります。',
    ],
    agentsTitle: '動物エージェント紹介',
    clickHint: '← クリックして見る',
    agentsBody: '第1世代から第5世代までの、さまざまな動物エージェントに会ってみましょう。',
  },
}

export default function Home() {
  const { language } = useLanguage()
  const t = translations[language]

  useEffect(() => {
    const hash = window.location.hash
    if (hash === '#newsletter') {
      setTimeout(() => {
        const target = document.getElementById(hash.slice(1))
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }, [])

  return (
    <div className="home-page">
      <Header />
      <div className="home-main">
        <section className="home-hero">
          <div className="home-hero-copy">
            <h1 className="home-hero-title">{t.title}</h1>
            {t.paragraphs.map((paragraph, index) => (
              <p key={index} className="home-hero-text">
                {paragraph}
              </p>
            ))}

            <div className="home-hero-agents">
              <h2 className="tech-lab-heading-with-hint home-hero-agents-title">
                <Link href="/animal-agents" className="tech-lab-music-link">
                  {t.agentsTitle}
                </Link>
                <Link href="/animal-agents" className="tech-lab-click-hint">
                  {t.clickHint}
                </Link>
              </h2>
              <p className="home-hero-agents-text">{t.agentsBody}</p>
            </div>
          </div>
          <div className="home-hero-news">
            <NewsUpdateSection compact />
          </div>
        </section>
      </div>
      <Footer />
    </div>
  )
}
