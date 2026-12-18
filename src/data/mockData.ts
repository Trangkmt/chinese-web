import { DailyQuest, LearnerProfile, VocabCard } from '../types/rpg';

export const INITIAL_PROFILE: LearnerProfile = {
  name: 'Vô Danh Tiểu Tốt',
  title: 'Mới nhập môn',
  realm: 'Học đồ',
  level: 1,
  exp: 0,
  nextLevelExp: 100,
  streakDays: 0,
  wordsMastered: 0,
  hanziWritten: 0,
  dailyGoalMinutes: 20,
  minutesToday: 0,
};

export const SAMPLE_VOCAB: VocabCard[] = [
  {
    id: 'v1',
    hanzi: '你好',
    pinyin: 'nǐ hǎo',
    meaningVi: 'Xin chào',
    hskLevel: 1,
    exampleHanzi: '你好，请问你叫什么名字？',
    examplePinyin: 'Nǐ hǎo, qǐngwèn nǐ jiào shénme míngzi?',
    exampleVi: 'Xin chào, xin hỏi bạn tên là gì?',
    mastered: true,
  },
  {
    id: 'v2',
    hanzi: '学习',
    pinyin: 'xuéxí',
    meaningVi: 'Học tập',
    hskLevel: 1,
    exampleHanzi: '我每天都学习中文。',
    examplePinyin: 'Wǒ měitiān dōu xuéxí Zhōngwén.',
    exampleVi: 'Tôi mỗi ngày đều học tiếng Trung.',
    mastered: false,
  },
  {
    id: 'v3',
    hanzi: '朋友',
    pinyin: 'péngyou',
    meaningVi: 'Bạn bè',
    hskLevel: 1,
    exampleHanzi: '他是我的好朋友。',
    examplePinyin: 'Tā shì wǒ de hǎo péngyou.',
    exampleVi: 'Anh ấy là bạn tốt của tôi.',
    mastered: false,
  },
  {
    id: 'v4',
    hanzi: '谢谢',
    pinyin: 'xièxie',
    meaningVi: 'Cảm ơn',
    hskLevel: 1,
    exampleHanzi: '谢谢你的帮助！',
    examplePinyin: 'Xièxie nǐ de bāngzhù!',
    exampleVi: 'Cảm ơn sự giúp đỡ của bạn!',
    mastered: true,
  },
];

export const DAILY_QUESTS: DailyQuest[] = [
  {
    id: 'lesson-0',
    title: 'Hoàn thành Bài 0: chữ Hán, Pinyin và nghĩa',
    rewardExp: 0,
    current: 0,
    target: 1,
    completed: false,
    route: '/lesson/0',
  },
];
