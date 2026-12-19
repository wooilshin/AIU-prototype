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
    techLabBody: string
    knowledgeNoteTitle: string
    knowledgeNoteBody: string
    bridgeImageAlt: string
    postsTitle: string
    postsBody: string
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
    techLabBody:
      'Creative Lab is the research arm of Student B. Our Animal Intelligence stories and comics explore the uncertainties of our times through metaphor, humor, and satire. But we wanted to go further. At Creative Lab, we ask what future generations need to learn and how emerging technologies can help us bring that knowledge to life.',
    knowledgeNoteTitle: 'Knowledge Note',
    knowledgeNoteBody:
      'Creative Tech Lab is currently developing content for Knowledge Note, Student B’s attempt to explore what our textbooks might look like in the future.',
    bridgeImageAlt:
      'Illustration of Student B characters coding, reading, and drawing',
    postsTitle: 'Tech Notes & Commentaries',
    postsBody:
      'We are building a production environment for the future of storytelling to bring the stories and philosophy of Animal Intelligence to a wider audience. Through short Tech Notes and Commentaries, we will share our progress in exploring game engines, developing content production pipelines, and experimenting with knowledge simulations.',
    postsImageAlt:
      'Cutaway of the turtle device showing the microphone, speaker, communication module, battery, NFC tag, and charging port',
    clickHint: '← Click to find out',
    noteTitle: 'A Note on AI and the Original Works',
    noteBody: [
      'Over the past three years, we have developed the original storylines and created the artwork for Animal Intelligence by hand. While Creative Lab seeks to accelerate the expansion of Animal Intelligence into new media and even AI-powered products, we remain committed to slow creation when it comes to shaping our core concepts, philosophy, and artistic direction.',
      'This distinction is central to the philosophy behind Animal Intelligence itself. At their core, our satirical comics and novels explore what it means to use AI responsibly and what it means to be human in the AI age.',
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
    techLabBody:
      '테크랩은 스튜던트 비의 연구 조직입니다. 동물지능 이야기와 만화는 우리 시대의 불확실성을 은유와 유머, 풍자로 풀어냅니다. 하지만 저희는 거기서 멈추고 싶지 않았습니다. 테크랩은 미래 세대가 무엇을 배워야 하는지, 그리고 새로운 기술이 그 지식을 어떻게 살아 있게 만들 수 있는지 묻습니다.',
    knowledgeNoteTitle: '지식노트',
    knowledgeNoteBody:
      '미래의 교과서는 어떤 모습이어야 할까요? 스튜던트 비 테크랩이 현재 기획하고 있는 다섯 가지 지식노트의 핵심 주제와 그 철학을 소개합니다.',
    bridgeImageAlt:
      '코딩하고, 책을 읽고, 그림을 그리는 스튜던트 비 캐릭터 일러스트',
    postsTitle: 'Tech Notes & Commentaries',
    postsBody:
      '저희는 동물지능의 이야기와 철학을 더 많은 독자에게 전하기 위해, 미래 스토리텔링을 위한 제작 환경을 만들고 있습니다. 짧은 Tech Notes와 Commentaries를 통해 게임 엔진 탐구, 콘텐츠 제작 파이프라인 개발, 지식 시뮬레이션 실험의 진행 상황을 공유하겠습니다.',
    postsImageAlt:
      '마이크, 스피커, 통신 모듈, 배터리, NFC 태그, 충전 포트가 표시된 거북이 장치 단면도',
    clickHint: '← 클릭해서 보기',
    noteTitle: 'AI 사용에 대하여',
    noteBody: [
      '지난 3년 동안 저희는 동물지능의 원작 스토리를 발전시키고 그림을 직접 그려 왔습니다. 테크랩은 동물지능을 새로운 매체와 AI 기반 제품으로 넓히는 일을 앞당기려 하지만, 핵심 개념과 철학, 예술적 방향을 다듬는 일에서는 느린 창작을 지키려 합니다.',
      '이 구분은 동물지능의 철학에서 중심이 됩니다. 풍자 만화와 소설은 그 핵심에서, AI를 책임 있게 쓴다는 것이 무엇인지, 그리고 AI 시대에 인간으로 산다는 것이 무엇인지 탐구합니다.',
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
    techLabBody:
      'テックラボは、スチューデント・ビーの研究部門です。動物知能の物語と漫画は、私たちの時代の不確かさを隠喩とユーモア、風刺で描き出します。しかし、私たちはそこで止まりたくありませんでした。テックラボは、未来の世代が何を学ぶべきか、そして新しい技術がその知識をどのように形にできるのかを問いかけます。',
    knowledgeNoteTitle: '知識ノート',
    knowledgeNoteBody:
      '未来の教科書は、どのような姿であるべきでしょうか。スチューデント・ビー テックラボが現在企画している五つの知識ノートの中心テーマと、その哲学を紹介します。',
    bridgeImageAlt:
      'コードを書き、本を読み、絵を描くスチューデント・ビーのキャラクターイラスト',
    postsTitle: 'Tech Notes & Commentaries',
    postsBody:
      '私たちは、動物知能の物語と哲学をより多くの読者に届けるため、未来のストーリーテリングのための制作環境を築いています。短いTech NotesとCommentariesを通して、ゲームエンジンの探求、コンテンツ制作パイプラインの開発、知識シミュレーションの実験の進捗を共有します。',
    postsImageAlt:
      'マイク、スピーカー、通信モジュール、バッテリー、NFCタグ、充電ポートが示されたカメの装置の断面図',
    clickHint: '← クリックして見る',
    noteTitle: 'AIの使用について',
    noteBody: [
      'この3年間、私たちは動物知能の原作の物語を練り、絵を手で描いてきました。テックラボは、動物知能を新しいメディアやAIを活用した製品へ広げることを加速しようとしていますが、中心となる構想、哲学、芸術的な方向性を形づくるうえでは、ゆっくりとした創作を大切にし続けます。',
      'この区別は、動物知能の哲学の中心にあります。風刺漫画と小説は、その核心において、AIを責任をもって使うとはどういうことか、そしてAI時代に人間であるとはどういうことかを探ります。',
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

            <p>{t.techLabBody}</p>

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
            <p>{t.postsBody}</p>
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
