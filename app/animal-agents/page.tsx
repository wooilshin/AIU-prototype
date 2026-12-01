'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLanguage } from '@/contexts/LanguageContext'
import type { Language } from '@/lib/language'

const TOC_IDS = [
  'the-oracles',
  'first-generation-agents',
  'second-generation-agents',
  'third-generation-agents',
  'fourth-generation-agents',
  'fifth-generation-agents',
  'independent-agents',
] as const

type TocId = (typeof TOC_IDS)[number]

const JA_LABELS: Record<string, string> = {
  '흰 기린': '白いキリン',
  흑표범: 'クロヒョウ',
  역사: '歴史',
  철학: '哲学',
  여우: 'キツネ',
  암호학: '暗号学',
  바다거북: 'ウミガメ',
  전자공학: '電子工学',
  '코랏 고양이': 'コラット',
  물리학: '物理学',
  카피바라: 'カピバラ',
  화학공학: '化学工学',
  너구리: 'タヌキ',
  경제학: '経済学',
  파랑새: '青い鳥',
  경영: '経営',
  토끼: 'ウサギ',
  미술: '美術',
  나초: 'ナチョ',
  심리학: '心理学',
  닥스훈트: 'ダックスフント',
  전자음악: '電子音楽',
  리트리버: 'レトリーバー',
  간호: '看護',
}

function agentText(value: { en: string; ko: string }, language: Language) {
  if (language === 'ja') return JA_LABELS[value.ko] ?? value.ko
  return value[language]
}

type Agent = {
  id: string
  image: string | null
  name: { en: string; ko: string }
  field: { en: string; ko: string }
}

const ORACLES: Agent[] = [
  {
    id: 'white-giraffe',
    image: '/images/animal-agents/white-giraffe.jpg',
    name: { en: 'White Giraffe', ko: '흰 기린' },
    field: { en: 'History', ko: '역사' },
  },
  {
    id: 'black-panther',
    image: '/images/animal-agents/black-panther.jpg',
    name: { en: 'Black Panther', ko: '흑표범' },
    field: { en: 'Philosophy', ko: '철학' },
  },
]

const FIRST_GEN_AGENTS: Agent[] = [
  {
    id: 'red-fox',
    image: '/images/animal-agents/red-fox.jpg',
    name: { en: 'Red Fox', ko: '여우' },
    field: { en: 'Cryptography', ko: '암호학' },
  },
  {
    id: 'green-sea-turtle',
    image: '/images/animal-agents/green-sea-turtle.jpg',
    name: { en: 'Green Sea Turtle', ko: '바다거북' },
    field: { en: 'Electronic Engineering', ko: '전자공학' },
  },
  {
    id: 'korat-cat',
    image: '/images/animal-agents/korat-cat.jpg',
    name: { en: 'Korat Cat', ko: '코랏 고양이' },
    field: { en: 'Physics', ko: '물리학' },
  },
  {
    id: 'capybara',
    image: '/images/animal-agents/capybara.jpg',
    name: { en: 'Capybara', ko: '카피바라' },
    field: { en: 'Chemical Engineering', ko: '화학공학' },
  },
  {
    id: 'raccoon',
    image: '/images/animal-agents/raccoon.jpg',
    name: { en: 'Raccoon', ko: '너구리' },
    field: { en: 'Economics', ko: '경제학' },
  },
  {
    id: 'bluebird',
    image: '/images/animal-agents/bluebird.jpg',
    name: { en: 'Bluebird', ko: '파랑새' },
    field: { en: 'Business', ko: '경영' },
  },
  {
    id: 'bunny',
    image: '/images/animal-agents/bunny.jpg',
    name: { en: 'Bunny', ko: '토끼' },
    field: { en: 'Art', ko: '미술' },
  },
]

const SECOND_GEN_AGENTS: Agent[] = [
  {
    id: 'nacho',
    image: '/images/animal-agents/nacho.jpg',
    name: { en: 'Nacho', ko: '나초' },
    field: { en: 'Psychology', ko: '심리학' },
  },
  {
    id: 'dachshund',
    image: '/images/animal-agents/dachshund.jpg',
    name: { en: 'Dachshund', ko: '닥스훈트' },
    field: { en: 'Electronic Music', ko: '전자음악' },
  },
  {
    id: 'retriever',
    image: '/images/animal-agents/retriever.jpg',
    name: { en: 'Retriever', ko: '리트리버' },
    field: { en: 'Nursing', ko: '간호' },
  },
]

