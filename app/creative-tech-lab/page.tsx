'use client'

import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLanguage } from '@/contexts/LanguageContext'
import type { Language } from '@/lib/language'

const translations: Record<
  Language,
  {
    title: string
    deviceImageAlt: string
    techLabBody: string[]
    knowledgeNoteTitle: string
    knowledgeNoteBody: string
    bridgeImageAlt: string
    postsTitle: string
    postsBody: string[]
    postsImageAlt: string
    clickHint: string
    noteTitle: string
    noteBody: string[]
    nftTitle: string
    nftHint: string
    nftBody: string
  }
> = {
  en: {
    title: 'Creative Tech Lab',
    deviceImageAlt:
      'Illustration of the turtle agent taking notes, wiring a server, and designing a circuit board in VR',
    techLabBody: [
      'Creative Lab is the research arm of Student B.',
      'Our Animal Intelligence stories offer comfort and hope amid the uncertainties of the AI age, sometimes with a touch of satire.',
      'At Creative Lab, we go a step further. Through the voices of our animal agents, we explore what the generation growing up in the age of AI needs to learn and how new technologies can bring that knowledge to life.',
    ],
    knowledgeNoteTitle: 'Knowledge Note',
    knowledgeNoteBody:
      'In the age of AI, both what we learn and how we learn may change dramatically. Creative Tech Lab is developing Knowledge Note, an initiative by Student B to explore and experiment with what and how the next generation should learn.',
    bridgeImageAlt:
      'Illustration of Student B characters coding, reading, and drawing',
    postsTitle: 'Tech Notes & Commentaries',
    postsBody: [
      'We’re building a new production environment to bring the stories and philosophy of Animal Intelligence to a wider audience.',
      'Through short Tech Notes and Commentaries, we’ll share our progress as we develop content production pipelines, explore game engines, and experiment with new forms of knowledge simulation.',
    ],
    postsImageAlt:
      'Cutaway of the turtle device showing the microphone, speaker, communication module, battery, NFC tag, and charging port',
    clickHint: '← Click to find out',
    noteTitle: 'Our Approach to AI and Creativity',
    noteBody: [
      'Over the past three years, we’ve developed the original storylines and drawn the artwork for Animal Intelligence by hand.',
      'While Creative Lab explores AI-powered production tools to accelerate our expansion into new media, we remain committed to a slow, deliberate creative process when shaping our core ideas, philosophy, and artistic direction.',
      'This distinction lies at the heart of Animal Intelligence itself. Through our satirical comics and novels, we explore what it means to use AI responsibly and what it means to be human in the age of AI.',
    ],
    nftTitle: 'Animal Intelligence NFTs',
    nftHint: '← View Collection on OpenSea',
    nftBody:
      'The inaugural digital collectibles of the Animal Intelligence Universe, created as tokens of remembrance.',
  },
  ko: {
    title: '테크랩',
    deviceImageAlt:
      '메모하고, 서버에 선을 연결하고, VR로 회로기판을 설계하는 거북이 요원 일러스트',
    techLabBody: [
      '테크랩은 스튜던트 비의 연구 조직입니다.',
      '동물지능 이야기는 AI 시대의 불확실성 속에서 위로와 희망을 전하며, 때로는 풍자를 곁들입니다.',
      '테크랩은 한 걸음 더 나아갑니다. 동물 요원들의 목소리를 통해, AI 시대를 살아가는 세대가 무엇을 배워야 하는지, 그리고 새로운 기술이 그 지식을 어떻게 살아 있게 만들 수 있는지 탐구합니다.',
    ],
    knowledgeNoteTitle: '지식노트',
    knowledgeNoteBody:
      'AI 시대에는 무엇을 배우는지와 어떻게 배우는지가 크게 달라질 수 있습니다. 테크랩은 다음 세대가 무엇을, 어떻게 배워야 할지 탐구하고 실험하기 위한 스튜던트 비의 기획, 지식노트를 개발하고 있습니다.',
    bridgeImageAlt:
      '코딩하고, 책을 읽고, 그림을 그리는 스튜던트 비 캐릭터 일러스트',
    postsTitle: 'Tech Notes & Commentaries',
    postsBody: [
      '저희는 동물지능의 이야기와 철학을 더 많은 독자에게 전하기 위해 새로운 제작 환경을 만들고 있습니다.',
      '짧은 Tech Notes와 Commentaries를 통해, 콘텐츠 제작 파이프라인을 개발하고 게임 엔진을 탐구하며 새로운 형태의 지식 시뮬레이션을 실험하는 진행 상황을 공유하겠습니다.',
    ],
    postsImageAlt:
      '마이크, 스피커, 통신 모듈, 배터리, NFC 태그, 충전 포트가 표시된 거북이 장치 단면도',
    clickHint: '← 클릭해서 보기',
    noteTitle: 'AI와 창작에 대한 우리의 접근',
    noteBody: [
      '지난 3년 동안 저희는 동물지능의 원작 스토리를 발전시키고 그림을 직접 그려 왔습니다.',
      '테크랩은 새로운 매체로의 확장을 앞당기기 위해 AI 기반 제작 도구를 탐구하지만, 핵심 아이디어와 철학, 예술적 방향을 다듬을 때에는 느리고 신중한 창작 과정을 지키려 합니다.',
      '이 구분은 동물지능 그 자체의 중심에 있습니다. 풍자 만화와 소설을 통해, AI를 책임 있게 쓴다는 것이 무엇인지, 그리고 AI 시대에 인간으로 산다는 것이 무엇인지 탐구합니다.',
    ],
    nftTitle: 'Animal Intelligence NFTs',
    nftHint: '← View Collection on OpenSea',
    nftBody:
      'The inaugural digital collectibles of the Animal Intelligence Universe, created as tokens of remembrance.',
  },
  ja: {
    title: 'テックラボ',
    deviceImageAlt:
      'メモを取り、サーバーに線をつなぎ、VRで回路基板を設計するカメのエージェントのイラスト',
    techLabBody: [
      'テックラボは、スチューデント・ビーの研究部門です。',
      '動物知能の物語は、AI時代の不確かさのなかで慰めと希望を届け、ときには風刺を添えます。',
      'テックラボは、さらに一歩踏み出します。動物エージェントたちの声を通して、AI時代を生きる世代が何を学ぶべきか、そして新しい技術がその知識をどのように形にできるのかを探ります。',
    ],
    knowledgeNoteTitle: '知識ノート',
    knowledgeNoteBody:
      'AI時代には、何を学ぶかも、どのように学ぶかも大きく変わるかもしれません。テックラボは、次の世代が何を、どのように学ぶべきかを探り、実験するためのスチューデント・ビーの取り組みである知識ノートを開発しています。',
    bridgeImageAlt:
      'コードを書き、本を読み、絵を描くスチューデント・ビーのキャラクターイラスト',
    postsTitle: 'Tech Notes & Commentaries',
    postsBody: [
      '私たちは、動物知能の物語と哲学をより多くの読者に届けるため、新しい制作環境を築いています。',
      '短いTech NotesとCommentariesを通して、コンテンツ制作パイプラインの開発、ゲームエンジンの探求、新しい形の知識シミュレーションの実験の進捗を共有します。',
    ],
    postsImageAlt:
      'マイク、スピーカー、通信モジュール、バッテリー、NFCタグ、充電ポートが示されたカメの装置の断面図',
    clickHint: '← クリックして見る',
    noteTitle: 'AIと創作に対する私たちの姿勢',
    noteBody: [
      'この3年間、私たちは動物知能の原作の物語を練り、絵を手で描いてきました。',
      'テックラボは、新しいメディアへの広がりを加速するため、AIを活用した制作ツールを探っていますが、中心となる構想、哲学、芸術的な方向性を形づくるうえでは、ゆっくりと慎重な創作の過程を大切にし続けます。',
      'この区別は、動物知能そのものの中心にあります。風刺漫画と小説を通して、AIを責任をもって使うとはどういうことか、そしてAI時代に人間であるとはどういうことかを探ります。',
    ],
    nftTitle: 'Animal Intelligence NFTs',
    nftHint: '← View Collection on OpenSea',
    nftBody:
      'The inaugural digital collectibles of the Animal Intelligence Universe, created as tokens of remembrance.',
  },
}

