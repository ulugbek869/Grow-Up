import { create } from 'zustand';
import type { UserRole, Student, Teacher, Parent, Admin } from '@/types';

type AnyUser = Student | Teacher | Parent | Admin;

interface AuthState {
  user: AnyUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  selectedRole: UserRole | null;

  // Actions
  setSelectedRole: (role: UserRole) => void;
  login: (login: string, password: string) => Promise<boolean>;
  logout: () => void;
  changePassword: (oldPassword: string, newPassword: string) => boolean;
  updateProfile: (updates: Partial<AnyUser>) => void;
}

// Mock passwords store
const mockPasswords: Record<string, string> = {
  'STU-0001': 'GrowUp@123',
  'STU-0002': 'GrowUp@123',
  'STU-0003': 'GrowUp@123',
  'STU-0004': 'GrowUp@123',
  'STU-0005': 'GrowUp@123',
  'TCH-0001': 'GrowUp@123',
  'TCH-0002': 'GrowUp@123',
  'TCH-0003': 'GrowUp@123',
  'PAR-0001': 'GrowUp@123',
  'PAR-0002': 'GrowUp@123',
  'ADMIN-0001': 'GrowUp@123',
};

// Mock users database
const mockUsers: Record<string, AnyUser> = {
  'STU-0001': {
    id: 'stu-1',
    login: 'STU-0001',
    email: 'ali@growup.uz',
    phone: '+998901234567',
    firstName: 'Ali',
    lastName: 'Valiyev',
    role: 'student',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-09-01T00:00:00Z',
    classId: 'cls-9a',
    className: '9-A',
    school: '25-maktab',
    birthDate: '2009-03-15',
    xp: 3750,
    level: 4,
    streak: 12,
    totalScore: 890,
    parentIds: ['par-1'],
  },
  'STU-0002': {
    id: 'stu-2',
    login: 'STU-0002',
    email: 'madina@growup.uz',
    phone: '+998901234568',
    firstName: 'Madina',
    lastName: 'Karimova',
    role: 'student',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-09-01T00:00:00Z',
    classId: 'cls-9a',
    className: '9-A',
    school: '25-maktab',
    birthDate: '2009-07-22',
    xp: 4200,
    level: 5,
    streak: 18,
    totalScore: 945,
    parentIds: ['par-2'],
  },
  'STU-0003': {
    id: 'stu-3',
    login: 'STU-0003',
    email: 'jasur@growup.uz',
    phone: '+998901234569',
    firstName: 'Jasur',
    lastName: 'Toshmatov',
    role: 'student',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-09-01T00:00:00Z',
    classId: 'cls-9a',
    className: '9-A',
    school: '25-maktab',
    birthDate: '2009-11-05',
    xp: 2100,
    level: 4,
    streak: 5,
    totalScore: 720,
    parentIds: [],
  },
  'STU-0004': {
    id: 'stu-4',
    login: 'STU-0004',
    email: 'dilnoza@growup.uz',
    phone: '+998901234570',
    firstName: 'Dilnoza',
    lastName: 'Rahimova',
    role: 'student',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-09-01T00:00:00Z',
    classId: 'cls-10b',
    className: '10-B',
    school: '25-maktab',
    birthDate: '2008-05-18',
    xp: 5600,
    level: 5,
    streak: 30,
    totalScore: 980,
    parentIds: [],
  },
  'STU-0005': {
    id: 'stu-5',
    login: 'STU-0005',
    email: 'bekzod@growup.uz',
    phone: '+998901234571',
    firstName: 'Bekzod',
    lastName: 'Aliyev',
    role: 'student',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-09-01T00:00:00Z',
    classId: 'cls-10b',
    className: '10-B',
    school: '25-maktab',
    birthDate: '2008-09-30',
    xp: 1800,
    level: 3,
    streak: 3,
    totalScore: 650,
    parentIds: [],
  },
  'TCH-0001': {
    id: 'tch-1',
    login: 'TCH-0001',
    email: 'teacher@growup.uz',
    phone: '+998901111111',
    firstName: 'Nodira',
    lastName: 'Yusupova',
    role: 'teacher',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-08-15T00:00:00Z',
    subjectIds: ['math'],
    subjectNames: ['Matematika'],
    classIds: ['cls-9a', 'cls-10b'],
    experience: '12 yil',
    totalStudents: 64,
    totalClasses: 3,
    averageGrade: 4.2,
  },
  'TCH-0002': {
    id: 'tch-2',
    login: 'TCH-0002',
    email: 'english@growup.uz',
    phone: '+998901111112',
    firstName: 'Sardor',
    lastName: 'Mirzayev',
    role: 'teacher',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-08-15T00:00:00Z',
    subjectIds: ['english'],
    subjectNames: ['Ingliz Tili'],
    classIds: ['cls-9a'],
    experience: '8 yil',
    totalStudents: 32,
    totalClasses: 2,
    averageGrade: 4.5,
  },
  'TCH-0003': {
    id: 'tch-3',
    login: 'TCH-0003',
    email: 'physics@growup.uz',
    phone: '+998901111113',
    firstName: 'Aziz',
    lastName: 'Qodirov',
    role: 'teacher',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-08-15T00:00:00Z',
    subjectIds: ['physics'],
    subjectNames: ['Fizika'],
    classIds: ['cls-10b'],
    experience: '15 yil',
    totalStudents: 45,
    totalClasses: 2,
    averageGrade: 3.9,
  },
  'PAR-0001': {
    id: 'par-1',
    login: 'PAR-0001',
    email: 'parent@growup.uz',
    phone: '+998902222222',
    firstName: 'Nodir',
    lastName: 'Valiyev',
    role: 'parent',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-09-05T00:00:00Z',
    childrenIds: ['stu-1'],
    childrenNames: ['Ali Valiyev'],
  },
  'PAR-0002': {
    id: 'par-2',
    login: 'PAR-0002',
    email: 'parent2@growup.uz',
    phone: '+998902222223',
    firstName: 'Shirin',
    lastName: 'Karimova',
    role: 'parent',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-09-05T00:00:00Z',
    childrenIds: ['stu-2'],
    childrenNames: ['Madina Karimova'],
  },
  'ADMIN-0001': {
    id: 'adm-1',
    login: 'ADMIN-0001',
    email: 'admin@growup.uz',
    phone: '+998903333333',
    firstName: 'Super',
    lastName: 'Admin',
    role: 'admin',
    isBlocked: false,
    isFirstLogin: false,
    createdAt: '2025-01-01T00:00:00Z',
    position: 'Bosh Administrator',
  },
};

export { mockUsers, mockPasswords };

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  selectedRole: null,

  setSelectedRole: (role) => set({ selectedRole: role }),

  login: async (login, password) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    const storedPassword = mockPasswords[login];
    if (storedPassword && storedPassword === password) {
      const user = mockUsers[login];
      if (user && !user.isBlocked) {
        set({ user, isAuthenticated: true, isLoading: false });
        return true;
      }
    }

    set({ isLoading: false });
    return false;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, selectedRole: null });
  },

  changePassword: (oldPassword, newPassword) => {
    const { user } = get();
    if (!user) return false;

    const storedPassword = mockPasswords[user.login];
    if (storedPassword === oldPassword) {
      mockPasswords[user.login] = newPassword;
      set({ user: { ...user, isFirstLogin: false } as AnyUser });
      return true;
    }
    return false;
  },

  updateProfile: (updates) => {
    const { user } = get();
    if (!user) return;
    set({ user: { ...user, ...updates } as AnyUser });
  },
}));
