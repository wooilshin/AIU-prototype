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

Will studied public policy at Harvard and computer science at the University of Pennsylvania. He develops AI-powered character-based games at Student B’s Tech Lab.`,
      bizTitle: 'Biz Team',
      bizDesc: `Jin works on IP planning. Guinea handles publishing and publicity.`,
      advisorTitle: 'Advisor',
      advisorDesc:
        'Chang Joon Shin is a Senior Advisor and Patent Attorney at Hana IP Law firm. He also serves as an advisor to Student B.',
      studentBTitle: 'About Student B',
      studentBDesc: `Student B is an independent IP studio dedicated to creating and publishing stories from the Animal Intelligence Universe (AIU).

We are a small studio with a big dream: to create fables for the 21st century—adventure fiction that holds a mirror to human society, short stories and comic books that capture the joys and sorrows of our times, and books that offer new ways to navigate an age in which the very meaning of knowledge is changing.`,
      whatWeMakeTitle: 'What We Make',
      bookStoryTitle: 'The Animal Intelligence Story (YA Novel)',
      bookStoryDesc:
        'Student B creates a fantasy novel series centered on animal agents who infiltrate the human world in pursuit of knowledge. Planned as a seven-book saga, the series carries a message of hope embodied in the animal agents’ motto: “Life will always find a way.”',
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
        'Jin은 IP 기획을 담당하고 있습니다. Guinea는 출판 및 홍보를 담당하고 있습니다.',
      advisorTitle: '자문',
      advisorDesc:
        '스튜던트 비의 IP사업 전반에 대한 자문은 하나특허법인의 고문 신창준 변리사가 맡고 있습니다.',
      studentBTitle: '스튜던트 비에 대하여',
      studentBDesc: `스튜던트 비는 동물지능 세계(AIU)의 이야기를 만들고 펴내는 독립 IP 스튜디오입니다.

우리는 21세기의 우화를 만들겠다는 큰 꿈을 가진 작은 스튜디오입니다. 인간 사회를 비추는 모험 소설, 우리 시대의 기쁨과 슬픔을 담은 단편과 만화, 그리고 지식의 의미 자체가 달라지는 시대를 헤쳐 나갈 새로운 길을 보여 주는 책을 만들고자 합니다.`,
      whatWeMakeTitle: '스튜던트 비가 만드는 것들',
      bookStoryTitle: '내 이름은 시리즈 (청소년 소설)',
      bookStoryDesc:
        '스튜던트 비는 지식을 찾아 인간 세계로 들어간 동물 요원들을 중심으로 한 판타지 소설 시리즈를 만들고 있습니다. 일곱 권으로 기획된 이 시리즈는 동물 요원들의 좌우명 “삶은 언제나 길을 찾는다.”에 담긴 희망의 메시지를 전합니다.',
      bookKnowledgeTitle: '지식 노트 시리즈',
      bookKnowledgeDesc:
        '스튜던트 비는 이야기 시리즈와 함께 읽을 수 있는 짧은 논픽션 소책자도 펴내고 있습니다. 동물 요원들이 스스로의 문명을 세우기 위해 쓴 안내서로 구상된 이 책들은, AI 시대에 다음 세대가 어떤 지식을 필요로 할지 탐구합니다.',
      comicsTitle: '세상관찰기 & 내 이름은 시리즈',
      comicsDesc:
        '동물지능 세계의 캐릭터들이 등장하는 이 책들은 풍자와 따뜻한 이야기로 AI 시대의 불안과 슬픔, 부조리를 그립니다. 주로 어른을 위해 썼지만, 모든 연령의 독자가 읽을 수 있습니다.',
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
        'JinはIP企画を担当しています。Guineaは出版と広報を担当しています。',
      advisorTitle: '顧問',
      advisorDesc:
        'スチューデント・ビーのIP事業全般についての助言は、ハナ特許法人の顧問であるシン・チャンジュン弁理士が担っています。',
      studentBTitle: 'スチューデント・ビーについて',
      studentBDesc: `スチューデント・ビーは、動物知能の世界（AIU）の物語を創作し、出版する独立したIPスタジオです。

