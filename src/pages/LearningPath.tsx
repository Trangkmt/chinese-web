import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { HSK_UNITS } from '../data/mockData';

export const LearningPath: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#1E1B18]">
          Lộ Trình Tu Luyện HSK 1 – 6
        </h2>
        <p className="text-sm text-[#6B635B] mt-1">
          Chọn bí kíp phù hợp với trình độ hiện tại để bắt đầu hoặc tiếp tục rèn
          luyện.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HSK_UNITS.map((unit) => {
          const isLocked = unit.status === 'locked';
          return (
            <div
              key={unit.id}
              className={`rounded-2xl border p-5 transition-all ${
                isLocked
                  ? 'bg-[#F3ECE0]/60 border-[#E7DFD1] opacity-75'
                  : 'bg-[#FFFDF8] border-[#E7DFD1] hover:border-[#B91C1C]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#B91C1C]/10 text-[#B91C1C] mb-2">
                    HSK {unit.level} · {unit.wordCount} từ
                  </span>
                  <h3 className="text-base font-bold text-[#1E1B18]">
                    {unit.title}
                  </h3>
                  <p className="text-xs text-[#6B635B] mt-1">{unit.subtitle}</p>
                </div>

                {isLocked ? (
                  <Lock className="w-5 h-5 text-[#6B635B] shrink-0" />
                ) : unit.progress === 100 ? (
                  <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0" />
                ) : (
                  <PlayCircle className="w-5 h-5 text-[#B91C1C] shrink-0" />
                )}
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-xs text-[#6B635B] mb-1.5">
                  <span>Tiến độ</span>
                  <span className="font-semibold text-[#1E1B18]">
                    {unit.progress}%
                  </span>
                </div>
                <div className="h-2 bg-[#EDE4D3] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0F766E] rounded-full transition-all"
                    style={{ width: `${unit.progress}%` }}
                  />
                </div>
              </div>

              {!isLocked && (
                <div className="mt-4 pt-3 border-t border-[#E7DFD1] flex justify-end">
                  <Link
                    to="/vocab"
                    className="text-xs font-semibold text-[#B91C1C] hover:underline"
                  >
                    Vào học ngay →
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
