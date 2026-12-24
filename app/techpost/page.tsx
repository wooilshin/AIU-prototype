'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLanguage } from '@/contexts/LanguageContext'
import type { Language } from '@/lib/language'

type Block =
  | { type: 'p'; text: string }
  | { type: 'systems'; items: { label: string; text: string }[] }
  | { type: 'lead'; text: string }
  | { type: 'loop'; text: string }
  | { type: 'topic'; title: string; blocks: Block[] }
  | { type: 'musicLink'; linkText: string; text: string }

type Section = {
  id: string
  title: string
  subtitle?: string
  number?: number
  blocks: Block[]
  children?: Section[]
}

type Copy = {
  tocLabel: string
  sections: Section[]
}

type JournalEntry = {
  id: string
  title: string
  intro: string
  parts: { title: string; items: string[]; note?: string }[]
}

const researchJournal: { label: string; entries: JournalEntry[] } = {
  label: 'Research Journal',
  entries: [
    {
      id: 'research-roadmap',
      title: 'Research Roadmap',
      intro: "I'd like to share a glimpse of our research roadmap.",
      parts: [
        {
          title: 'Short Term: Knowledge-Driven Educational Games',
          items: [
            'Cost efficiency: Reduce the cost of conversational knowledge assessment through small language models, model optimization, and batch processing.',
            'Engagement: Turn knowledge acquisition itself into enjoyable gameplay.',
          ],
        },
        {
          title: 'Medium Term: Knowledge and the Evolution of Civilization',
          items: [
            'How does knowledge accumulation and diffusion drive innovation?',
            'How does individual knowledge translate into collective productive capacity?',
          ],
          note: 'Key research areas include agent-based modeling and world models.',
        },
        {
          title: 'Long Term: Steering Civilization through Education',
          items: [
            'What should we teach?',
            'What knowledge should be shared, and with whom?',
          ],
        },
      ],
    },
  ],
}

