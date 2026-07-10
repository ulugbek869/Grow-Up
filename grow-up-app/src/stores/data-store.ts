import { create } from 'zustand';
import type {
  Subject, Topic, Lesson, Homework, HomeworkSubmission,
  Test, TestResult, AttendanceRecord, Grade,
  SubjectProgress, Achievement, Certificate, LeaderboardEntry,
  Notification, ChatRoom, ChatMessage, OlympiadQuestion, Payment,
  Question
} from '@/types';
import { SUBJECTS_LIST } from '@/types';

interface DataState {
  // Subjects & Lessons
  subjects: Subject[];
  topics: Topic[];
  lessons: Lesson[];

  // Homework
  homeworks: Homework[];
  submissions: HomeworkSubmission[];

  // Tests
  tests: Test[];
  testResults: TestResult[];

  // Attendance & Grades
  attendance: AttendanceRecord[];
  grades: Grade[];

  // Progress
  subjectProgress: SubjectProgress[];

  // Achievements & Certificates
  achievements: Achievement[];
  certificates: Certificate[];

  // Leaderboard
  leaderboard: LeaderboardEntry[];

  // Notifications
  notifications: Notification[];

  // Chat
  chatRooms: ChatRoom[];
  messages: ChatMessage[];

  // Olympiad
  olympiadQuestions: OlympiadQuestion[];

  // Payments
  payments: Payment[];

  // Actions
  addGrade: (grade: Grade) => void;
}

const mockSubjects: Subject[] = SUBJECTS_LIST.map((s) => ({
  id: s.id,
  name: s.name,
  icon: s.icon,
  color: s.color,
  topicCount: Math.floor(Math.random() * 8) + 3,
  lessonCount: Math.floor(Math.random() * 20) + 10,
}));

const mockSubjectProgress: SubjectProgress[] = [
  { subjectId: 'math', subjectName: 'Matematika', subjectColor: '#EF4444', subjectIcon: '📐', percentage: 80, completedLessons: 16, totalLessons: 20, lastActivity: '2026-07-09T10:00:00Z' },
  { subjectId: 'english', subjectName: 'Ingliz Tili', subjectColor: '#06B6D4', subjectIcon: '🇬🇧', percentage: 92, completedLessons: 23, totalLessons: 25, lastActivity: '2026-07-09T08:00:00Z' },
  { subjectId: 'history', subjectName: 'Tarix', subjectColor: '#F59E0B', subjectIcon: '🏛️', percentage: 45, completedLessons: 9, totalLessons: 20, lastActivity: '2026-07-08T14:00:00Z' },
  { subjectId: 'physics', subjectName: 'Fizika', subjectColor: '#6366F1', subjectIcon: '⚛️', percentage: 67, completedLessons: 10, totalLessons: 15, lastActivity: '2026-07-07T16:00:00Z' },
  { subjectId: 'informatics', subjectName: 'Informatika', subjectColor: '#0EA5E9', subjectIcon: '💻', percentage: 55, completedLessons: 11, totalLessons: 20, lastActivity: '2026-07-09T07:00:00Z' },
  { subjectId: 'chemistry', subjectName: 'Kimyo', subjectColor: '#F97316', subjectIcon: '🧪', percentage: 38, completedLessons: 6, totalLessons: 16, lastActivity: '2026-07-06T12:00:00Z' },
  { subjectId: 'biology', subjectName: 'Biologiya', subjectColor: '#22C55E', subjectIcon: '🧬', percentage: 72, completedLessons: 13, totalLessons: 18, lastActivity: '2026-07-08T09:00:00Z' },
  { subjectId: 'uzbek', subjectName: 'Ona Tili', subjectColor: '#3B82F6', subjectIcon: '📝', percentage: 60, completedLessons: 12, totalLessons: 20, lastActivity: '2026-07-07T10:00:00Z' },
];

