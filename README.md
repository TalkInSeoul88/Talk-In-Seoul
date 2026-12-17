# Talk in Seoul

Hangul class companion for **Pop In Seoul**, a Korean market in Springfield, IL.

Students come to an in-person Hangul class at the store, then use this phone-friendly web app to practice at home between classes. It is a warm, simple companion — not a full learning-management system.

**Talk in Seoul** · Hangul Class @ Pop In Seoul

## What’s in this version

- **Home** — this week’s focus, an access-code box, then links: Pronunciation, Trace, Quiz, This Week
- **Pronunciation** — **모음(vowels)**, **이중모음(compound vowels)**, **자음(consonants)**, and **쌍자음(double consonants)** are free (Jung’s audio + Record / Play me). All 14 자음, all 5 쌍자음 (ㄲㄸㅃㅆㅉ), and all 11 이중모음 (ㅐㅔㅒㅖㅘㅙㅚㅝㅞㅟㅢ) have teacher clips. **음절(syllables)** is the full 140 CV chart; Play / Record need a class access code. All 10 vowel rows (ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ, 140/140) have teacher clips.
- **Bottom Sounds** (`/batchim`) — 20 easy 받침 words. Coral marks the syllable with a bottom letter. Open to every student. Drop `batchim-*.mp3` into `public/audio/`.
- **Numbers** (`/numbers`) — native 1–10, Sino-Korean 1–10, and the tens pattern. Open to every student. Drop `number-*.mp3` into `public/audio/`.
- **Conversation** (`/conversation`) — 15 phrases in 꼭 필요한 대화, plus 일상 대화 (phrases coming). Open to every student. Drop `phrase-*.mp3` into `public/audio/`.
- **Sound Workout** (`/sound`) — ㄹ (reu) / (ri-eul) tap ladder and a ㅂ (beu) / ㅍ (peu) / ㅃ (ppeu) listen-and-pick. Open with or without a class code. New clips are `sound-*.mp3`. Words that already have a recording reuse that file.
- **Real Talk** (`/real-talk`) — counter conversations for Weeks 3–7. Jung is the cashier. Weeks 3 and 4 are free. Weeks 5–7 need full course access.
- **Bonus: Real Korean** (`/real-korean`) — six everyday lines, open with or without a class code, including when Beginner is locked. Drop `01.mp3`–`06.mp3` into `public/audio/bonus-real-korean/`. A missing file says Recording coming soon. The bottom card links to Grammar, where Intermediate 1 stays locked until that level is checked.
- **Record & Compare** — on any Play row, Record keeps a clip on this phone only (nothing is uploaded). Compare plays Jung, then you.
- **Trace** — finger tracing for the 8-week course, one letter at a time. Pick a line: **Consonants ㄱ–ㅎ**, then **쌍자음**, **모음**, and one syllable line per vowel (ㅏ `가 ~ 하` through ㅣ `기 ~ 히`). A taste-class code does not open Trace. Wobbly strokes are fine. Press **Done** after any ink and the letter turns green. The doorbell (`public/audio/trace-success.mp3`) and Jung’s clip start together; his voice plays once and is fetched when the letter appears, not after the chime. The next letter appears shortly after his clip ends. Arriving on a letter does not play it; **Hear it** does. **Done** on an empty canvas shows a red X and “Try again.” The finger stroke is half the gray letter’s stem width. Last position is remembered on this phone.
- **Quiz** — flashcards. **모음(vowels)** and **자음(consonants)** (14 basic + 5 쌍자음) stay free; Play uses Jung’s clips. **Words (단어) · Easy 20** and **Next 20** are also free (no access code). **Words (단어) · Class unlock** needs the same student access code as 음절(syllables). Word cards have no teacher MP3s yet, so they stay silent. Compound vowels and 음절(syllables) are not in the jamo decks.
- **This Week** — the Home tab is **Week 1–8**. Each week has a student study guide and a tracing page in `public/materials/` (Week 7 also has native vs Sino-Korean numbers 1–10). Week 1 still includes the writing sheets: 자음 (2 pages ㄱ–ㅎ), 모음, and 단어 (animals: 개 호랑이 토끼 다람쥐 새 개구리 나비 곰). A taste-class code does not open the list. Those three writing PDFs stay course-only; their addresses are not public. No teacher guides or answer keys are linked.
- **Grammar** (`/grammar`) — level-gated. Intermediate 1 has three starter topics. Intermediate 2, Advanced 1, and Advanced 2 say Coming soon. A locked level shows “Ask Jung to unlock …”. Lesson sentences stay on the server until that level is checked.
- **My Progress** (`/progress`) — Beginner checklist, linked from Home and the header Me button. Each step shows what you learn. **Class progress** is a filled dot, “Covered in class,” for every step through the week Jung set. **My review** is the student’s own check. Any Beginner class code can open it, including a taste-class code.
- **Notices** (`/notices`) — reminders Jung posts (title, message, date, optional pin). Newest first, pinned on top. A notice can be for every student or for one course. Needs a class code.
- **Homework** (`/homework`) — files for the student’s course, grouped Week 1, Week 2, and so on. PDF or photo. Needs full course access. A taste-class code still unlocks pronunciation and notices.
- **Admin** (`/admin`) — hidden from the student hamburger. Jung unlocks with a password, then:
  - **Codes** — issue a code, set its expiry, start or stop it, change that date later with **Save date**, check one or more levels (Beginner, Intermediate 1, Intermediate 2, Advanced 1, Advanced 2), turn **Full course access (Homework, This Week, Trace, Real Talk)** on or off, and delete it after confirming. A code with no levels field stays Beginner only.
  - **Courses** — add a class (Beginner is already there, 8 weeks), change its name or week count, set **Class is at** (Taste Korean Day or Week 1–8), and choose which class a code is for
  - **Notices** — post, edit, or delete reminders
  - **Homework** — post, edit, or delete homework and add or remove files