const translations = {
  en: {
    tocLabel: 'Contents',
    toc: [
      { id: 'the-oracles', label: 'The Oracles' },
      { id: 'first-generation-agents', label: '1st Generation Agents' },
      { id: 'second-generation-agents', label: '2nd Generation Agents' },
      { id: 'third-generation-agents', label: '3rd Generation Agents' },
      { id: 'fourth-generation-agents', label: '4th Generation Agents' },
      { id: 'fifth-generation-agents', label: '5th Generation Agents' },
      { id: 'independent-agents', label: 'Independent Agents' },
    ] as { id: TocId; label: string }[],
    sections: {
      oracles: {
        title: 'The Oracles',
        body: 'The Oracles are the guardians of the animal world. The White Oracles foresee the future, while the Black Oracles preserve order in the animal world.',
      },
      first: {
        title: '1st Generation Agents',
        body: 'Known as the “Magnificent Seven,” the first generation of animal agents played a pivotal role in bringing human knowledge into the animal world. Together, they laid the foundation for generations of animals to come.',
      },
      second: {
        title: '2nd Generation Agents',
        body: 'The second-generation agents are primarily companion animals that can naturally blend into human living environments. Cats and dogs, who live in closest proximity to humans, form the core of this generation.',
      },
    },
  },
  ko: {
    tocLabel: '목차',
    toc: [
      { id: 'the-oracles', label: '오라클' },
      { id: 'first-generation-agents', label: '1세대 요원' },
      { id: 'second-generation-agents', label: '2세대 요원' },
      { id: 'third-generation-agents', label: '3세대 요원' },
      { id: 'fourth-generation-agents', label: '4세대 요원' },
      { id: 'fifth-generation-agents', label: '5세대 요원' },
      { id: 'independent-agents', label: '독립 요원' },
    ] as { id: TocId; label: string }[],
    sections: {
      oracles: {
        title: '오라클',
        body: '오라클은 동물 세계의 수호자입니다. 하얀 오라클은 미래를 내다보고, 검은 오라클은 동물 세계의 질서를 지킵니다.',
      },
      first: {
        title: '1세대 요원',
        body: '“Magnificent Seven”으로 알려진 1세대 동물 요원들은 인간 지식을 동물 세계로 가져오는 데 결정적인 역할을 했습니다. 그들은 함께 이후 세대 동물들을 위한 토대를 마련했습니다.',
      },
      second: {
        title: '2세대 요원',
        body: '2세대 요원은 사람의 생활 환경에 자연스럽게 섞여 들 수 있는 반려동물이 중심입니다. 사람과 가장 가까이 지내는 고양이와 개가 이 세대의 핵심입니다.',
      },
    },
  },
  ja: {
    tocLabel: '目次',
    toc: [
      { id: 'the-oracles', label: 'オラクル' },
      { id: 'first-generation-agents', label: '第1世代エージェント' },
      { id: 'second-generation-agents', label: '第2世代エージェント' },
      { id: 'third-generation-agents', label: '第3世代エージェント' },
      { id: 'fourth-generation-agents', label: '第4世代エージェント' },
      { id: 'fifth-generation-agents', label: '第5世代エージェント' },
      { id: 'independent-agents', label: '独立エージェント' },
    ] as { id: TocId; label: string }[],
    sections: {
      oracles: {
        title: 'オラクル',
        body: 'オラクルは動物の世界の守護者です。白いオラクルは未来を見通し、黒いオラクルは動物の世界の秩序を守ります。',
      },
      first: {
        title: '第1世代エージェント',
        body: '「Magnificent Seven」として知られる第1世代の動物エージェントたちは、人間の知識を動物の世界へもたらすうえで決定的な役割を果たしました。彼らは共に、その後の世代の動物たちのための土台を築きました。',
      },
      second: {
        title: '第2世代エージェント',
        body: '第2世代のエージェントは、人の生活環境に自然に溶け込める伴侶動物が中心です。人と最も近くで暮らすネコとイヌが、この世代の核です。',
      },
    },
  },
} as const

function AgentRow({
  agents,
  language,
  className = 'agent-row',
}: {
  agents: Agent[]
  language: Language
  className?: string
}) {
  return (
    <ul className={className}>
      {agents.map((agent) => (
        <li key={agent.id} className="agent-row-item">
          <div className="agent-row-image-wrap">
            {agent.image ? (
              <img src={agent.image} alt={agentText(agent.name, language)} className="agent-row-image" />
            ) : (
              <div className="agent-row-image-placeholder" aria-hidden="true" />
            )}
          </div>
          <p className="agent-row-name">{agentText(agent.name, language)}</p>
          <p className="agent-row-field">{agentText(agent.field, language)}</p>
        </li>
      ))}
    </ul>
  )
}

export default function AnimalAgentsPage() {
  const { language } = useLanguage()
  const t = translations[language]
  const [activeId, setActiveId] = useState<TocId>(TOC_IDS[0])

  useEffect(() => {
    const elements = TOC_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as TocId)
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 1],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [language])

  const handleTocClick = (event: MouseEvent<HTMLAnchorElement>, id: TocId) => {
    event.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveId(id)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <Header />
      <section className="about-content-section about-prose-page notes-page-section animal-agents-page">
        <div className="container notes-layout">
          <aside className="notes-toc" aria-label={t.tocLabel}>
            <nav className="notes-toc-nav">
              <p className="notes-toc-label">{t.tocLabel}</p>
              <ul>
                {t.toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={activeId === item.id ? 'is-active' : undefined}
                      onClick={(event) => handleTocClick(event, item.id)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="notes-content about-prose">
            <article id="the-oracles" className="about-section notes-article-section">
              <h2>{t.sections.oracles.title}</h2>
              <p>{t.sections.oracles.body}</p>
              <AgentRow
                agents={ORACLES}
                language={language}
                className="agent-row agent-row--compact"
              />
            </article>

            <article
              id="first-generation-agents"
              className="about-section notes-article-section"
            >
              <h2>{t.sections.first.title}</h2>
              <p>{t.sections.first.body}</p>
              <AgentRow agents={FIRST_GEN_AGENTS} language={language} />
            </article>

            <article
              id="second-generation-agents"
              className="about-section notes-article-section"
            >
              <h2>{t.sections.second.title}</h2>
              <p>{t.sections.second.body}</p>
              <AgentRow
                agents={SECOND_GEN_AGENTS}
                language={language}
                className="agent-row agent-row--compact"
              />
            </article>
            <div id="third-generation-agents" className="agent-section-anchor" />
            <div id="fourth-generation-agents" className="agent-section-anchor" />
            <div id="fifth-generation-agents" className="agent-section-anchor" />
            <div id="independent-agents" className="agent-section-anchor" />
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
