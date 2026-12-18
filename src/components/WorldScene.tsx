import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  List,
  RotateCcw,
  ScrollText,
  Sparkles,
} from 'lucide-react';

interface WorldSceneProps {
  onMissionComplete: () => void;
}

type StoryStage = 'selection' | 'story' | 'challenge' | 'failure' | 'complete';

const MURONG_EXPRESSIONS: Record<StoryStage, string> = {
  selection: 'mry_goldsect_neutral.png',
  story: 'mry_goldsect_neutral.png',
  challenge: 'mry_goldsect_surprised.png',
  failure: 'mry_goldsect_sad.png',
  complete: 'mry_goldsect_smile.png',
};

interface Companion {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
  source: string;
  greeting: string;
}

const COMPANIONS: Companion[] = [
  {
    id: 'murong-yi',
    name: 'Murong Yi',
    title: 'Thiếu hiệp áo trắng',
    description: 'Thân thiện, luôn sẵn lòng giúp đỡ.',
    image: '/assets/characters/murong-yi.jpg',
    source: 'https://linxuelian.itch.io/charres-xxwx-murongyi',
    greeting: 'Đừng vội. Ta cùng cậu đọc kỹ dấu ấn này.',
  },
  {
    id: 'yuan-sanshan',
    name: 'Yuan Sanshan',
    title: 'Kiếm khách trầm lặng',
    description: 'Ít nói, vẻ ngoài lạnh lùng nhưng chu đáo.',
    image: '/assets/characters/yuan-sanshan.jpg',
    source: 'https://linxuelian.itch.io/charres-yuansanshan',
    greeting: 'Quan sát chữ khắc trên cửa. Đáp án nằm ngay trong bài.',
  },
  {
    id: 'yang-ertian',
    name: 'Yang Ertian',
    title: 'Thiếu hiệp phóng khoáng',
    description: 'Bộc trực, nhiệt tình và luôn sẵn sàng hành động.',
    image: '/assets/characters/yang-ertian.jpg',
    source: 'https://linxuelian.itch.io/charres-yangertian',
    greeting: 'Thử xem cánh cửa này giấu bí mật gì nào!',
  },
];

const STORY_STAGE_KEY = 'otome-story-stage';
const COMPANION_KEY = 'otome-companion';
const TRUST_KEY = 'otome-trust';
const FAILURES_KEY = 'otome-failures';
const CORRECT_ANSWER = 'ren';

function getStoredCompanion(): Companion | undefined {
  if (typeof window === 'undefined') return undefined;
  const savedId = window.localStorage.getItem(COMPANION_KEY);
  return COMPANIONS.find((companion) => companion.id === savedId);
}

function getStoredStage(): StoryStage {
  if (typeof window === 'undefined') return 'selection';
  const savedStage = window.localStorage.getItem(STORY_STAGE_KEY);
  if (
    savedStage === 'story' ||
    savedStage === 'challenge' ||
    savedStage === 'failure' ||
    savedStage === 'complete'
  ) {
    return getStoredCompanion() ? savedStage : 'selection';
  }
  return 'selection';
}

function getStoredCount(key: string, defaultValue: number): number {
  if (typeof window === 'undefined') return defaultValue;
  const storedValue = window.localStorage.getItem(key);
  if (storedValue === null) return defaultValue;
  const savedValue = Number(storedValue);
  return Number.isInteger(savedValue) && savedValue >= 0
    ? savedValue
    : defaultValue;
}

