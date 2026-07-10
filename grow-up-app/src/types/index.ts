// ==========================================
// GROW UP - Type Definitions
// ==========================================

// ---- Roles ----
export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

// ---- User Types ----
export interface User {
  id: string;
  login: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: UserRole;
  isBlocked: boolean;
  isFirstLogin: boolean;
  createdAt: string;
}

export interface Student extends User {
  role: 'student';
  classId: string;
  className: string;
  school: string;
  birthDate: string;
  xp: number;
  level: number;
  streak: number;
  totalScore: number;
  parentIds: string[];
}

export interface Teacher extends User {
  role: 'teacher';
  subjectIds: string[];
  subjectNames: string[];
  classIds: string[];
  experience: string;
  totalStudents: number;
  totalClasses: number;
  averageGrade: number;
}

export interface Parent extends User {
  role: 'parent';
  childrenIds: string[];
  childrenNames: string[];
}

export interface Admin extends User {
  role: 'admin';
  position: string;
}

// ---- School & Class ----
export interface School {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface Class {
  id: string;
  name: string;
  grade: number;
  section: string;
  teacherId: string;
  teacherName: string;
  studentIds: string[];
  studentCount: number;
}

// ---- Subject & Lesson ----
export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  topicCount: number;
  lessonCount: number;
}

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  order: number;
  lessonCount: number;
}

export interface Lesson {
  id: string;
  topicId: string;
  subjectId: string;
  title: string;
  description: string;
  videoUrl?: string;
  pdfUrl?: string;
  content: string;
  order: number;
  duration: number; // minutes
  isCompleted: boolean;
}

// ---- Homework ----
export interface Homework {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  subjectName: string;
  classId: string;
  className: string;
  teacherId: string;
  teacherName: string;
  deadline: string;
  attachmentUrl?: string;
  attachmentName?: string;
  createdAt: string;
  status: 'active' | 'expired' | 'archived';
  questions?: Question[];
}

export interface HomeworkSubmission {
  id: string;
  homeworkId: string;
  studentId: string;
  studentName: string;
  fileUrl: string;
  fileName: string;
  fileType: 'pdf' | 'docx' | 'jpg' | 'png';
  submittedAt: string;
  grade?: number;
  comment?: string;
  status: 'pending' | 'submitted' | 'graded';
}

// ---- Test ----
export type QuestionType = 'single' | 'multiple' | 'truefalse' | 'essay' | 'text';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options: string[];
  correctAnswers: number[];
  correctText?: string;
  points: number;
}

export interface Test {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  subjectName: string;
  classId: string;
  className: string;
  teacherId: string;
  teacherName: string;
  questions: Question[];
  duration: number; // minutes
  totalPoints: number;
  isWeekly: boolean;
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'active' | 'completed';
  createdAt: string;
}

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  studentId: string;
  studentName: string;
  subjectName: string;
  score: number;
  totalPoints: number;
  percentage: number;
  answers: { questionId: string; answer: number[]; isCorrect: boolean }[];
  completedAt: string;
  xpEarned: number;
}

// ---- Attendance ----
export type AttendanceStatus = 'present' | 'absent' | 'excused';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  className?: string;
  subjectName?: string;
  date: string;
  status: AttendanceStatus;
  note?: string;
  markedBy: string;
}

// ---- Grade ----
export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  grade5: number; // 1-5
  grade100: number; // 0-100
  comment?: string;
  date: string;
  type: 'daily' | 'test' | 'homework' | 'exam';
  homeworkId?: string;
}

// ---- Progress ----
export interface SubjectProgress {
  subjectId: string;
  subjectName: string;
  subjectColor: string;
  subjectIcon: string;
  percentage: number;
  completedLessons: number;
  totalLessons: number;
  lastActivity: string;
}

export interface DailyProgress {
  date: string;
  xpEarned: number;
  lessonsCompleted: number;
  testsCompleted: number;
  homeworksSubmitted: number;
}

// ---- Achievement ----
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockedAt?: string;
  progress: number;
  target: number;
  category: 'streak' | 'lessons' | 'tests' | 'xp' | 'leaderboard';
}

// ---- Certificate ----
export interface Certificate {
  id: string;
  studentId: string;
  studentName: string;
  title: string;
  description: string;
  type: 'course' | 'test' | 'challenge' | 'olympiad';
  issuedAt: string;
  pdfUrl: string;
}

// ---- Leaderboard ----
export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  avatar?: string;
  className: string;
  xp: number;
  level: number;
  totalScore: number;
}

