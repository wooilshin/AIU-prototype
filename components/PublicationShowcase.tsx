'use client'

import { useLanguage } from '@/contexts/LanguageContext'

type Localized = { en: string; ko: string; ja: string }

type Cover = {
  image: string
  imageKo?: string
  alt: string
  link?: string
  linkKo?: string
  note?: Localized
}

type Highlight = {
  text: Localized
  source?: Localized
  link?: string
  linkEn?: string
}

type Showcase = {
  id: string
  title: Localized
  headline: Localized
  body: Localized
  covers: Cover[]
  highlights: Highlight[]
  quote?: Localized
  character?: { image: string; alt: string }
}

const SHOWCASES: Showcase[] = [
  {
    id: 'animal-intelligence-story',
    title: {
      en: 'Animal Intelligence Story',
      ko: '동물지능 스토리',
      ja: 'Animal Intelligence Story',
    },
    headline: {
      en: 'The Beginning of the Animal Intelligence Saga',
      ko: '동물지능 사가의 시작',
      ja: 'The Beginning of the Animal Intelligence Saga',
    },
    body: {
      en: 'Birth of the Agent is the first installment in the Animal Intelligence saga, an epic tale of adventure, war among animal civilizations, and the enduring hope that life will always find a way.\n\nWritten for young adults, the novel tells the story of how the first generation of animal agents, known as the Magnificent Seven, came to be and how they rediscovered a long-forgotten pose.',
      ko: '『Birth of the Agent』는 동물지능 사가의 첫 번째 작품이다. 모험과 동물 문명들 사이의 전쟁, 그리고 삶은 언제나 길을 찾는다는 꺼지지 않는 희망을 담은 대서사시다.\n\n청소년을 위해 쓴 이 소설은 매그니피센트 세븐이라 불리는 첫 세대 동물 요원들이 어떻게 탄생했는지, 그리고 그들이 오랫동안 잊혀 있던 자세를 어떻게 다시 발견했는지를 들려준다.',
      ja: 'Birth of the Agent is the first installment in the Animal Intelligence saga, an epic tale of adventure, war among animal civilizations, and the enduring hope that life will always find a way.\n\nWritten for young adults, the novel tells the story of how the first generation of animal agents, known as the Magnificent Seven, came to be and how they rediscovered a long-forgotten pose.',
    },
    covers: [
      {
        image: '/images/books/birth-of-the-agents-cover.png',
        alt: 'Animal Intelligence: Birth of The Agents',
        link: 'https://www.amazon.com/Animal-Intelligence-Agents-Will-Shin-ebook/dp/B0HX5N95XX',
      },
    ],
    highlights: [],
  },
  {
    id: 'watching-them-humans',
    title: {
      en: 'Watching Them Humans in the AI Age',
      ko: '만화 "AI 시대 동물들의 세상관찰기"',
      ja: '漫画「AI時代の動物たちの世界観察記」',
    },
    headline: {
      en: 'The Animal Agents Have Been Deployed!',
      ko: '"요즘 인간들이 이상하다!"',
      ja: '「最近の人間はおかしい！」',
    },
    body: {
      en: 'Sent into the human world to observe people, the animal agents discover a suspicious object: the monitor. As the monitor, a metaphor for AI, makes its way into the animal world, strange changes begin to unsettle their once-peaceful lives. Familiar animals from fables and folktales, including the fox and the crane, the tortoise and the hare, and the black swan, come together to send a warning to the humans of our time.',
      ko: '인간을 관찰하기 위해 인간 세계로 파견된 동물 요원들은 수상한 물건 하나를 발견한다. 그것은 바로 ‘모니터’. AI를 은유하는 모니터가 동물 세계에 들어오면서, 평화롭던 그들의 세계에도 변화가 일어나기 시작한다. 우리에게 익숙했던 우화 속 동물들, 여우와 학, 토끼와 거북이, 블랙스완 등이 총출동해 지금 시대의 인간들에게 경고의 메시지를 보낸다.',
      ja: '人間を観察するために人間の世界へ派遣された動物エージェントたちは、怪しいものを一つ見つける。それは「モニター」。AIの比喩であるモニターが動物の世界に入ってくると、平和だった彼らの世界にも変化が起き始める。寓話でおなじみの動物たち、キツネとツル、ウサギとカメ、ブラックスワンなどが総出で、今の時代の人間たちに警告のメッセージを送る。',
    },
    covers: [
      {
        image: '/images/books/Comic1.svg',
        imageKo: '/images/books/watching-them-humans-cover.png',
        alt: 'Watching Them Humans in the AI Age',
        link: 'https://www.amazon.com/Watching-Them-Humans-Age-Intelligence-ebook/dp/B0GX555DH9/',
        linkKo: 'https://product.kyobobook.co.kr/detail/S000221379295',
      },
      {
        image: '/images/books/watching-them-humans-2-en.png',
        imageKo: '/images/books/watching-them-humans-2-ko.png',
        alt: 'Watching Them Humans in the AI Age 2',
        link: 'https://www.amazon.com/dp/B0HWPDWKP4',
        note: {
          en: 'Coming in December',
          ko: '12월 출간 예정',
          ja: '12月刊行予定',
        },
      },
    ],
    highlights: [
      {
        text: {
          en: 'Selected for the 2026 KOMACON Diversity Comics Production Program',
          ko: '2026 한국 만화진흥원 다양성만화 제작 선정작',
          ja: '2026年 韓国漫画振興院 多様性漫画制作選定作',
        },
      },
      {
        text: {
          en: 'Selected for Inclusion in the Indie Massachusetts Library Collection',
          ko: '미국 메사츄세츠 주립 공공도서관 큐레이션 선정작',
          ja: '米国マサチューセッツ州立公共図書館キュレーション選定作',
        },
        linkEn: 'https://library.biblioboard.com/content/3e084f4d-e7c2-4b40-9847-dabd28130c36',
      },
    ],
    quote: {
      en: 'A comic series that uses satire and humor to capture the anxiety, confusion, and hope animals face in a rapidly changing world.',
      ko: '빠르게 변하는 세상 속에서 인간 그리고 동물들이 마주하는 불안과 혼란, 그리고 희망을 풍자와 유머로 풀어낸 만화 시리즈.',
      ja: '急速に変わる世界の中で、人間そして動物たちが向き合う不安と混乱、そして希望を、風刺とユーモアで描いた漫画シリーズ。',
    },
    character: { image: '/images/home/red-fox.png', alt: 'Red Fox' },
  },
  {
    id: 'my-name-is-series',
    title: {
      en: 'My Name Is... Series',
      ko: '동물지능 "내 이름은..." 시리즈',
      ja: '動物知能「私の名前は...」シリーズ',
    },
    headline: {
      en: 'The Stories of the Animal Agents',
      ko: '비밀 동물 요원들의 사연',
      ja: '秘密の動物エージェントたちの物語',
    },
    body: {
      en: 'My Name Is Nacho and My Name Is Halo are character story books that introduce the animal agents. Within the vast world of the animal agents, rookie agents Nacho and Halo carry out their first missions and, one step at a time, discover the human world and what it means to be human. Each character book can be read as a standalone story, and together they connect into one larger story within the Animal Intelligence Universe.',
      ko: '"내 이름은 나초", "내 이름은 헤일로"는 개별 동물 요원들의 이야기를 소개하는 캐릭터 스토리 시리즈로 동물 요원들이 임무를 수행하며 인간 세상과 인간다움의 의미를 알아가는 과정을 그려낸다. 각 캐릭터 스토리는 하나의 독립된 이야기로 읽을 수 있으며, 동물지능 세계관 아래 하나의 더 큰 이야기로 연결된다.',
      ja: '「私の名前はナチョ」「私の名前はヘイロー」は、個々の動物エージェントの物語を紹介するキャラクターストーリーシリーズで、動物エージェントたちが任務を行いながら人間の世界と人間らしさの意味を知っていく過程を描く。各キャラクターストーリーは独立した物語として読むことができ、動物知能の世界観のもとで一つの大きな物語につながる。',
    },
    covers: [
      {
        image: '/images/books/MyNameIsNacho-en.jpg',
        imageKo: '/images/books/MyNameIsNacho-cover.jpg',
        alt: 'My Name Is Nacho',
        link: 'https://www.amazon.com/My-Name-Nacho-Observation-Intelligence-ebook/dp/B0HPRZ7M6K',
        linkKo: 'https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000013743240',
      },
      {
        image: '/images/books/MyNameIsHalo-cover.jpg',
        alt: 'My Name Is Halo',
        note: {
          en: 'Coming in December',
          ko: '12월 출간 예정',
          ja: '12月刊行予定',
        },
      },
    ],
    highlights: [
      {
        text: {
          en: '#1 in Brunch Comics & Webtoons for 10 consecutive weeks',
          ko: '브런치 만화웹툰 분야 10주 연속 1위',
          ja: 'Brunch 漫画・ウェブトゥーン部門 10週連続1位',
        },
      },
    ],
    quote: {
      en: 'A collection of short stories and comics revealing the hidden stories of animal agents such as Nacho, Halo, Python, Swan, and White Giraffe.',
      ko: '나초, 헤일로, 파이썬, 백조, 흰기린 등 동물 요원들의 숨겨진 사연을 만화와 스토리로 풀어낸 단편 모음집.',
      ja: 'ナチョ、ヘイロー、パイソン、白鳥、白キリンなど、動物エージェントたちの隠された物語を漫画とストーリーで描いた短編集。',
    },
    character: { image: '/images/home/nacho.png', alt: 'Nacho' },
  },
  {
    id: 'animal-intelligence-universe',
    title: {
      en: 'Animal Intelligence Universe',
      ko: '동물지능 세계관 소개책',
      ja: '動物知能 世界観紹介ブック',
    },
    headline: {
      en: 'The Forgotten History of Animal Civilization',
      ko: '숨겨진 동물 문명 그리고 그들의 역사',
      ja: '隠された動物文明、そして彼らの歴史',
    },
    body: {
      en: 'The Book of Forgotten Animals explores history through the eyes of the ancestors of today’s animal agents, including extinct species that once shaped the world. The Guidebook to the Animal Intelligence Universe introduces the seven animal civilizations, 50+ animal agents, and the roles they play in the AIU world.',
      ko: '"동물지능 역사편: 잊혀진 동물들의 책"은 오늘날 활약하는 동물 요원들의 조상에 해당하는 역사속 고대 동물들의 철학 그리고 그들과 인간들과의 인연을 다룬 책이다. "동물지능 세계관 가이드북"은 동물지능 스토리에 등장하는 7개의 동물 문명 그리고 50종이 넘는 동물 요원을 망라한 백과사전 도감으로, 동물지능 세계관 전체를 조망할 수 있도록 하였다.',
      ja: '「動物知能 歴史編：忘れられた動物たちの本」は、今日活躍する動物エージェントたちの祖先にあたる、歴史の中の古代動物たちの哲学、そして彼らと人間との縁を扱った本である。「動物知能 世界観ガイドブック」は、動物知能の物語に登場する7つの動物文明と50種を超える動物エージェントを網羅した百科事典図鑑で、動物知能の世界観全体を見渡せるようにした。',
    },
    covers: [
      {
        image: '/images/books/History-en.jpg',
        imageKo: '/images/books/history-cover.jpg',
        alt: 'Animal Intelligence History: The Book of Forgotten Animals',
        link: 'https://www.amazon.com/Animal-Intelligence-History-Forgotten-Animals-ebook/dp/B0HMMJ19CC/',
        linkKo: 'https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000012624282',
      },
      {
        image: '/images/books/Guide.svg',
        imageKo: '/images/books/guidebook-cover.jpg',
        alt: 'Guidebook to the Animal Intelligence Universe',
        link: 'https://www.amazon.com/Guidebook-Animal-Intelligence-Universe-Will-ebook/dp/B0GBQKZHD5',
        linkKo: 'https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000011954020',
      },
    ],
    highlights: [
      {
        text: {
          en: '“A rich and surprising alternative vision of the past.”',
          ko: '“과거에 대한 풍부하고 놀라운 또 하나의 시선”',
          ja: '「過去に対する豊かで驚くべき、もう一つのまなざし」',
        },
        source: { en: 'Kirkus Reviews, Get It badge', ko: '미국 Kirkus 리뷰 추천 도서', ja: '米国 Kirkus レビュー推薦図書' },
        link: 'https://www.kirkusreviews.com/book-reviews/will-shin/animal-intelligence-2/',
      },
      {
        text: {
          en: '“Animal Intelligence invites readers into a universe where whales negotiate, cats critique civilisation and extinct species finally tell their side of the story — and the result is a surprisingly elegant argument for seeing the planet anew.”',
          ko: '“이책을 통해 지구와 우리의 역사를 새롭게 바라보게 하는 놀랍도록 우아한 제안을 마주하게 된다.”',
          ja: '「この本を通して、地球と私たちの歴史を新たに見つめさせる、驚くほど優雅な提案に出会う。」',
        },
        source: { en: 'The European (UK)', ko: '영국 유로피언지 도서소개', ja: '英国ヨーロピアン誌 書評' },
        link: 'https://the-european.eu/story-54107/book-review-a-history-of-the-world-told-by-animals-and-it-changes-everything.html',
      },
    ],
    quote: {
      en: 'A history of the world told by animals, from the civilizations they built to the species we forgot.',
      ko: '동물들이 들려주는 세계의 역사 이야기. 동물들이 세운 그들만의 문명 이야기.',
      ja: '動物たちが語る世界の歴史の物語。動物たちが築いた、彼らだけの文明の物語。',
    },
    character: { image: '/images/home/white-giraffe.png', alt: 'White Giraffe' },
  },
]