export default function CreativeTechLabPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <>
      <Header />
      <section className="about-hero">
        <div className="container">
          <h1>{t.title}</h1>
        </div>
      </section>

      <section className="about-content-section about-prose-page tech-lab-section">
        <div className="container about-prose">
          <div className="about-section">
            <figure className="tech-lab-figure">
              <img
                src="/images/tech-lab/turtle-agents.png"
                alt={t.deviceImageAlt}
                className="tech-lab-image tech-lab-image--banner"
              />
            </figure>

            {t.techLabBody.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <h2 className="tech-lab-heading-with-hint">
              <Link href="/notes" className="tech-lab-music-link">
                {t.knowledgeNoteTitle}
              </Link>
              <span className="tech-lab-click-hint">{t.clickHint}</span>
            </h2>
            <p>{t.knowledgeNoteBody}</p>
          </div>

          <figure className="tech-lab-bridge-figure">
            <img
              src="/images/tech-lab/knowledge-tech-illustration.jpg"
              alt={t.bridgeImageAlt}
              className="tech-lab-bridge-image"
            />
          </figure>

          <div className="about-section">
            <h2 className="tech-lab-heading-with-hint">
              <Link href="/techpost" className="tech-lab-music-link">
                {t.postsTitle}
              </Link>
              <span className="tech-lab-click-hint">{t.clickHint}</span>
            </h2>
            {t.postsBody.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <figure className="tech-lab-bridge-figure">
            <img
              src="/images/tech-lab/turtle-device-cutaway.png"
              alt={t.postsImageAlt}
              className="tech-lab-bridge-image tech-lab-bridge-image--plain"
            />
          </figure>

          <div className="about-section tech-lab-footnote">
            <h2>{t.noteTitle}</h2>
            {t.noteBody.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {language === 'en' && (
              <>
                <h2 className="tech-lab-heading-with-hint tech-lab-nft-heading">
                  <a
                    href="https://opensea.io/collection/animalintelligence"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tech-lab-music-link"
                  >
                    {t.nftTitle}
                  </a>
                  <span className="tech-lab-click-hint">{t.nftHint}</span>
                </h2>
                <p>{t.nftBody}</p>
              </>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