私たちは、21世紀の寓話をつくるという大きな夢を持つ小さなスタジオです。人間社会を映し出す冒険小説、私たちの時代の喜びと悲しみを描く短編と漫画、そして知識の意味そのものが変わりつつある時代を生きるための新しい道を示す本をつくりたいと考えています。`,
      whatWeMakeTitle: 'スチューデント・ビーが作るもの',
      bookStoryTitle: '私の名前はシリーズ（YA小説）',
      bookStoryDesc:
        'スチューデント・ビーは、知識を求めて人間の世界へ入った動物エージェントたちを中心とするファンタジー小説シリーズを制作しています。全7巻として構想されたこのシリーズは、動物エージェントたちのモットー「命は必ず道を見つける。」に込められた希望のメッセージを伝えます。',
      bookKnowledgeTitle: '知識ノートシリーズ',
      bookKnowledgeDesc:
        'スチューデント・ビーは、物語シリーズとあわせて読める短いノンフィクションの小冊子も出版しています。動物エージェントたちが自分たち自身の文明を築くために書いた案内書として構想されたこれらの冊子は、AI時代に次の世代がどのような知識を必要とするかを探ります。',
      comicsTitle: '世界観察記 & 私の名前はシリーズ',
      comicsDesc:
        '動物知能の世界のキャラクターたちが登場するこれらの本は、風刺と心のこもった物語を通して、AI時代の不安や悲しみ、不条理を描きます。主に大人のために書かれていますが、あらゆる年齢の読者が楽しめます。',
      charactersAlt:
        'Animal Intelligence の主なキャラクター: Red Fox, Blue Bird, Green Sea Turtle, Capybara, Beaglier, Bunny, Raccoon, White Giraffe, Korat Cat, Barbary Lion, Squirrel, Black Panther',
    },
  }

  const t = translations[language]

  const willProfileUrl = 'https://willshin.student-b.com/will'
  const aliceProfileUrl = 'https://willshin.student-b.com/alice'
  const josephProfileUrl = 'https://willshin.student-b.com/joseph'

  // Open a profile page in a small popup window (falls back to a new tab if blocked).
  const openProfile = (url: string, windowName: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const width = 560
    const height = 760
    const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2))
    const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2))
    const popup = window.open(
      url,
      windowName,
      `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    )
    if (popup) {
      popup.opener = null
      popup.focus()
    } else {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  // In the English staff text, a paragraph starting with the person's first name links to their profile.
  const profiles: [string, string, string][] = [
    ['Will', willProfileUrl, 'willshin-profile'],
    ['Alice', aliceProfileUrl, 'aliceshin-profile'],
    ['Joseph', josephProfileUrl, 'josephchun-profile'],
  ]

  const renderProfileParagraph = (paragraph: string) => {
    const text = paragraph.trim()
    const match = language === 'en' && profiles.find(([name]) => text.startsWith(`${name} `))
    if (match) {
      const [name, url, windowName] = match
      return (
        <>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={openProfile(url, windowName)}
            style={{ color: '#4a90e2', textDecoration: 'underline', cursor: 'pointer' }}
          >
            {name}
          </a>
          {text.slice(name.length)}
        </>
      )
    }
    return text
  }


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
            paragraph.trim() && <p key={index}>{renderProfileParagraph(paragraph)}</p>
        )}
        <p className="staff-contact-email">artdirector [at] student-b.com</p>
      </div>

      <div className="staff-role">
        <h3>{t.techLabTitle}</h3>
        {t.techLabDesc.split('\n\n').map(
          (paragraph, index) =>
            paragraph.trim() && <p key={index}>{renderProfileParagraph(paragraph)}</p>
        )}
        <p className="staff-contact-email">techlab [at] student-b.com</p>
      </div>

      {language === 'en' && (
      <div className="staff-role">
        <h3>{t.bizTitle}</h3>
        <p>{t.bizDesc}</p>
        <p className="staff-contact-email">sns [at] student-b.com</p>
      </div>
      )}

      <div className="staff-role">
        <h3>{t.advisorTitle}</h3>
        <p>{t.advisorDesc}</p>
        {language === 'en' && (
          <p className="staff-contact-email">ipbusiness [at] student-b.com</p>
        )}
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