function Landscape() {
  return (
    <svg
      className="story-landscape"
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Thư khố cổ nép bên núi và dòng suối"
    >
      <defs>
        <linearGradient id="story-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#b8d2cf" />
          <stop offset=".62" stopColor="#e1dfc8" />
          <stop offset="1" stopColor="#dfc99d" />
        </linearGradient>
        <linearGradient id="story-water" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#92b9b6" />
          <stop offset="1" stopColor="#588d91" />
        </linearGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#story-sky)" />
      <circle cx="934" cy="112" r="52" fill="#f3dea8" opacity=".8" />
      <path
        d="M0 371 94 315l69 15 115-141 39 5 78 126 86 37 104-165 40-7 130 175 94-48 103 34 85-80 54 7 110 107v171H0Z"
        fill="#8ba9a4"
      />
      <path d="M0 408q126-93 278-36 107 40 192 5 160-66 293 11 124 72 240 19 111-49 197 1v212H0Z" fill="#a2b28d" />
      <path d="M0 435q180-91 340-21 124 55 247-3 136-62 267 22 161 100 346 8v179H0Z" fill="#789578" />
      <path
        d="M740 356q115 8 175 57 57 46 94 53 73 12 191-40v194H737q49-54 57-103 10-66-54-161Z"
        fill="url(#story-water)"
      />
      <path d="M0 488q158-64 329-14 129 38 259 2 72-20 142-18-45 79-43 162H0Z" fill="#c3a97c" />
      <g>
        <path d="M500 335h232v135H500z" fill="#c7ad88" stroke="#725744" strokeWidth="5" />
        <path d="M477 343q18-42 44-48h189q31 6 46 48Z" fill="#8f493d" stroke="#5d4034" strokeWidth="7" />
        <path d="M453 347q35-9 68-48h190q40 37 73 48l-8 12H461Z" fill="#a95343" stroke="#63453a" strokeWidth="6" />
        <rect x="583" y="383" width="63" height="88" fill="#60483b" />
        <rect x="561" y="359" width="112" height="28" fill="#eee0bd" stroke="#8e6e4a" strokeWidth="3" />
        <text x="617" y="380" textAnchor="middle" fill="#874738" fontSize="19" fontFamily="serif">藏书阁</text>
      </g>
      <path d="M0 486q150-43 320-12" fill="none" stroke="#eee0bd" strokeWidth="5" opacity=".5" />
    </svg>
  );
}

function LibraryInterior() {
  return (
    <svg
      className="story-landscape"
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Nội điện thư khố với cánh cửa gỗ khắc chữ Hán"
    >
      <defs>
        <linearGradient id="library-wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6d5142" />
          <stop offset=".18" stopColor="#a77c5d" />
          <stop offset=".19" stopColor="#e6d3ad" />
          <stop offset="1" stopColor="#ad8764" />
        </linearGradient>
        <linearGradient id="library-door" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#8d5540" />
          <stop offset="1" stopColor="#4d342d" />
        </linearGradient>
        <linearGradient id="library-floor" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#957354" />
          <stop offset="1" stopColor="#473a34" />
        </linearGradient>
      </defs>
      <rect width="1200" height="620" fill="url(#library-wall)" />
      <path d="M0 0h1200v95H0z" fill="#49352f" />
      <path d="M0 83h1200v18H0z" fill="#9d7051" />
      <path d="M0 96h1200v15H0z" fill="#4a372e" />
      <g fill="#f3e7c9" stroke="#745741" strokeWidth="9">
        <path d="M100 121h220v224H100z" />
        <path d="M350 121h220v224H350z" />
        <path d="M630 121h220v224H630z" />
        <path d="M880 121h220v224H880z" />
      </g>
      <g stroke="#9e8062" strokeWidth="5" opacity=".8">
        <path d="M210 121v224M100 233h220M460 121v224M350 233h220M740 121v224M630 233h220M990 121v224M880 233h220" />
      </g>
      <path d="M0 358h1200v37H0z" fill="#684938" />
      <path d="M0 395h1200v225H0z" fill="url(#library-floor)" />
      <path d="M0 395h1200" stroke="#d0aa72" strokeWidth="8" />
      <path d="M420 620 540 395h120l120 225" fill="#bd9869" opacity=".48" />
      <g>
        <path d="M470 237h260v310H470z" fill="url(#library-door)" stroke="#d5b67b" strokeWidth="10" />
        <path d="M493 260h214v264H493z" fill="none" stroke="#d0a76d" strokeWidth="5" />
        <path d="M600 260v264M493 392h214" stroke="#c79b61" strokeWidth="4" />
        <circle cx="578" cy="397" r="8" fill="#e1c47f" />
        <circle cx="622" cy="397" r="8" fill="#e1c47f" />
        <path d="M445 248h310l-29-39H474z" fill="#563b31" stroke="#d0a76d" strokeWidth="5" />
        <rect x="548" y="284" width="104" height="78" rx="4" fill="#f2e3bf" stroke="#b48b55" strokeWidth="5" />
        <text x="600" y="339" textAnchor="middle" fill="#8f493d" fontSize="48" fontFamily="serif">人</text>
      </g>
      <g fill="#402f2b">
        <path d="M0 111h35v509H0zM1165 111h35v509h-35z" />
        <path d="M64 111h18v265H64zM1118 111h18v265h-18z" />
      </g>
      <path d="M0 572q600-72 1200 0v48H0Z" fill="#392f2b" opacity=".45" />
    </svg>
  );
}