The student menu is five tabs: **Home 홈 (hohm)**, **Sounds 소리 (soh-ree)**, **Talk 대화 (deh-hwah)**, **Practice 연습 (yuhn-seup)**, and **Grammar 문법 (moon-ppuhp)**. On a phone they sit in a bottom tab bar. On a wider screen the same five sit under the title. Home holds this week’s sheets, notices, homework, and a card for My Progress. **Me 나 (nah)** in the header opens that checklist. Sounds includes Numbers. Practice holds Trace and Quiz. Older links such as `/pronunciation`, `/homework`, and `/numbers` still open. `/me` opens My Progress. English is the primary UI language, with Korean labels and a pronunciation after each new Korean word. Students do **not** create an account. Without a code they can still use the free app. Admin stays at `/admin`, not in the student tabs.

Old `/lesson` goes to Pronunciation.

## Run locally

```bash
npm install
cp .env.example .env.local
# set ADMIN_PASSWORD in .env.local
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`) on your computer or phone.

Local issued codes are saved to `.data/access-codes.json` (gitignored) so you can test without Vercel Blob.

### Other commands

```bash
npm run build    # production build
npm run preview  # serve the production build
npm run lint     # oxlint
npm test         # access-code helpers
```

Student enrollment is remembered in this browser (`localStorage`). Issued codes are **not** stored only on the phone — they live in Vercel Blob in production, or `.data/` locally. Student recordings stay in memory for this visit and are never uploaded.

## Admin password (Jung)

The password is **never** shipped to the browser. The app checks it on the server.

### Set it on Vercel

1. Open the Talk in Seoul project on Vercel.
2. Go to **Settings → Environment Variables**.
3. Add `ADMIN_PASSWORD` with a long password only you know.
4. Apply it to **Production** and **Preview**.
5. Redeploy so `/api/admin/login` picks it up: Vercel → Deployments → ⋯ on Production → **Redeploy** (or merge this repo’s next PR). Do not skip the redeploy; env vars are applied at function boot.

Wrong password returns **401 JSON**. If `ADMIN_PASSWORD` is missing, the function returns **503 JSON** instead of crashing.

Optional: also set `ADMIN_SESSION_SECRET` to a random string. If you skip it, the admin session key is derived from `ADMIN_PASSWORD`.

Then visit `https://talk-in-seoul.vercel.app/admin` (this URL is not in the student menu). Unlock, create a code, set the expiry, and use **On / Off** to start or stop it. **Full course access (Homework, This Week, Trace, Real Talk)** defaults to On. Turn it Off for a taste-class code: that code still unlocks pronunciation, Sound Workout, and notices, but Homework, This Week sheets, Trace, and Real Talk weeks 5–7 stay closed. Weeks 3 and 4 of Real Talk stay open. Older codes with no flag are treated as On, so current students do not change until you turn one Off. To change a code that is already issued, pick a new date on that row and tap **Save date**. Students are checked against the saved date. The trash icon asks “Delete code …? Students using it will lose access.” and then removes that code so it no longer redeems. Course assignment for notices and homework lives in a separate classroom file (`codeCourses` in `talk-in-seoul/classroom.json`). Changing the expiry or full course access does not change that assignment. Deleting a code also drops its course assignment.

