'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'
import { useLanguage } from '@/contexts/LanguageContext'

export default function AIUProject() {
  const { language } = useLanguage()

  const translations = {
    en: {
      staffTitle: 'Staff',
      ceoTitle: 'CEO & Creative Lead',
      ceoDesc: `Alice serves as the CEO and Creative Lead of Student B.

She studied design and art at the undergraduate level before pursuing applied linguistics at Georgetown University. At Student B, she leads the overall creative direction of the Animal Intelligence Universe.`,
      techLabTitle: 'Creative Tech Lab',
      techLabDesc: `Joseph holds a Ph.D. in Electrical Engineering from the University of Maryland. He develops safe and playful interactive character systems.

Wooil studied public policy at Harvard and computer science at the University of Pennsylvania. He develops AI-powered character-based games at Student B’s Tech Lab.`,
      bizTitle: 'Biz Team',
      bizDesc: `Jin holds an MBA from Northwestern and works on IP planning. Guinea handles publishing and publicity.`,
      advisorTitle: 'Advisor',
      advisorDesc:
        'Chang Joon Shin is a Senior Advisor and Patent Attorney at Hana IP Law firm. He also serves as an advisor to Student B.',
      studentBTitle: 'About Student B',
      studentBDesc: `Student B is an independent IP studio dedicated to creating and publishing stories from the Animal Intelligence Universe (AIU).

We are a small studio with a big dream: to create fables for the 21st century—adventure fiction that holds a mirror to human society, short stories and comic books that capture the joys and sorrows of our times, and books that offer new ways to navigate an age in which the very meaning of knowledge is changing.`,
      whatWeMakeTitle: 'What We Make',
      bookStoryTitle: 'The Animal Intelligence Story (YA Novel)',
      bookStoryDesc:
        'Student B creates a fantasy novel series centered on animal agents who infiltrate the human world in pursuit of knowledge. Planned as a seven-book saga, the series mirrors our generation’s search for answers amid the uncertainty of the AI age and carries a message of hope embodied in the animals’ motto: “Life will always find a way.”',
      bookKnowledgeTitle: 'Knowledge Note Series',
      bookKnowledgeDesc:
        'Student B also publishes short nonfiction booklets that complement its narrative series. Imagined as guides written by animal agents to build a civilization of their own, these booklets explore what knowledge future generations will need in the AI age.',
      comicsTitle: 'Watching Them Humans... & My Name Is... Series',
      comicsDesc:
        'Featuring characters from the Animal Intelligence Universe, these books explore the anxieties, sorrows, and absurdities of the AI age through satire and heartfelt stories. While written primarily for adults, they are accessible to readers of all ages.',
      charactersAlt:
        'Animal Intelligence main characters: Red Fox, Blue Bird, Green Sea Turtle, Capybara, Beaglier, Bunny, Raccoon, White Giraffe, Korat Cat, Barbary Lion, Squirrel, and Black Panther',
    },
    ko: {
      staffTitle: '스튜던트 비 팀',
      ceoTitle: '창작팀',
      ceoDesc: `스튜던트 비의 창작팀은 정책학과 인공지능을 전공한 글 작가와 디자인과 언어교육학을 전공한 그림 작가, 두 남매가 주도하고 있습니다. 지금 우리 시대에 필요한 것은 미래와 인간다움을 이야기하는 새로운 스토리텔링이라고 믿으며, '21세기의 새로운 우화' 동물지능 시리즈를 만드는 데 전념하고 있습니다.`,
      techLabTitle: '테크랩',
      techLabDesc: `스튜던트 비 테크랩은 동물지능 “지식노트”의 제작을 준비하고 있습니다. 전자공학 박사 Joseph과 컴퓨터공학 석사 Will이 동물지능 스토리를 바탕으로 새로운 디지털 콘텐츠를 기획합니다.`,
      bizTitle: '비지니스 팀',
      bizDesc:
        'Jin은 노스웨스턴 MBA를 졸업했으며 IP 기획을 담당하고 있습니다. Guinea는 출판 및 홍보를 담당하고 있습니다.',
      advisorTitle: '자문',
      advisorDesc:
        '스튜던트 비의 IP사업 전반에 대한 자문은 하나특허법인의 고문 신창준 변리사가 맡고 있습니다.',
      studentBTitle: '스튜던트 비에 대하여',
      studentBDesc:
        '스튜던트는 ‘동물지능(Animal Intelligence)’이라는 하나의 세계관 아래 만화, 소설, 지식노트, 애니메이션 등 다양한 콘텐츠를 만드는 출판사이자 IP 스튜디오입니다. AI 시대를 살아가는 사람들에게 새로운 재미 그리고 의미를 전할 수 있는 ‘새로운 우화’를 창작하는 것을 목표로 합니다.',
      whatWeMakeTitle: '스튜던트 비가 만드는 것들',
      bookStoryTitle: '소설 (내 이름은 시리즈)',
      bookStoryDesc:
        '인간의 지식을 배우기 위해 인간 세상으로 파견된 동물 요원들의 사연과 모험, 성장을 담은 소설 시리즈입니다. 각 동물의 이야기를 통해 AI 시대의 인간과 사회를 은유적으로 그려냅니다.',
      bookKnowledgeTitle: '지식서 (지식 노트 시리즈)',
      bookKnowledgeDesc:
        '동물지능 시리즈와 함께 읽을 수 있는 짧은 교육용 지식서 시리즈입니다. 동물 요원들이 인간에게서 배운 지식을 정리하는 동시에, AI 시대의 새로운 교과서와 배움은 어떤 모습이어야 할지 상상해 보는 Student B의 실험이기도 합니다.',
      comicsTitle: '만화 (세상관찰기 시리즈)',
      comicsDesc:
        '동물지능 캐릭터들의 시선을 통해 AI 시대 인간의 삶과 사회를 관찰하고, 그 속의 모순과 변화를 풍자와 유머로 풀어낸 만화 시리즈입니다.',
      charactersAlt:
        'Animal Intelligence 주요 캐릭터: Red Fox, Blue Bird, Green Sea Turtle, Capybara, Beaglier, Bunny, Raccoon, White Giraffe, Korat Cat, Barbary Lion, Squirrel, Black Panther',
    },
    ja: {
      staffTitle: 'スチューデント・ビー チーム',
      ceoTitle: '創作チーム',
      ceoDesc: `スチューデント・ビーの創作チームは、政策学と人工知能を専攻した文章の作家と、デザインと言語教育学を専攻した絵の作家、二人のきょうだいが率いています。今の時代に必要なのは、未来と人間らしさを語る新しいストーリーテリングだと信じ、「21世紀の新しい寓話」 動物知能シリーズを作ることに専念しています。`,
      techLabTitle: 'テックラボ',
      techLabDesc: `スチューデント・ビー テックラボは、動物知能「知識ノート」の制作を準備しています。電気工学博士のJosephとコンピュータ工学修士のWillが、動物知能の物語をもとに新しいデジタルコンテンツを企画しています。`,
      bizTitle: 'ビジネスチーム',
      bizDesc:
        'JinはノースウェスタンでMBAを取得し、IP企画を担当しています。Guineaは出版と広報を担当しています。',
      advisorTitle: '顧問',
      advisorDesc:
        'スチューデント・ビーのIP事業全般についての助言は、ハナ特許法人の顧問であるシン・チャンジュン弁理士が担っています。',
      studentBTitle: 'スチューデント・ビーについて',
      studentBDesc:
        'スチューデントは、『動物知能（Animal Intelligence）』という一つの世界観のもと、漫画、小説、知識ノート、アニメーションなど多様なコンテンツを作る出版社であり、IPスタジオです。AI時代を生きる人々に、新しい楽しさと意味を伝える「21世紀の新しい寓話」を創作することを目標としています。',
      whatWeMakeTitle: 'スチューデント・ビーが作るもの',
      bookStoryTitle: '小説（私の名前はシリーズ）',
      bookStoryDesc:
        '人間の知識を学ぶために人間の世界へ派遣された動物エージェントたちの物語と冒険、成長を描いた小説シリーズです。それぞれの動物の物語を通して、AI時代の人間と社会を比喩的に描きます。',
      bookKnowledgeTitle: '知識書（知識ノートシリーズ）',
      bookKnowledgeDesc:
        '動物知能シリーズとあわせて読める、短い教育用の知識書シリーズです。動物エージェントたちが人間から学んだ知識を整理すると同時に、AI時代の新しい教科書と学びはどのような姿であるべきかを想像する、Student Bの実験でもあります。',
      comicsTitle: '漫画（世界観察記シリーズ）',
      comicsDesc:
        '動物知能のキャラクターたちの視線を通してAI時代の人間の暮らしと社会を観察し、その中の矛盾と変化を風刺とユーモアで描いた漫画シリーズです。',
      charactersAlt:
        'Animal Intelligence の主なキャラクター: Red Fox, Blue Bird, Green Sea Turtle, Capybara, Beaglier, Bunny, Raccoon, White Giraffe, Korat Cat, Barbary Lion, Squirrel, Black Panther',
    },
  }

  const t = translations[language]

  const whatWeMakeSection = (
    <div className="about-section what-we-make">
      <h2>{t.whatWeMakeTitle}</h2>
      <div className="key-areas-grid">
        <div className="key-area-card">
          <div className="key-area-icon">
            <i className="fas fa-comments"></i>
          </div>
          <h3>{t.comicsTitle}</h3>
          <p>{t.comicsDesc}</p>
        </div>
        <div className="key-area-card">
          <div className="key-area-icon">
            <i className="fas fa-book"></i>
          </div>
          <h3>{t.bookStoryTitle}</h3>
          <p>{t.bookStoryDesc}</p>
        </div>
        <div className="key-area-card">
          <div className="key-area-icon">
            <i className="fas fa-book-open"></i>
          </div>
          <h3>{t.bookKnowledgeTitle}</h3>
          <p>{t.bookKnowledgeDesc}</p>
        </div>
      </div>
    </div>
  )

  const staffSection = (
    <div className="about-section about-staff">
      <h2>{t.staffTitle}</h2>
      {language !== 'en' &&
        t.studentBDesc.split('\n\n').map(
          (paragraph, index) =>
            paragraph.trim() && <p key={`staff-intro-${index}`}>{paragraph.trim()}</p>
        )}

      <div className="staff-role">
        <h3>{t.ceoTitle}</h3>
        {t.ceoDesc.split('\n\n').map(
          (paragraph, index) =>
            paragraph.trim() && <p key={index}>{paragraph.trim()}</p>
        )}
        <p className="staff-contact-email">artdirector [at] student-b.com</p>
      </div>

      <div className="staff-role">
        <h3>{t.techLabTitle}</h3>
        {t.techLabDesc.split('\n\n').map(
          (paragraph, index) =>
            paragraph.trim() && <p key={index}>{paragraph.trim()}</p>
        )}
        <p className="staff-contact-email">techlab [at] student-b.com</p>
      </div>

      {language === 'en' && (
      <div className="staff-role">
        <h3>{t.bizTitle}</h3>
        <p>{t.bizDesc}</p>
        <p className="staff-contact-email">
          ipbusiness [at] student-b.com
          <br />
          sns [at] student-b.com
        </p>
      </div>
      )}

      <div className="staff-role">
        <h3>{t.advisorTitle}</h3>
        <p>{t.advisorDesc}</p>
      </div>
    </div>
  )

  return (
    <div className="aiu-page">
      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
        <div key={n} className={`aiu-paw-bg aiu-paw-bg--${n}`} aria-hidden="true">
          <img src="/images/icon/paw.svg" alt="" />
        </div>
      ))}
      <Header />
      <div className="aiu-main">
        <section className="about-content-section about-prose-page">
          <div className="container aiu-characters-wrap aiu-characters-wrap--lead">
            <figure className="aiu-main-characters">
              <img
                src="/images/aiu-project/main-characters.png"
                alt={t.charactersAlt}
              />
            </figure>
          </div>

          <div className="container about-prose">
            {language === 'en' && (
            <div className="about-section about-student-b">
              <h2>{t.studentBTitle}</h2>
              {t.studentBDesc.split('\n\n').map(
                (paragraph, index) =>
                  paragraph.trim() && <p key={index}>{paragraph.trim()}</p>
              )}
            </div>
            )}

            {language !== 'en' ? (
              <>
                {staffSection}
                {whatWeMakeSection}
              </>
            ) : (
              <>
                {whatWeMakeSection}
                {staffSection}
              </>
            )}
          </div>
        </section>
        <ContactSection />
      </div>
      <Footer />
    </div>
  )
}
