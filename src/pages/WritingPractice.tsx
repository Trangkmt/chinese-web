import React, { useState } from 'react';
import { Download, Eraser, Grid3X3, Play } from 'lucide-react';

type GridType = 'mi' | 'tian' | 'huigong' | 'blank';

const GRID_OPTIONS: { id: GridType; label: string; hanzi: string }[] = [
  { id: 'mi', label: 'Ô Mễ', hanzi: '米字格' },
  { id: 'tian', label: 'Ô Điền', hanzi: '田字格' },
  { id: 'huigong', label: 'Hồi Cung', hanzi: '回宫格' },
  { id: 'blank', label: 'Trống', hanzi: '空白' },
];

export const WritingPractice: React.FC = () => {
  const [character, setCharacter] = useState('永');
  const [gridType, setGridType] = useState<GridType>('mi');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#1E1B18]">
            Luyện Viết Chữ Hán & Xuất Phiếu PDF
          </h2>
          <p className="text-sm text-[#6B635B] mt-1">
            Tập viết theo thứ tự nét chuẩn và tạo phiếu luyện viết khổ A4/A5.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] text-[#FAF6ED] text-sm font-semibold hover:bg-[#0D655E] transition-colors cursor-pointer self-start"
        >
          <Download className="w-4 h-4" />
          <span>Xuất Worksheet PDF (A4)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="rounded-2xl bg-[#FFFDF8] border border-[#E7DFD1] p-5 space-y-5">
          <div>
            <label
              htmlFor="hanzi-input"
              className="block text-xs font-semibold text-[#6B635B] mb-2"
            >
              Nhập chữ Hán cần luyện
            </label>
            <input
              id="hanzi-input"
              type="text"
              maxLength={1}
              value={character}
              onChange={(e) => setCharacter(e.target.value || '永')}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF6ED] border border-[#E7DFD1] text-3xl font-hanzi text-center focus:outline-none focus:border-[#B91C1C]"
            />
          </div>

          <div>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#6B635B] mb-2">
              <Grid3X3 className="w-3.5 h-3.5" />
              Loại ô lưới tập viết
            </span>
            <div className="grid grid-cols-2 gap-2">
              {GRID_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGridType(opt.id)}
                  className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    gridType === opt.id
                      ? 'bg-[#B91C1C]/10 border-[#B91C1C] text-[#B91C1C]'
                      : 'bg-[#FAF6ED] border-[#E7DFD1] text-[#1E1B18] hover:bg-[#F3ECE0]'
                  }`}
                >
                  <p className="text-xs font-bold">{opt.label}</p>
                  <p className="text-[11px] font-hanzi opacity-80">
                    {opt.hanzi}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#B91C1C] text-[#FAF6ED] text-xs font-semibold hover:bg-[#991B1B] cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Xem nét mẫu</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAF6ED] border border-[#E7DFD1] text-xs font-semibold hover:bg-[#EDE4D3] cursor-pointer"
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>Xóa</span>
            </button>
          </div>
        </div>

        {/* Writing Canvas Preview */}
        <div className="lg:col-span-2 rounded-2xl bg-[#FFFDF8] border border-[#E7DFD1] p-6 flex flex-col items-center justify-center min-h-[360px]">
          <div className="relative w-64 h-64 md:w-72 md:h-72 border-2 border-[#B91C1C] bg-[#FAF6ED] flex items-center justify-center">
            {/* Grid Lines */}
            {gridType !== 'blank' && (
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 100 100"
              >
                <line
                  x1="50"
                  y1="0"
                  x2="50"
                  y2="100"
                  stroke="#D6CBB8"
                  strokeDasharray="2 2"
                  strokeWidth="0.6"
                />
                <line
                  x1="0"
                  y1="50"
                  x2="100"
                  y2="50"
                  stroke="#D6CBB8"
                  strokeDasharray="2 2"
                  strokeWidth="0.6"
                />
                {gridType === 'mi' && (
                  <>
                    <line
                      x1="0"
                      y1="0"
                      x2="100"
                      y2="100"
                      stroke="#D6CBB8"
                      strokeDasharray="2 2"
                      strokeWidth="0.6"
                    />
                    <line
                      x1="100"
                      y1="0"
                      x2="0"
                      y2="100"
                      stroke="#D6CBB8"
                      strokeDasharray="2 2"
                      strokeWidth="0.6"
                    />
                  </>
                )}
                {gridType === 'huigong' && (
                  <rect
                    x="20"
                    y="20"
                    width="60"
                    height="60"
                    fill="none"
                    stroke="#D6CBB8"
                    strokeDasharray="2 2"
                    strokeWidth="0.6"
                  />
                )}
              </svg>
            )}

            <span className="font-hanzi text-[140px] leading-none text-[#1E1B18]/15 select-none">
              {character}
            </span>
          </div>
          <p className="text-xs text-[#6B635B] mt-4">
            Khung tập viết tương tác (sẵn sàng tích hợp HanziWriter & jsPDF)
          </p>
        </div>
      </div>
    </div>
  );
};
