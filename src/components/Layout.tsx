import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  Flame,
  Map,
  PenTool,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { LearnerProfile } from '../types/rpg';

interface LayoutProps {
  profile: LearnerProfile;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Thế Giới', icon: Map },
  { to: '/path', label: 'Lộ Trình', icon: Compass },
  { to: '/vocab', label: 'Từ Vựng', icon: BookOpen },
  { to: '/writing', label: 'Luyện Viết & PDF', icon: PenTool },
];

export const Layout: React.FC<LayoutProps> = ({ profile, children }) => {
  const expPercent = Math.min(
    100,
    Math.round((profile.exp / profile.nextLevelExp) * 100)
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F5F0E2] text-[#292A21]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[#FFFAF0] border-r border-[#DED5C0]">
        <div className="p-5 border-b border-[#DED5C0] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#456B55] text-[#FFF9E9] flex items-center justify-center font-hanzi text-xl font-bold shadow-sm">
            汉
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-[#1E1B18]">
              青竹镇 · Võ Lâm
            </h1>
            <p className="text-xs text-[#727365] font-hanzi">中文自学平台</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#456B55]/10 text-[#456B55] border border-[#456B55]/20'
                    : 'text-[#727365] hover:bg-[#F0EBDD] hover:text-[#292A21]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 m-4 rounded-xl bg-[#F0EBDD] border border-[#DED5C0]">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#456B55] mb-1">
            <ScrollText className="w-3.5 h-3.5" />
            <span>Cảnh giới hiện tại</span>
          </div>
          <p className="text-sm font-bold text-[#292A21]">
            {profile.realm} · Lv.{profile.level}
          </p>
          <p className="text-xs text-[#727365] mt-0.5">{profile.title}</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen pb-20 md:pb-0">
        {/* Top RPG HUD Bar */}
        <header className="sticky top-0 z-20 bg-[#FFFAF0]/90 backdrop-blur-md border-b border-[#DED5C0] px-4 md:px-8 py-3">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 md:hidden">
              <div className="w-8 h-8 rounded-lg bg-[#456B55] text-[#FFF9E9] flex items-center justify-center font-hanzi text-base font-bold">
                汉
              </div>
              <span className="font-bold text-sm">青竹镇 · Võ Lâm</span>
            </div>

            {/* EXP Progress */}
            <div className="flex-1 max-w-md flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#A8753C] shrink-0">
                <Sparkles className="w-4 h-4" />
                <span>Lv.{profile.level}</span>
              </div>
              <div className="flex-1 h-2.5 bg-[#E8E2D2] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#C28B3C] to-[#A94334] rounded-full transition-all duration-300"
                  style={{ width: `${expPercent}%` }}
                />
              </div>
              <span className="text-xs text-[#727365] font-medium tabular-nums shrink-0">
                {profile.exp}/{profile.nextLevelExp} EXP
              </span>
            </div>

            {/* Streak & Realm Pill */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#A94334]/10 text-[#A94334] text-xs font-semibold">
                <Flame className="w-3.5 h-3.5" />
                <span>{profile.streakDays} ngày</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#456B55]/10 text-[#456B55] text-xs font-semibold">
                <span>{profile.realm}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 md:px-8 py-6 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFAF0] border-t border-[#DED5C0] flex justify-around py-2 px-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-medium ${
                isActive ? 'text-[#456B55]' : 'text-[#727365]'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