const en: Copy = {
  tocLabel: 'Contents',
  sections: [
    {
      id: 'why-building-virtual-world',
      title: 'Why Build Another Virtual World? What Do We Ultimately Want to Build?',
      blocks: [
        {
          type: 'p',
          text: 'As AI advances, building virtual worlds filled with characters, environments, stories, and interactions will become dramatically easier. But just because we can create more worlds does not mean that every world deserves to exist.',
        },
        {
          type: 'p',
          text: 'As the number of worlds we can create approaches abundance, choosing which worlds are worth building becomes even more important. Eventually, we will have to ask ourselves: “Why should we spend all these resources to create yet another virtual world?”',
        },
        {
          type: 'p',
          text: 'With the Animal Intelligence Universe (AIU), we want to explore a different possibility: a virtual world that is not simply a place for entertainment or escape, but a place where people can learn, teach, experiment, and think about possible futures.',
        },
        {
          type: 'p',
          text: 'We want to explore how a virtual world can develop through the acquisition, application, and exchange of knowledge.',
        },
      ],
    },
    {
      id: 'what-building-first',
      title: 'What Are We Building First?',
      subtitle: 'Our first loop',
      blocks: [
        {
          type: 'p',
          text: 'Our long-term dream is to develop AIU into a large-scale virtual world and, eventually, to build an engine designed specifically for that world.',
        },
        {
          type: 'p',
          text: 'But we are still at a very early stage. For now, we are focused on building a small prototype in which players talk with Animal Agents, teach them, and help their knowledge and abilities grow.',
        },
        {
          type: 'loop',
          text: 'Learn → Teach the Agent → Assess Understanding → Visualize Knowledge → Apply Knowledge → Invent Items → Discover New Problems',
        },
        {
          type: 'p',
          text: 'But this is only the beginning. We also want to explore what an Agent can do with the knowledge it has acquired. For example, if an Animal Agent learns about force, torque, and the principles of a lever, could it use that knowledge to design a new tool? Could different combinations of knowledge and materials lead to different inventions?',
        },
        {
          type: 'p',
          text: 'Rather than simply unlocking predetermined items as characters reach higher levels, we want to explore a system in which knowledge itself determines what an Agent can design and produce within the rules of the virtual world.',
        },
      ],
    },
    {
      id: 'from-learning-to-civilization',
      title: 'Where Are We Heading?',
      subtitle: 'From Individual Learning to Civilization',
      blocks: [
        {
          type: 'p',
          text: 'What happens when we extend this simple game loop beyond a single Animal Agent?',
        },
        {
          type: 'p',
          text: 'Imagine a world in which thousands of Animal Agents acquire different kinds of knowledge. Some become better at mathematics, some at engineering, some at agriculture, and others at understanding the natural world.',
        },
        {
          type: 'p',
          text: 'As they interact, they may begin to exchange knowledge, work together, specialize in different activities, and produce things that none of them could have created alone.',
        },
        {
          type: 'p',
          text: 'Different communities may develop different technologies, economic systems, and ways of organizing themselves, depending on the knowledge they possess and the environments in which they live.',
        },
        {
          type: 'p',
          text: 'This is where our interests in knowledge graphs, multi-agent systems, and artificial intelligence come together.',
        },
      ],
    },
    {
      id: 'what-working-on-now',
      title: 'What Are Our Research Areas?',
      blocks: [
        {
          type: 'p',
          text: 'In developing the Animal Intelligence Universe (AIU) game, we are exploring three major areas in which AI can play a role.',
        },
        {
          type: 'p',
          text: 'The first is how AI can help us build the game. The second is how AI can help us build a world that evolves through the actions of its inhabitants. The third, and perhaps the most important area of our research, is how AI can help us understand what we know, what we have learned, and what we still need to learn.',
        },
      ],
      children: [
        {
          id: 'ai-assisted-development',
          number: 1,
          title: 'AI-Assisted Game Development',
          blocks: [
            { type: 'lead', text: 'How can a small team build a large world?' },
            {
              type: 'p',
              text: 'AIU is an ambitious project for a small creative team like ours.',
            },
            {
              type: 'p',
              text: 'We are therefore exploring how generative AI and automation can reduce the time and resources required to develop a game, from programming and asset production to testing and debugging.',
            },
            {
              type: 'topic',
              title: 'Programming and Development',
              blocks: [
                {
                  type: 'p',
                  text: 'We are experimenting with AI coding agents and the Model Context Protocol (MCP) to connect AI with game engines and other development tools, automate repetitive tasks, and shorten the time between an idea and a playable prototype.',
                },
              ],
            },
            {
              type: 'topic',
              title: '3D Assets',
              blocks: [
                {
                  type: 'p',
                  text: 'When turning our original character designs into 3D assets, we plan to use AI-assisted tools for processes such as mesh generation, rigging, and animation, which traditionally required substantial manual work in tools such as Blender.',
                },
              ],
            },
            {
              type: 'topic',
              title: 'Sound & Music',
              blocks: [
                {
                  type: 'musicLink',
                  linkText: "AIU's music",
                  text: ' is currently produced by DJ Dachshund, with our early experiments centered mainly around EDM.',
                },
                {
                  type: 'p',
                  text: 'Over time, we plan to expand into pop and other genres, giving individual Animal Agents music that reflects their personalities, stories, and place within the AIU world.',
                },
              ],
            },
            {
              type: 'topic',
              title: 'Automated Playtesting and Quality Assurance',
              blocks: [
                {
                  type: 'p',
                  text: 'Another area we are particularly interested in is automated playtesting.',
                },
                {
                  type: 'p',
                  text: 'Can an Animal Agent complete its training? Can a player acquire an item without having learned the knowledge required to create it? Can a particular combination of technologies disrupt the entire economy of an animal civilization?',
                },
                {
                  type: 'p',
                  text: 'We are exploring how AI agents and simulations can help us identify these problems throughout the development process.',
                },
              ],
            },
          ],
        },
        {
          id: 'in-game-ai',
          number: 2,
          title: 'In-Game AI Systems',
          blocks: [
            {
              type: 'lead',
              text: 'What happens when we let the world evolve on its own?',
            },
            {
              type: 'p',
              text: 'The AIU game does have a clear long-term objective. Animal Agents must eventually save their world, and a World Countdown Clock marks the time remaining before its end.',
            },
            {
              type: 'p',
              text: 'But we do not want to predetermine every path that leads toward that goal.',
            },
            {
              type: 'p',
              text: 'We want to see what happens when Animal Agents acquire different knowledge, make different decisions, develop different technologies, and interact with one another.',
            },
            {
              type: 'topic',
              title: 'Character AI',
              blocks: [
                {
                  type: 'p',
                  text: 'We are exploring how language models, persistent memory, and decision-making systems can enable Animal Agents to engage in conversations, remember past experiences, develop relationships, and make decisions based on their individual circumstances.',
                },
                {
                  type: 'p',
                  text: 'Even two Animal Agents of the same species may eventually become very different from one another depending on what they have learned, whom they have met, and what they have experienced.',
                },
              ],
            },
            {
              type: 'topic',
              title: 'Level AI and Procedural Content Generation',
              blocks: [
                {
                  type: 'p',
                  text: 'We are particularly interested in connecting AI with Level Design and Procedural Content Generation (PCG).',
                },
                {
                  type: 'p',
                  text: "We want the environments, challenges, and opportunities encountered by players to evolve alongside the knowledge, technologies, and decisions of the world's inhabitants.",
                },
              ],
            },
            {
              type: 'topic',
              title: 'Simulating Animal Civilizations',
              blocks: [
                {
                  type: 'p',
                  text: 'What happens when thousands of Animal Agents begin learning from one another, exchanging resources, competing, cooperating, and developing technologies?',
                },
                {
                  type: 'p',
                  text: 'To explore these questions, we are interested in Agent-Based Modeling (ABM), Multi-Agent Reinforcement Learning (MARL), and recent developments in World Models.',
                },
              ],
            },
          ],
        },
        {
          id: 'learning-assessment-personalization',
          number: 3,
          title: 'AI-Driven Learning, Assessment, and Personalization',
          blocks: [
            {
              type: 'topic',
              title: 'Mapping Human Knowledge',
              blocks: [
                { type: 'p', text: 'Human knowledge is deeply interconnected.' },
                {
                  type: 'p',
                  text: 'Understanding calculus requires familiarity with earlier mathematical concepts. Building a bridge requires knowledge of geometry, mechanics, and materials. Developing a civilization requires the interaction of countless disciplines.',
                },
                {
                  type: 'p',
                  text: 'We are exploring how knowledge graphs can represent these relationships and how they can be connected to the learning histories of individual players and Animal Agents.',
                },
                {
                  type: 'p',
                  text: 'Our long-term goal is to develop a continually expanding knowledge graph covering different fields of human knowledge, including mathematics, natural sciences, engineering, computer science, economics, history, and philosophy.',
                },
                {
                  type: 'p',
                  text: 'We are also interested in how graph-based learning methods, including Geometric Deep Learning, could help us analyze learning patterns and relationships between concepts.',
                },
                {
                  type: 'p',
                  text: 'Within AIU, we want players to be able to visualize what they have learned, how different concepts are connected, what they are capable of creating with their knowledge, and what they still need to learn.',
                },
              ],
            },
            {
              type: 'topic',
              title: 'Learning Assessment and Personalization',
              blocks: [
                {
                  type: 'p',
                  text: 'Two players may arrive at the same answer with very different levels of understanding. One may have memorized a formula, while the other may understand how and why it works.',
                },
                { type: 'lead', text: 'How can AI distinguish between the two?' },
                {
                  type: 'p',
                  text: "We are exploring how conversations, explanations, follow-up questions, and practical problem-solving can be used to evaluate a player's understanding.",
                },
                {
                  type: 'p',
                  text: 'We are particularly interested in combining AI-based assessment, knowledge tracing, knowledge graphs, and adaptive learning systems to provide personalized feedback and learning experiences.',
                },
              ],
            },
            {
              type: 'p',
              text: 'After all, one of the reasons we started Animal Intelligence was to explore what future generations should learn in the age of AI and how they might learn it.',
            },
            {
              type: 'p',
              text: 'And we have always been curious about one particular possibility.',
            },
            {
              type: 'lead',
              text: 'What if one of the best ways for humans to learn was to teach animal agents?',
            },
          ],
        },
      ],
    },
  ],
}

