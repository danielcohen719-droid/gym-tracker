import type { Transaction } from 'dexie'
import type { Exercise, Template, TemplateExercise } from './db'
import { uid } from './lib/id'
import { SEED_EXERCISES } from './seed'

type Patch = Partial<Omit<TemplateExercise, 'key' | 'exerciseId'>>

/**
 * v2 (Nov 2026) – plan changes requested after the first weeks of use.
 * Replaced exercises get new ids, so history and charts of the old variation stay separate.
 */
const REPLACE_V2: Record<string, { to: string; patch?: Patch }> = {
  'shoulder-press': { to: 'db-shoulder-press' },
  't-bar-row': { to: 'chest-supported-t-bar-row' },
  'pull-up': { to: 'seated-row', patch: { repMin: 8, repMax: 12, rest: 120 } },
  'close-grip-lat-pulldown': { to: 'lat-pulldown' },
  'incline-dumbbell-curl': { to: 'bayesian-curl', patch: { sets: 3 } },
  'preacher-curl': { to: 'machine-preacher-curl', patch: { sets: 3 } },
  'hammer-curl': { to: 'cable-rope-hammer-curl', patch: { sets: 3 } },
  'cable-crunch': { to: 'machine-ab-crunch', patch: { sets: 3 } },
}

/** New exercise inserted right after the first anchor found in the workout. */
const INSERT_V2: { exerciseId: string; after: string[]; row: Patch }[] = [
  { exerciseId: 'machine-chest-press', after: ['incline-db-bench-press'], row: { sets: 3, repMin: 8, repMax: 12, rest: 120 } },
  {
    exerciseId: 'cable-kickback',
    after: ['cable-triceps-pushdown', 'overhead-cable-triceps-extension'],
    row: { sets: 2, repMin: 10, repMax: 15, rest: 60 },
  },
]

export async function migrateToV2(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  const templates = tx.table<Template, string>('templates')

  const have = new Set(await exercises.toCollection().primaryKeys())
  const missing = SEED_EXERCISES.filter((e) => !have.has(e.id))
  if (missing.length) await exercises.bulkAdd(missing)

  for (const t of await templates.toArray()) {
    const list: TemplateExercise[] = t.exercises.map((te) => {
      const r = REPLACE_V2[te.exerciseId]
      return r ? { ...te, ...r.patch, exerciseId: r.to } : te
    })
    for (const ins of INSERT_V2) {
      if (list.some((x) => x.exerciseId === ins.exerciseId)) continue
      const anchor = ins.after.map((a) => list.findIndex((x) => x.exerciseId === a)).find((i) => i !== -1)
      if (anchor === undefined) continue
      list.splice(anchor + 1, 0, {
        key: uid(),
        exerciseId: ins.exerciseId,
        sets: 3,
        repMin: 8,
        repMax: 12,
        rest: 90,
        ...ins.row,
      })
    }
    await templates.put({ ...t, exercises: list })
  }
}

/** v3 (Nov 2026) – real two-frame photos for the T-bar and Bayesian curl. */
const IMAGES_V3 = ['chest-supported-t-bar-row', 'bayesian-curl']

export async function migrateToV3(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  for (const id of IMAGES_V3) {
    const seed = SEED_EXERCISES.find((e) => e.id === id)
    if (seed?.images) await exercises.update(id, { images: seed.images })
  }
}

/** v4 (Nov 2026) – Cable Kickback: photo + cues following Jeff Nippard's version. */
export async function migrateToV4(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  const seed = SEED_EXERCISES.find((e) => e.id === 'cable-kickback')
  if (seed) await exercises.update('cable-kickback', { images: seed.images, cues: seed.cues })
}

/** v5 (Nov 2026) – Cable Kickback: start/end frames instead of a two-angle collage. */
export async function migrateToV5(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  const seed = SEED_EXERCISES.find((e) => e.id === 'cable-kickback')
  if (seed) await exercises.update('cable-kickback', { images: seed.images })
}

/**
 * v6 (Dec 2026) – plan tweaks: back to dumbbell curls, seated chest press,
 * standing calf raise in A, more sets for chest/shoulders/triceps, 90s biceps rest.
 */
