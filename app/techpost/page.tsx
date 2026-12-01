'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLanguage } from '@/contexts/LanguageContext'

const TOC_IDS = [
  'why-building-virtual-world',
  'what-working-on-now',
  'what-building-first',
  'where-do-we-use-ai',
  'level-ai',
  'character-ai',
  'building-ai-conversations',
  'emergent-quests',
  'workflow',
] as const

type TocId = (typeof TOC_IDS)[number]

const translations = {
  en: {
    tocLabel: 'Contents',
    toc: [
      { id: 'why-building-virtual-world', label: 'Why Build a Virtual World?', level: 1 },
      { id: 'what-working-on-now', label: 'What Are We Working on Now?', level: 1 },
      { id: 'what-building-first', label: 'What Are We Building First?', level: 1 },
      { id: 'where-do-we-use-ai', label: 'Where Do We Use AI?', level: 1 },
      { id: 'level-ai', label: 'Level AI — Letting the World Change', level: 2 },
      { id: 'character-ai', label: 'Character AI — Characters That Learn and Evaluate', level: 2 },
      {
        id: 'building-ai-conversations',
        label: 'Note: Building AI Conversations Directly into the Game',
        level: 2,
      },
      {
        id: 'emergent-quests',
        label: 'AI-Generated Quests and Emergent Learning',
        level: 2,
      },
      {
        id: 'workflow',
        label: 'Workflow — Reducing the Time It Takes to Build',
        level: 2,
      },
    ] as { id: TocId; label: string; level: 1 | 2 }[],
    why: {
      title: 'Why Build a Virtual World?',
      paragraphs: [
        'As AI advances, building virtual worlds filled with characters, environments, stories, and interactions will become dramatically easier. But just because we can create more worlds does not mean that every world deserves to exist. Virtual worlds still consume electricity, computing resources, hardware, and, perhaps most importantly, human attention.',
        'As the number of worlds we can create approaches abundance, choosing which worlds are worth building becomes even more important. Eventually, we will have to ask ourselves: “Why should we spend all these resources to create yet another virtual world?”',
        'With the Animal Intelligence Universe (AIU), we want to explore a different possibility: a virtual world that is not simply a place for entertainment or escape, but a place where people can learn, teach, experiment, and think about possible futures.',
      ],
    },
    working: {
      title: 'What Are We Working on Now?',
      paragraphs: [
        'We are currently exploring how to design systems that have educational meaning without sacrificing what makes a game fun.',
        'In games, a system is essentially a set of rules that determines how one state changes into another. When many such systems interact, they create the dynamics—and much of the fun—of a game. We are currently asking how some of the most fundamental game systems should work differently in AIU.',
      ],
      systems: [
        {
          label: 'Quest System',
          text: 'How can knowledge and learning become goals, challenges, and adventures?',
        },
        {
          label: 'Combat System',
          text: 'Many traditional games use combat to create competition, challenge, and reward. What should play that role in AIU?',
        },
        {
          label: 'Item System',
          text: 'How can knowledge and growth become meaningful items? And how might those items connect to UGC (User-Generated Content)?',
        },
      ],
      closing:
        'And there is one thing we consider just as important as learning: fun. We believe that being educational is never an excuse for making a boring game.',
    },
    first: {
      title: 'What Are We Building First?',
      paragraphs: [
        'Our long-term dream is to develop AIU into a large-scale virtual world and, eventually, to build an engine designed specifically for that world.',
        'But we are still at a very early stage. For now, we are focused on building a small prototype in which players talk with an Animal Agent, teach it, and help its knowledge and abilities grow.',
        'The immediate goal is to prove the core game loop:',
      ],
      loop: 'Learn → Teach the Agent → The Agent remembers and applies what it learned → New problems and quests emerge',
      closing: [
        'We plan to share the prototype and what we learn from developing it on this page.',
      ],
    },
    ai: {
      title: 'Where Do We Use AI?',
      level: {
        title: '1. Level AI — Letting the World Change',
        paragraphs: [
          'One area we consider particularly important is Level AI. We are exploring how AI can be connected to Level Design and Procedural Content Generation (PCG), allowing the world to change in response to the actions of players and Animal Agents.',
          'AIU game does have a clear long-term objective. Animal Agents must eventually save their world, and the world has a World Countdown Clock marking the time remaining before its end. But we do not want to predetermine every path that leads toward that goal.',
        ],
      },
      character: {
        title: '2. Character AI — Characters That Learn and Evaluate',
        paragraphs: [
          'In conventional games, AI is often used to determine how characters move, make decisions, and respond to the world around them. In our case, the emphasis is different. We use AI first and foremost to enable conversations with Animal Agents and to evaluate what players learn through those interactions.',
          'Our long-term goal is to embed an AI system designed specifically for learning directly into the game engine, rather than treating AI simply as an external feature. To explore this possibility, we are experimenting with open-source LLMs and testing different ways to integrate conversational and learning-oriented AI into the underlying game system.',
        ],
        note: {
          title: 'Note: Building AI Conversations Directly into the Game',
          paragraphsBefore: [
            'Until recently, building AI-powered conversations into a game typically meant relying on an external AI service:',
          ],
          flowOld: 'Game → External AI such as ChatGPT → Game',
          paragraphsMiddle: [
            'Recently, NVIDIA has introduced a set of tools and Unreal Engine plugins that make it easier to integrate AI-powered character conversations. The basic idea is quite simple:',
          ],
          flowNew: 'Game → NVIDIA ACE → AI runs locally on the player’s GPU → NPC responds',
          paragraphsAfter: [
            'Technically, the system brings together several components needed for AI characters, including automatic speech recognition (ASR), local language models, text-to-speech (TTS), function calling, agent APIs, and RAG-based knowledge retrieval. NVIDIA also provides Unreal Engine 5 integration through Blueprint and C++.',
          ],
          nvidiaLabel: 'For more technical details, see NVIDIA post:',
          nvidiaUrl:
            'https://developer.nvidia.com/blog/build-on-device-ai-companions-with-the-nvidia-ace-game-agent-sdk-and-unreal-engine-5-plugins/',
          githubLabel: 'GitHub:',
          githubUrl: 'https://github.com/NVIDIA/game-agent-sdk',
        },
      },
      emergent: {
        title: '3. AI-Generated Quests and Emergent Learning',
        paragraphs: [
          'We are especially interested in using AI to generate quests and intermediate goals. Rather than having every path predetermined by the game designer, we want to explore how AI can create new quests based on what Animal Agents have learned, what they still need to learn, and what is happening in the world around them.',
          'This raises a question that particularly interests us: What happens when different knowledge is learned and taught, different intermediate goals are pursued, and Animal Agents begin interacting with one another in ways we did not explicitly design?',
          'AIU could become an experimental space for studying this kind of emergent learning.',
        ],
      },
      workflow: {
        title: '4. Workflow — Reducing the Time It Takes to Build',
        intro:
          'We use Generative AI extensively to reduce repetitive and time-consuming parts of game production.',
        assets: {
          title: '3D Assets',
          paragraphs: [
            'When turning our original character designs into 3D assets, we plan to use AI-assisted tools for processes such as mesh generation and rigging—tasks that traditionally required substantial manual work in tools such as Blender.',
            'However, the original character artwork itself is drawn by us, not generated by AI. As we have emphasized throughout the project, we prefer to create the fundamental parts of the work—the stories, characters, and original artwork—by hand whenever possible. These are the things that determine the original creative direction of AIU.',
          ],
        },
        music: {
          title: 'Sound & Music',
          linkText: "AIU's music",
          afterLink:
            " is currently produced by DJ Dachshund, with our early experiments centered mainly around EDM. Over time, we plan to expand into pop and other genres, giving individual Agents music that reflects their personalities, stories, and place within the AIU world.",
        },
      },
    },
  },
  ko: {
    tocLabel: '목차',
    toc: [
      {
        id: 'why-building-virtual-world',
        label: '왜 또 하나의 새로운 가상세계를 만들려고 하는가',
        level: 1,
      },
      { id: 'what-working-on-now', label: '지금 우리팀은 무엇을 하고 있는가', level: 1 },
      { id: 'what-building-first', label: '당장 무엇을 할 것인가', level: 1 },
      { id: 'where-do-we-use-ai', label: 'AI는 어디에 활용되는가', level: 1 },
      { id: 'level-ai', label: 'Level AI — 세계가 스스로 변화하게 만들기', level: 2 },
      {
        id: 'character-ai',
        label: 'Character AI — 배우고 평가하는 캐릭터',
        level: 2,
      },
      {
        id: 'building-ai-conversations',
        label: '참고: Building AI Conversations Directly into the Game',
        level: 2,
      },
      {
        id: 'emergent-quests',
        label: 'AI-Generated Quests와 창발적 학습',
        level: 2,
      },
      {
        id: 'workflow',
        label: 'Workflow — 제작 시간을 줄이는 도구',
        level: 2,
      },
    ] as { id: TocId; label: string; level: 1 | 2 }[],
    why: {
      title: '왜 또 하나의 새로운 가상세계를 만들려고 하는가',
      paragraphs: [
        'AI의 발전으로 앞으로는 캐릭터와 환경, 이야기와 상호작용을 갖춘 가상세계를 만드는 일이 지금보다 훨씬 쉬워질 것이다. 그러나 만들기 쉬워진다고 해서 모든 세계가 존재할 가치가 생기는 것은 아니다. 가상세계 역시 전기와 연산 자원, 하드웨어, 그리고 사람들의 시간을 소비한다.',
        '수많은 세계를 만들 수 있는 시대가 올수록 선택은 오히려 중요해진다. 결국 우리는 언젠가 “왜 이렇게 많은 자원을 사용하면서 또 하나의 Virtual World를 만들어야 하는가?”라는 질문을 하게 될 것이다.',
        'Animal Intelligence Universe(AIU)는 가상세계를 단순한 오락이나 현실도피의 공간이 아니라, 배우고, 가르치고, 실험하며 미래를 생각해볼 수 있는 공간으로 만들고 싶다.',
      ],
    },
    working: {
      title: '지금 우리팀은 무엇을 하고 있는가',
      paragraphs: [
        "우리는 현재 '교육적인 의미를 담으면서도 게임으로서의 재미를 잃지 않는 시스템을 어떻게 설계할 것인가'를 고민하고 있다.",
        '게임에서 시스템은 어떤 상태가 다른 상태로 어떻게 변화하는지를 결정하는 규칙의 집합이다. 이러한 시스템들이 서로 맞물리면서 게임의 재미와 세계의 역동성이 만들어진다. 우리는 특히 다음과 같은 기본적인 게임 시스템을 AIU에서는 어떻게 구현해야 할지 논의하고 있다.',
      ],
      systems: [
        {
          label: '퀘스트 시스템(Quest System)',
          text: '지식과 학습을 어떻게 목표와 모험으로 바꿀 것인가.',
        },
        {
          label: '전투 시스템(Combat System)',
          text: '기존의 많은 게임이 전투를 통해 경쟁, 도전, 보상을 구현했다면 AIU에서는 무엇이 그 역할을 할 것인가.',
        },
        {
          label: '아이템 시스템(Item System)',
          text: '지식과 성장의 결과를 어떤 아이템으로 구현할 것인가. 그리고 이를 UGC(User-Generated Content)와 어떻게 연결할 것인가.',
        },
      ],
      closing:
        "그리고 우리가 학습만큼이나 중요하게 생각하는 것이 '재미'다. 교육적이라는 이유로 재미없는 게임이 되어서는 안 된다는 것이 우리의 믿음이다.",
    },
    first: {
      title: '당장 무엇을 할 것인가',
      paragraphs: [
        '장기적으로는 AIU를 대규모 가상세계로 발전시키고, 결국 그 세계에 맞게 설계된 엔진을 구축하는 것이 우리의 꿈이다.',
        '하지만 우리는 아직 아주 초기 단계에 있다. 지금은 동물 요원과 대화하고, 요원을 가르치면서 지식과 능력을 성장시키는 설정이 구현된 작은 프로토타입을 만드는 것에 집중하고 있다.',
      ],
      loop: '사람이 배우고 → 요원에게 가르치고 → 요원이 그것을 기억하고 활용하며 → 새로운 문제와 퀘스트가 열린다',
      closing: [
        '핵심 게임 루프를 증명하는 것이 목표다.',
        '프로토타입의 개발 과정과 결과는 이 페이지를 통해 공개할 예정이다.',
      ],
    },
    ai: {
      title: 'AI는 어디에 활용되는가',
      level: {
        title: '1. Level AI — 세계가 스스로 변화하게 만들기',
        paragraphs: [
          '우리가 특히 중요하게 생각하는 영역이 Level AI다. AI를 게임의 Level Design과 Procedural Content Generation(PCG)에 연결하여 플레이어와 동물요원의 행동에 따라 세계가 변화하도록 만드는 방법을 고민하고 있다.',
          "AIU 게임에는 분명한 장기 목표가 있다. 요원들은 제한된 시간 안에 세상을 구해야 하며, 세계에는 종말까지 남은 시간을 나타내는 '종말 시계'도 존재한다. 하지만 그 목표에 도달하는 과정까지 미리 정해놓고 싶지는 않다.",
        ],
      },
      character: {
        title: '2. Character AI — 배우고 평가하는 캐릭터',
        paragraphs: [
          '기존 게임에서 AI는 종종 캐릭터가 어떻게 움직이고, 판단하고, 주변 세계에 반응하는지를 결정하는 데 쓰인다. 우리의 경우 강조점은 다르다. AI는 무엇보다 Animal Agent와의 대화를 가능하게 하고, 그 상호작용을 통해 플레이어가 무엇을 배우는지 평가하는 데 쓰인다.',
          '장기적인 목표는 AI를 단순한 외부 기능이 아니라, 학습을 위해 특별히 설계된 AI 시스템을 게임 엔진 안에 직접 넣는 것이다. 이 가능성을 탐구하기 위해 우리는 오픈소스 LLM을 실험하고, 대화형·학습 지향 AI를 게임 시스템의 기반에 어떻게 통합할 수 있는지 다양한 방식을 시험하고 있다.',
        ],
        note: {
          title: '참고: Building AI Conversations Directly into the Game',
          paragraphsBefore: [
            '최근까지 게임에 AI 기반 대화를 넣으려면 보통 외부 AI 서비스에 의존해야 했다.',
          ],
          flowOld: 'Game → External AI such as ChatGPT → Game',
          paragraphsMiddle: [
            '최근 NVIDIA는 AI 기반 캐릭터 대화를 더 쉽게 통합할 수 있도록 도구와 Unreal Engine 플러그인 세트를 선보였다. 기본 아이디어는 꽤 단순하다.',
          ],
          flowNew: 'Game → NVIDIA ACE → AI runs locally on the player’s GPU → NPC responds',
          paragraphsAfter: [
            '기술적으로 이 시스템은 ASR(자동 음성 인식), 로컬 언어 모델, TTS(음성 합성), function calling, agent API, RAG 기반 지식 검색 등 AI 캐릭터에 필요한 여러 구성 요소를 한데 모은다. NVIDIA는 또한 Blueprint와 C++를 통해 Unreal Engine 5 연동을 제공한다.',
          ],
          nvidiaLabel: '더 자세한 기술 내용은 NVIDIA 포스트를 참고하세요:',
          nvidiaUrl:
            'https://developer.nvidia.com/blog/build-on-device-ai-companions-with-the-nvidia-ace-game-agent-sdk-and-unreal-engine-5-plugins/',
          githubLabel: 'GitHub:',
          githubUrl: 'https://github.com/NVIDIA/game-agent-sdk',
        },
      },
      emergent: {
        title: '3. AI-Generated Quests와 창발적 학습',
        paragraphs: [
          '우리는 특히 AI로 퀘스트와 중간 목표를 생성하는 데 관심이 있다. 모든 경로를 게임 디자이너가 미리 정해 두는 대신, Animal Agent가 무엇을 배웠는지, 아직 무엇을 배워야 하는지, 그리고 주변 세계에서 무슨 일이 일어나고 있는지에 따라 AI가 새로운 퀘스트를 만드는 방식을 탐구하고 싶다.',
          '여기서 우리가 특히 관심 갖는 질문이 생긴다. 서로 다른 지식이 배우고 가르쳐지고, 서로 다른 중간 목표가 추구되며, Animal Agent들이 우리가 명시적으로 설계하지 않은 방식으로 상호작용하기 시작하면 어떤 일이 일어나는가?',
          'AIU는 이런 종류의 창발적 학습을 연구하는 실험 공간이 될 수 있다.',
        ],
      },
      workflow: {
        title: '4. Workflow — 제작 시간을 줄이는 도구',
        intro:
          'Generative AI는 반복적이고 시간이 많이 드는 게임 제작 과정을 줄이는 데 적극적으로 활용한다.',
        assets: {
          title: '3D Assets',
          paragraphs: [
            '캐릭터 원화를 기반으로 3D 에셋을 만들 때 Mesh 생성, Rigging 등 과거에는 Blender에서 많은 시간이 필요했던 작업에 AI 기반 도구를 적극 활용할 예정이다.',
            '다만 캐릭터의 원화 자체는 AI가 아니라 우리가 손으로 직접 그린다. 계속 우리의 철학을 강조해왔듯이, 우리는 이야기와 캐릭터, 그림처럼 작품의 최초 방향을 결정하는 근원적인 창작은 가능한 한 사람이 직접 만드는 것을 선호한다.',
          ],
        },
        music: {
          title: '사운드와 음악',
          linkText: '동물지능의 음악',
          afterLink:
            '은 현재 DJ 닥스훈트가 담당하고 있으며 EDM을 중심으로 실험하고 있다. 앞으로는 Pop을 비롯한 다양한 장르로 확장하여 각 요원들의 성격과 이야기, 세계관을 음악으로 표현할 예정이다.',
        },
      },
    },
  },
} as const

