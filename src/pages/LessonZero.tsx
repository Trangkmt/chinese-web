import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';

const isAlreadyComplete = () =>
  typeof window !== 'undefined' &&
  window.localStorage.getItem('lesson-0-complete') === 'true';

export const LessonZero: React.FC = () => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [complete, setComplete] = useState(isAlreadyComplete);
  const isCorrect = selectedAnswer === 'ren';

  const finishLesson = () => {
    window.localStorage.setItem('lesson-0-complete', 'true');
    setComplete(true);
  };

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/path"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#52714F] hover:text-[#385B46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456B55]"
      >
        <ArrowLeft className="h-4 w-4" />
        Trở về lộ trình
      </Link>

      <header className="rounded-2xl border border-[#DED5C0] bg-[#FFFAF0] p-5 md:p-7">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#52714F]">
          <BookOpen className="h-4 w-4" />
          BÀI 0 · NHẬP MÔN
        </div>
        <h1 className="mt-2 text-2xl font-bold text-[#303126] md:text-3xl">
          Làm quen với tiếng Trung
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#727365]">
          Bài khởi động bổ sung để bạn biết cách đọc ví dụ trong giáo trình. Không cần biết tiếng Trung từ trước.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#E8ECDD] px-3 py-1 text-xs font-medium text-[#456B55]">Khoảng 3 phút</span>
          <span className="rounded-full bg-[#F0EBDD] px-3 py-1 text-xs font-medium text-[#777664]">Không yêu cầu kiến thức trước</span>
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#39392E]">Một ví dụ có ba phần</h2>
        <p className="text-sm leading-6 text-[#727365]">
          Trong tài liệu, chữ Hán thường đi cùng Pinyin và nghĩa tiếng Việt. Hãy nhìn ví dụ có trong phần chữ Hán của giáo trình:
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#DED5C0] bg-[#FFFAF0] p-4 text-center">
            <p className="text-xs font-semibold text-[#898675]">CHỮ HÁN</p>
            <p className="mt-1 font-hanzi text-4xl font-bold text-[#303126]">人</p>
            <p className="mt-1 text-xs text-[#727365]">Ký tự được viết</p>
          </div>
          <div className="rounded-xl border border-[#DED5C0] bg-[#FFFAF0] p-4 text-center">
            <p className="text-xs font-semibold text-[#898675]">PINYIN</p>
            <p className="mt-1 text-2xl font-semibold text-[#A34E3D]">rén</p>
            <p className="mt-1 text-xs text-[#727365]">Cách đọc có dấu thanh</p>
          </div>
          <div className="rounded-xl border border-[#DED5C0] bg-[#FFFAF0] p-4 text-center">
            <p className="text-xs font-semibold text-[#898675]">NGHĨA</p>
            <p className="mt-1 text-2xl font-semibold text-[#456B55]">người</p>
            <p className="mt-1 text-xs text-[#727365]">Nghĩa tiếng Việt</p>
          </div>
        </div>
      </section>

      <aside className="rounded-xl border-l-4 border-[#C28B3C] bg-[#F0EBDD] p-4">
        <p className="text-sm font-semibold text-[#4B4A3E]">Mẹo học</p>
        <p className="mt-1 text-sm leading-6 text-[#727365]">
          Hãy nhìn chữ Hán, đọc Pinyin thành tiếng, rồi tự nhắc lại nghĩa. Dấu trên Pinyin rất quan trọng — đừng bỏ qua khi luyện phát âm.
        </p>
      </aside>

      <section className="rounded-2xl border border-[#DED5C0] bg-[#FFFAF0] p-5 md:p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#C28B3C]" />
          <h2 className="text-lg font-bold text-[#39392E]">Thử một câu hỏi</h2>
        </div>
        <p className="mt-2 text-sm text-[#727365]">
          Trong ví dụ <span className="font-hanzi font-semibold text-[#303126]">人 — rén — người</span>, phần nào là Pinyin?
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {[
            { id: 'character', label: '人 — chữ Hán' },
            { id: 'ren', label: 'rén — cách đọc' },
            { id: 'meaning', label: 'người — nghĩa' },
          ].map((answer) => {
            const selected = selectedAnswer === answer.id;
            const correct = selected && answer.id === 'ren';
            const incorrect = selected && answer.id !== 'ren';

            return (
              <button
                key={answer.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedAnswer(answer.id)}
                className={`min-h-12 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456B55] ${
                  correct
                    ? 'border-[#6E8A60] bg-[#E8ECDD] text-[#385B46]'
                    : incorrect
                      ? 'border-[#C98A78] bg-[#F8EAE5] text-[#8F4638]'
                      : 'border-[#DED5C0] bg-white text-[#4B4A3E] hover:bg-[#F0EBDD]'
                }`}
              >
                {answer.label}
              </button>
            );
          })}
        </div>
        {selectedAnswer && (
          <p aria-live="polite" className={`mt-3 text-sm ${isCorrect ? 'text-[#456B55]' : 'text-[#9A4D3D]'}`}>
            {isCorrect
              ? 'Chính xác! rén là Pinyin — phần gợi ý cách phát âm chữ Hán.'
              : 'Chưa đúng. Hãy tìm phần dùng chữ cái Latin để ghi cách đọc.'}
          </p>
        )}
        {isCorrect && !complete && (
          <button
            type="button"
            onClick={finishLesson}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#456B55] px-4 py-2 text-sm font-semibold text-white hover:bg-[#385B46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456B55]"
          >
            Hoàn thành Bài 0
            <CheckCircle2 className="h-4 w-4" />
          </button>
        )}
        {complete && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#E8ECDD] p-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#456B55]">
              <CheckCircle2 className="h-4 w-4" />
              Đã hoàn thành Bài 0
            </p>
            <Link
              to="/path"
              className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-[#456B55] hover:text-[#385B46]"
            >
              Xem lộ trình
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </section>
    </article>
  );
};
