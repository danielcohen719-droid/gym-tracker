import Dexie, { type EntityTable } from 'dexie'
import { SEED_EXERCISES, SEED_TEMPLATES } from './seed'
import {
  migrateToV2,
  migrateToV3,
  migrateToV4,
  migrateToV5,
  migrateToV6,
  migrateToV7,
  migrateToV8,
  migrateToV9,
} from './migrations'

export type Equipment = 'machine' | 'cable' | 'barbell' | 'dumbbell' | 'bodyweight'

export const EQUIPMENT_LABEL: Record<Equipment, string> = {
  machine: 'מכונה',
  cable: 'כבל',
  barbell: 'מוט',
  dumbbell: 'משקולות יד',
  bodyweight: 'משקל גוף',
}

export const DEFAULT_INCREMENT: Record<Equipment, number> = {
  machine: 2.5,
  cable: 2.5,
  barbell: 2.5,
  dumbbell: 2,
  bodyweight: 2.5,
}

/** An exercise in the library (shared by all workouts). */
export interface Exercise {
  id: string
  name: string
  equipment: Equipment
  /** kg to add when double progression says "go up" */
  increment: number
  /** short Hebrew technique cues */
  cues: string[]
  /** permanent note, always shown (e.g. knee pain range) */
  note?: string
  /** image paths relative to the app base; 2 frames are animated */
  images?: string[]
  /** weight to pre-fill the first time the exercise is done (no history yet) */
  startWeight?: number
}

/** One exercise slot inside a workout template. */
export interface TemplateExercise {
  key: string
  exerciseId: string
  sets: number
  repMin: number
  repMax: number
  /** rest in seconds */
  rest: number
}

/** A workout in the plan (A, B, ...). Rotation follows `order`. */
export interface Template {
  id: string
  name: string
  subtitle: string
  order: number
  exercises: TemplateExercise[]
}

export interface SetLog {
  weight: number | null
  reps: number | null
  done: boolean
  doneAt?: number
  /** user edited this set manually during the workout */
  touched?: boolean
}

export interface SessionExercise {
  key: string
  exerciseId: string
  name: string
  equipment: Equipment
  targetSets: number
  repMin: number
  repMax: number
  rest: number
  increment: number
  skipped: boolean
  note: string
  sets: SetLog[]
  /** snapshot of the previous time this exercise was done */
  prev?: { date: number; sets: { weight: number | null; reps: number | null }[] }
  /** double-progression suggestion */
  /** reps = the threshold every set reached last time */
  suggestion?: { weight: number; state: 'open' | 'applied' | 'dismissed'; reps?: number }
}

export interface RestState {
  endsAt: number
  duration: number
  label: string
}

/** A performed workout (active or finished). */
export interface Session {
  id: string
  templateId: string
  templateName: string
  status: 'active' | 'done'
  startedAt: number
  finishedAt?: number
  current: number
  exercises: SessionExercise[]
  rest?: RestState | null
}

export interface Setting {
  key: string
  value: unknown
}

class GymDB extends Dexie {
  exercises!: EntityTable<Exercise, 'id'>
  templates!: EntityTable<Template, 'id'>
  sessions!: EntityTable<Session, 'id'>
  settings!: EntityTable<Setting, 'key'>

  constructor() {
    super('gym-tracker')
    const stores = {
      exercises: 'id, name',
      templates: 'id, order',
      sessions: 'id, status, startedAt, templateId',
      settings: 'key',
    }
    this.version(1).stores(stores)
    // v2: plan changes (new/replaced exercises). Runs once on devices that already have data.
    this.version(2).stores(stores).upgrade(migrateToV2)
    // v3: new exercise photos
    this.version(3).stores(stores).upgrade(migrateToV3)
    // v4: kickback photo + cues
    this.version(4).stores(stores).upgrade(migrateToV4)
    // v5: kickback start/end frames
    this.version(5).stores(stores).upgrade(migrateToV5)
    // v6: plan tweaks (Dec 2026)
    this.version(6).stores(stores).upgrade(migrateToV6)
    // v7: lateral raise machine, short-bar cable curl, Sulek curl, rest/sets tweaks
    this.version(7).stores(stores).upgrade(migrateToV7)
    // v8: Sulek curl frames
    this.version(8).stores(stores).upgrade(migrateToV8)
    // v9: hammer curl on the cable again (keeps history)
    this.version(9).stores(stores).upgrade(migrateToV9)
    this.on('populate', (tx) => {
      tx.table('exercises').bulkAdd(SEED_EXERCISES)
      tx.table('templates').bulkAdd(SEED_TEMPLATES)
    })
  }
}

export const db = new GymDB()

export async function getActiveSession(): Promise<Session | null> {
  return (await db.sessions.where('status').equals('active').first()) ?? null
}

/** Finished sessions, newest first. */
export async function getDoneSessions(): Promise<Session[]> {
  const all = await db.sessions.where('status').equals('done').toArray()
  return all.sort((a, b) => b.startedAt - a.startedAt)
}
