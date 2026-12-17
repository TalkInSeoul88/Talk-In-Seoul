export type WeekMaterial = {
  id: string
  title: string
  detail: string
  href: string
}

export type StudyWeek = {
  week: number
  focus: string
  materials: WeekMaterial[]
}

/** This Week sheets. The PDF bytes are served only with full course access. */
export const PUBLIC_MATERIALS: WeekMaterial[] = [
  {
    id: 'week-1-consonant-writing',
    title: 'Week 1 — Consonant writing practice · 자음 (jah-eum)',
    detail: 'Printable look → trace → write sheet. ㄱ–ㅎ.',
    href: '',
  },
  {
    id: 'week-1-vowel-writing',
    title: 'Week 1 — Vowel writing practice · 모음 (moh-eum)',
    detail: 'Printable look → trace → write sheet. ㅏ–ㅣ.',
    href: '',
  },
  {
    id: 'week-1-word-writing',
    title: 'Word writing practice · 단어 (dah-nuh) — animals',
    detail:
      '개 (geh) 호랑이 (hoh-rahng-ee) 토끼 (toh-kkee) 다람쥐 (dah-rahm-jwee) 새 (seh) 개구리 (geh-goo-ree) 나비 (nah-bee) 곰 (gohm) · look → trace → write.',
    href: '',
  },
]

export function weekSheetHref(id: string, code: string): string {
  return `/api/class/file?${new URLSearchParams({ sheet: id, code }).toString()}`
}

/** Shown only after a student redeems a class access code. Empty until Jung adds class-only sheets. */
export const CLASS_MATERIALS: WeekMaterial[] = []

/**
 * Student one-pagers for Weeks 1–8. Study guides, tracing pages, and the
 * numbers sheet are files in public/materials. Week 1 also keeps the three
 * course-only writing sheets (empty href → weekSheetHref). No teacher guides
 * or answer keys.
 */
export const STUDENT_WEEKS: StudyWeek[] = [
  {
    week: 1,
    focus: 'Hello + the whole alphabet',
    materials: [
      {
        id: 'week-1-study-guide',
        title: 'Study guide',
        detail: 'Hello + the whole alphabet. Say hello and meet the 10 vowels and 14 consonants.',
        href: '/materials/week-1-study-guide.pdf',
      },
      {
        id: 'week-1-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write the 10 vowels, first blocks, and a few words.',
        href: '/materials/week-1-tracing.pdf',
      },
      ...PUBLIC_MATERIALS,
    ],
  },
  {
    week: 2,
    focus: 'Reading practice + the ㄹ (reu) tap',
    materials: [
      {
        id: 'week-2-study-guide',
        title: 'Study guide',
        detail: 'Reading practice + the ㄹ (reu) tap. Read real words and make a light tap.',
        href: '/materials/week-2-study-guide.pdf',
      },
      {
        id: 'week-2-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write the first consonants and words with ㄹ (reu).',
        href: '/materials/week-2-tracing.pdf',
      },
    ],
  },
  {
    week: 3,
    focus: 'English words in Hangul + ㅂ (beu) vs ㅍ (peu)',
    materials: [
      {
        id: 'week-3-study-guide',
        title: 'Study guide',
        detail: 'English words in Hangul + ㅂ (beu) vs ㅍ (peu).',
        href: '/materials/week-3-study-guide.pdf',
      },
      {
        id: 'week-3-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write puff letters, ㅂ (beu) vs ㅍ (peu), and English words in Hangul.',
        href: '/materials/week-3-tracing.pdf',
      },
    ],
  },
  {
    week: 4,
    focus: 'Tight sounds + reading relay',
    materials: [
      {
        id: 'week-4-study-guide',
        title: 'Study guide',
        detail: 'Tight sounds + reading relay. 쌍자음 (ssahng-jah-eum).',
        href: '/materials/week-4-study-guide.pdf',
      },
      {
        id: 'week-4-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write 쌍자음 (ssahng-jah-eum), then what it is and how much.',
        href: '/materials/week-4-tracing.pdf',
      },
    ],
  },
  {
    week: 5,
    focus: 'Glued vowels',
    materials: [
      {
        id: 'week-5-study-guide',
        title: 'Study guide',
        detail: 'Glued vowels. 이중모음 (ee-joong-moh-eum). Two vowels said fast as one sound.',
        href: '/materials/week-5-study-guide.pdf',
      },
      {
        id: 'week-5-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write 이중모음 (ee-joong-moh-eum), then order by name.',
        href: '/materials/week-5-tracing.pdf',
      },
    ],
  },
  {
    week: 6,
    focus: 'Bottom letters + store labels',
    materials: [
      {
        id: 'week-6-study-guide',
        title: 'Study guide',
        detail: 'Bottom letters + store labels. 받침 (baht-cheem).',
        href: '/materials/week-6-study-guide.pdf',
      },
      {
        id: 'week-6-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write the 7 end sounds. 받침 (baht-cheem).',
        href: '/materials/week-6-tracing.pdf',
      },
    ],
  },
  {
    week: 7,
    focus: 'Numbers + spicy?',
    materials: [
      {
        id: 'week-7-study-guide',
        title: 'Study guide',
        detail: 'Numbers + spicy? 숫자 (soot-jjah). Count things, hear a price, and ask if it is spicy.',
        href: '/materials/week-7-study-guide.pdf',
      },
      {
        id: 'week-7-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write reading tricks and 하나 (hah-nah) through 다섯 (dah-suht).',
        href: '/materials/week-7-tracing.pdf',
      },
      {
        id: 'week-7-numbers-1-10',
        title: 'Numbers 1–10 · Native vs Sino-Korean',
        detail: '숫자 (soot-jjah). 하나 (hah-nah) and 일 (eel) through 열 (yuhl) and 십 (sheep).',
        href: '/materials/week-7-numbers-1-10.pdf',
      },
    ],
  },
  {
    week: 8,
    focus: 'Showcase: your first conversation',
    materials: [
      {
        id: 'week-8-study-guide',
        title: 'Study guide',
        detail: 'Showcase: your first conversation. 대화 (deh-hwah).',
        href: '/materials/week-8-study-guide.pdf',
      },
      {
        id: 'week-8-tracing',
        title: 'Tracing',
        detail: 'Look → trace → write your showcase lines. 대화 (deh-hwah).',
        href: '/materials/week-8-tracing.pdf',
      },
    ],
  },
]