const mathQuestions: Question[] = [
  { id: 'math-q1', text: 'x^2 - 5x + 6 = 0 tenglamaning ildizlarini toping.', type: 'single', options: ['A) 2 va 3', 'B) -2 va -3', 'C) 1 va 6', 'D) 0 va 5'], correctAnswers: [0], points: 10 },
  { id: 'math-q2', text: 'Diskriminant formulasini ko\'rsating.', type: 'single', options: ['A) D = b^2 - 4ac', 'B) D = b^2 + 4ac', 'C) D = a^2 - 4bc', 'D) D = c^2 - 4ab'], correctAnswers: [0], points: 10 },
  { id: 'math-q3', text: 'x^2 + 4x + 4 = 0 tenglama nechta ildizga ega?', type: 'single', options: ['A) 2 ta turli ildiz', 'B) 1 ta (ikkita bir xil) ildiz', 'C) Ildizga ega emas', 'D) Cheksiz ko\'p'], correctAnswers: [1], points: 10 },
  { id: 'math-q4', text: 'Agar D < 0 bo\'lsa, haqiqiy sonlar to\'plamida ildizlar mavjudmi?', type: 'single', options: ['A) Ha', 'B) Yo\'q', 'C) Ba\'zan', 'D) Faqat nol'], correctAnswers: [1], points: 10 },
  { id: 'math-q5', text: 'x^2 - 9 = 0 tenglamaning musbat ildizini toping.', type: 'single', options: ['A) 9', 'B) -9', 'C) 0', 'D) 3'], correctAnswers: [3], points: 10 },
  { id: 'math-q6', text: 'Pifagor teoremasi qanday yoziladi?', type: 'single', options: ['A) a^2 + b^2 = c^2', 'B) a + b = c', 'C) a^2 - b^2 = c^2', 'D) a * b = c'], correctAnswers: [0], points: 10 },
  { id: 'math-q7', text: 'Kvadratning yuzi formulasi?', type: 'single', options: ['A) S = a^2', 'B) S = 2a', 'C) S = a^3', 'D) S = 4a'], correctAnswers: [0], points: 10 },
  { id: 'math-q8', text: 'To\'g\'ri burchakli uchburchakning eng uzun tomoni nima deb ataladi?', type: 'single', options: ['A) Katet', 'B) Gipotenuza', 'C) Bissektrisa', 'D) Mediana'], correctAnswers: [1], points: 10 },
  { id: 'math-q9', text: 'Aylana uzunligi qaysi harf bilan belgilanadi?', type: 'single', options: ['A) C yoki L', 'B) S', 'C) V', 'D) P'], correctAnswers: [0], points: 10 },
  { id: 'math-q10', text: 'sin(30°) ning qiymati nechaga teng?', type: 'single', options: ['A) 1', 'B) 0.5', 'C) √3/2', 'D) √2/2'], correctAnswers: [1], points: 10 }
];

