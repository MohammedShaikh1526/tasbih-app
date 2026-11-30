export type Theme = 'dark' | 'light' | 'system';
export interface Tasbih { id: string; title: string; dhikrName?: string; arabic?: string; transliteration?: string; meaningEn?: string; meaningHi?: string; dailyTarget?: number; weeklyTarget?: number; monthlyTarget?: number; customTarget?: number; notes?: string; category?: string; archived?: boolean; createdAt: string; }
export interface CountEvent { id: string; tasbihId: string; amount: number; at: string; sessionId?: string; }
export interface Session { id: string; tasbihId: string; startedAt: string; endedAt?: string; pausedAt?: string; durationMs: number; count: number; status: 'active'|'paused'|'ended'; }
export interface Settings { theme: Theme; sound: boolean; vibration: boolean; animations: boolean; language: 'en'|'hi'|'ar'; reminders: boolean; }