### Local

In `.env.local`:

```
ADMIN_PASSWORD=your-password
```

Do not prefix this with `VITE_`. That would copy the password into the client bundle.

## Vercel `/api` functions

This is a Vite SPA plus serverless files under `/api`. Production login is `api/admin/login.js`: a Node.js handler with **no relative imports**, so Vercel does not have to bundle `api/_lib`. Wrong password → 401 JSON. Missing `ADMIN_PASSWORD` → 503 JSON.

`vercel.json` keeps SPA fallback for student routes (not `/api`, `/materials`, or `/audio`) and tells Vercel to ship `api/_lib/**` with the codes/redeem functions:

```json
{
  "rewrites": [{ "source": "/((?!api/|materials/|audio/).*)", "destination": "/index.html" }],
  "functions": {
    "api/admin/*.js": { "includeFiles": "api/_lib/**" },
    "api/access/*.js": { "includeFiles": "api/_lib/**" },
    "api/class/*.js": { "includeFiles": "api/_lib/**" }
  }
}
```

`package.json` has `"type": "module"` so these `.js` files are ESM. After this fix is on `main`, Vercel should auto-deploy; if not, Redeploy Production.

## Durable store for issued codes (Vercel Blob)

Access codes must survive deploys. This app stores them as one JSON file in **Vercel Blob** — not in student `localStorage`.

1. Vercel dashboard → the Talk in Seoul project → **Storage** → **Create Database** → **Blob**.
2. Choose **Private** access if you can. If the store is public-only, also add env `BLOB_ACCESS=public`.
3. Connect the store to this project for **Production** and **Preview**.
4. Vercel injects `BLOB_STORE_ID` (OIDC on Vercel) and/or `BLOB_READ_WRITE_TOKEN`. You can also paste `BLOB_READ_WRITE_TOKEN` yourself under Environment Variables.

After that, codes Jung creates on `/admin` persist across deploys. Students redeem a code on Home; a valid, active, unexpired code marks that phone as enrolled.

Notices, courses, homework text, and homework files use **the same Blob store**. No new environment variable is required once Blob is connected for Production and Preview.

- Classroom JSON lives at `talk-in-seoul/classroom.json`.
- Files live under `talk-in-seoul/files/`.
- Preview deployments use `talk-in-seoul/preview/…` instead, so homework, notices, class progress, and My review checks saved on a preview URL do **not** change the production classroom.
- Access codes are still the one shared list (`talk-in-seoul/access-codes.json`). Creating, stopping, or changing a code on a preview URL changes production codes too. Use the production admin for real codes.

The first time the classroom file is read, the app creates a **Beginner** course with **8 weeks**. Add Intermediate (or any other class) at `/admin/courses` and set how many weeks it has. You do not need a code change for a new level.

On Courses, each access code can be pointed at a class. That choice is stored next to the homework, not inside the code itself, so it does not change the code’s expiry. A code with no class selected sees Beginner homework, plus notices marked for all students.

Homework files can be a PDF or a photo (JPG, PNG, WEBP, GIF, HEIC), up to 12 MB. On Vercel, a file over 4 MB uploads straight to Blob so it is not stopped by the function body limit. Students open the file in Safari and can use the share sheet to save it.

If the Blob store is public-only, set `BLOB_ACCESS=public` as well (same as for codes).

See `.env.example` for the full list.

## Teacher audio (Jung)

Drop additional MP3 files into `public/audio/` using the names below. Keep the same filenames — the app looks them up automatically. If a file is missing, students see **Audio coming soon** instead of a broken player.

The 10 basic vowels, all 11 이중모음, all 14 consonants, and all 140 음절(syllables) already use **Jung’s recordings**.

Tap Play / Record on the phone itself (Safari or Chrome). Browsers require a tap to start audio or the microphone.

### 모음(vowels) → `vowel-{roman}.mp3`