const ko: Copy = {
  tocLabel: '목차',
  sections: [
    {
      id: 'why-building-virtual-world',
      title: '왜 또 하나의 가상세계를 만드는가? 우리가 궁극적으로 만들고 싶은 것은 무엇인가?',
      blocks: [
        {
          type: 'p',
          text: 'AI가 발전하면서 캐릭터, 환경, 이야기, 상호작용으로 가득한 가상세계를 만드는 일은 훨씬 쉬워질 것이다. 하지만 더 많은 세계를 만들 수 있다고 해서 모든 세계가 존재할 가치가 있는 것은 아니다.',
        },
        {
          type: 'p',
          text: '만들 수 있는 세계의 수가 넘쳐나게 될수록, 어떤 세계를 만들 가치가 있는지 선택하는 일은 더욱 중요해진다. 결국 우리는 스스로에게 물어야 할 것이다. “왜 이 모든 자원을 들여 또 하나의 가상세계를 만들어야 하는가?”',
        },
        {
          type: 'p',
          text: '우리는 애니멀 인텔리전스 유니버스(AIU)를 통해 다른 가능성을 탐구하고 싶다. 단순히 즐기거나 현실에서 도피하는 공간이 아니라, 사람들이 배우고, 가르치고, 실험하고, 가능한 미래를 함께 생각할 수 있는 가상세계다.',
        },
        {
          type: 'p',
          text: '우리는 지식의 습득과 활용, 교환을 통해 가상세계가 어떻게 발전할 수 있는지 탐구하고 싶다.',
        },
      ],
    },
    {
      id: 'what-building-first',
      title: '우리는 무엇을 가장 먼저 만들고 있는가?',
      subtitle: '우리의 첫 번째 루프',
      blocks: [
        {
          type: 'p',
          text: '우리의 장기적인 꿈은 AIU를 대규모 가상세계로 발전시키고, 궁극적으로는 그 세계만을 위한 엔진을 만드는 것이다.',
        },
        {
          type: 'p',
          text: '하지만 아직은 매우 초기 단계다. 지금은 플레이어가 애니멀 에이전트와 대화하고, 그들을 가르치며, 지식과 능력이 성장하도록 돕는 작은 프로토타입을 만드는 데 집중하고 있다.',
        },
        {
          type: 'loop',
          text: '배우기 → 에이전트 가르치기 → 이해도 평가 → 지식 시각화 → 지식 활용 → 아이템 발명 → 새로운 문제 발견',
        },
        {
          type: 'p',
          text: '하지만 이것은 시작일 뿐이다. 우리는 에이전트가 습득한 지식으로 무엇을 할 수 있는지도 탐구하고 싶다. 예를 들어 애니멀 에이전트가 힘, 토크, 지렛대의 원리를 배웠다면, 그 지식으로 새로운 도구를 설계할 수 있을까? 지식과 재료의 조합에 따라 서로 다른 발명이 나올 수 있을까?',
        },
        {
          type: 'p',
          text: '캐릭터의 레벨이 오를 때마다 정해진 아이템을 해금하는 방식이 아니라, 지식 그 자체가 가상세계의 규칙 안에서 에이전트가 무엇을 설계하고 만들 수 있는지를 결정하는 시스템을 탐구하고 싶다.',
        },
      ],
    },
    {
      id: 'from-learning-to-civilization',
      title: '우리는 어디로 가고 있는가?',
      subtitle: '개인의 학습에서 문명으로',
      blocks: [
        {
          type: 'p',
          text: '이 단순한 게임 루프를 하나의 애니멀 에이전트를 넘어 확장하면 어떻게 될까?',
        },
        {
          type: 'p',
          text: '수천 명의 애니멀 에이전트가 서로 다른 지식을 습득하는 세계를 상상해 보자. 어떤 에이전트는 수학에, 어떤 에이전트는 공학에, 또 어떤 에이전트는 농업이나 자연 세계를 이해하는 데 더 뛰어나게 될 것이다.',
        },
        {
          type: 'p',
          text: '이들이 서로 상호작용하며 지식을 교환하고, 협력하고, 각자 다른 일에 전문화되면서, 혼자서는 만들 수 없던 것들을 만들어 낼 수도 있다.',
        },
        {
          type: 'p',
          text: '공동체마다 가진 지식과 살아가는 환경에 따라 서로 다른 기술, 경제 체제, 사회 조직 방식을 발전시킬 수도 있다.',
        },
        {
          type: 'p',
          text: '바로 이곳에서 지식 그래프, 멀티 에이전트 시스템, 인공지능에 대한 우리의 관심이 하나로 만난다.',
        },
      ],
    },
    {
      id: 'what-working-on-now',
      title: '우리의 연구 분야는 무엇인가?',
      blocks: [
        {
          type: 'p',
          text: '애니멀 인텔리전스 유니버스(AIU) 게임을 개발하면서, 우리는 AI가 역할을 할 수 있는 세 가지 주요 분야를 탐구하고 있다.',
        },
        {
          type: 'p',
          text: '첫째는 AI가 게임을 만드는 데 어떻게 도움이 될 수 있는가이다. 둘째는 AI가 그 세계의 구성원들의 행동을 통해 진화하는 세계를 만드는 데 어떻게 도움이 될 수 있는가이다. 셋째이자 어쩌면 우리 연구에서 가장 중요한 분야는, AI가 우리가 무엇을 알고, 무엇을 배웠으며, 앞으로 무엇을 더 배워야 하는지 이해하는 데 어떻게 도움이 될 수 있는가이다.',
        },
      ],
      children: [
        {
          id: 'ai-assisted-development',
          number: 1,
          title: 'AI 기반 게임 개발',
          blocks: [
            { type: 'lead', text: '작은 팀이 어떻게 큰 세계를 만들 수 있을까?' },
            {
              type: 'p',
              text: 'AIU는 우리처럼 작은 창작 팀에게는 야심 찬 프로젝트다.',
            },
            {
              type: 'p',
              text: '그래서 우리는 프로그래밍과 에셋 제작부터 테스트와 디버깅에 이르기까지, 생성형 AI와 자동화가 게임 개발에 필요한 시간과 자원을 어떻게 줄일 수 있는지 탐구하고 있다.',
            },
            {
              type: 'topic',
              title: '프로그래밍과 개발',
              blocks: [
                {
                  type: 'p',
                  text: '우리는 AI 코딩 에이전트와 모델 컨텍스트 프로토콜(MCP)을 활용해 AI를 게임 엔진 및 기타 개발 도구와 연결하고, 반복 작업을 자동화하며, 아이디어에서 플레이 가능한 프로토타입까지 걸리는 시간을 단축하는 실험을 하고 있다.',
                },
              ],
            },
            {
              type: 'topic',
              title: '3D 에셋',
              blocks: [
                {
                  type: 'p',
                  text: '우리가 직접 디자인한 캐릭터를 3D 에셋으로 만들 때, 기존에는 블렌더(Blender) 같은 도구에서 상당한 수작업이 필요했던 메시 생성, 리깅, 애니메이션 같은 과정에 AI 보조 도구를 활용할 계획이다.',
                },
              ],
            },
            {
              type: 'topic',
              title: '사운드와 음악',
              blocks: [
                {
                  type: 'musicLink',
                  linkText: 'AIU의 음악',
                  text: '은 현재 DJ Dachshund가 제작하고 있으며, 초기 실험은 주로 EDM을 중심으로 이루어지고 있다.',
                },
                {
                  type: 'p',
                  text: '시간이 지나면서 팝과 다른 장르로도 확장해, 각 애니멀 에이전트에게 그들의 성격과 이야기, AIU 세계 속 위치를 반영하는 음악을 선사할 계획이다.',
                },
              ],
            },
            {
              type: 'topic',
              title: '자동화된 플레이테스트와 품질 보증',
              blocks: [
                {
                  type: 'p',
                  text: '우리가 특히 관심을 두고 있는 또 다른 분야는 자동화된 플레이테스트다.',
                },
                {
                  type: 'p',
                  text: '애니멀 에이전트는 훈련을 끝까지 마칠 수 있을까? 플레이어가 아이템을 만드는 데 필요한 지식을 배우지 않고도 그 아이템을 얻을 수 있을까? 특정 기술의 조합이 애니멀 문명의 경제 전체를 무너뜨릴 수 있을까?',
                },
                {
                  type: 'p',
                  text: '우리는 AI 에이전트와 시뮬레이션이 개발 전 과정에서 이런 문제를 찾아내는 데 어떻게 도움이 될 수 있는지 탐구하고 있다.',
                },
              ],
            },
          ],
        },
        {
          id: 'in-game-ai',
          number: 2,
          title: '게임 속 AI 시스템',
          blocks: [
            {
              type: 'lead',
              text: '세계가 스스로 진화하도록 내버려 두면 무슨 일이 일어날까?',
            },
            {
              type: 'p',
              text: 'AIU 게임에는 분명한 장기 목표가 있다. 애니멀 에이전트들은 결국 자신들의 세계를 구해야 하며, 월드 카운트다운 시계(World Countdown Clock)가 세계의 종말까지 남은 시간을 알려 준다.',
            },
            {
              type: 'p',
              text: '하지만 우리는 그 목표에 이르는 모든 길을 미리 정해 두고 싶지 않다.',
            },
            {
              type: 'p',
              text: '애니멀 에이전트들이 서로 다른 지식을 습득하고, 서로 다른 결정을 내리고, 서로 다른 기술을 발전시키고, 서로 상호작용할 때 무슨 일이 일어나는지 지켜보고 싶다.',
            },
            {
              type: 'topic',
              title: '캐릭터 AI',
              blocks: [
                {
                  type: 'p',
                  text: '우리는 언어 모델, 지속적인 기억, 의사결정 시스템을 통해 애니멀 에이전트가 대화를 나누고, 과거의 경험을 기억하고, 관계를 맺고, 각자의 상황에 따라 결정을 내릴 수 있도록 하는 방법을 탐구하고 있다.',
                },
                {
                  type: 'p',
                  text: '같은 종의 애니멀 에이전트 둘이라도, 무엇을 배웠고 누구를 만났으며 어떤 경험을 했는지에 따라 결국 서로 매우 다른 존재가 될 수 있다.',
                },
              ],
            },
            {
              type: 'topic',
              title: '레벨 AI와 절차적 콘텐츠 생성',
              blocks: [
                {
                  type: 'p',
                  text: '우리는 특히 AI를 레벨 디자인 및 절차적 콘텐츠 생성(PCG)과 연결하는 데 관심이 있다.',
                },
                {
                  type: 'p',
                  text: '플레이어가 만나는 환경과 도전, 기회가 세계 구성원들의 지식과 기술, 결정과 함께 진화하기를 바란다.',
                },
              ],
            },
            {
              type: 'topic',
              title: '애니멀 문명 시뮬레이션',
              blocks: [
                {
                  type: 'p',
                  text: '수천 명의 애니멀 에이전트가 서로에게서 배우고, 자원을 교환하고, 경쟁하고, 협력하고, 기술을 발전시키기 시작하면 어떤 일이 일어날까?',
                },
                {
                  type: 'p',
                  text: '이런 질문을 탐구하기 위해 우리는 에이전트 기반 모델링(ABM), 멀티 에이전트 강화학습(MARL), 그리고 월드 모델(World Models)의 최근 발전에 관심을 두고 있다.',
                },
              ],
            },
          ],
        },
        {
          id: 'learning-assessment-personalization',
          number: 3,
          title: 'AI 기반 학습, 평가, 개인화',
          blocks: [
            {
              type: 'topic',
              title: '인간 지식 지도화하기',
              blocks: [
                { type: 'p', text: '인간의 지식은 깊이 서로 연결되어 있다.' },
                {
                  type: 'p',
                  text: '미적분을 이해하려면 앞선 수학 개념에 익숙해야 한다. 다리를 놓으려면 기하학, 역학, 재료에 대한 지식이 필요하다. 문명을 일구려면 수많은 학문이 서로 맞물려야 한다.',
                },
                {
                  type: 'p',
                  text: '우리는 지식 그래프가 이런 관계를 어떻게 표현할 수 있는지, 그리고 이를 개별 플레이어와 애니멀 에이전트의 학습 이력과 어떻게 연결할 수 있는지 탐구하고 있다.',
                },
                {
                  type: 'p',
                  text: '우리의 장기 목표는 수학, 자연과학, 공학, 컴퓨터 과학, 경제학, 역사, 철학을 비롯한 인간 지식의 여러 분야를 아우르는, 계속 확장되는 지식 그래프를 만드는 것이다.',
                },
                {
                  type: 'p',
                  text: '또한 기하학적 딥러닝(Geometric Deep Learning)을 포함한 그래프 기반 학습 방법이 학습 패턴과 개념 간의 관계를 분석하는 데 어떻게 도움이 될 수 있는지에도 관심이 있다.',
                },
                {
                  type: 'p',
                  text: 'AIU 안에서 플레이어가 자신이 무엇을 배웠는지, 서로 다른 개념이 어떻게 연결되어 있는지, 자신의 지식으로 무엇을 만들 수 있는지, 그리고 아직 무엇을 더 배워야 하는지를 시각화해서 볼 수 있기를 바란다.',
                },
              ],
            },
            {
              type: 'topic',
              title: '학습 평가와 개인화',
              blocks: [
                {
                  type: 'p',
                  text: '두 플레이어가 같은 답에 도달하더라도 이해의 깊이는 매우 다를 수 있다. 한 명은 공식을 외웠을 뿐이고, 다른 한 명은 그 공식이 어떻게, 왜 성립하는지 이해하고 있을 수 있다.',
                },
                { type: 'lead', text: 'AI는 이 둘을 어떻게 구별할 수 있을까?' },
                {
                  type: 'p',
                  text: '우리는 대화, 설명, 후속 질문, 실제 문제 해결을 통해 플레이어의 이해도를 평가하는 방법을 탐구하고 있다.',
                },
                {
                  type: 'p',
                  text: '특히 AI 기반 평가, 지식 추적(knowledge tracing), 지식 그래프, 적응형 학습 시스템을 결합해 개인에게 맞춘 피드백과 학습 경험을 제공하는 데 관심이 있다.',
                },
              ],
            },
            {
              type: 'p',
              text: '결국 우리가 애니멀 인텔리전스를 시작한 이유 중 하나는, AI 시대에 미래 세대가 무엇을 배워야 하는지, 그리고 어떻게 배울 수 있는지 탐구하기 위해서였다.',
            },
            {
              type: 'p',
              text: '그리고 우리는 늘 한 가지 가능성이 궁금했다.',
            },
            {
              type: 'lead',
              text: '인간이 배우는 가장 좋은 방법 중 하나가 동물 에이전트를 가르치는 것이라면 어떨까?',
            },
          ],
        },
      ],
    },
  ],
}

