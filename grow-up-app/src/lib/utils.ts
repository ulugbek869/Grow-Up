import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { LEVEL_THRESHOLDS } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(prefix: string = ''): string {
  const id = Math.random().toString(36).substring(2, 9);
  return prefix ? `${prefix}-${id}` : id;
}

export function generateLogin(role: 'student' | 'teacher' | 'parent' | 'admin', counter: number): string {
  const prefixes = {
    student: 'STU',
    teacher: 'TCH',
    parent: 'PAR',
    admin: 'ADMIN',
  };
  return `${prefixes[role]}-${String(counter).padStart(4, '0')}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(date: string): string {
  return new Date(date).toLocaleDateString('uz-UZ', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatTime(date: string): string {
  return new Date(date).toLocaleTimeString('uz-UZ', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function calculateLevel(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].xp) {
      return LEVEL_THRESHOLDS[i].level;
    }
  }
  return 1;
}

export function getXpForNextLevel(xp: number): { current: number; next: number; progress: number } {
  const level = calculateLevel(xp);
  const currentThreshold = LEVEL_THRESHOLDS.find((t) => t.level === level)!;
  const nextThreshold = LEVEL_THRESHOLDS.find((t) => t.level === level + 1);

  if (!nextThreshold) {
    return { current: xp, next: xp, progress: 100 };
  }

  const currentXp = xp - currentThreshold.xp;
  const neededXp = nextThreshold.xp - currentThreshold.xp;
  return {
    current: currentXp,
    next: neededXp,
    progress: Math.round((currentXp / neededXp) * 100),
  };
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function getRelativeTime(date: string): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Hozir';
  if (diffMins < 60) return `${diffMins} daqiqa oldin`;
  if (diffHours < 24) return `${diffHours} soat oldin`;
  if (diffDays < 7) return `${diffDays} kun oldin`;
  return formatDateShort(date);
}
