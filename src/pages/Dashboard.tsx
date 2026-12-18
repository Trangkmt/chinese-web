import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  ScrollText,
  Swords,
} from 'lucide-react';
import { DailyQuest, LearnerProfile } from '../types/rpg';
import { WorldScene } from '../components/WorldScene';

interface DashboardProps {
  profile: LearnerProfile;
  quests: DailyQuest[];
}

export const Dashboard: React.FC<DashboardProps> = ({ profile, quests }) => {
  const [storyMissionComplete, setStoryMissionComplete] = useState(
    () => window.localStorage.getItem('otome-story-stage') === 'complete'
  );
  const [lessonZeroComplete] = useState(
    () => window.localStorage.getItem('lesson-0-complete') === 'true'
  );
  const dashboardQuests = quests.map((quest) =>
    quest.id === 'lesson-0'
      ? {
          ...quest,
          current: lessonZeroComplete ? 1 : 0,
          completed: lessonZeroComplete,
        }
      : quest
  );
  const dailyProgress = Math.min(
    100,
    Math.round((profile.minutesToday / profile.dailyGoalMinutes) * 100)
  );
  const completedQuests = dashboardQuests.filter((quest) => quest.completed).length;

  return (
    <div className="game-dashboard">
      <header className="dashboard-heading">
        <div>
          <div className="dashboard-eyebrow">
            <span className="eyebrow-line" />
            <span>Hành trình của bạn</span>
          </div>
          <h1>青竹镇 <span>· Thư khố nhập môn</span></h1>
          <p>Chào mừng trở lại, {profile.name}. Một trang sách cổ đang chờ được giải phong ấn.</p>
        </div>
        <div className="chapter-badge">
          <ScrollText size={17} />
          <span>CHƯƠNG 1</span>
          <strong>Cánh cửa thư khố</strong>
        </div>
      </header>

      <WorldScene onMissionComplete={() => setStoryMissionComplete(true)} />

      <section className="journey-grid" aria-label="Tiến trình hành trình">
        <article className="story-card">
          <div className="story-card-top">
            <span className="story-label"><Swords size={15} /> NHIỆM VỤ CỐT TRUYỆN</span>
            <span className="story-step">{storyMissionComplete ? '02' : '01'} / 04</span>
          </div>
          <h2>{storyMissionComplete ? 'Trang sách đầu tiên' : 'Dấu ấn nhập môn'}</h2>
          <p>
            {storyMissionComplete
              ? 'Bạn đã giải câu đố Bài 0 và mở được cánh cửa thư khố. Chặng tiếp theo đã sẵn sàng.'
              : 'Chọn một người đồng hành, vận dụng kiến thức Bài 0 để mở cánh cửa thư khố.'}
          </p>
          <div className="story-objective">
            <span className={storyMissionComplete ? 'objective-marker is-complete' : 'objective-marker'} />
            <span>{storyMissionComplete ? 'Đã khôi phục trang sách đầu tiên' : 'Giải câu đố 人 · rén · người'}</span>
            <span className="objective-status">{storyMissionComplete ? 'HOÀN THÀNH' : 'ĐANG CHỜ'}</span>
          </div>
          <div className="story-footer">
            <span><CheckCircle2 size={14} /> {storyMissionComplete ? 'Chặng tiếp theo đã mở' : 'Sai đáp án? Có thể ôn và thử lại'}</span>
            <Link to="/path">Nhật ký hành trình <ArrowRight size={15} /></Link>
          </div>
        </article>

        <article className="daily-card">
          <div className="daily-card-heading">
            <div>
              <span className="story-label"><Clock3 size={15} /> LUYỆN TẬP HÔM NAY</span>
              <h2>Nhiệm vụ giang hồ</h2>
            </div>
            <span className="quest-count">{completedQuests}/{dashboardQuests.length}</span>
          </div>
          <div className="daily-quest-list">
            {dashboardQuests.map((quest) => (
              <div className="daily-quest" key={quest.id}>
                <CheckCircle2 className={quest.completed ? 'quest-check is-done' : 'quest-check'} size={18} />
                <div className="quest-copy">
                  <p className={quest.completed ? 'quest-title is-done' : 'quest-title'}>{quest.title}</p>
                  <span>
                    {quest.current}/{quest.target} hoàn thành
                    {quest.rewardExp > 0 && <> · <strong>+{quest.rewardExp} EXP</strong></>}
                    {quest.rewardExp === 0 && ' · Bài nhập môn'}
                  </span>
                </div>
                {!quest.completed && (
                  <Link to={quest.route} aria-label={`Thực hiện: ${quest.title}`}>
                    <ArrowRight size={17} />
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div className="daily-goal">
            <div className="daily-goal-copy">
              <span><BookOpen size={14} /> Mục tiêu học tập</span>
              <strong>{profile.minutesToday}<small> / {profile.dailyGoalMinutes} phút</small></strong>
            </div>
            <div
              className="daily-progress-track"
              role="progressbar"
              aria-label="Tiến độ mục tiêu học tập hôm nay"
              aria-valuenow={dailyProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${dailyProgress}%` }} />
            </div>
          </div>
        </article>
      </section>
    </div>
  );
};