| Hangul | Roman | File |
| --- | --- | --- |
| ㅏ | a | `vowel-a.mp3` |
| ㅑ | ya | `vowel-ya.mp3` |
| ㅓ | eo | `vowel-eo.mp3` |
| ㅕ | yeo | `vowel-yeo.mp3` |
| ㅗ | o | `vowel-o.mp3` |
| ㅛ | yo | `vowel-yo.mp3` |
| ㅜ | u | `vowel-u.mp3` |
| ㅠ | yu | `vowel-yu.mp3` |
| ㅡ | eu | `vowel-eu.mp3` |
| ㅣ | i | `vowel-i.mp3` |

### 이중모음(compound vowels) → `vowel-{slug}.mp3`

Same folder and `vowel-*.mp3` lookup as the basic 모음. These eleven files are Jung’s recordings. Students see the American-read sound (EH, WAH, EUH-EE), not these filenames. Two letters can share a sound, so the filename is what keeps them apart.

| Hangul | Students read | Example | File |
| --- | --- | --- | --- |
| ㅐ | EH | 개 GEH (dog) | `vowel-ae.mp3` |
| ㅔ | EH | 게 GEH (crab) | `vowel-e.mp3` |
| ㅒ | YEH | 얘 YEH (this kid) | `vowel-yae.mp3` |
| ㅖ | YEH | 예 YEH (yes) | `vowel-ye.mp3` |
| ㅘ | WAH | 와 WAH (wow) | `vowel-wa.mp3` |
| ㅙ | WEH | 왜 WEH (why) | `vowel-wae.mp3` |
| ㅚ | WEH | 외 WEH (outside) | `vowel-oe.mp3` |
| ㅝ | WUH | 뭐 MWUH (what) | `vowel-wo.mp3` |
| ㅞ | WEH | 웨 WEH | `vowel-we.mp3` |
| ㅟ | WEE | 귀 GWEE (ear) | `vowel-wi.mp3` |
| ㅢ | EUH-EE | 의사 EUH-EE-SAH (doctor) | `vowel-ui.mp3` |

Replacing a clip: keep the filename, then refresh Pronunciation → **이중모음**. No code change is required.

### 자음(consonants) → `consonant-{slug}.mp3`

| Hangul | Roman | File |
| --- | --- | --- |
| ㄱ | g/k | `consonant-g.mp3` |
| ㄴ | n | `consonant-n.mp3` |
| ㄷ | d/t | `consonant-d.mp3` |
| ㄹ | r/l | `consonant-r.mp3` |
| ㅁ | m | `consonant-m.mp3` |
| ㅂ | b/p | `consonant-b.mp3` |
| ㅅ | s | `consonant-s.mp3` |
| ㅇ | (silent) / ng | `consonant-ng.mp3` |
| ㅈ | j | `consonant-j.mp3` |
| ㅊ | ch | `consonant-ch.mp3` |
| ㅋ | k | `consonant-k.mp3` |
| ㅌ | t | `consonant-t.mp3` |
| ㅍ | p | `consonant-p.mp3` |
| ㅎ | h | `consonant-h.mp3` |

After replacing files, refresh the site (or redeploy). No code change is required.

### 음절(syllables) → `syllable-{roman}.mp3`

14 basic 자음(consonants) × 10 basic 모음(vowels) = **140** files. Record them in ㄱ→ㅎ row order. The app looks up `public/audio/syllable-{roman}.mp3`. Example: 가 → `syllable-ga.mp3`.

Romanization map and drop-in steps: [`public/audio/README.md`](public/audio/README.md).  
Jung’s recording list (all 140 filenames + Hangul): [`public/audio/SYLLABLE-RECORDING-CHECKLIST.md`](public/audio/SYLLABLE-RECORDING-CHECKLIST.md).

Initials: ㄱ g · ㄴ n · ㄷ d · ㄹ r · ㅁ m · ㅂ b · ㅅ s · ㅇ silent · ㅈ j · ㅊ ch · ㅋ k · ㅌ t · ㅍ p · ㅎ h.

Vowels (same as above): a ya eo yeo o yo u yu eu i.

ㅇ + ㅏ is `syllable-a.mp3` (the block 아), not `vowel-a.mp3` (the letter ㅏ).

## Out of scope

Payments / Stripe, store cart, Instagram, booking, email signup, native App Store / Play Store apps, a full CMS, AI pronunciation scoring, cloud upload of student audio, Google Docs, and hard 20/20 free gates.
