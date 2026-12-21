'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLanguage } from '@/contexts/LanguageContext'

type Block =
  | { type: 'p'; text: string }
  | { type: 'systems'; items: { label: string; text: string }[] }
  | { type: 'loop'; text: string }
  | { type: 'topic'; title: string; blocks: Block[] }
  | { type: 'musicLink'; linkText: string; text: string }

type Section = {
  id: string
  title: string
  number?: number
  blocks: Block[]
  children?: Section[]
}

type Copy = {
  tocLabel: string
  sections: Section[]
}

const en: Copy = {
  tocLabel: 'Contents',
  sections: [
    {
      id: 'why-building-virtual-world',
      title: 'Why Build a Virtual World?',
      blocks: [
        {
          type: 'p',
          text: 'As AI advances, building virtual worlds filled with characters, environments, stories, and interactions will become dramatically easier. But just because we can create more worlds does not mean that every world deserves to exist. Virtual worlds still consume electricity, computing resources, hardware, and, perhaps most importantly, human attention.',
        },
        {
          type: 'p',
          text: 'As the number of worlds we can create approaches abundance, choosing which worlds are worth building becomes even more important. Eventually, we will have to ask ourselves: “Why should we spend all these resources to create yet another virtual world?”',
        },
        {
          type: 'p',
          text: 'With the Animal Intelligence Universe (AIU), we want to explore a different possibility: a virtual world that is not simply a place for entertainment or escape, but a place where people can learn, teach, experiment, and think about possible futures.',
        },
      ],
    },
    {
      id: 'what-working-on-now',
      title: 'What Are We Working on Now?',
      blocks: [
        {
          type: 'p',
          text: 'We are currently exploring how to design game systems that have educational meaning without sacrificing what makes a game fun.',
        },
        {
          type: 'p',
          text: 'In games, a system is essentially a set of rules that determines how one state changes into another. When many such systems interact, they create the dynamics and much of the fun of a game.',
        },
        {
          type: 'p',
          text: 'We are currently asking how some of the most fundamental game systems should work differently in AIU.',
        },
        {
          type: 'systems',
          items: [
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
              text: 'How can the acquisition and application of knowledge lead to the creation of new items? And how might those items connect to UGC (User-Generated Content)?',
            },
            {
              label: 'Progression System',
              text: 'Instead of simply accumulating experience points, could characters grow by acquiring, connecting, and applying knowledge?',
            },
            {
              label: 'Economic System',
              text: 'What happens when characters with different knowledge and abilities begin to specialize, collaborate, and trade what they produce?',
            },
          ],
        },
        {
          type: 'p',
          text: 'And there is one thing we consider just as important as learning: fun. We believe that being educational is never an excuse for making a boring game.',
        },
      ],
    },
    {
      id: 'what-building-first',
      title: 'What Are We Building First?',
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
          type: 'p',
          text: "Imagine sitting in a room with an Animal Agent and teaching it something you have learned. Through conversation and assessment, the system evaluates the Agent's understanding and visualizes its progress through a knowledge graph.",
        },
        {
          type: 'p',
          text: 'Different Agents may acquire different kinds of knowledge. Players will be able to explore what each Agent knows, how its knowledge has developed over time, and how similar or different its knowledge is compared with that of other Agents.',
        },
        {
          type: 'p',
          text: 'But acquiring knowledge is only the beginning. We also want to explore what an Agent can do with the knowledge it has acquired.',
        },
        {
          type: 'p',
          text: 'For example, if an Animal Agent learns about force, torque, and the principles of a lever, could it use that knowledge to design a new tool? Could different combinations of knowledge and materials lead to different inventions?',
        },
        {
          type: 'p',
          text: 'Rather than simply unlocking predetermined items as characters reach higher levels, we want to explore a system in which knowledge itself determines what an Agent can design and produce within the rules of the virtual world.',
        },
        {
          type: 'p',
          text: 'The immediate goal is to establish and test the following core game loop:',
        },
        {
          type: 'loop',
          text: 'Learn → Teach the Agent → Assess Understanding → Visualize Knowledge → Apply Knowledge → Invent Items → Discover New Problems',
        },
        {
          type: 'p',
          text: 'We plan to share the prototype and what we learn from developing it on this page.',
        },
      ],
    },
    {
      id: 'from-learning-to-civilization',
      title: 'From Individual Learning to Civilization',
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
          text: 'Over time, we want to explore how individual learning can contribute to the development of an entire civilization.',
        },
        {
          type: 'loop',
          text: 'Individual Learning → Invention → Knowledge Exchange → Collaboration and Specialization → Economic and Social Development → Civilization',
        },
        {
          type: 'p',
          text: 'This is where our interests in knowledge graphs, agent-based modeling (ABM), multi-agent systems, economics, and artificial intelligence come together.',
        },
        {
          type: 'p',
          text: 'Rather than predetermining how a civilization should develop, we want to investigate how different patterns of learning, knowledge exchange, and decision-making might lead to different outcomes.',
        },
        {
          type: 'p',
          text: 'Ultimately, we want to explore the possibility of building a virtual civilization whose development is shaped by what its inhabitants and players learn.',
        },
      ],
    },
    {
      id: 'where-do-we-use-ai',
      title: 'Where Do We Use AI?',
      blocks: [],
      children: [
        {
          id: 'level-ai',
          number: 1,
          title: 'Level AI — Letting the World Change',
          blocks: [
            {
              type: 'p',
              text: 'One area we consider particularly important is Level AI. We are exploring how AI can be connected to Level Design and Procedural Content Generation (PCG), allowing the world to change in response to the actions of players and Animal Agents.',
            },
            {
              type: 'p',
              text: 'The AIU game does have a clear long-term objective. Animal Agents must eventually save their world, and the world has a World Countdown Clock marking the time remaining before its end. But we do not want to predetermine every path that leads toward that goal.',
            },
            {
              type: 'p',
              text: "Instead, we want the challenges, opportunities, and environments encountered by players to evolve alongside the knowledge, technologies, and decisions of the world's inhabitants.",
            },
          ],
        },
        {
          id: 'character-ai',
          number: 2,
          title: 'Character AI — Characters That Learn and Evaluate',
          blocks: [
            {
              type: 'p',
              text: 'In conventional games, AI is often used to determine how characters move, make decisions, and respond to the world around them. In our case, the emphasis is different.',
            },
            {
              type: 'p',
              text: 'We use AI first and foremost to enable conversations with Animal Agents, to evaluate the knowledge acquired through those interactions, and to maintain a persistent representation of what each Agent has learned.',
            },
            {
              type: 'p',
              text: 'Rather than giving every Animal Agent access to the same knowledge simply because they use the same underlying language model, we want to develop a system in which each Agent has its own learning history, knowledge profile, and abilities.',
            },
            {
              type: 'p',
              text: 'An important part of this research is distinguishing what an underlying language model already knows from what an individual Animal Agent has learned and demonstrated through interactions within the game.',
            },
            {
              type: 'p',
              text: 'We are also interested in how AI can evaluate what players have learned, provide meaningful feedback, and help them identify what they need to learn next.',
            },
            {
              type: 'p',
              text: 'Our long-term goal is to embed an AI system designed specifically for learning directly into the game engine, rather than treating AI simply as an external feature.',
            },
            {
              type: 'p',
              text: 'To explore this possibility, we are experimenting with open-source language models, knowledge retrieval, persistent memory, and on-device AI inference.',
            },
          ],
        },
        {
          id: 'knowledge-ai',
          number: 3,
          title: 'Knowledge AI — Mapping and Visualizing Human Knowledge',
          blocks: [
            {
              type: 'p',
              text: 'Another important area of our research is how to represent human knowledge within a virtual world.',
            },
            {
              type: 'p',
              text: 'Human knowledge is not simply a collection of independent facts. Concepts are connected to one another, some concepts require an understanding of others, and different fields of knowledge often come together to solve a single problem.',
            },
            {
              type: 'p',
              text: 'We are exploring how knowledge graphs can represent these relationships and how they can be connected to the learning histories of individual Animal Agents.',
            },
            {
              type: 'p',
              text: 'Our long-term goal is to develop a continually expanding knowledge graph covering different fields of human knowledge, including mathematics, natural sciences, engineering, computer science, economics, history, and philosophy.',
            },
            {
              type: 'p',
              text: 'Rather than building the entire structure from scratch, we want to draw upon existing open educational resources and research on curriculum mapping and educational knowledge graphs, including work associated with MIT, the University of Texas at Austin, and Tsinghua University.',
            },
            {
              type: 'p',
              text: 'For us, a knowledge graph is not simply a database or a visualization tool. It could become part of the underlying structure of the game itself, connecting learning, character progression, quests, inventions, and technological development.',
            },
            {
              type: 'p',
              text: 'We are also exploring how knowledge graphs, learning assessment, and adaptive learning systems could be combined to support personalized learning experiences for both players and Animal Agents.',
            },
          ],
        },
        {
          id: 'emergent-quests',
          number: 4,
          title: 'AI-Generated Quests and Emergent Learning',
          blocks: [
            {
              type: 'p',
              text: 'We are especially interested in using AI to generate quests and intermediate goals.',
            },
            {
              type: 'p',
              text: 'Rather than having every path predetermined by the game designer, we want to explore how AI can create new quests based on what Animal Agents have learned, what they still need to learn, what they are capable of producing, and what is happening in the world around them.',
            },
            {
              type: 'p',
              text: 'A new problem may require knowledge that an Agent does not yet possess. Solving that problem may require learning from a player, exchanging knowledge with another Agent, or combining several existing technologies to create something new.',
            },
            {
              type: 'p',
              text: 'This raises a question that particularly interests us:',
            },
            {
              type: 'p',
              text: 'What happens when different knowledge is learned and taught, different intermediate goals are pursued, and Animal Agents begin interacting with one another in ways we did not explicitly design?',
            },
            {
              type: 'p',
              text: 'AIU could become an experimental space for studying this kind of emergent learning and, eventually, the emergence of technologies, economies, and civilizations.',
            },
          ],
        },
        {
          id: 'workflow',
          number: 5,
          title: 'Workflow — Reducing the Time It Takes to Build',
          blocks: [
            {
              type: 'p',
              text: 'We use generative AI extensively to reduce repetitive and time-consuming parts of game production.',
            },
            {
              type: 'topic',
              title: '3D Assets',
              blocks: [
                {
                  type: 'p',
                  text: 'When turning our original character designs into 3D assets, we plan to use AI-assisted tools for processes such as mesh generation and rigging, tasks that traditionally required substantial manual work in tools such as Blender.',
                },
                {
                  type: 'p',
                  text: 'However, the original character artwork itself is drawn by us, not generated by AI.',
                },
                {
                  type: 'p',
                  text: 'As we have emphasized throughout the project, we prefer to create the fundamental parts of the work, including the stories, characters, and original artwork, by hand whenever possible. These are the things that determine the original creative direction of AIU.',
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
                  text: 'Over time, we plan to expand into pop and other genres, giving individual Agents music that reflects their personalities, stories, and place within the AIU world.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'what-ultimately-build',
      title: 'What Do We Ultimately Want to Build?',
      blocks: [
        { type: 'p', text: 'We do not simply want to build a game that uses AI.' },
        {
          type: 'p',
          text: 'We want to explore how a virtual world can develop through the acquisition, application, and exchange of knowledge.',
        },
        {
          type: 'p',
          text: 'We also want to explore whether such a world could become a place where people not only play games but also learn, teach, create, and contribute to something that continues to grow over time.',
        },
        {
          type: 'p',
          text: 'Whether this vision can become a genuinely enjoyable game, a meaningful educational environment, or a useful platform for studying the development of civilizations remains an open question.',
        },
        { type: 'p', text: 'That is what we want to find out.' },
      ],
    },
  ],
}

const ko: Copy = {
  tocLabel: '목차',
  sections: [
    {
      id: 'why-building-virtual-world',
      title: '왜 또 하나의 새로운 가상세계를 만들려고 하는가',
      blocks: [
        {
          type: 'p',
          text: 'AI의 발전으로 앞으로는 캐릭터와 환경, 이야기와 상호작용을 갖춘 가상세계를 만드는 일이 지금보다 훨씬 쉬워질 것이다. 그러나 만들기 쉬워진다고 해서 모든 세계가 존재할 가치가 생기는 것은 아니다. 가상세계 역시 전기와 연산 자원, 하드웨어, 그리고 사람들의 시간을 소비한다.',
        },
        {
          type: 'p',
          text: '수많은 세계를 만들 수 있는 시대가 올수록 선택은 오히려 중요해진다. 결국 우리는 언젠가 “왜 이렇게 많은 자원을 사용하면서 또 하나의 Virtual World를 만들어야 하는가?”라는 질문을 하게 될 것이다.',
        },
        {
          type: 'p',
          text: 'Animal Intelligence Universe(AIU)는 가상세계를 단순한 오락이나 현실도피의 공간이 아니라, 배우고, 가르치고, 실험하며 미래를 생각해볼 수 있는 공간으로 만들고 싶다.',
        },
      ],
    },
    {
      id: 'what-working-on-now',
      title: '지금 우리팀은 무엇을 하고 있는가',
      blocks: [
        {
          type: 'p',
          text: "우리는 현재 '교육적인 의미를 담으면서도 게임으로서의 재미를 잃지 않는 게임 시스템을 어떻게 설계할 것인가'를 고민하고 있다.",
        },
        {
          type: 'p',
          text: '게임에서 시스템은 어떤 상태가 다른 상태로 어떻게 변화하는지를 결정하는 규칙의 집합이다. 이러한 시스템들이 서로 맞물리면서 게임의 역동성과 재미의 상당 부분이 만들어진다.',
        },
        {
          type: 'p',
          text: '우리는 가장 기본적인 게임 시스템들이 AIU에서는 어떻게 달라져야 하는지를 묻고 있다.',
        },
        {
          type: 'systems',
          items: [
            {
              label: '퀘스트 시스템(Quest System)',
              text: '지식과 학습을 어떻게 목표와 도전, 모험으로 바꿀 것인가.',
            },
            {
              label: '전투 시스템(Combat System)',
              text: '기존의 많은 게임이 전투를 통해 경쟁, 도전, 보상을 구현했다면 AIU에서는 무엇이 그 역할을 할 것인가.',
            },
            {
              label: '아이템 시스템(Item System)',
              text: '지식의 습득과 활용이 어떻게 새로운 아이템의 제작으로 이어질 수 있을까. 그리고 그 아이템을 UGC(User-Generated Content)와 어떻게 연결할 수 있을까.',
            },
            {
              label: '성장 시스템(Progression System)',
              text: '단순히 경험치를 쌓는 대신, 지식을 습득하고 연결하고 활용하면서 캐릭터가 성장할 수는 없을까.',
            },
            {
              label: '경제 시스템(Economic System)',
              text: '서로 다른 지식과 능력을 가진 캐릭터들이 전문화하고 협력하며, 자신이 만든 것을 거래하기 시작하면 어떤 일이 벌어질까.',
            },
          ],
        },
        {
          type: 'p',
          text: "그리고 우리가 학습만큼이나 중요하게 생각하는 것이 '재미'다. 교육적이라는 이유로 재미없는 게임이 되어서는 안 된다는 것이 우리의 믿음이다.",
        },
      ],
    },
    {
      id: 'what-building-first',
      title: '당장 무엇을 할 것인가',
      blocks: [
        {
          type: 'p',
          text: '장기적으로는 AIU를 대규모 가상세계로 발전시키고, 결국 그 세계에 맞게 설계된 엔진을 구축하는 것이 우리의 꿈이다.',
        },
        {
          type: 'p',
          text: '하지만 우리는 아직 아주 초기 단계에 있다. 지금은 플레이어가 동물 요원과 대화하고, 요원을 가르치며, 요원의 지식과 능력이 성장하도록 돕는 작은 프로토타입을 만드는 데 집중하고 있다.',
        },
        {
          type: 'p',
          text: '동물 요원과 한 방에 앉아, 자신이 배운 것을 가르치는 장면을 상상해 보자. 대화와 평가를 통해 시스템은 요원의 이해도를 판단하고, 그 성장 과정을 지식 그래프(knowledge graph)로 시각화한다.',
        },
        {
          type: 'p',
          text: '요원마다 습득하는 지식의 종류는 다를 수 있다. 플레이어는 각 요원이 무엇을 알고 있는지, 시간이 지나면서 그 지식이 어떻게 발전해 왔는지, 그리고 다른 요원의 지식과 얼마나 비슷하거나 다른지를 탐색할 수 있게 된다.',
        },
        {
          type: 'p',
          text: '하지만 지식을 습득하는 것은 시작에 불과하다. 요원이 습득한 지식으로 무엇을 할 수 있는지도 탐구하고 싶다.',
        },
        {
          type: 'p',
          text: '예를 들어 동물 요원이 힘과 토크, 지렛대의 원리를 배웠다면 그 지식을 활용해 새로운 도구를 설계할 수 있을까? 지식과 재료의 조합이 달라지면 서로 다른 발명품이 나올 수 있을까?',
        },
        {
          type: 'p',
          text: '캐릭터가 레벨에 도달할 때마다 미리 정해진 아이템이 해금되는 방식이 아니라, 지식 자체가 가상세계의 규칙 안에서 요원이 무엇을 설계하고 만들어낼 수 있는지를 결정하는 시스템을 탐구하고 싶다.',
        },
        {
          type: 'p',
          text: '당장의 목표는 다음의 핵심 게임 루프를 구현하고 검증하는 것이다.',
        },
        {
          type: 'loop',
          text: '배운다 → 요원에게 가르친다 → 이해도를 평가한다 → 지식을 시각화한다 → 지식을 활용한다 → 아이템을 발명한다 → 새로운 문제를 발견한다',
        },
        {
          type: 'p',
          text: '프로토타입과 개발 과정에서 배운 점은 이 페이지를 통해 공유할 예정이다.',
        },
      ],
    },
    {
      id: 'from-learning-to-civilization',
      title: '개인의 학습에서 문명으로',
      blocks: [
        {
          type: 'p',
          text: '이 단순한 게임 루프를 동물 요원 한 명을 넘어 확장하면 어떤 일이 일어날까?',
        },
        {
          type: 'p',
          text: '수천 명의 동물 요원이 서로 다른 지식을 습득하는 세계를 상상해 보자. 어떤 요원은 수학에, 어떤 요원은 공학에, 어떤 요원은 농업에, 또 어떤 요원은 자연 세계를 이해하는 데 더 뛰어나게 될 수 있다.',
        },
        {
          type: 'p',
          text: '이들이 서로 교류하면서 지식을 주고받고, 함께 일하고, 서로 다른 활동에 전문화하며, 누구도 혼자서는 만들 수 없었던 것을 만들어내기 시작할 수 있다.',
        },
        {
          type: 'p',
          text: '공동체마다 가진 지식과 살아가는 환경에 따라 서로 다른 기술과 경제 체제, 사회 조직 방식을 발전시킬 수도 있다.',
        },
        {
          type: 'p',
          text: '우리는 시간이 흐르면서 개인의 학습이 한 문명의 발전으로 어떻게 이어질 수 있는지 탐구하고 싶다.',
        },
        {
          type: 'loop',
          text: '개인의 학습 → 발명 → 지식 교환 → 협력과 전문화 → 경제·사회 발전 → 문명',
        },
        {
          type: 'p',
          text: '지식 그래프, 에이전트 기반 모델링(ABM), 멀티 에이전트 시스템, 경제학, 인공지능에 대한 우리의 관심이 만나는 지점이 바로 여기다.',
        },
        {
          type: 'p',
          text: '문명이 어떻게 발전해야 하는지를 미리 정해 두기보다, 서로 다른 학습 방식과 지식 교환, 의사결정 패턴이 어떤 서로 다른 결과로 이어지는지 살펴보고 싶다.',
        },
        {
          type: 'p',
          text: '궁극적으로는 그 세계의 주민과 플레이어가 배운 것에 따라 발전이 결정되는 가상 문명을 만들 수 있는지 탐구하고자 한다.',
        },
      ],
    },
    {
      id: 'where-do-we-use-ai',
      title: 'AI는 어디에 활용되는가',
      blocks: [],
      children: [
        {
          id: 'level-ai',
          number: 1,
          title: 'Level AI — 세계가 스스로 변화하게 만들기',
          blocks: [
            {
              type: 'p',
              text: '우리가 특히 중요하게 생각하는 영역이 Level AI다. AI를 게임의 Level Design과 Procedural Content Generation(PCG)에 연결하여 플레이어와 동물 요원의 행동에 따라 세계가 변화하도록 만드는 방법을 고민하고 있다.',
            },
            {
              type: 'p',
              text: "AIU 게임에는 분명한 장기 목표가 있다. 동물 요원들은 결국 자신들의 세계를 구해야 하며, 세계에는 종말까지 남은 시간을 나타내는 '종말 시계(World Countdown Clock)'가 존재한다. 하지만 그 목표에 이르는 모든 경로를 미리 정해 두고 싶지는 않다.",
            },
            {
              type: 'p',
              text: '대신 플레이어가 마주하는 도전과 기회, 환경이 세계 주민들의 지식과 기술, 결정과 함께 진화하기를 바란다.',
            },
          ],
        },
        {
          id: 'character-ai',
          number: 2,
          title: 'Character AI — 배우고 평가하는 캐릭터',
          blocks: [
            {
              type: 'p',
              text: '기존 게임에서 AI는 종종 캐릭터가 어떻게 움직이고, 판단하고, 주변 세계에 반응하는지를 결정하는 데 쓰인다. 우리의 경우 강조점은 다르다.',
            },
            {
              type: 'p',
              text: '우리는 AI를 무엇보다 Animal Agent와의 대화를 가능하게 하고, 그 상호작용을 통해 습득한 지식을 평가하며, 각 요원이 무엇을 배웠는지에 대한 지속적인 기록을 유지하는 데 사용한다.',
            },
            {
              type: 'p',
              text: '같은 언어 모델을 쓴다는 이유만으로 모든 Animal Agent가 같은 지식을 갖도록 하는 대신, 각 요원이 고유한 학습 이력과 지식 프로필, 능력을 갖는 시스템을 만들고 싶다.',
            },
            {
              type: 'p',
              text: '이 연구의 중요한 부분은 기반 언어 모델이 이미 알고 있는 것과, 개별 Animal Agent가 게임 안에서의 상호작용을 통해 실제로 배우고 보여준 것을 구분하는 일이다.',
            },
            {
              type: 'p',
              text: '또한 AI가 플레이어가 배운 것을 평가하고, 의미 있는 피드백을 주며, 다음에 무엇을 배워야 하는지 알려주는 방법에도 관심이 있다.',
            },
            {
              type: 'p',
              text: '장기적인 목표는 AI를 단순한 외부 기능으로 다루지 않고, 학습을 위해 특별히 설계된 AI 시스템을 게임 엔진 안에 직접 내장하는 것이다.',
            },
            {
              type: 'p',
              text: '이 가능성을 탐구하기 위해 오픈소스 언어 모델, 지식 검색, 지속적 메모리, 온디바이스 AI 추론을 실험하고 있다.',
            },
          ],
        },
        {
          id: 'knowledge-ai',
          number: 3,
          title: 'Knowledge AI — 인간의 지식을 지도화하고 시각화하기',
          blocks: [
            {
              type: 'p',
              text: '우리 연구의 또 다른 중요한 영역은 가상세계 안에서 인간의 지식을 어떻게 표현할 것인가이다.',
            },
            {
              type: 'p',
              text: '인간의 지식은 서로 독립된 사실의 모음이 아니다. 개념들은 서로 연결되어 있고, 어떤 개념은 다른 개념에 대한 이해를 전제로 하며, 서로 다른 분야의 지식이 모여 하나의 문제를 해결하기도 한다.',
            },
            {
              type: 'p',
              text: '우리는 지식 그래프가 이러한 관계를 어떻게 표현할 수 있는지, 그리고 이를 개별 Animal Agent의 학습 이력과 어떻게 연결할 수 있는지 탐구하고 있다.',
            },
            {
              type: 'p',
              text: '장기적인 목표는 수학, 자연과학, 공학, 컴퓨터 과학, 경제학, 역사, 철학 등 인간 지식의 다양한 분야를 아우르며 계속 확장되는 지식 그래프를 개발하는 것이다.',
            },
            {
              type: 'p',
              text: '전체 구조를 처음부터 새로 만들기보다, MIT, 텍사스대학교 오스틴 캠퍼스, 칭화대학교와 관련된 연구를 포함해 기존의 공개 교육 자원(open educational resources)과 커리큘럼 매핑, 교육용 지식 그래프에 관한 연구를 활용하고자 한다.',
            },
            {
              type: 'p',
              text: '우리에게 지식 그래프는 단순한 데이터베이스나 시각화 도구가 아니다. 학습, 캐릭터 성장, 퀘스트, 발명, 기술 발전을 하나로 잇는 게임의 기반 구조의 일부가 될 수 있다.',
            },
            {
              type: 'p',
              text: '또한 지식 그래프와 학습 평가, 적응형 학습 시스템을 결합해 플레이어와 Animal Agent 모두에게 개인화된 학습 경험을 제공하는 방법도 탐구하고 있다.',
            },
          ],
        },
        {
          id: 'emergent-quests',
          number: 4,
          title: 'AI-Generated Quests와 창발적 학습',
          blocks: [
            {
              type: 'p',
              text: '우리는 특히 AI로 퀘스트와 중간 목표를 생성하는 데 관심이 있다.',
            },
            {
              type: 'p',
              text: '모든 경로를 게임 디자이너가 미리 정해 두는 대신, Animal Agent가 무엇을 배웠는지, 아직 무엇을 배워야 하는지, 무엇을 만들어낼 수 있는지, 그리고 주변 세계에서 무슨 일이 일어나고 있는지에 따라 AI가 새로운 퀘스트를 만드는 방식을 탐구하고 싶다.',
            },
            {
              type: 'p',
              text: '새로운 문제는 요원이 아직 갖지 못한 지식을 요구할 수 있다. 그 문제를 해결하려면 플레이어에게 배우거나, 다른 요원과 지식을 교환하거나, 기존의 여러 기술을 조합해 새로운 것을 만들어야 할 수도 있다.',
            },
            {
              type: 'p',
              text: '여기서 우리가 특히 관심 갖는 질문이 생긴다.',
            },
            {
              type: 'p',
              text: '서로 다른 지식이 배우고 가르쳐지고, 서로 다른 중간 목표가 추구되며, Animal Agent들이 우리가 명시적으로 설계하지 않은 방식으로 상호작용하기 시작하면 어떤 일이 일어나는가?',
            },
            {
              type: 'p',
              text: 'AIU는 이런 종류의 창발적 학습, 그리고 궁극적으로는 기술과 경제, 문명의 창발을 연구하는 실험 공간이 될 수 있다.',
            },
          ],
        },
        {
          id: 'workflow',
          number: 5,
          title: 'Workflow — 제작 시간을 줄이는 도구',
          blocks: [
            {
              type: 'p',
              text: 'Generative AI는 반복적이고 시간이 많이 드는 게임 제작 과정을 줄이는 데 적극적으로 활용한다.',
            },
            {
              type: 'topic',
              title: '3D Assets',
              blocks: [
                {
                  type: 'p',
                  text: '캐릭터 원화를 기반으로 3D 에셋을 만들 때 Mesh 생성, Rigging 등 과거에는 Blender에서 많은 시간이 필요했던 작업에 AI 기반 도구를 적극 활용할 예정이다.',
                },
                {
                  type: 'p',
                  text: '다만 캐릭터의 원화 자체는 AI가 아니라 우리가 손으로 직접 그린다.',
                },
                {
                  type: 'p',
                  text: '계속 강조해왔듯이, 우리는 이야기와 캐릭터, 원화처럼 작품의 최초 방향을 결정하는 근원적인 창작은 가능한 한 사람이 직접 만드는 것을 선호한다. 이것들이 AIU의 고유한 창작 방향을 결정하기 때문이다.',
                },
              ],
            },
            {
              type: 'topic',
              title: '사운드와 음악',
              blocks: [
                {
                  type: 'musicLink',
                  linkText: '동물지능의 음악',
                  text: '은 현재 DJ 닥스훈트가 담당하고 있으며, 초기 실험은 주로 EDM을 중심으로 진행하고 있다.',
                },
                {
                  type: 'p',
                  text: '앞으로는 Pop을 비롯한 다양한 장르로 확장하여, 각 요원의 성격과 이야기, 그리고 AIU 세계 안에서의 위치를 반영한 음악을 제공할 예정이다.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'what-ultimately-build',
      title: '우리가 궁극적으로 만들고 싶은 것은 무엇인가',
      blocks: [
        { type: 'p', text: 'AI를 사용하는 게임을 만드는 것이 우리의 목표는 아니다.' },
        {
          type: 'p',
          text: '우리는 지식의 습득과 활용, 교환을 통해 가상세계가 어떻게 발전할 수 있는지 탐구하고 싶다.',
        },
        {
          type: 'p',
          text: '또한 그런 세계가 사람들이 게임을 즐기는 것을 넘어 배우고, 가르치고, 창작하며, 시간이 지날수록 계속 성장하는 무언가에 기여하는 공간이 될 수 있는지도 알아보고 싶다.',
        },
        {
          type: 'p',
          text: '이 비전이 정말 즐거운 게임이 될지, 의미 있는 교육 환경이 될지, 혹은 문명의 발전을 연구하는 유용한 플랫폼이 될지는 아직 열린 질문이다.',
        },
        { type: 'p', text: '그것이 우리가 알아내고 싶은 것이다.' },
      ],
    },
  ],
}

const translations = { en, ko }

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

const TOC_IDS = buildToc(en.sections).map((item) => item.id)

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'p':
            return <p key={index}>{block.text}</p>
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
  const t = translations[language === 'ja' ? 'ko' : language]
  const toc = buildToc(t.sections)
  const [activeId, setActiveId] = useState<string>(TOC_IDS[0])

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
  }, [language])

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
          </aside>

          <div className="notes-content about-prose">
            {t.sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="about-section notes-article-section"
              >
                <h2>{section.title}</h2>
                <Blocks blocks={section.blocks} />
                {section.children?.map((child) => (
                  <div key={child.id} id={child.id} className="notes-subsection">
                    <h3>{child.number ? `${child.number}. ${child.title}` : child.title}</h3>
                    <Blocks blocks={child.blocks} />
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