const mockHomeworks: Homework[] = [
  // ---- 9-A ----
  {
    id: "hw-9a-math",
    title: "Kvadrat tenglamalar va Viyet teoremasi",
    description: "Kvadrat tenglamalarni yechish va Viyet teoremasi yordamida ildizlarni topish.",
    subjectId: "math",
    subjectName: "Matematika",
    classId: "cls-9a",
    className: "9-A",
    teacherId: "tch-1",
    teacherName: "Nodira Yusupova",
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: mathQuestions
  },
  {
    id: "hw-9a-english",
    title: "Present Perfect vs Past Simple",
    description: "Hozirgi tugallangan va o'tgan oddiy zamonlar farqi bo'yicha amaliy mashqlar.",
    subjectId: "english",
    subjectName: "Ingliz Tili",
    classId: "cls-9a",
    className: "9-A",
    teacherId: "tch-2",
    teacherName: "Sardor Mirzayev",
    deadline: new Date(Date.now() + 86400000 * 4).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-9a-eng-1", text: "I ___ (live) here since 2018.", type: "single", options: ["A) lived", "B) have lived", "C) live", "D) was living"], correctAnswers: [1], points: 20 },
      { id: "q-9a-eng-2", text: "She ___ (go) to Samarkand last week.", type: "single", options: ["A) went", "B) has gone", "C) goes", "D) had gone"], correctAnswers: [0], points: 20 },
      { id: "q-9a-eng-3", text: "Choose the correct sentence.", type: "single", options: ["A) I have seen him yesterday.", "B) I saw him yesterday.", "C) I see him yesterday.", "D) I have saw him yesterday."], correctAnswers: [1], points: 20 }
    ]
  },
  {
    id: "hw-9a-physics",
    title: "Nyuton qonunlari asoslari",
    description: "Nyutonning uchta qonuni va dinamika asoslariga doir masalalar yechish.",
    subjectId: "physics",
    subjectName: "Fizika",
    classId: "cls-9a",
    className: "9-A",
    teacherId: "tch-3",
    teacherName: "Aziz Qodirov",
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-9a-phy-1", text: "F = ma qaysi qonun ifodasi?", type: "single", options: ["A) Nyutonning 1-qonuni", "B) Nyutonning 2-qonuni", "C) Nyutonning 3-qonuni", "D) Butunjahon tortishish qonuni"], correctAnswers: [1], points: 20 },
      { id: "q-9a-phy-2", text: "Kuch birligi nima?", type: "single", options: ["A) Joul", "B) Vatt", "C) Nyuton", "D) Paskal"], correctAnswers: [2], points: 20 },
      { id: "q-9a-phy-3", text: "Inersiya nima?", type: "single", options: ["A) Tezlikning o'zgarishi", "B) Jismning o'z holatini saqlash xossasi", "C) Ishqalanish kuchi", "D) Og'irlik kuchi"], correctAnswers: [1], points: 20 }
    ]
  },

  // ---- 9-B ----
  {
    id: "hw-9b-math",
    title: "Chiziqli tenglamalar sistemasi",
    description: "Ikki o'zgaruvchili chiziqli tenglamalar sistemasini yechish usullari.",
    subjectId: "math",
    subjectName: "Matematika",
    classId: "cls-9b",
    className: "9-B",
    teacherId: "tch-1",
    teacherName: "Nodira Yusupova",
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-9b-math-1", text: "x + y = 5, x - y = 1 tenglamalar sistemasining yechimini toping.", type: "single", options: ["A) (3, 2)", "B) (4, 1)", "C) (2, 3)", "D) (5, 0)"], correctAnswers: [0], points: 20 },
      { id: "q-9b-math-2", text: "Tenglamalar sistemasini yechishning nechta asosiy usuli bor?", type: "single", options: ["A) 1 ta", "B) 2 ta", "C) 3 ta", "D) 4 ta"], correctAnswers: [2], points: 20 },
      { id: "q-9b-math-3", text: "Grafik usulda yechim nima bilan aniqlanadi?", type: "single", options: ["A) To'g'ri chiziqlarning kesishish nuqtasi", "B) Kesishmasligi", "C) parallel bo'lishi", "D) Birlashishi"], correctAnswers: [0], points: 20 }
    ]
  },
  {
    id: "hw-9b-english",
    title: "Conditional Sentences (Type 1)",
    description: "If-clause shart ergash gaplarining 1-turi bo'yicha test va mashqlar.",
    subjectId: "english",
    subjectName: "Ingliz Tili",
    classId: "cls-9b",
    className: "9-B",
    teacherId: "tch-2",
    teacherName: "Sardor Mirzayev",
    deadline: new Date(Date.now() + 86400000 * 4).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-9b-eng-1", text: "If it rains, we ___ at home.", type: "single", options: ["A) stay", "B) will stay", "C) would stay", "D) have stayed"], correctAnswers: [1], points: 20 },
      { id: "q-9b-eng-2", text: "If you study hard, you ___ the exam.", type: "single", options: ["A) pass", "B) will pass", "C) would pass", "D) passed"], correctAnswers: [1], points: 20 },
      { id: "q-9b-eng-3", text: "What is the structure of Type 1 Conditional?", type: "single", options: ["A) If + Past, would + Verb", "B) If + Present, will + Verb", "C) If + Past Perfect, would have + V3", "D) If + Present, Present"], correctAnswers: [1], points: 20 }
    ]
  },
  {
    id: "hw-9b-physics",
    title: "Mexanik harakat turlari",
    description: "Tekis va tekis tezlanuvchan harakat, yo'l va ko'chish tushunchalari.",
    subjectId: "physics",
    subjectName: "Fizika",
    classId: "cls-9b",
    className: "9-B",
    teacherId: "tch-3",
    teacherName: "Aziz Qodirov",
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-9b-phy-1", text: "Tezlanish birligi qaysi?", type: "single", options: ["A) m/s", "B) m/s^2", "C) km/h", "D) rad/s"], correctAnswers: [1], points: 20 },
      { id: "q-9b-phy-2", text: "Tekis harakatda tezlik qanday bo'ladi?", type: "single", options: ["A) O'zgaruvchan", "B) Doimiy (const)", "C) Nolgacha kamayadi", "D) Tezlashadi"], correctAnswers: [1], points: 20 },
      { id: "q-9b-phy-3", text: "Yo'l nima?", type: "single", options: ["A) Boshlang'ich va oxirgi nuqtalarni birlashtiruvchi to'g'ri chiziq", "B) Harakat trayektoriyasining uzunligi", "C) Tezlikning vaqtga ko'paytmasi (faqat tekis harakatda)", "D) Vektor kattalik"], correctAnswers: [1], points: 20 }
    ]
  },

  // ---- 10-A ----
  {
    id: "hw-10a-math",
    title: "Trigonometrik tenglamalar",
    description: "Trigonometriya asosiy formulalari va eng sodda trigonometrik tenglamalarni yechish.",
    subjectId: "math",
    subjectName: "Matematika",
    classId: "cls-10a",
    className: "10-A",
    teacherId: "tch-1",
    teacherName: "Nodira Yusupova",
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-10a-math-1", text: "sin(x) = 1 tenglamaning umumiy yechimini toping.", type: "single", options: ["A) x = π/2 + 2πk", "B) x = π + 2πk", "C) x = πk", "D) x = 2πk"], correctAnswers: [0], points: 20 },
      { id: "q-10a-math-2", text: "cos^2(x) + sin^2(x) nechaga teng?", type: "single", options: ["A) 0", "B) 1", "C) -1", "D) 2"], correctAnswers: [1], points: 20 },
      { id: "q-10a-math-3", text: "tg(x) qaysi nisbatga teng?", type: "single", options: ["A) cos(x)/sin(x)", "B) sin(x)/cos(x)", "C) 1/sin(x)", "D) 1/cos(x)"], correctAnswers: [1], points: 20 }
    ]
  },
  {
    id: "hw-10a-english",
    title: "Passive Voice in English",
    description: "Majhul nisbat shakllari (Present, Past, Future) va ulardan to'g'ri foydalanish.",
    subjectId: "english",
    subjectName: "Ingliz Tili",
    classId: "cls-10a",
    className: "10-A",
    teacherId: "tch-2",
    teacherName: "Sardor Mirzayev",
    deadline: new Date(Date.now() + 86400000 * 4).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-10a-eng-1", text: "The room ___ every day.", type: "single", options: ["A) cleans", "B) is cleaned", "C) was cleaned", "D) has cleaned"], correctAnswers: [1], points: 20 },
      { id: "q-10a-eng-2", text: "This book ___ by Mark Twain.", type: "single", options: ["A) wrote", "B) was written", "C) is writing", "D) had written"], correctAnswers: [1], points: 20 },
      { id: "q-10a-eng-3", text: "Convert to Passive: 'Active: She bought a car.'", type: "single", options: ["A) A car is bought by her.", "B) A car was bought by her.", "C) A car had bought by her.", "D) A car was buyed by her."], correctAnswers: [1], points: 20 }
    ]
  },
  {
    id: "hw-10a-chemistry",
    title: "Organik kimyoga kirish",
    description: "Uglevodorodlar, alkanlar va organik birikmalar tuzilishi, nomenklaturasi.",
    subjectId: "chemistry",
    subjectName: "chemistry",
    classId: "cls-10a",
    className: "10-A",
    teacherId: "tch-1",
    teacherName: "Nodira Yusupova",
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-10a-chem-1", text: "Eng oddiy organik birikma - Metan formulasi qaysi?", type: "single", options: ["A) CH4", "B) C2H6", "C) C3H8", "D) CO2"], correctAnswers: [0], points: 20 },
      { id: "q-10a-chem-2", text: "Organik kimyo nimani o'rganadi?", type: "single", options: ["A) Metallarni", "B) Uglerodli birikmalarni", "C) Gazlarni", "D) Kislotalarni"], correctAnswers: [1], points: 20 },
      { id: "q-10a-chem-3", text: "Alkanlar sinfining umumiy formulasi qanday?", type: "single", options: ["A) CnH2n", "B) CnH2n+2", "C) CnH2n-2", "D) CnHn"], correctAnswers: [1], points: 20 }
    ]
  },

  // ---- 10-B ----
  {
    id: "hw-10b-math",
    title: "Ko'rsatkichli va logarifmik tenglamalar",
    description: "Logarifm xossalari va ko'rsatkichli tenglamalarni logarifmlash orqali yechish.",
    subjectId: "math",
    subjectName: "Matematika",
    classId: "cls-10b",
    className: "10-B",
    teacherId: "tch-1",
    teacherName: "Nodira Yusupova",
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-10b-math-1", text: "log2(8) nechaga teng?", type: "single", options: ["A) 2", "B) 3", "C) 4", "D) 8"], correctAnswers: [1], points: 20 },
      { id: "q-10b-math-2", text: "2^x = 16 tenglamaning yechimini toping.", type: "single", options: ["A) x = 3", "B) x = 4", "C) x = 5", "D) x = 8"], correctAnswers: [1], points: 20 },
      { id: "q-10b-math-3", text: "log(ab) qaysi ifodaga teng?", type: "single", options: ["A) log(a) * log(b)", "B) log(a) + log(b)", "C) log(a) - log(b)", "D) log(a) / log(b)"], correctAnswers: [1], points: 20 }
    ]
  },
  {
    id: "hw-10b-english",
    title: "Relative Clauses in English",
    description: "Who, which, that va whom nisbiy olmoshlaridan gaplarda to'g'ri foydalanish.",
    subjectId: "english",
    subjectName: "Ingliz Tili",
    classId: "cls-10b",
    className: "10-B",
    teacherId: "tch-2",
    teacherName: "Sardor Mirzayev",
    deadline: new Date(Date.now() + 86400000 * 4).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-10b-eng-1", text: "The man ___ lives next door is a doctor.", type: "single", options: ["A) which", "B) who", "C) whose", "D) whom"], correctAnswers: [1], points: 20 },
      { id: "q-10b-eng-2", text: "The car ___ he bought yesterday is red.", type: "single", options: ["A) who", "B) which", "C) whom", "D) whose"], correctAnswers: [1], points: 20 },
      { id: "q-10b-eng-3", text: "This is the boy ___ mother is an English teacher.", type: "single", options: ["A) who", "B) whose", "C) which", "D) whom"], correctAnswers: [1], points: 20 }
    ]
  },
  {
    id: "hw-10b-physics",
    title: "Elektrostatika qonunlari",
    description: "Kulon qonuni, elektr maydon kuchlanganligi va elektr zaryadlarining o'zaro ta'siri.",
    subjectId: "physics",
    subjectName: "Fizika",
    classId: "cls-10b",
    className: "10-B",
    teacherId: "tch-3",
    teacherName: "Aziz Qodirov",
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    createdAt: new Date().toISOString(),
    status: "active",
    questions: [
      { id: "q-10b-phy-1", text: "Zaryad birligi nima?", type: "single", options: ["A) Kulon", "B) Amper", "C) Volt", "D) Farad"], correctAnswers: [0], points: 20 },
      { id: "q-10b-phy-2", text: "Ikki nuqtaviy zaryadlarning o'zaro ta'sir kuchi qaysi qonun orqali topiladi?", type: "single", options: ["A) Nyuton", "B) Kulon", "C) Om", "D) Joul-Lens"], correctAnswers: [1], points: 20 },
      { id: "q-10b-phy-3", text: "Elektr maydon kuchlanganligi qaysi harf bilan belgilanadi?", type: "single", options: ["A) F", "B) E", "C) q", "D) U"], correctAnswers: [1], points: 20 }
    ]
  }
];