export default function PublicationShowcase() {
  const { language } = useLanguage()
  const clickToBuy = language === 'ko' ? '구매하기' : language === 'ja' ? '購入する' : 'Click to buy'

  return (
    <div className="pub-showcase">
      {SHOWCASES.map((item) => (
        <section key={item.id} id={item.id} className="pub-section">
          <div className="container pub-container">
            <h2 className="pub-title">{item.title[language]}</h2>

            <div className={`pub-grid${item.highlights.length === 0 && !item.character ? ' pub-grid--no-aside' : ''}`}>
              <div className="pub-covers">
                {item.covers.map((cover) => {
                  const note = language === 'en' && cover.link ? undefined : cover.note?.[language]
                  const href = note
                    ? undefined
                    : language === 'ko' && cover.linkKo
                      ? cover.linkKo
                      : cover.link
                  const src = language === 'ko' && cover.imageKo ? cover.imageKo : cover.image
                  const coverBody = (
                    <>
                      <span className="pub-cover-frame">
                        <img src={src} alt={cover.alt} className="pub-cover-image" />
                      </span>
                      <span className={note ? 'pub-cover-note' : 'pub-cover-cta'}>
                        {note || clickToBuy}
                      </span>
                    </>
                  )
                  if (!href) {
                    return (
                      <div key={cover.image} className="pub-cover pub-cover--soon">
                        {coverBody}
                      </div>
                    )
                  }
                  return (
                    <a
                      key={cover.image}
                      className="pub-cover"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {coverBody}
                    </a>
                  )
                })}
              </div>

              <div className="pub-copy">
                <h3 className="pub-headline">{item.headline[language]}</h3>
                {item.body[language].split('\n\n').map((paragraph) => (
                  <p key={paragraph} className="pub-body">
                    {paragraph}
                  </p>
                ))}
              </div>

              {(item.highlights.length > 0 || item.character) && (
              <aside className="pub-aside">
                {item.highlights.length > 0 && (
                <ul className="pub-highlights">
                  {item.highlights.map((highlight, index) => {
                    const text = highlight.text[language]
                    if (!text) return null
                    const textHref = language === 'ko' ? undefined : highlight.linkEn
                    return (
                    <li key={index}>
                      {textHref ? (
                        <a
                          className="pub-highlight-text"
                          href={textHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {text}
                        </a>
                      ) : (
                        <span className="pub-highlight-text">{text}</span>
                      )}
                      {highlight.source &&
                        (highlight.link ? (
                          <a
                            className="pub-highlight-source"
                            href={highlight.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {highlight.source[language]}
                          </a>
                        ) : (
                          <span className="pub-highlight-source">{highlight.source[language]}</span>
                        ))}
                    </li>
                    )
                  })}
                </ul>
                )}
                {item.character && (
                <img
                  className={`pub-character${item.id === 'my-name-is-series' ? ' pub-character--dog' : ''}`}
                  src={item.character.image}
                  alt={item.character.alt}
                />
                )}
              </aside>
              )}
            </div>

            {item.quote && (
            <blockquote className="pub-quote">
              <p>{item.quote[language]}</p>
            </blockquote>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