const ja: Copy = {
  tocLabel: '目次',
  sections: [
    {
      id: 'why-building-virtual-world',
      title: 'なぜもうひとつの仮想世界をつくるのか? 私たちが最終的につくりたいものとは?',
      blocks: [
        {
          type: 'p',
          text: 'AIが進歩するにつれ、キャラクター、環境、物語、インタラクションに満ちた仮想世界をつくることは、飛躍的に容易になるだろう。しかし、より多くの世界をつくれるからといって、すべての世界が存在する価値を持つわけではない。',
        },
        {
          type: 'p',
          text: 'つくれる世界の数があふれるほどになれば、どの世界をつくる価値があるのかを選ぶことは、いっそう重要になる。いずれ私たちは、自分自身に問わなければならない。「なぜこれほどの資源を費やして、もうひとつの仮想世界をつくる必要があるのか?」と。',
        },
        {
          type: 'p',
          text: '私たちはアニマル・インテリジェンス・ユニバース(AIU)を通じて、別の可能性を探りたい。それは、単なる娯楽や現実逃避の場ではなく、人々が学び、教え、実験し、ありうる未来について考えることのできる仮想世界である。',
        },
        {
          type: 'p',
          text: '知識の獲得、活用、交換を通じて、仮想世界がどのように発展しうるのかを探究したい。',
        },
      ],
    },
    {
      id: 'what-building-first',
      title: '私たちが最初につくっているものは?',
      subtitle: '最初のループ',
      blocks: [
        {
          type: 'p',
          text: '私たちの長期的な夢は、AIUを大規模な仮想世界へと発展させ、最終的にはその世界のために設計された専用エンジンをつくることだ。',
        },
        {
          type: 'p',
          text: 'しかし、まだ非常に初期の段階にある。今は、プレイヤーがアニマル・エージェントと会話し、彼らに教え、知識と能力の成長を助ける、小さなプロトタイプの開発に集中している。',
        },
        {
          type: 'loop',
          text: '学ぶ → エージェントに教える → 理解度を評価 → 知識を可視化 → 知識を活用 → アイテムを発明 → 新たな問題を発見',
        },
        {
          type: 'p',
          text: 'しかし、これはまだ始まりにすぎない。エージェントが獲得した知識で何ができるのかも探りたい。たとえば、アニマル・エージェントが力、トルク、てこの原理を学んだなら、その知識を使って新しい道具を設計できるだろうか。知識と素材の組み合わせによって、異なる発明が生まれるだろうか。',
        },
        {
          type: 'p',
          text: 'キャラクターのレベルが上がるたびに、あらかじめ決められたアイテムが解放されるのではなく、仮想世界のルールの中で、知識そのものがエージェントの設計し、生み出せるものを決める。そんな仕組みを探りたい。',
        },
      ],
    },
    {
      id: 'from-learning-to-civilization',
      title: '私たちはどこへ向かうのか?',
      subtitle: '個人の学びから文明へ',
      blocks: [
        {
          type: 'p',
          text: 'このシンプルなゲームループを、1体のアニマル・エージェントを超えて広げたら、何が起こるだろうか。',
        },
        {
          type: 'p',
          text: '何千ものアニマル・エージェントが、それぞれ異なる知識を獲得していく世界を想像してみてほしい。数学が得意になるエージェントもいれば、工学、農業、自然界の理解に長けていくエージェントもいるだろう。',
        },
        {
          type: 'p',
          text: '互いに関わり合う中で、知識を交換し、協力し、異なる活動に特化し、誰ひとり単独ではつくれなかったものを生み出すようになるかもしれない。',
        },
        {
          type: 'p',
          text: '共同体ごとに、持っている知識や暮らす環境に応じて、異なる技術、経済システム、社会の組織の仕方が発展していくかもしれない。',
        },
        {
          type: 'p',
          text: 'ここで、ナレッジグラフ、マルチエージェントシステム、人工知能という私たちの関心が、ひとつに交わる。',
        },
      ],
    },
    {
      id: 'what-working-on-now',
      title: '私たちの研究分野は?',
      blocks: [
        {
          type: 'p',
          text: 'アニマル・インテリジェンス・ユニバース(AIU)のゲーム開発において、私たちはAIが役割を果たしうる3つの主要な分野を探究している。',
        },
        {
          type: 'p',
          text: '1つ目は、AIがゲームづくりをどう助けられるか。2つ目は、住人たちの行動によって進化する世界をつくるうえで、AIがどう役立つか。3つ目は、私たちの研究で最も重要かもしれない分野で、AIが、自分たちが何を知り、何を学び、これから何を学ぶ必要があるのかを理解する助けになれるか、ということだ。',
        },
      ],
      children: [
        {
          id: 'ai-assisted-development',
          number: 1,
          title: 'AI支援によるゲーム開発',
          blocks: [
            { type: 'lead', text: '小さなチームが、どうすれば大きな世界をつくれるのか?' },
            {
              type: 'p',
              text: 'AIUは、私たちのような小さな創作チームにとって野心的なプロジェクトだ。',
            },
            {
              type: 'p',
              text: 'そこで私たちは、プログラミングやアセット制作からテスト、デバッグに至るまで、生成AIと自動化がゲーム開発に必要な時間とリソースをどれだけ減らせるかを探っている。',
            },
            {
              type: 'topic',
              title: 'プログラミングと開発',
              blocks: [
                {
                  type: 'p',
                  text: 'AIコーディングエージェントとモデルコンテキストプロトコル(MCP)を使い、AIをゲームエンジンやその他の開発ツールにつなぎ、反復作業を自動化し、アイデアから遊べるプロトタイプまでの時間を短縮する実験をしている。',
                },
              ],
            },
            {
              type: 'topic',
              title: '3Dアセット',
              blocks: [
                {
                  type: 'p',
                  text: '私たちのオリジナルのキャラクターデザインを3Dアセットにする際、従来はBlenderなどのツールで多くの手作業が必要だったメッシュ生成、リギング、アニメーションといった工程に、AI支援ツールを活用する予定だ。',
                },
              ],
            },
            {
              type: 'topic',
              title: 'サウンドと音楽',
              blocks: [
                {
                  type: 'musicLink',
                  linkText: 'AIUの音楽',
                  text: 'は現在DJ Dachshundが制作しており、初期の実験は主にEDMを中心に行っている。',
                },
                {
                  type: 'p',
                  text: '今後はポップスなど他のジャンルにも広げ、一体一体のアニマル・エージェントに、その性格や物語、AIUの世界での立ち位置を映した音楽を届けていく予定だ。',
                },
              ],
            },
            {
              type: 'topic',
              title: '自動プレイテストと品質保証',
              blocks: [
                {
                  type: 'p',
                  text: '私たちが特に関心を寄せているもうひとつの分野が、自動プレイテストだ。',
                },
                {
                  type: 'p',
                  text: 'アニマル・エージェントは訓練を最後までやり遂げられるか。プレイヤーは、アイテムの制作に必要な知識を学ばないまま、それを入手できてしまわないか。ある技術の組み合わせが、アニマル文明の経済全体を混乱させないか。',
                },
                {
                  type: 'p',
                  text: 'AIエージェントとシミュレーションが、開発の全過程でこうした問題を見つけるのにどう役立つかを探っている。',
                },
              ],
            },
          ],
        },
        {
          id: 'in-game-ai',
          number: 2,
          title: 'ゲーム内AIシステム',
          blocks: [
            {
              type: 'lead',
              text: '世界が自ら進化するに任せたら、何が起こるのか?',
            },
            {
              type: 'p',
              text: 'AIUのゲームには、明確な長期目標がある。アニマル・エージェントたちは最終的に自分たちの世界を救わなければならず、ワールド・カウントダウン・クロック(World Countdown Clock)が世界の終わりまでの残り時間を刻んでいる。',
            },
            {
              type: 'p',
              text: 'しかし私たちは、その目標へ至るすべての道筋をあらかじめ決めておきたくはない。',
            },
            {
              type: 'p',
              text: 'アニマル・エージェントが異なる知識を獲得し、異なる決断を下し、異なる技術を発展させ、互いに関わり合うと何が起こるのかを見てみたい。',
            },
            {
              type: 'topic',
              title: 'キャラクターAI',
              blocks: [
                {
                  type: 'p',
                  text: '言語モデル、永続的な記憶、意思決定システムによって、アニマル・エージェントが会話を交わし、過去の経験を覚え、関係を築き、それぞれの状況に応じて決断できるようにする方法を探っている。',
                },
                {
                  type: 'p',
                  text: '同じ種のアニマル・エージェントであっても、何を学び、誰と出会い、どんな経験をしたかによって、やがてまったく異なる存在になりうる。',
                },
              ],
            },
            {
              type: 'topic',
              title: 'レベルAIと手続き型コンテンツ生成',
              blocks: [
                {
                  type: 'p',
                  text: '私たちは特に、AIをレベルデザインおよび手続き型コンテンツ生成(PCG)と結びつけることに関心がある。',
                },
                {
                  type: 'p',
                  text: 'プレイヤーが出会う環境、課題、機会が、世界の住人たちの知識、技術、決断とともに進化していくようにしたい。',
                },
              ],
            },
            {
              type: 'topic',
              title: 'アニマル文明のシミュレーション',
              blocks: [
                {
                  type: 'p',
                  text: '何千ものアニマル・エージェントが互いに学び合い、資源を交換し、競い、協力し、技術を発展させ始めたら、何が起こるだろうか。',
                },
                {
                  type: 'p',
                  text: 'こうした問いを探るため、エージェントベースモデリング(ABM)、マルチエージェント強化学習(MARL)、そしてワールドモデル(World Models)の最近の進展に関心を寄せている。',
                },
              ],
            },
          ],
        },
        {
          id: 'learning-assessment-personalization',
          number: 3,
          title: 'AI駆動の学習・評価・パーソナライゼーション',
          blocks: [
            {
              type: 'topic',
              title: '人類の知識をマッピングする',
              blocks: [
                { type: 'p', text: '人類の知識は、深く相互に結びついている。' },
                {
                  type: 'p',
                  text: '微積分を理解するには、それ以前の数学の概念に親しんでいる必要がある。橋を架けるには、幾何学、力学、材料の知識が欠かせない。文明を築くには、数えきれないほどの学問分野が関わり合わなければならない。',
                },
                {
                  type: 'p',
                  text: 'ナレッジグラフがこうした関係をどう表現できるか、またそれを個々のプレイヤーやアニマル・エージェントの学習履歴とどう結びつけられるかを探っている。',
                },
                {
                  type: 'p',
                  text: '長期的な目標は、数学、自然科学、工学、コンピュータサイエンス、経済学、歴史、哲学など、人類の知識のさまざまな分野をカバーする、拡張し続けるナレッジグラフをつくることだ。',
                },
                {
                  type: 'p',
                  text: '幾何学的深層学習(Geometric Deep Learning)をはじめとするグラフベースの学習手法が、学習パターンや概念間の関係の分析にどう役立つかにも関心がある。',
                },
                {
                  type: 'p',
                  text: 'AIUの中で、プレイヤーが自分が何を学んだのか、さまざまな概念がどうつながっているのか、自分の知識で何をつくれるのか、そしてまだ何を学ぶ必要があるのかを、可視化して見られるようにしたい。',
                },
              ],
            },
            {
              type: 'topic',
              title: '学習評価とパーソナライゼーション',
              blocks: [
                {
                  type: 'p',
                  text: '2人のプレイヤーが同じ答えにたどり着いても、理解の深さはまったく違うことがある。一方は公式を暗記しただけで、もう一方はその公式がなぜ、どのように成り立つのかを理解しているかもしれない。',
                },
                { type: 'lead', text: 'AIは、この2人をどう見分けられるのか?' },
                {
                  type: 'p',
                  text: '会話、説明、追加の質問、実践的な問題解決を通じて、プレイヤーの理解度を評価する方法を探っている。',
                },
                {
                  type: 'p',
                  text: '特に、AIによる評価、知識トレーシング(knowledge tracing)、ナレッジグラフ、適応型学習システムを組み合わせ、一人ひとりに合ったフィードバックと学習体験を提供することに関心がある。',
                },
              ],
            },
            {
              type: 'p',
              text: '結局のところ、私たちがアニマル・インテリジェンスを始めた理由のひとつは、AI時代に未来の世代が何を学ぶべきか、そしてどのように学べるのかを探ることだった。',
            },
            {
              type: 'p',
              text: 'そして私たちは、ある可能性について、ずっと気になっていた。',
            },
            {
              type: 'lead',
              text: '人間にとって最良の学び方のひとつが、動物のエージェントに教えることだとしたら?',
            },
          ],
        },
      ],
    },
  ],
}

