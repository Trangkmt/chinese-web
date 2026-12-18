import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  PenTool,
  Swords,
} from 'lucide-react';
import { DailyQuest, LearnerProfile } from '../types/rpg';

interface DashboardProps {
  profile: LearnerProfile;
  quests: DailyQuest[];
}

export const Dashboard: React.FC<DashboardProps> = ({ profile, quests }) => {
  const dailyProgress = Math.min(
    100,
    Math.round((profile.minutesToday / profile.dailyGoalMinutes) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#FFFDF8] to-[#F3ECE0] border border-[#E7DFD1] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#B91C1C]/10 text-[#B91C1C] text-xs font-semibold">
            <Swords className="w-3.5 h-3.5" />
            Tu luyện hằng ngày
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E1B18] tracking-tight">
            Chào mừng trở lại, {profile.name}
          </h2>
          <p className="text-sm text-[#6B635B] leading-relaxed">
            Hôm nay bạn đã tu luyện{' '}
            <strong className="text-[#1E1B18]">
              {profile.minutesToday}/{profile.dailyGoalMinutes} phút
            </strong>
            . Tiếp tục hoàn thành nhiệm vụ để đột phá cảnh giới{' '}
            <strong className="text-[#0F766E]">Kiếm sĩ</strong>!
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/vocab"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B91C1C] text-[#FAF6ED] text-sm font-semibold hover:bg-[#991B1B] transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Ôn từ vựng</span>
          </Link>
          <Link
            to="/writing"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#E7DFD1] text-[#1E1B18] text-sm font-semibold hover:bg-[#F3ECE0] transition-colors cursor-pointer"
          >
            <PenTool className="w-4 h-4" />
            <span>Luyện viết Hán tự</span>
          </Link>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#FFFDF8] border border-[#E7DFD1] p-5">
          <div className="flex items-center justify-between text-[#6B635B] text-xs font-medium mb-2">
            <span>Từ vựng đã thuộc</span>
            <BookOpen className="w-4 h-4 text-[#0F766E]" />
          </div>
          <p className="text-2xl font-bold text-[#1E1B18] tabular-nums">
            {profile.wordsMastered}
          </p>
          <p className="text-xs text-[#6B635B] mt-1">Mục tiêu HSK 1: 150 từ</p>
        </div>

        <div className="rounded-2xl bg-[#FFFDF8] border border-[#E7DFD1] p-5">
          <div className="flex items-center justify-between text-[#6B635B] text-xs font-medium mb-2">
            <span>Chữ Hán đã luyện</span>
            <PenTool className="w-4 h-4 text-[#B91C1C]" />
          </div>
          <p className="text-2xl font-bold text-[#1E1B18] tabular-nums">
            {profile.hanziWritten}
          </p>
          <p className="text-xs text-[#6B635B] mt-1">Trên ô Mễ & ô Điền</p>
        </div>

        <div className="rounded-2xl bg-[#FFFDF8] border border-[#E7DFD1] p-5">
          <div className="flex items-center justify-between text-[#6B635B] text-xs font-medium mb-2">
            <span>Mục tiêu hôm nay</span>
            <Clock className="w-4 h-4 text-[#D97706]" />
          </div>
          <p className="text-2xl font-bold text-[#1E1B18] tabular-nums">
            {dailyProgress}%
          </p>
          <div className="mt-2 h-1.5 bg-[#EDE4D3] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D97706] rounded-full"
              style={{ width: `${dailyProgress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Daily Quests */}
      <section className="rounded-2xl bg-[#FFFDF8] border border-[#E7DFD1] p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#D97706]" />
            <h3 className="text-lg font-bold text-[#1E1B18]">
              Nhiệm vụ giang hồ hôm nay
            </h3>
          </div>
          <span className="text-xs text-[#6B635B]">
            {quests.filter((q) => q.completed).length}/{quests.length} hoàn thành
          </span>
        </div>

        <div className="space-y-3">
          {quests.map((quest) => (
            <div
              key={quest.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF6ED] border border-[#E7DFD1]"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className={`w-5 h-5 mt-0.5 shrink-0 ${
                    quest.completed ? 'text-[#0F766E]' : 'text-[#D6CBB8]'
                  }`}
                />
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      quest.completed
                        ? 'line-through text-[#6B635B]'
                        : 'text-[#1E1B18]'
                    }`}
                  >
                    {quest.title}
                  </p>
                  <p className="text-xs text-[#6B635B] mt-0.5">
                    Tiến độ: {quest.current}/{quest.target} · Thưởng{' '}
                    <span className="text-[#D97706] font-semibold">
                      +{quest.rewardExp} EXP
                    </span>
                  </p>
                </div>
              </div>

              {!quest.completed && (
                <Link
                  to={quest.route}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] hover:underline shrink-0"
                >
                  <span>Thực hiện</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
