import type { Exercise, Template, TemplateExercise } from './db'

const photos = (slug: string) => [`exercises/${slug}-0.webp`, `exercises/${slug}-1.webp`]

/** Exercises used by the current plan. (Older, replaced exercises stay in existing databases for history.) */
export const SEED_EXERCISES: Exercise[] = [
  // ---- Workout A ----
  {
    id: 'incline-db-bench-press',
    name: 'Incline DB Bench Press',
    equipment: 'dumbbell',
    increment: 2,
    images: photos('incline-db-bench-press'),
    cues: [
      'ספסל בשיפוע של 30 עד 45 מעלות, שכמות לאחור ולמטה',
      'הורד לאט עד גובה החזה, מרפקים בזווית של כ-45 מעלות מהגוף',
      'דחוף למעלה בלי להקיש את המשקולות ובלי לנעול מרפקים',
    ],
  },
  {
    id: 'seated-chest-press',
    name: 'Seated Machine Chest Press',
    equipment: 'machine',
    increment: 2.5,
    images: photos('seated-chest-press'),
    cues: [
      'כוון את המושב כך שהידיות בגובה אמצע החזה',
      'גב צמוד למשענת, שכמות לאחור ולמטה',
      'דחוף קדימה עד כמעט יישור, וחזור לאט עד מתיחה בחזה',
    ],
  },
  {
    id: 'pec-deck',
    name: 'Machine Pec Deck',
    equipment: 'machine',
    increment: 2.5,
    images: photos('pec-deck'),
    cues: [
      'גב צמוד למשענת, ידיות בגובה החזה',
      'מרפקים כפופים מעט וקבועים לאורך כל התנועה',
      'קרב ידיים, החזק שנייה בכיווץ וחזור לאט',
    ],
  },
  {
    id: 'db-shoulder-press',
    name: 'Seated DB Shoulder Press',
    equipment: 'dumbbell',
    increment: 2,
    images: photos('db-shoulder-press'),
    cues: [
      'ספסל כמעט זקוף, גב צמוד למשענת ובטן אסופה',
      'משקולות בגובה הכתפיים, מרפקים מעט לפני הגוף',
      'דחוף עד כמעט יישור, בלי להקיש את המשקולות, ורד לאט',
    ],
  },
  {
    id: 'standing-lateral-raise-machine',
    name: 'Standing Lateral Raise Machine',
    equipment: 'machine',
    increment: 1.25,
    startWeight: 7.5,
    images: ['exercises/standing-lateral-raise-machine.svg'],
    cues: [
      'המשקל נרשם לכל צד. עמוד על המדרך ואחוז בידיות התחתונות',
      'הרם את הידיים לצדדים עד גובה הכתפיים, מרפקים כפופים מעט',
      'בלי תנופה – רד לאט במשך 2-3 שניות',
    ],
  },
  {
    id: 'seated-leg-curl',
    name: 'Seated Leg Curl',
    equipment: 'machine',
    increment: 2.5,
    images: photos('seated-leg-curl'),
    cues: [
      'ציר הברך מול ציר המכונה, כרית מעל העקב',
      'הורד את כרית הירכיים כך שהירכיים נעולות',
      'כופף עד הסוף, החזק רגע וחזור לאט',
    ],
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension',
    equipment: 'machine',
    increment: 2.5,
    images: photos('leg-extension'),
    note: 'אם יש כאב בברך, לעבוד בטווח 90 עד 30 מעלות בלי נעילה מלאה.',
    cues: [
      'ציר הברך מול ציר המכונה, כרית מעל הקרסול',
      'יישר בשליטה והחזק שנייה למעלה',
      'רד לאט, בלי להקפיץ את המשקולות',
    ],
  },
  {
    id: 'standing-calf-raise',
    name: 'Standing Calf Raise (Machine)',
    equipment: 'machine',
    increment: 2.5,
    images: photos('standing-calf-raise'),
    cues: [
      'כריות על הכתפיים, כדור כף הרגל על קצה המדרך',
      'רד לאט עד מתיחה מלאה בשוקיים',
      'עלה גבוה על קצות האצבעות והחזק שנייה למעלה',
    ],
  },
  {
    id: 'overhead-cable-triceps-extension',
    name: 'Overhead Cable Triceps Extension',
    equipment: 'cable',
    increment: 2.5,
    images: photos('overhead-cable-triceps-extension'),
    cues: [
      'גב לכבל, צעד קדימה, מרפקים מכוונים קדימה וקרובים לראש',
      'רד עמוק למתיחה מאחורי הראש',
      'יישר רק מהמרפק – הזרוע העליונה לא זזה',
    ],
  },
  {
    id: 'cable-triceps-pushdown',
    name: 'Cable Triceps Pushdown',
    equipment: 'cable',
    increment: 2.5,
    images: photos('cable-triceps-pushdown'),
    cues: [
      'מרפקים צמודים לגוף ונעולים במקום',
      'דחוף עד יישור מלא ופשק מעט את החבל בסוף',
      'חזור לאט עד 90 מעלות, בלי להרים כתפיים',
    ],
  },
  {
    id: 'cable-kickback',
    name: 'Cable Kickback',
    equipment: 'cable',
    increment: 2.5,
    images: photos('cable-kickback'),
    cues: [
      'גלגלת בגובה הכתף. עמוד ליד המכונה, אחוז בה ביד הקרובה והישען מעט החוצה',
      'הכבל עובר לרוחב הגוף; המרפק של היד העובדת צמוד לצד ומעט מאחורי הגוף',
      'יישר את היד מטה ולאחור עד הסוף, וחזור לאט עד מתיחה מלאה',
    ],
  },
  {
    id: 'machine-ab-crunch',
    name: 'Machine Ab Crunch',
    equipment: 'machine',
    increment: 2.5,
    images: photos('machine-ab-crunch'),
    cues: [
      'כוון את המושב כך שהכריות או הידיות בגובה החזה העליון',
      'עגל את הגב וכווץ את הבטן – לא למשוך עם הידיים',
      'החזק רגע בכיווץ וחזור לאט, בלי שהמשקולות ינחתו',
    ],
  },
  // ---- Workout B ----
  {
    id: 'seated-row',
    name: 'Seated Row',
    equipment: 'machine',
    increment: 2.5,
    images: photos('seated-row'),
    cues: [
      'כוון את כרית החזה כך שהידיות בהישג יד עם ידיים ישרות',
      'חזה צמוד לכרית, משוך מרפקים לאחור וקרב שכמות',
      'החזק רגע בסוף ושחרר לאט עד מתיחה מלאה בגב',
    ],
  },
  {
    id: 'chest-supported-t-bar-row',
    name: 'Chest-Supported T-Bar Row (Wide Grip)',
    equipment: 'machine',
    increment: 2.5,
    images: photos('chest-supported-t-bar-row'),
    cues: [
      'חזה צמוד לכרית, אחיזה רחבה בידיות החיצוניות',
      'משוך מרפקים לצדדים ולאחור וקרב שכמות בסוף',
      'רד לאט עד מתיחה מלאה, בלי להרים את החזה מהכרית',
    ],
  },
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown (Shoulder-Width Grip)',
    equipment: 'cable',
    increment: 2.5,
    images: photos('lat-pulldown'),
    cues: [
      'אחיזה ברוחב הכתפיים, ירכיים נעולות מתחת לכרית',
      'הישען מעט לאחור ומשוך את המוט לחזה העליון',
      'מרפקים למטה ולכיוון הגוף, שחרר לאט עד יישור מלא',
    ],
  },
  {
    id: 'reverse-pec-deck',
    name: 'Reverse Pec Deck',
    equipment: 'machine',
    increment: 2.5,
    images: photos('reverse-pec-deck'),
    cues: [
      'חזה צמוד לכרית, ידיות בגובה הכתפיים',
      'פתח ידיים לצדדים עם מרפקים כפופים מעט',
      'הובל עם גב כף היד, בלי לכווץ שכמות חזק',
    ],
  },
  {
    id: 'incline-dumbbell-curl',
    name: 'Incline Dumbbell Curl',
    equipment: 'dumbbell',
    increment: 1,
    images: photos('incline-dumbbell-curl'),
    cues: [
      'ספסל בשיפוע של 45 עד 60 מעלות, ידיים תלויות ישר מתחת לכתפיים',
      'כופף בלי להזיז את המרפקים קדימה',
      'רד עד יישור מלא כדי להרגיש מתיחה',
    ],
  },
  {
    id: 'cable-curl-short-bar',
    name: 'Cable Curl (Short Bar)',
    equipment: 'cable',
    increment: 2.5,
    images: photos('cable-curl-short-bar'),
    cues: [
      'מוט קצר בגלגלת תחתונה, אחיזה ברוחב הכתפיים, כפות כלפי מעלה',
      'מרפקים צמודים לגוף ולא זזים קדימה',
      'עלה עד כיווץ מלא ורד לאט עד יישור',
    ],
  },
  {
    // Same id as the dumbbell version so the history and pre-filled weights carry over.
    id: 'hammer-curl',
    name: 'Cable Hammer Curl (Rope)',
    equipment: 'cable',
    increment: 2.5,
    startWeight: 24.8,
    images: photos('cable-rope-hammer-curl'),
    cues: [
      'חבל בגלגלת תחתונה, אחיזה ניטרלית – אגודלים למעלה',
      'מרפקים צמודים לגוף, בלי נדנוד',
      'עלה עד הכתפיים ורד לאט עד יישור מלא',
    ],
  },
  {
    id: 'sulek-curl',
    name: 'Single-Arm Sulek Curl',
    equipment: 'cable',
    increment: 2.5,
    images: photos('sulek-curl'),
    cues: [
      'כבל מעל הראש, אחוז בידית ביד אחת והישען עם הזרוע על העמוד',
      'המרפק נשאר קבוע – רק פרק כף היד זז',
      'כופף את פרק כף היד מטה עד הסוף, החזק בכיווץ וחזור לאט',
    ],
  },
]

