import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Volume2 } from 'lucide-react';
import { SAMPLE_VOCAB } from '../data/mockData';

export const Vocabulary: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = SAMPLE_VOCAB[index];

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % SAMPLE_VOCAB.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + SAMPLE_VOCAB.length) % SAMPLE_VOCAB.length);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1E1B18]">
            Từ Vựng & Flashcard
          </h2>
          <p className="text-sm text-[#6B635B] mt-1">
            Nhấn vào thẻ để lật xem nghĩa và câu ví dụ.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#EDE4D3] text-[#1E1B18]">
          {index + 1} / {SAMPLE_VOCAB.length}
        </span>
      </div>

      {/* Flashcard */}
      <div
        onClick={() => setFlipped(!flipped)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setFlipped(!flipped);
        }}
        className="min-h-[300px] rounded-2xl bg-[#FFFDF8] border-2 border-[#E7DFD1] hover:border-[#B91C1C]/40 p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all shadow-sm select-none"
      >
        {!flipped ? (
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              HSK {card.hskLevel}
            </span>
            <p className="text-6xl font-hanzi font-bold text-[#1E1B18]">
              {card.hanzi}
            </p>
            <p className="text-xl text-[#B91C1C] font-medium">{card.pinyin}</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speak(card.hanzi);
              }}
              aria-label="Phát âm"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6ED] border border-[#E7DFD1] text-xs font-semibold text-[#1E1B18] hover:bg-[#EDE4D3] cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#B91C1C]" />
              <span>Nghe phát âm</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4 max-w-md">
            <p className="text-3xl font-bold text-[#1E1B18]">
              {card.meaningVi}
            </p>
            <div className="p-4 rounded-xl bg-[#FAF6ED] border border-[#E7DFD1] text-left space-y-1">
              <p className="font-hanzi text-lg text-[#1E1B18]">
                {card.exampleHanzi}
              </p>
              <p className="text-xs text-[#B91C1C]">{card.examplePinyin}</p>
              <p className="text-xs text-[#6B635B]">{card.exampleVi}</p>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handlePrev}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#E7DFD1] text-sm font-medium hover:bg-[#F3ECE0] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Trước</span>
        </button>

        <button
          type="button"
          onClick={() => setFlipped(!flipped)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF6ED] border border-[#E7DFD1] text-sm font-medium hover:bg-[#EDE4D3] cursor-pointer"
        >
          <RotateCw className="w-4 h-4" />
          <span>Lật thẻ</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#B91C1C] text-[#FAF6ED] text-sm font-semibold hover:bg-[#991B1B] cursor-pointer"
        >
          <span>Tiếp theo</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