// ---- Notification ----
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'lesson' | 'test' | 'homework' | 'grade' | 'certificate' | 'achievement' | 'system';
  isRead: boolean;
  createdAt: string;
}

// ---- Chat ----
export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  receiverId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface ChatRoom {
  id: string;
  participants: { id: string; name: string; role: UserRole; avatar?: string }[];
  lastMessage?: ChatMessage;
  unreadCount: number;
}

// ---- Talent/Olympiad ----
export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'expert';

export interface OlympiadQuestion {
  id: string;
  title: string;
  description: string;
  category: 'math' | 'physics' | 'coding' | 'logic';
  difficulty: DifficultyLevel;
  xpReward: number;
  isCompleted: boolean;
}

// ---- Payment ----
export interface Payment {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  type: string;
  date: string;
}

// ---- Material ----
export interface Material {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  fileUrl: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
}

// ---- XP & Level ----
export const XP_REWARDS = {
  lessonComplete: 10,
  testComplete: 20,
  homeworkSubmit: 15,
  perfectScore: 50,
  weeklyTest: 100,
  olympiadQuestion: 150,
} as const;

export const LEVEL_THRESHOLDS = [
  { level: 1, xp: 0 },
  { level: 2, xp: 500 },
  { level: 3, xp: 1000 },
  { level: 4, xp: 2000 },
  { level: 5, xp: 4000 },
  { level: 6, xp: 7000 },
  { level: 7, xp: 11000 },
  { level: 8, xp: 16000 },
  { level: 9, xp: 22000 },
  { level: 10, xp: 30000 },
] as const;

// ---- Subjects list ----
export const SUBJECTS_LIST = [
  { id: 'math', name: 'Matematika', icon: '📐', color: '#EF4444' },
  { id: 'uzbek', name: 'Ona Tili', icon: '📝', color: '#3B82F6' },
  { id: 'literature', name: 'Adabiyot', icon: '📖', color: '#8B5CF6' },
  { id: 'english', name: 'Ingliz Tili', icon: '🇬🇧', color: '#06B6D4' },
  { id: 'russian', name: 'Rus Tili', icon: '🇷🇺', color: '#EC4899' },
  { id: 'history', name: 'Tarix', icon: '🏛️', color: '#F59E0B' },
  { id: 'geography', name: 'Geografiya', icon: '🌍', color: '#10B981' },
  { id: 'physics', name: 'Fizika', icon: '⚛️', color: '#6366F1' },
  { id: 'chemistry', name: 'Kimyo', icon: '🧪', color: '#F97316' },
  { id: 'biology', name: 'Biologiya', icon: '🧬', color: '#22C55E' },
  { id: 'informatics', name: 'Informatika', icon: '💻', color: '#0EA5E9' },
  { id: 'law', name: 'Huquq', icon: '⚖️', color: '#78716C' },
  { id: 'ethics', name: 'Tarbiya', icon: '🤝', color: '#D946EF' },
  { id: 'economics', name: 'Iqtisod', icon: '📊', color: '#14B8A6' },
  { id: 'astronomy', name: 'Astronomiya', icon: '🔭', color: '#1E3A5F' },
  { id: 'drawing', name: 'Chizmachilik', icon: '📏', color: '#7C3AED' },
  { id: 'music', name: 'Musiqa', icon: '🎵', color: '#E11D48' },
  { id: 'art', name: 'Tasviriy san\'at', icon: '🎨', color: '#C026D3' },
  { id: 'pe', name: 'Jismoniy tarbiya', icon: '⚽', color: '#059669' },
  { id: 'technology', name: 'Texnologiya', icon: '🔧', color: '#475569' },
  { id: 'psychology', name: 'Psixologiya', icon: '🧠', color: '#9333EA' },
  { id: 'philosophy', name: 'Falsafa', icon: '💡', color: '#B45309' },
  { id: 'ecology', name: 'Ekologiya', icon: '🌱', color: '#15803D' },
  { id: 'national_idea', name: 'Milliy g\'oya', icon: '🇺🇿', color: '#0369A1' },
  { id: 'military', name: 'Harbiy tayyorgarlik', icon: '🎖️', color: '#65A30D' },
  { id: 'medicine', name: 'Tibbiyot asoslari', icon: '🏥', color: '#DC2626' },
  { id: 'german', name: 'Nemis Tili', icon: '🇩🇪', color: '#CA8A04' },
] as const;