export default function TechPostPage() {
  const { language } = useLanguage()
  const t = translations[language === 'ja' ? 'ko' : language]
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
      <section className="about-content-section about-prose-page techpost-page-section notes-page-section">
        <div className="container notes-layout">
          <aside className="notes-toc" aria-label={t.tocLabel}>
            <nav className="notes-toc-nav">
              <p className="notes-toc-label">{t.tocLabel}</p>
              <ul>
                {t.toc.map((item) => (
                  <li key={item.id} className={item.level === 2 ? 'notes-toc-sub' : undefined}>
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
            <article id="why-building-virtual-world" className="about-section notes-article-section">
              <h2>{t.why.title}</h2>
              {t.why.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </article>

            <article id="what-working-on-now" className="about-section notes-article-section">
              <h2>{t.working.title}</h2>
              {t.working.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <ul className="techpost-system-list">
                {t.working.systems.map((system) => (
                  <li key={system.label}>
                    <strong>{system.label}</strong> — {system.text}
                  </li>
                ))}
              </ul>
              <p>{t.working.closing}</p>
            </article>

            <article id="what-building-first" className="about-section notes-article-section">
              <h2>{t.first.title}</h2>
              {t.first.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="techpost-loop">{t.first.loop}</p>
              {t.first.closing.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </article>

            <article id="where-do-we-use-ai" className="about-section notes-article-section">
              <h2>{t.ai.title}</h2>

              <div id="level-ai" className="notes-subsection">
                <h3>{t.ai.level.title}</h3>
                {t.ai.level.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div id="character-ai" className="notes-subsection">
                <h3>{t.ai.character.title}</h3>
                {t.ai.character.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div id="building-ai-conversations" className="notes-subsection techpost-note">
                <h3>{t.ai.character.note.title}</h3>
                {t.ai.character.note.paragraphsBefore.map((paragraph, index) => (
                  <p key={`before-${index}`}>{paragraph}</p>
                ))}
                <p className="techpost-loop">{t.ai.character.note.flowOld}</p>
                {t.ai.character.note.paragraphsMiddle.map((paragraph, index) => (
                  <p key={`middle-${index}`}>{paragraph}</p>
                ))}
                <p className="techpost-loop">{t.ai.character.note.flowNew}</p>
                {t.ai.character.note.paragraphsAfter.map((paragraph, index) => (
                  <p key={`after-${index}`}>{paragraph}</p>
                ))}
                <p>
                  {t.ai.character.note.nvidiaLabel}{' '}
                  <a
                    href={t.ai.character.note.nvidiaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="techpost-inline-link"
                  >
                    {t.ai.character.note.nvidiaUrl}
                  </a>
                </p>
                <p>
                  {t.ai.character.note.githubLabel}{' '}
                  <a
                    href={t.ai.character.note.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="techpost-inline-link"
                  >
                    {t.ai.character.note.githubUrl}
                  </a>
                </p>
              </div>

              <div id="emergent-quests" className="notes-subsection">
                <h3>{t.ai.emergent.title}</h3>
                {t.ai.emergent.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div id="workflow" className="notes-subsection">
                <h3>{t.ai.workflow.title}</h3>
                <p>{t.ai.workflow.intro}</p>

                <div className="techpost-topic">
                  <h4>{t.ai.workflow.assets.title}</h4>
                  {t.ai.workflow.assets.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                <div className="techpost-topic">
                  <h4>{t.ai.workflow.music.title}</h4>
                  <p>
                    <Link href="/music" className="techpost-inline-link">
                      {t.ai.workflow.music.linkText}
                    </Link>
                    {t.ai.workflow.music.afterLink}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