export const WorldScene: React.FC<WorldSceneProps> = ({ onMissionComplete }) => {
  const [companion, setCompanion] = useState(getStoredCompanion);
  const [stage, setStage] = useState<StoryStage>(getStoredStage);
  const [logOpen, setLogOpen] = useState(false);
  const [trust, setTrust] = useState(() =>
    getStoredCount(`${TRUST_KEY}-${getStoredCompanion()?.id ?? 'new'}`, 3)
  );
  const [failedAttempts, setFailedAttempts] = useState(() =>
    getStoredCount(`${FAILURES_KEY}-${getStoredCompanion()?.id ?? 'new'}`, 0)
  );
  const isObstacleScene = stage === 'challenge' || stage === 'failure' || stage === 'complete';

  const chooseCompanion = (nextCompanion: Companion) => {
    setCompanion(nextCompanion);
    setTrust(getStoredCount(`${TRUST_KEY}-${nextCompanion.id}`, 3));
    setFailedAttempts(getStoredCount(`${FAILURES_KEY}-${nextCompanion.id}`, 0));
    window.localStorage.setItem(COMPANION_KEY, nextCompanion.id);
    window.localStorage.setItem(STORY_STAGE_KEY, 'selection');
    setStage('selection');
  };

  const beginChallenge = () => {
    window.localStorage.setItem(STORY_STAGE_KEY, 'story');
    setStage('story');
  };

  const approachObstacle = () => {
    window.localStorage.setItem(STORY_STAGE_KEY, 'challenge');
    setStage('challenge');
  };

  const answerQuestion = (answer: string) => {
    if (answer === CORRECT_ANSWER) {
      window.localStorage.setItem(STORY_STAGE_KEY, 'complete');
      setStage('complete');
      onMissionComplete();
      return;
    }

    const nextTrust = Math.max(0, trust - 1);
    const nextFailures = failedAttempts + 1;
    setTrust(nextTrust);
    setFailedAttempts(nextFailures);
    window.localStorage.setItem(`${TRUST_KEY}-${companion?.id ?? 'new'}`, String(nextTrust));
    window.localStorage.setItem(`${FAILURES_KEY}-${companion?.id ?? 'new'}`, String(nextFailures));
    window.localStorage.setItem(STORY_STAGE_KEY, 'failure');
    setStage('failure');
  };

  const retryChallenge = () => {
    window.localStorage.setItem(STORY_STAGE_KEY, 'challenge');
    setStage('challenge');
  };

  return (
    <section className={`otome-panel${isObstacleScene ? ' is-obstacle' : ''}`} aria-label="Chương truyện: Cánh cửa thư khố">
      <div className={`otome-stage${isObstacleScene ? ' is-obstacle-scene' : ''}${stage === 'selection' ? ' is-selection-scene' : ''}`}>
        {isObstacleScene ? <LibraryInterior /> : <Landscape />}
        <div className="story-atmosphere" />
        <div className="story-location">
          <span className="story-location-dot" />
          <span>青竹镇</span>
          <span aria-hidden="true">·</span>
          <span>{isObstacleScene ? 'Nội điện thư khố' : 'Sơn môn'}</span>
        </div>
        <div className="story-chapter">CHƯƠNG 1 <span>·</span> DẤU ẤN NHẬP MÔN</div>
        <div className="scene-menu">
          <button type="button" onClick={() => setLogOpen((open) => !open)} aria-expanded={logOpen}>
            <ScrollText size={14} /> Nhật ký
          </button>
          <Link to="/path"><List size={14} /> Mục lục</Link>
        </div>
        {logOpen && (
          <aside className="story-log" aria-label="Nhật ký chương">
            <strong>Nhật ký · Chương 1</strong>
            <p>Trang sách đầu tiên bị phong ấn trong thư khố. Đồng hành cùng {companion?.name ?? 'một thiếu hiệp'} để giải dấu ấn 人.</p>
            <span>Bài học liên quan: 人 · rén · người</span>
          </aside>
        )}

        {companion?.id === 'murong-yi' ? (
          <div className="vn-character" key={MURONG_EXPRESSIONS[stage]}>
            <img
              src={`/assets/characters/murong-yi-gold-sect/${MURONG_EXPRESSIONS[stage]}`}
              alt={`${companion.name}, ${stage === 'failure' ? 'buồn' : stage === 'complete' ? 'mỉm cười' : stage === 'challenge' ? 'ngạc nhiên' : 'điềm tĩnh'}`}
            />
            <span>{companion.name}</span>
          </div>
        ) : companion && (
          <div className="companion-preview">
            <span>ẢNH GIỚI THIỆU · {companion.name}</span>
            <img src={companion.image} alt={`Ảnh giới thiệu nhân vật ${companion.name}`} />
          </div>
        )}

        <div className="story-dialogue">
          <div className="dialogue-nameplate">
            {stage === 'selection' ? 'DẪN TRUYỆN' : companion?.name}
          </div>
          <div className="dialogue-heading">
            <div>
              <span className="dialogue-kicker">{stage === 'selection' ? 'CHỌN NGƯỜI ĐỒNG HÀNH' : stage === 'story' ? 'TRƯỚC CHƯỚNG NGẠI VẬT' : 'CHƯỚNG NGẠI · BÀI 0'}</span>
              <h2>
                {stage === 'selection' && 'Một trang sách bị phong ấn'}
                {stage === 'story' && 'Dấu chân dừng trước cửa thư khố'}
                {stage === 'challenge' && 'Cánh cửa thư khố'}
                {stage === 'failure' && 'Trận pháp khép lại'}
                {stage === 'complete' && 'Trang sách đã mở'}
              </h2>
            </div>
            {companion && (
              <div className="trust-meter" aria-label={`Tín nhiệm ${trust} trên 3`}>
                <span>TÍN NHIỆM</span>
                <div>
                  {[0, 1, 2].map((heart) => (
                    <Heart
                      key={heart}
                      size={16}
                      fill={heart < trust ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <p className="dialogue-text">
            {stage === 'selection' &&
              (companion
                ? `Chọn người đồng hành cho chặng đầu tiên. ${companion.greeting}`
                : 'Trang sách đầu tiên bị khóa sau một câu đố. Hãy chọn một người đồng hành cùng bạn khám phá thư khố.')}
            {stage === 'story' &&
              `${companion?.greeting ?? 'Người đồng hành khẽ gật đầu.'} Phía trước là cửa thư khố. Dấu chữ trên cửa sẽ dẫn tới trang sách bị mất.`}
            {stage === 'challenge' &&
              `${companion?.greeting ?? 'Hãy quan sát dấu ấn trên cánh cửa.'} Cậu có nhớ chữ 人 đọc thế nào không?`}
            {stage === 'failure' &&
              'Đáp án chưa khớp với dấu ấn. Cánh cửa khép lại, đồng hành mất một chút tín nhiệm; tiến độ học của bạn vẫn được giữ nguyên.'}
            {stage === 'complete' &&
              'Chính xác! 人 đọc là rén, nghĩa là “người”. Cánh cửa mở ra và trang sách đầu tiên đã được khôi phục.'}
          </p>

          {stage === 'selection' && (
            <>
              <div className="companion-options" aria-label="Chọn nhân vật đồng hành">
                {COMPANIONS.map((option) => (
                  <button
                    className={`companion-option${companion?.id === option.id ? ' is-selected' : ''}`}
                    key={option.id}
                    type="button"
                    aria-pressed={companion?.id === option.id}
                    onClick={() => chooseCompanion(option)}
                  >
                    <img src={option.image} alt="" />
                    <span>
                      <strong>{option.name}</strong>
                      <small>{option.title}</small>
                      <small className="companion-trait">{option.description}</small>
                    </span>
                  </button>
                ))}
              </div>
              <div className="dialogue-actions">
                <button
                  type="button"
                  className="story-primary-button"
                  onClick={beginChallenge}
                  disabled={!companion}
                >
                  Bắt đầu câu chuyện
                  <ArrowRight size={16} />
                </button>
              </div>
            </>
          )}

          {stage === 'story' && (
            <div className="dialogue-actions">
              <button type="button" className="story-primary-button" onClick={approachObstacle}>
                Tiến đến chướng ngại vật
                <ArrowRight size={16} />
              </button>
              <span className="story-no-penalty"><BookOpen size={14} /> Có thể ôn Bài 0 bất cứ lúc nào</span>
            </div>
          )}

          {stage === 'challenge' && (
            <div className="story-challenge">
              <div className="challenge-question">
                <span>BÀI 0 · NHẬN DIỆN PINYIN</span>
                <p>Chọn cách đọc đúng của chữ <strong className="font-hanzi">人</strong></p>
              </div>
              <div className="challenge-answers">
                {[
                  { id: 'ren', label: 'rén · thanh 2' },
                  { id: 'ren3', label: 'rěn · thanh 3' },
                  { id: 'ren4', label: 'rèn · thanh 4' },
                ].map((answer) => (
                  <button
                    className="challenge-answer"
                    key={answer.id}
                    type="button"
                    onClick={() => answerQuestion(answer.id)}
                  >
                    {answer.label}
                  </button>
                ))}
              </div>
              <Link className="lesson-review-link" to="/lesson/0">
                <BookOpen size={15} />
                Ôn lại kiến thức Bài 0
              </Link>
            </div>
          )}

          {stage === 'failure' && (
            <div className="story-outcome is-failure" role="status">
              <p>
                <strong>Gợi ý:</strong> Pinyin dùng chữ cái Latin để ghi cách đọc. Với 人,
                âm đọc là <strong>rén</strong> (thanh 2). Tín nhiệm còn {trust}/3
                {failedAttempts > 1 ? ` · Lần thử ${failedAttempts}` : ''}.
              </p>
              <div className="dialogue-actions">
                <button type="button" className="story-primary-button" onClick={retryChallenge}>
                  Đã hiểu, thử lại
                  <RotateCcw size={15} />
                </button>
                <Link className="lesson-review-link" to="/lesson/0">
                  Ôn Bài 0 trước
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          )}

          {stage === 'complete' && (
            <div className="story-outcome is-complete" role="status">
              <p>
                <CheckCircle2 size={17} />
                <span>Hoàn thành chướng ngại · Đã mở ghi chép truyện tiếp theo</span>
              </p>
              <div className="dialogue-actions">
                <Link className="story-primary-button" to="/path">
                  Xem lộ trình học
                  <ArrowRight size={16} />
                </Link>
                <span className="story-no-penalty"><Sparkles size={14} /> Không mất EXP khi thử sai</span>
              </div>
            </div>
          )}

          <div className="art-credit">
            Ảnh giới thiệu nhân vật của LinXueLian ·{' '}
            {companion ? (
              <a href={companion.source} target="_blank" rel="noreferrer">
                xem nguồn và giấy phép
              </a>
            ) : (
              <a href="https://linxuelian.itch.io/" target="_blank" rel="noreferrer">
                xem các bộ nhân vật
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="otome-caption">
        <span>{isObstacleScene ? 'Cảnh chướng ngại · Nội điện thư khố' : 'Phân cảnh truyện tương tác'}</span>
        <span>Tiến triển bằng hội thoại và lựa chọn · Không cần điều khiển di chuyển</span>
      </div>
    </section>
  );
};
