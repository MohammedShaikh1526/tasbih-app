import Dexie, { type Table } from 'dexie';
import type { Tasbih, CountEvent, Session } from '../types';
class TasbiDatabase extends Dexie {
  tasbih!: Table<Tasbih, string>; counts!: Table<CountEvent, string>; sessions!: Table<Session, string>;
  constructor(){ super('tasbi-local-v1'); this.version(1).stores({ tasbih:'id, title, archived, createdAt', counts:'id, tasbihId, at, sessionId', sessions:'id, tasbihId, startedAt, status' }); }
}
export const db = new TasbiDatabase();
