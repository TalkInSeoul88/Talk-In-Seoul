import type { SpokenItem } from './practice-sections.ts'

/** Everyday lines. Open with or without a class code. Files: public/audio/bonus-real-korean/01.mp3 … 06.mp3 */
export const BONUS_REAL_KOREAN: SpokenItem[] = [
  {
    hangul: '그거 뭐지?',
    roman: 'geu-guh mwoh-jee',
    english: "What's that called?",
    audioId: 'bonus-real-korean/01',
  },
  {
    hangul: '그게 뭐였더라?',
    roman: 'geu-geh mwoh-yuht-duh-rah',
    english: 'What was it again?',
    audioId: 'bonus-real-korean/02',
  },
  {
    hangul: '그거 있잖아요',
    roman: 'geu-guh eet-jahn-ah-yoh',
    english: 'You know that thing...',
    audioId: 'bonus-real-korean/03',
  },
  {
    hangul: '얼마예요?',
    roman: 'uhl-mah-yeh-yoh',
    english: 'How much is it?',
    audioId: 'bonus-real-korean/04',
  },
  {
    hangul: '매워요?',
    roman: 'meh-woh-yoh',
    english: 'Is it spicy?',
    audioId: 'bonus-real-korean/05',
  },
  {
    hangul: '지금 어디쯤이세요?',
    roman: 'jee-geum uh-dee-jjeum-ee-seh-yoh',
    english: 'About where are you now? (polite)',
    audioId: 'bonus-real-korean/06',
  },
]

export const BONUS_INTRO = 'Real Korean people actually say every day. No useless textbook sentences.'

/** Points at the Grammar screen, where Intermediate 1 stays locked until that level is on the code. */
export const BONUS_TEASER = {
  title: '🔒 More real Korean in Intermediate 1',
  detail: 'Ask about joining at Pop In Seoul.',
  to: '/grammar',
} as const