const mockTests: Test[] = [
  { id: 'test-1', title: 'Matematika haftalik test', description: 'Algebraik ifodalar bo\'yicha test', subjectId: 'math', subjectName: 'Matematika', classId: 'cls-9a', className: '9-A', teacherId: 'tch-1', teacherName: 'Nodira Yusupova', questions: [], duration: 45, totalPoints: 100, isWeekly: true, startDate: '2026-07-09T09:00:00Z', endDate: '2026-07-09T23:59:00Z', status: 'active', createdAt: '2026-07-08T00:00:00Z' },
  { id: 'test-2', title: 'English Grammar Test', description: 'Tenses and articles', subjectId: 'english', subjectName: 'Ingliz Tili', classId: 'cls-9a', className: '9-A', teacherId: 'tch-2', teacherName: 'Sardor Mirzayev', questions: [], duration: 30, totalPoints: 50, isWeekly: false, startDate: '2026-07-10T09:00:00Z', endDate: '2026-07-10T23:59:00Z', status: 'upcoming', createdAt: '2026-07-09T00:00:00Z' },
  { id: 'test-3', title: 'Fizika nazorat ishi', description: 'Mexanika bo\'limi', subjectId: 'physics', subjectName: 'Fizika', classId: 'cls-10b', className: '10-B', teacherId: 'tch-3', teacherName: 'Aziz Qodirov', questions: [], duration: 60, totalPoints: 100, isWeekly: false, startDate: '2026-07-05T09:00:00Z', endDate: '2026-07-05T23:59:00Z', status: 'completed', createdAt: '2026-07-04T00:00:00Z' },
];

