import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '../..')
const materialsSrc = readFileSync(join(root, 'src/data/materials.ts'), 'utf8')
const thisWeekSrc = readFileSync(join(root, 'src/pages/ThisWeek.tsx'), 'utf8')
const traceSrc = readFileSync(join(root, 'src/pages/Trace.tsx'), 'utf8')

function assertPdf(relPath) {
  const pdfPath = join(root, relPath)
  assert.ok(existsSync(pdfPath), relPath)
  const bytes = readFileSync(pdfPath)
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-')
  assert.ok(bytes.length > 10_000, `${relPath} should be a real PDF, not a stub`)
}

test('writing PDFs are kept out of the public folder', () => {
  assertPdf('content/materials/hangul-consonant-practice.pdf')
  assertPdf('content/materials/hangul-vowel-practice.pdf')
  assertPdf('content/materials/hangul-word-practice.pdf')
  assert.equal(existsSync(join(root, 'public/materials/hangul-consonant-practice.pdf')), false)
  assert.equal(existsSync(join(root, 'public/materials/hangul-vowel-practice.pdf')), false)
  assert.equal(existsSync(join(root, 'public/materials/hangul-word-practice.pdf')), false)
})

test('consonant writing PDF has both pages (ㄱ–ㅅ and ㅇ–ㅎ)', () => {
  const bytes = readFileSync(join(root, 'content/materials/hangul-consonant-practice.pdf'))
  assert.match(bytes.toString('latin1'), /\/Count 2/)
})

test('the server copy of each sheet matches the source PDF', async () => {
  const { WEEK_SHEET_BYTES } = await import('../../api/_lib/week-sheet-bytes.js')
  const expected = {
    'week-1-consonant-writing': 'content/materials/hangul-consonant-practice.pdf',
    'week-1-vowel-writing': 'content/materials/hangul-vowel-practice.pdf',
    'week-1-word-writing': 'content/materials/hangul-word-practice.pdf',
  }
  for (const [id, rel] of Object.entries(expected)) {
    const file = readFileSync(join(root, rel))
    const served = Buffer.from(WEEK_SHEET_BYTES[id].base64, 'base64')
    assert.equal(served.equals(file), true, id)
  }
})

function assertSpoken(text, label) {
  assert.doesNotMatch(text, /[\u4e00-\u9fff]/, `${label} has a Chinese character`)
  const re = /[가-힣]+/g
  for (const match of text.matchAll(re)) {
    const after = text.slice(match.index + match[0].length)
    assert.match(
      after,
      /^\s*\([a-z0-9]+(?:-[a-z0-9]+)*(?:\s+[a-z0-9]+(?:-[a-z0-9]+)*)*\)/,
      `${label}: ${match[0]} needs a lowercase hyphenated pronunciation`,
    )
  }
}