const REPLACE_V6: Record<string, { to: string; patch?: Patch }> = {
  'bayesian-curl': { to: 'incline-dumbbell-curl', patch: { sets: 3, rest: 90 } },
  'cable-rope-hammer-curl': { to: 'hammer-curl', patch: { sets: 3, rest: 90 } },
  'machine-chest-press': { to: 'seated-chest-press' },
}
const PATCH_V6: Record<string, Patch> = {
  'pec-deck': { sets: 3 },
  'db-shoulder-press': { sets: 3 },
  'overhead-cable-triceps-extension': { sets: 3 },
  'cable-triceps-pushdown': { sets: 3 },
  'cable-kickback': { sets: 3 },
  'machine-preacher-curl': { rest: 90 },
  'machine-ab-crunch': { sets: 3 },
}
const INSERT_V6 = [
  {
    exerciseId: 'standing-calf-raise',
    after: ['leg-extension', 'seated-leg-curl'],
    row: { sets: 3, repMin: 10, repMax: 15, rest: 60 },
  },
]

export async function migrateToV6(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  const templates = tx.table<Template, string>('templates')

  const have = new Set(await exercises.toCollection().primaryKeys())
  const missing = SEED_EXERCISES.filter((e) => !have.has(e.id))
  if (missing.length) await exercises.bulkAdd(missing)

  for (const t of await templates.toArray()) {
    const list: TemplateExercise[] = t.exercises.map((te) => {
      const r = REPLACE_V6[te.exerciseId]
      const moved = r ? { ...te, ...r.patch, exerciseId: r.to } : te
      return { ...moved, ...PATCH_V6[moved.exerciseId] }
    })
    for (const ins of INSERT_V6) {
      if (list.some((x) => x.exerciseId === ins.exerciseId)) continue
      const anchor = ins.after.map((a) => list.findIndex((x) => x.exerciseId === a)).find((i) => i !== -1)
      if (anchor === undefined) continue
      list.splice(anchor + 1, 0, { key: uid(), exerciseId: ins.exerciseId, ...ins.row })
    }
    await templates.put({ ...t, exercises: list })
  }
}

/**
 * v7 (Dec 2026) – standing lateral raise machine, cable curl with short bar,
 * Sulek curl for forearms, 90s triceps rest, 3 sets of lat pulldown.
 */
const REPLACE_V7: Record<string, { to: string; patch?: Patch }> = {
  'cable-lateral-raise': { to: 'standing-lateral-raise-machine' },
  'machine-preacher-curl': { to: 'cable-curl-short-bar' },
  'db-wrist-curl': { to: 'sulek-curl' },
}
const PATCH_V7: Record<string, Patch> = {
  'overhead-cable-triceps-extension': { rest: 90 },
  'cable-triceps-pushdown': { rest: 90 },
  'cable-kickback': { rest: 90 },
  'lat-pulldown': { sets: 3 },
}

export async function migrateToV7(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  const templates = tx.table<Template, string>('templates')

  const have = new Set(await exercises.toCollection().primaryKeys())
  const missing = SEED_EXERCISES.filter((e) => !have.has(e.id))
  if (missing.length) await exercises.bulkAdd(missing)

  for (const t of await templates.toArray()) {
    const list: TemplateExercise[] = t.exercises.map((te) => {
      const r = REPLACE_V7[te.exerciseId]
      const moved = r ? { ...te, ...r.patch, exerciseId: r.to } : te
      return { ...moved, ...PATCH_V7[moved.exerciseId] }
    })
    await templates.put({ ...t, exercises: list })
  }
}

/** v8 (Dec 2026) – Sulek curl: start/end frames from a demo video instead of the owner's screenshot. */
export async function migrateToV8(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  const seed = SEED_EXERCISES.find((e) => e.id === 'sulek-curl')
  if (seed) await exercises.update('sulek-curl', { images: seed.images })
}

/** v9 (Dec 2026) – hammer curls back on the cable (rope). Same exercise id, so history and pre-fill carry over. */
export async function migrateToV9(tx: Transaction) {
  const exercises = tx.table<Exercise, string>('exercises')
  const seed = SEED_EXERCISES.find((e) => e.id === 'hammer-curl')
  if (!seed) return
  const { name, equipment, increment, startWeight, images, cues } = seed
  if (await exercises.get('hammer-curl')) await exercises.update('hammer-curl', { name, equipment, increment, startWeight, images, cues })
  else await exercises.add(seed)
}