const mockTestResults: TestResult[] = [
  { id: 'tr-1', testId: 'test-3', testTitle: 'Fizika nazorat ishi', studentId: 'stu-1', studentName: 'Ali Valiyev', subjectName: 'Fizika', score: 85, totalPoints: 100, percentage: 85, answers: [], completedAt: '2026-07-05T10:30:00Z', xpEarned: 20 },
  { id: 'tr-2', testId: 'test-3', testTitle: 'Fizika nazorat ishi', studentId: 'stu-2', studentName: 'Madina Karimova', subjectName: 'Fizika', score: 92, totalPoints: 100, percentage: 92, answers: [], completedAt: '2026-07-05T10:15:00Z', xpEarned: 20 },
];

const mockAchievements: Achievement[] = [
  { id: 'ach-1', title: '🔥 7 kunlik streak', description: '7 kun ketma-ket faol bo\'lish', icon: '🔥', isUnlocked: true, unlockedAt: '2026-07-03T00:00:00Z', progress: 12, target: 7, category: 'streak' },
  { id: 'ach-2', title: '📚 100 dars tugatildi', description: '100 ta darsni muvaffaqiyatli tugatish', icon: '📚', isUnlocked: false, progress: 67, target: 100, category: 'lessons' },
  { id: 'ach-3', title: '🏆 Top 10 ga kirdi', description: 'Maktab reytingida Top 10 ga kirish', icon: '🏆', isUnlocked: true, unlockedAt: '2026-06-28T00:00:00Z', progress: 1, target: 1, category: 'leaderboard' },
  { id: 'ach-4', title: '⭐ 5000 XP yig\'di', description: '5000 XP to\'plash', icon: '⭐', isUnlocked: false, progress: 3750, target: 5000, category: 'xp' },
  { id: 'ach-5', title: '🎯 100 test ishladi', description: '100 ta testni yechish', icon: '🎯', isUnlocked: false, progress: 42, target: 100, category: 'tests' },
  { id: 'ach-6', title: '🥇 1-o\'rin oldi', description: 'Leaderboardda 1-o\'rinni egallash', icon: '🥇', isUnlocked: false, progress: 0, target: 1, category: 'leaderboard' },
];

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, studentId: 'stu-4', studentName: 'Dilnoza Rahimova', className: '10-B', xp: 5600, level: 5, totalScore: 980 },
  { rank: 2, studentId: 'stu-2', studentName: 'Madina Karimova', className: '9-A', xp: 4200, level: 5, totalScore: 945 },
  { rank: 3, studentId: 'stu-1', studentName: 'Ali Valiyev', className: '9-A', xp: 3750, level: 4, totalScore: 890 },
  { rank: 4, studentId: 'stu-3', studentName: 'Jasur Toshmatov', className: '9-A', xp: 2100, level: 4, totalScore: 720 },
  { rank: 5, studentId: 'stu-5', studentName: 'Bekzod Aliyev', className: '10-B', xp: 1800, level: 3, totalScore: 650 },
];

