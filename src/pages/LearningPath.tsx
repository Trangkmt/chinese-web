import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, FileText, Lock, ScrollText } from 'lucide-react';

const isLessonZeroComplete = () =>
  typeof window !== 'undefined' &&
  window.localStorage.getItem('lesson-0-complete') === 'true';

export const LearningPath: React.FC = () => {
  const lessonZeroComplete = isLessonZeroComplete();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#456B55]">
          <ScrollText className="h-4 w-4" />
          GIÁO TRÌNH TIẾNG TRUNG
        </div>
        <h1 className="text-2xl font-bold text-[#292A21] md:text-3xl">
          Lộ trình học
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-[#727365]">
          Bắt đầu từ Bài 0, sau đó đi theo thứ tự giáo trình. Mỗi bài học gắn với một chặng trong hành trình khám phá.
        </p>
      </header>

      <section className="rounded-2xl border border-[#DED5C0] bg-[#FFFAF0] p-5 md:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#456B55] text-lg font-bold text-white">
              0
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wide text-[#52714F]">
                {lessonZeroComplete ? 'Bài nhập môn · Đã hoàn thành' : 'Bài nhập môn · Đang học'}
              </span>
              <h2 className="mt-1 text-lg font-bold text-[#303126]">
                Làm quen với tiếng Trung
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-[#727365]">
                Nhận biết chữ Hán, Pinyin và nghĩa tiếng Việt — ba phần giúp bạn bắt đầu đọc một ví dụ tiếng Trung.
              </p>
            </div>
          </div>
          <Link
            to="/lesson/0"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#456B55] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#385b46] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#456B55]"
          >
            {lessonZeroComplete ? 'Ôn lại Bài 0' : 'Bắt đầu Bài 0'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-5 grid gap-2 border-t border-[#EBE4D4] pt-4 sm:grid-cols-3">
          <div className="flex items-center gap-2 text-xs text-[#5D5C50]">
            <BookOpen className="h-4 w-4 text-[#A34E3D]" />
            Làm quen cách đọc ví dụ
          </div>
          <div className="flex items-center gap-2 text-xs text-[#5D5C50]">
            <FileText className="h-4 w-4 text-[#A34E3D]" />
            Nhận biết 3 thành phần
          </div>
          <div className="flex items-center gap-2 text-xs text-[#5D5C50]">
            {lessonZeroComplete ? (
              <CheckCircle2 className="h-4 w-4 text-[#52714F]" />
            ) : (
              <Lock className="h-4 w-4 text-[#9A927D]" />
            )}
            {lessonZeroComplete ? 'Đã hoàn thành' : 'Bài đầu tiên của bạn'}
          </div>
        </div>
      </section>

      <aside className="rounded-xl border border-[#D9CBAE] bg-[#F0EBDD] p-4">
        <p className="text-sm font-semibold text-[#4B4A3E]">Ghi chú về giáo trình</p>
        <p className="mt-1 text-sm leading-6 text-[#727365]">
          Tên file ghi “Bài 2”, nhưng nội dung có Bài 11.0 (các nét cơ bản) và Bài 11.1 (cú pháp câu). Chưa có nội dung Bài 1–10, vì vậy lộ trình không tự điền hay đoán các bài còn thiếu.
        </p>
      </aside>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#39392E]">Nội dung có trong tài liệu đã gửi</h2>
        <article className="flex items-start gap-4 rounded-xl border border-[#DED5C0] bg-[#FFFAF0] p-4 opacity-80">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#E8E2D2] text-xs font-bold text-[#777664]">
            11.0
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#39392E]">Các nét cơ bản trong chữ Hán</h3>
              <Lock className="h-3.5 w-3.5 text-[#898675]" aria-label="Chưa đến bài này" />
            </div>
            <p className="mt-1 text-xs leading-5 text-[#727365]">
              Bài trong tài liệu: 8 nét cơ bản, thứ tự nét và cách luyện viết.
            </p>
          </div>
        </article>
        <article className="flex items-start gap-4 rounded-xl border border-[#DED5C0] bg-[#FFFAF0] p-4 opacity-80">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#E8E2D2] text-xs font-bold text-[#777664]">
            11.1
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-[#39392E]">Cú pháp cấu trúc câu tiếng Hán</h3>
              <Lock className="h-3.5 w-3.5 text-[#898675]" aria-label="Chưa đến bài này" />
            </div>
            <p className="mt-1 text-xs leading-5 text-[#727365]">
              Bài trong tài liệu: trật tự S + V + O, vị trí trạng từ và cách đặt câu hỏi.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
};