const translations: Record<Language, Copy> = { en, ko, ja }

type TocItem = { id: string; label: string; level: 1 | 2 }

const buildToc = (sections: Section[]): TocItem[] =>
  sections.flatMap((section) => [
    { id: section.id, label: section.title, level: 1 as const },
    ...(section.children ?? []).map((child) => ({
      id: child.id,
      label: child.title,
      level: 2 as const,
    })),
  ])

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'p':
            return <p key={index}>{block.text}</p>
          case 'lead':
            return (
              <p key={index} className="techpost-lead">
                {block.text}
              </p>
            )
          case 'loop':
            return (
              <p key={index} className="techpost-loop">
                {block.text}
              </p>
            )
          case 'systems':
            return (
              <ul key={index} className="techpost-system-list">
                {block.items.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong> — {item.text}
                  </li>
                ))}
              </ul>
            )
          case 'topic':
            return (
              <div key={index} className="techpost-topic">
                <h4>{block.title}</h4>
                <Blocks blocks={block.blocks} />
              </div>
            )
          case 'musicLink':
            return (
              <p key={index}>
                <Link href="/music" className="techpost-inline-link">
                  {block.linkText}
                </Link>
                {block.text}
              </p>
            )
        }
      })}
    </>
  )
}

export default function TechPostPage() {
  const { language } = useLanguage()
  const copyKey = language
  const t = translations[copyKey]
  const toc = buildToc(t.sections)
  const [activeId, setActiveId] = useState<string>(en.sections[0].id)

  useEffect(() => {
    const ids = [
      ...buildToc(translations[copyKey].sections).map((item) => item.id),
      ...(copyKey === 'en' ? researchJournal.entries.map((entry) => entry.id) : []),
    ]
    const elements = ids.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    )
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 1],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [copyKey])

  const handleTocClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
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
                {toc.map((item) => (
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
            {language === 'en' && (
              <nav className="notes-toc-nav notes-toc-journal" aria-label={researchJournal.label}>
                <p className="notes-toc-label">{researchJournal.label}</p>
                <ul>
                  {researchJournal.entries.map((entry) => (
                    <li key={entry.id}>
                      <a
                        href={`#${entry.id}`}
                        className={activeId === entry.id ? 'is-active' : undefined}
                        onClick={(event) => handleTocClick(event, entry.id)}
                      >
                        {entry.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>

          <div className="notes-content about-prose">
            {t.sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="about-section notes-article-section"
              >
                <h2>{section.title}</h2>
                {section.subtitle && (
                  <p className="techpost-section-label">{section.subtitle}</p>
                )}
                <Blocks blocks={section.blocks} />
                {section.children?.map((child) => (
                  <div key={child.id} id={child.id} className="notes-subsection">
                    <h3>{child.number ? `${child.number}. ${child.title}` : child.title}</h3>
                    <Blocks blocks={child.blocks} />
                  </div>
                ))}
              </article>
            ))}
            {language === 'en' &&
              researchJournal.entries.map((entry) => (
                <article
                  key={entry.id}
                  id={entry.id}
                  className="about-section notes-article-section"
                >
                  <h2>{entry.title}</h2>
                  <p>{entry.intro}</p>
                  {entry.parts.map((part, index) => (
                    <div key={part.title} className="notes-subsection">
                      <h3>
                        {index + 1}. {part.title}
                      </h3>
                      <ul className="techpost-journal-list">
                        {part.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {part.note && <p>{part.note}</p>}
                    </div>
                  ))}
                </article>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