const mockNotifications: Notification[] = [
  { id: 'n-1', userId: 'stu-1', title: 'Yangi test', message: 'Matematika haftalik testi boshlandi!', type: 'test', isRead: false, createdAt: '2026-07-09T09:00:00Z' },
  { id: 'n-2', userId: 'stu-1', title: 'Yangi vazifa', message: 'Ingliz tili bo\'yicha yangi uy vazifa berildi', type: 'homework', isRead: false, createdAt: '2026-07-07T09:00:00Z' },
  { id: 'n-3', userId: 'stu-1', title: 'Baho qo\'yildi', message: 'Fizika fanidan 5 baho oldingiz! 🎉', type: 'grade', isRead: true, createdAt: '2026-07-06T14:00:00Z' },
  { id: 'n-4', userId: 'stu-1', title: 'Achievement!', message: '🔥 7 kunlik streak – tabriklaymiz!', type: 'achievement', isRead: true, createdAt: '2026-07-03T00:00:00Z' },
];

const mockGrades: Grade[] = [
  { id: 'g-1', studentId: 'stu-1', studentName: 'Ali Valiyev', subjectId: 'math', subjectName: 'Matematika', teacherId: 'tch-1', teacherName: 'Nodira Yusupova', grade5: 5, grade100: 95, comment: 'Ajoyib natija!', date: '2026-07-08T00:00:00Z', type: 'daily' },
  { id: 'g-2', studentId: 'stu-1', studentName: 'Ali Valiyev', subjectId: 'english', subjectName: 'Ingliz Tili', teacherId: 'tch-2', teacherName: 'Sardor Mirzayev', grade5: 4, grade100: 82, date: '2026-07-07T00:00:00Z', type: 'homework' },
  { id: 'g-3', studentId: 'stu-1', studentName: 'Ali Valiyev', subjectId: 'physics', subjectName: 'Fizika', teacherId: 'tch-3', teacherName: 'Aziz Qodirov', grade5: 5, grade100: 90, comment: 'Yaxshi!', date: '2026-07-05T00:00:00Z', type: 'test' },
  { id: 'g-4', studentId: 'stu-2', studentName: 'Madina Karimova', subjectId: 'math', subjectName: 'Matematika', teacherId: 'tch-1', teacherName: 'Nodira Yusupova', grade5: 5, grade100: 98, date: '2026-07-08T00:00:00Z', type: 'daily' },
  { id: 'g-5', studentId: 'stu-3', studentName: 'Jasur Toshmatov', subjectId: 'math', subjectName: 'Matematika', teacherId: 'tch-1', teacherName: 'Nodira Yusupova', grade5: 3, grade100: 65, comment: 'Ko\'proq mashq qiling', date: '2026-07-08T00:00:00Z', type: 'daily' },
];