type Row = [exerciseId: string, sets: number, repMin: number, repMax: number, rest: number]

const rows = (tpl: string, list: Row[]): TemplateExercise[] =>
  list.map(([exerciseId, sets, repMin, repMax, rest], i) => ({
    key: `${tpl}-${i}`,
    exerciseId,
    sets,
    repMin,
    repMax,
    rest,
  }))

export const SEED_TEMPLATES: Template[] = [
  {
    id: 'tpl-a',
    name: 'A',
    subtitle: 'חזה · כתפיים · יד אחורית · רגליים · בטן',
    order: 0,
    exercises: rows('a', [
      ['incline-db-bench-press', 3, 6, 10, 150],
      ['seated-chest-press', 3, 8, 12, 120],
      ['pec-deck', 3, 10, 15, 90],
      ['db-shoulder-press', 3, 8, 10, 120],
      ['standing-lateral-raise-machine', 3, 10, 15, 90],
      ['seated-leg-curl', 3, 8, 12, 90],
      ['leg-extension', 3, 10, 15, 90],
      ['standing-calf-raise', 3, 10, 15, 60],
      ['overhead-cable-triceps-extension', 3, 10, 12, 90],
      ['cable-triceps-pushdown', 3, 10, 15, 90],
      ['cable-kickback', 3, 10, 15, 90],
      ['machine-ab-crunch', 3, 10, 15, 60],
    ]),
  },
  {
    id: 'tpl-b',
    name: 'B',
    subtitle: 'גב · כתף אחורית · יד קדמית · אמה · בטן',
    order: 1,
    exercises: rows('b', [
      ['seated-row', 3, 8, 12, 120],
      ['chest-supported-t-bar-row', 3, 8, 10, 120],
      ['lat-pulldown', 3, 10, 12, 90],
      ['reverse-pec-deck', 3, 12, 15, 60],
      ['incline-dumbbell-curl', 3, 10, 12, 90],
      ['cable-curl-short-bar', 3, 8, 12, 90],
      ['hammer-curl', 3, 10, 12, 90],
      ['sulek-curl', 2, 12, 20, 60],
      ['machine-ab-crunch', 3, 10, 15, 60],
    ]),
  },
]