test('This Week sheets are course-only and not linked as public files', () => {
  assert.match(materialsSrc, /export const PUBLIC_MATERIALS/)
  assert.match(materialsSrc, /Week 1 — Consonant writing practice · 자음 \(jah-eum\)/)
  assert.match(materialsSrc, /Week 1 — Vowel writing practice · 모음 \(moh-eum\)/)
  assert.match(materialsSrc, /Word writing practice · 단어 \(dah-nuh\) — animals/)
  assert.match(materialsSrc, /개 \(geh\) 호랑이 \(hoh-rahng-ee\)/)
  assert.match(materialsSrc, /sheet: id/)
  assert.doesNotMatch(materialsSrc, /\/materials\/hangul-/)
  assert.doesNotMatch(materialsSrc, /hangul-word-practice-week1/)

  const publicBlock = materialsSrc.slice(
    materialsSrc.indexOf('export const PUBLIC_MATERIALS'),
    materialsSrc.indexOf('export const CLASS_MATERIALS'),
  )
  const classBlock = materialsSrc.slice(materialsSrc.indexOf('export const CLASS_MATERIALS'))
  assert.match(publicBlock, /id: 'week-1-word-writing'/)
  assert.doesNotMatch(classBlock, /week-1-word-writing/)
  assert.match(classBlock, /export const CLASS_MATERIALS: WeekMaterial\[\] = \[\]/)
  assert.equal([...publicBlock.matchAll(/id: '/g)].length, 3)
  assert.doesNotMatch(publicBlock, /\/materials\/week-/)

  assert.match(thisWeekSrc, /useCourseGate/)
  assert.match(thisWeekSrc, /CourseLocked/)
  assert.match(thisWeekSrc, /weekSheetHref/)
  assert.match(thisWeekSrc, /Study Material/)
  assert.match(thisWeekSrc, /Open to view or print\./)
  assert.doesNotMatch(thisWeekSrc, /No access code needed/)
  assert.doesNotMatch(thisWeekSrc, />Materials</)
  assert.doesNotMatch(thisWeekSrc, /section-title">This Week/)
  assert.match(traceSrc, /useCourseGate/)
  assert.match(traceSrc, /CourseLocked/)
  assert.match(traceSrc, /course\.state !== 'open'/)
})

test('Weeks 1–8 student PDFs are public files grouped on Home', async () => {
  const homeSrc = readFileSync(join(root, 'src/pages/Home.tsx'), 'utf8')
  assert.match(homeSrc, /label: 'Week 1–8'/)
  assert.doesNotMatch(homeSrc, /label: 'This week'/)
  assert.match(thisWeekSrc, /STUDENT_WEEKS/)

  const { PUBLIC_MATERIALS, STUDENT_WEEKS } = await import('./materials.ts')
  assert.deepEqual(
    STUDENT_WEEKS.map((week) => week.week),
    [1, 2, 3, 4, 5, 6, 7, 8],
  )
  assert.deepEqual(
    PUBLIC_MATERIALS.map((item) => item.id),
    ['week-1-consonant-writing', 'week-1-vowel-writing', 'week-1-word-writing'],
  )

  const courseIds = new Set(PUBLIC_MATERIALS.map((item) => item.id))
  const seen = new Set()
  const publicHrefs = []
  for (const week of STUDENT_WEEKS) {
    assert.ok(week.focus.trim(), `week ${week.week} focus`)
    assertSpoken(week.focus, `week ${week.week} focus`)
    assert.ok(week.materials.length >= 2, `week ${week.week} should have a guide and a tracing page`)
    for (const item of week.materials) {
      assert.equal(seen.has(item.id), false, item.id)
      seen.add(item.id)
      assertSpoken(item.title, item.id)
      assertSpoken(item.detail, item.id)
      const blob = `${item.title} ${item.detail} ${item.href}`.toLowerCase()
      assert.equal(/teacher|answer key|answer-key/.test(blob), false, item.id)
      if (courseIds.has(item.id)) {
        assert.equal(item.href, '', item.id)
        assert.equal(week.week, 1)
      } else {
        assert.match(item.href, /^\/materials\/week-\d+-[\w-]+\.pdf$/)
        publicHrefs.push(item.href)
        assertPdf(`public${item.href}`)
      }
    }
  }

  assert.deepEqual(publicHrefs, [
    '/materials/week-1-study-guide.pdf',
    '/materials/week-1-tracing.pdf',
    '/materials/week-2-study-guide.pdf',
    '/materials/week-2-tracing.pdf',
    '/materials/week-3-study-guide.pdf',
    '/materials/week-3-tracing.pdf',
    '/materials/week-4-study-guide.pdf',
    '/materials/week-4-tracing.pdf',
    '/materials/week-5-study-guide.pdf',
    '/materials/week-5-tracing.pdf',
    '/materials/week-6-study-guide.pdf',
    '/materials/week-6-tracing.pdf',
    '/materials/week-7-study-guide.pdf',
    '/materials/week-7-tracing.pdf',
    '/materials/week-7-numbers-1-10.pdf',
    '/materials/week-8-study-guide.pdf',
    '/materials/week-8-tracing.pdf',
  ])

  const onDisk = readdirSync(join(root, 'public/materials'))
    .filter((name) => name.endsWith('.pdf'))
    .sort()
  assert.deepEqual(
    onDisk,
    publicHrefs.map((href) => href.slice('/materials/'.length)).sort(),
  )
})