const mockAttendance: AttendanceRecord[] = [
  { id: 'att-1', studentId: 'stu-1', studentName: 'Ali Valiyev', classId: 'cls-9a', date: '2026-07-09', status: 'present', markedBy: 'tch-1' },
  { id: 'att-2', studentId: 'stu-2', studentName: 'Madina Karimova', classId: 'cls-9a', date: '2026-07-09', status: 'present', markedBy: 'tch-1' },
  { id: 'att-3', studentId: 'stu-3', studentName: 'Jasur Toshmatov', classId: 'cls-9a', date: '2026-07-09', status: 'absent', markedBy: 'tch-1' },
  { id: 'att-4', studentId: 'stu-1', studentName: 'Ali Valiyev', classId: 'cls-9a', date: '2026-07-08', status: 'present', markedBy: 'tch-1' },
  { id: 'att-5', studentId: 'stu-2', studentName: 'Madina Karimova', classId: 'cls-9a', date: '2026-07-08', status: 'excused', note: 'Doktorga bordi', markedBy: 'tch-1' },
];

export const useDataStore = create<DataState>((set) => ({
  subjects: mockSubjects,
  topics: [],
  lessons: [],
  homeworks: mockHomeworks,
  submissions: [],
  tests: mockTests,
  testResults: mockTestResults,
  attendance: mockAttendance,
  grades: mockGrades,
  subjectProgress: mockSubjectProgress,
  achievements: mockAchievements,
  certificates: [],
  leaderboard: mockLeaderboard,
  notifications: mockNotifications,
  chatRooms: [],
  messages: [],
  olympiadQuestions: [],
  payments: [],

  addGrade: (grade) => set((state) => ({ grades: [grade, ...state.grades] })),
}));
