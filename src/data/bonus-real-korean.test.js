import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { BONUS_INTRO, BONUS_REAL_KOREAN, BONUS_TEASER } from './bonus-real-korean.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const roman = /^[a-z]+(?:[ -][a-z]+)*$/

test('bonus lines are the six everyday phrases, with folder audio paths', () => {
  assert.equal(BONUS_INTRO, 'Real Korean people actually say every day. No useless textbook sentences.')
  assert.deepEqual(
    BONUS_REAL_KOREAN.map((item) => `${item.hangul}|${item.roman}|${item.english}|${item.audioId}.mp3`),
    [
      "그거 뭐지?|geu-guh mwoh-jee|What's that called?|bonus-real-korean/01.mp3",
      '그게 뭐였더라?|geu-geh mwoh-yuht-duh-rah|What was it again?|bonus-real-korean/02.mp3',
      '그거 있잖아요|geu-guh eet-jahn-ah-yoh|You know that thing...|bonus-real-korean/03.mp3',
      '얼마예요?|uhl-mah-yeh-yoh|How much is it?|bonus-real-korean/04.mp3',
      '매워요?|meh-woh-yoh|Is it spicy?|bonus-real-korean/05.mp3',
      '지금 어디쯤이세요?|jee-geum uh-dee-jjeum-ee-seh-yoh|About where are you now? (polite)|bonus-real-korean/06.mp3',
    ],
  )
  assert.equal(new Set(BONUS_REAL_KOREAN.map((item) => item.audioId)).size, 6)
  for (const item of BONUS_REAL_KOREAN) {
    assert.match(item.roman, roman)
    assert.match(item.audioId, /^bonus-real-korean\/0[1-6]$/)
    assert.equal(/[\u4e00-\u9fff]/.test(`${item.hangul}${item.roman}${item.english}`), false)
  }
})

test('the bonus section is in the menu, stays unlocked, and does not open Intermediate', () => {
  const app = readFileSync(join(root, 'src/App.tsx'), 'utf8')
  const nav = readFileSync(join(root, 'src/data/nav.ts'), 'utf8')
  const home = readFileSync(join(root, 'src/pages/Home.tsx'), 'utf8')
  const page = readFileSync(join(root, 'src/pages/BonusRealKorean.tsx'), 'utf8')
  const grammar = readFileSync(join(root, 'src/pages/Grammar.tsx'), 'utf8')

  assert.match(app, /<Route path="\/real-korean" element=\{<BonusRealKorean \/>\} \/>/)
  assert.doesNotMatch(app, /BeginnerGate><BonusRealKorean/)
  assert.match(nav, /label: 'Bonus: Real Korean'/)
  assert.match(nav, /to: '\/real-korean'/)
  assert.match(nav, /'\/real-korean'/)
  assert.match(home, /to=\{BONUS_LINK\.to\}/)
  assert.ok(
    home.indexOf('to={BONUS_LINK.to}') < home.indexOf('{beginnerOpen ?'),
    'bonus stays visible when Beginner is locked',
  )
  assert.match(page, /Recording coming soon/)
  assert.match(page, /BONUS_INTRO/)
  assert.match(page, /BONUS_TEASER/)
  assert.match(page, /JamoAudioBar/)
  assert.doesNotMatch(page, /useCourseGate|CourseLocked|ClassLocked|BeginnerGate/)
  assert.equal(BONUS_TEASER.to, '/grammar')
  assert.match(BONUS_TEASER.title, /More real Korean in Intermediate 1/)
  assert.match(BONUS_TEASER.detail, /Ask about joining at Pop In Seoul/)
  assert.match(grammar, /LevelLock/)
  assert.doesNotMatch(grammar, /BONUS_REAL_KOREAN|bonus-real-korean/)
})
