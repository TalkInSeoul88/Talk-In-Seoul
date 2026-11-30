# Teacher audio (`public/audio/`)

Play looks up `/audio/{audioId}.mp3`. If a file is missing, the app shows **Audio coming soon** and disables Play. Do not add silent or fake MP3s as placeholders.

## 모음(vowels) → `vowel-{roman}.mp3`

These ten files are Jung’s recordings and must keep these names.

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

## 이중모음(compound vowels) → `vowel-{slug}.mp3`

Pronunciation has a free **이중모음** tab (same Play / Record as 모음). All 11 are Jung’s recordings, converted to MP3 like the other letter clips. Students read the American-read sound in the middle column. The filename is not shown in the app. Keep these names if a clip is replaced.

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

## 자음(consonants) → `consonant-{slug}.mp3`

All 14 basic 자음 are Jung’s recordings. Play / Record appear automatically when the matching MP3 is present.

| Hangul | Slug | File |
| --- | --- | --- |
| ㄱ | g | `consonant-g.mp3` |
| ㄴ | n | `consonant-n.mp3` |
| ㄷ | d | `consonant-d.mp3` |
| ㄹ | r | `consonant-r.mp3` |
| ㅁ | m | `consonant-m.mp3` |
| ㅂ | b | `consonant-b.mp3` |
| ㅅ | s | `consonant-s.mp3` |
| ㅇ | ng | `consonant-ng.mp3` |
| ㅈ | j | `consonant-j.mp3` |
| ㅊ | ch | `consonant-ch.mp3` |
| ㅋ | k | `consonant-k.mp3` |
| ㅌ | t | `consonant-t.mp3` |
| ㅍ | p | `consonant-p.mp3` |
| ㅎ | h | `consonant-h.mp3` |

## 쌍자음(double consonants) → `consonant-{slug}.mp3`

All 5 쌍자음 are Jung’s recordings. Pronunciation has a free **쌍자음** tab (same Play / Record as 자음). Quiz 자음 cards reuse the same `audioId`s.

| Hangul | Name | Slug | File |
| --- | --- | --- | --- |
| ㄲ | 쌍기역 | kk | `consonant-kk.mp3` |
| ㄸ | 쌍디귿 | tt | `consonant-tt.mp3` |
| ㅃ | 쌍비읍 | pp | `consonant-pp.mp3` |
| ㅆ | 쌍시옷 | ss | `consonant-ss.mp3` |
| ㅉ | 쌍지읒 | jj | `consonant-jj.mp3` |

## 음절(syllables) → `syllable-{roman}.mp3`

140 basic CV blocks (14 자음 × 10 모음). **All 10 vowel rows are in the repo (140/140).** Recording order: [SYLLABLE-RECORDING-CHECKLIST.md](./SYLLABLE-RECORDING-CHECKLIST.md).

`audioId` is the filename without `.mp3`. Example: 가 → `syllable-ga` → `syllable-ga.mp3`.

### ㅏ row (Jung’s recordings) — 가나다라마바사아자차카타파하

| Hangul | Roman | File |
| --- | --- | --- |
| 가 | ga | `syllable-ga.mp3` |
| 나 | na | `syllable-na.mp3` |
| 다 | da | `syllable-da.mp3` |
| 라 | ra | `syllable-ra.mp3` |
| 마 | ma | `syllable-ma.mp3` |
| 바 | ba | `syllable-ba.mp3` |
| 사 | sa | `syllable-sa.mp3` |
| 아 | a | `syllable-a.mp3` |
| 자 | ja | `syllable-ja.mp3` |
| 차 | cha | `syllable-cha.mp3` |
| 카 | ka | `syllable-ka.mp3` |
| 타 | ta | `syllable-ta.mp3` |
| 파 | pa | `syllable-pa.mp3` |
| 하 | ha | `syllable-ha.mp3` |

### ㅑ row (Jung’s recordings) — 갸냐댜랴먀뱌샤야쟈챠캬탸퍄햐

| Hangul | Roman | File |
| --- | --- | --- |
| 갸 | gya | `syllable-gya.mp3` |
| 냐 | nya | `syllable-nya.mp3` |
| 댜 | dya | `syllable-dya.mp3` |
| 랴 | rya | `syllable-rya.mp3` |
| 먀 | mya | `syllable-mya.mp3` |
| 뱌 | bya | `syllable-bya.mp3` |
| 샤 | sya | `syllable-sya.mp3` |
| 야 | ya | `syllable-ya.mp3` |
| 쟈 | jya | `syllable-jya.mp3` |
| 챠 | chya | `syllable-chya.mp3` |
| 캬 | kya | `syllable-kya.mp3` |
| 탸 | tya | `syllable-tya.mp3` |
| 퍄 | pya | `syllable-pya.mp3` |
| 햐 | hya | `syllable-hya.mp3` |

### ㅓ row (Jung’s recordings) — 거너더러머버서어저처커터퍼허

| Hangul | Roman | File |
| --- | --- | --- |
| 거 | geo | `syllable-geo.mp3` |
| 너 | neo | `syllable-neo.mp3` |
| 더 | deo | `syllable-deo.mp3` |
| 러 | reo | `syllable-reo.mp3` |
| 머 | meo | `syllable-meo.mp3` |
| 버 | beo | `syllable-beo.mp3` |
| 서 | seo | `syllable-seo.mp3` |
| 어 | eo | `syllable-eo.mp3` |
| 저 | jeo | `syllable-jeo.mp3` |
| 처 | cheo | `syllable-cheo.mp3` |
| 커 | keo | `syllable-keo.mp3` |
| 터 | teo | `syllable-teo.mp3` |
| 퍼 | peo | `syllable-peo.mp3` |
| 허 | heo | `syllable-heo.mp3` |

### ㅕ row (Jung’s recordings) — 겨녀뎌려며벼셔여져쳐켜텨펴혀

| Hangul | Roman | File |
| --- | --- | --- |
| 겨 | gyeo | `syllable-gyeo.mp3` |
| 녀 | nyeo | `syllable-nyeo.mp3` |
| 뎌 | dyeo | `syllable-dyeo.mp3` |
| 려 | ryeo | `syllable-ryeo.mp3` |
| 며 | myeo | `syllable-myeo.mp3` |
| 벼 | byeo | `syllable-byeo.mp3` |
| 셔 | syeo | `syllable-syeo.mp3` |
| 여 | yeo | `syllable-yeo.mp3` |
| 져 | jyeo | `syllable-jyeo.mp3` |
| 쳐 | chyeo | `syllable-chyeo.mp3` |
| 켜 | kyeo | `syllable-kyeo.mp3` |
| 텨 | tyeo | `syllable-tyeo.mp3` |
| 펴 | pyeo | `syllable-pyeo.mp3` |
| 혀 | hyeo | `syllable-hyeo.mp3` |

### ㅗ row (Jung’s recordings) — 고노도로모보소오조초코토포호

| Hangul | Roman | File |
| --- | --- | --- |
| 고 | go | `syllable-go.mp3` |
| 노 | no | `syllable-no.mp3` |
| 도 | do | `syllable-do.mp3` |
| 로 | ro | `syllable-ro.mp3` |
| 모 | mo | `syllable-mo.mp3` |
| 보 | bo | `syllable-bo.mp3` |
| 소 | so | `syllable-so.mp3` |
| 오 | o | `syllable-o.mp3` |
| 조 | jo | `syllable-jo.mp3` |
| 초 | cho | `syllable-cho.mp3` |
| 코 | ko | `syllable-ko.mp3` |
| 토 | to | `syllable-to.mp3` |
| 포 | po | `syllable-po.mp3` |
| 호 | ho | `syllable-ho.mp3` |

### ㅛ row (Jung’s recordings) — 교뇨됴료묘뵤쇼요죠쵸쿄툐표효

| Hangul | Roman | File |
| --- | --- | --- |
| 교 | gyo | `syllable-gyo.mp3` |
| 뇨 | nyo | `syllable-nyo.mp3` |
| 됴 | dyo | `syllable-dyo.mp3` |
| 료 | ryo | `syllable-ryo.mp3` |
| 묘 | myo | `syllable-myo.mp3` |
| 뵤 | byo | `syllable-byo.mp3` |
| 쇼 | syo | `syllable-syo.mp3` |
| 요 | yo | `syllable-yo.mp3` |
| 죠 | jyo | `syllable-jyo.mp3` |
| 쵸 | chyo | `syllable-chyo.mp3` |
| 쿄 | kyo | `syllable-kyo.mp3` |
| 툐 | tyo | `syllable-tyo.mp3` |
| 표 | pyo | `syllable-pyo.mp3` |
| 효 | hyo | `syllable-hyo.mp3` |

### ㅜ row (Jung’s recordings) — 구누두루무부수우주추쿠투푸후

| Hangul | Roman | File |
| --- | --- | --- |
| 구 | gu | `syllable-gu.mp3` |
| 누 | nu | `syllable-nu.mp3` |
| 두 | du | `syllable-du.mp3` |
| 루 | ru | `syllable-ru.mp3` |
| 무 | mu | `syllable-mu.mp3` |
| 부 | bu | `syllable-bu.mp3` |
| 수 | su | `syllable-su.mp3` |
| 우 | u | `syllable-u.mp3` |
| 주 | ju | `syllable-ju.mp3` |
| 추 | chu | `syllable-chu.mp3` |
| 쿠 | ku | `syllable-ku.mp3` |
| 투 | tu | `syllable-tu.mp3` |
| 푸 | pu | `syllable-pu.mp3` |
| 후 | hu | `syllable-hu.mp3` |

### ㅠ row (Jung’s recordings) — 규뉴듀류뮤뷰슈유쥬츄큐튜퓨휴

| Hangul | Roman | File |
| --- | --- | --- |
| 규 | gyu | `syllable-gyu.mp3` |
| 뉴 | nyu | `syllable-nyu.mp3` |
| 듀 | dyu | `syllable-dyu.mp3` |
| 류 | ryu | `syllable-ryu.mp3` |
| 뮤 | myu | `syllable-myu.mp3` |
| 뷰 | byu | `syllable-byu.mp3` |
| 슈 | syu | `syllable-syu.mp3` |
| 유 | yu | `syllable-yu.mp3` |
| 쥬 | jyu | `syllable-jyu.mp3` |
| 츄 | chyu | `syllable-chyu.mp3` |
| 큐 | kyu | `syllable-kyu.mp3` |
| 튜 | tyu | `syllable-tyu.mp3` |
| 퓨 | pyu | `syllable-pyu.mp3` |
| 휴 | hyu | `syllable-hyu.mp3` |

### ㅡ row (Jung’s recordings) — 그느드르므브스으즈츠크트프흐

| Hangul | Roman | File |
| --- | --- | --- |
| 그 | geu | `syllable-geu.mp3` |
| 느 | neu | `syllable-neu.mp3` |
| 드 | deu | `syllable-deu.mp3` |
| 르 | reu | `syllable-reu.mp3` |
| 므 | meu | `syllable-meu.mp3` |
| 브 | beu | `syllable-beu.mp3` |
| 스 | seu | `syllable-seu.mp3` |
| 으 | eu | `syllable-eu.mp3` |
| 즈 | jeu | `syllable-jeu.mp3` |
| 츠 | cheu | `syllable-cheu.mp3` |
| 크 | keu | `syllable-keu.mp3` |
| 트 | teu | `syllable-teu.mp3` |
| 프 | peu | `syllable-peu.mp3` |
| 흐 | heu | `syllable-heu.mp3` |

### ㅣ row (Jung’s recordings) — 기니디리미비시이지치키티피히

| Hangul | Roman | File |
| --- | --- | --- |
| 기 | gi | `syllable-gi.mp3` |
| 니 | ni | `syllable-ni.mp3` |
| 디 | di | `syllable-di.mp3` |
| 리 | ri | `syllable-ri.mp3` |
| 미 | mi | `syllable-mi.mp3` |
| 비 | bi | `syllable-bi.mp3` |
| 시 | si | `syllable-si.mp3` |
| 이 | i | `syllable-i.mp3` |
| 지 | ji | `syllable-ji.mp3` |
| 치 | chi | `syllable-chi.mp3` |
| 키 | ki | `syllable-ki.mp3` |
| 티 | ti | `syllable-ti.mp3` |
| 피 | pi | `syllable-pi.mp3` |
| 히 | hi | `syllable-hi.mp3` |

### Romanization map (Revised Romanization)

Initial 자음(consonants) (ㅇ is silent, so 아 is just `a`):

| ㄱ | ㄴ | ㄷ | ㄹ | ㅁ | ㅂ | ㅅ | ㅇ | ㅈ | ㅊ | ㅋ | ㅌ | ㅍ | ㅎ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| g | n | d | r | m | b | s | *(empty)* | j | ch | k | t | p | h |

모음(vowels):

| ㅏ | ㅑ | ㅓ | ㅕ | ㅗ | ㅛ | ㅜ | ㅠ | ㅡ | ㅣ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| a | ya | eo | yeo | o | yo | u | yu | eu | i |

Concatenate: ㄱ+ㅏ = `ga`, ㅇ+ㅣ = `i`, ㅎ+ㅕ = `hyeo`.

Do not reuse `vowel-*.mp3` for ㅇ-syllables. `vowel-a.mp3` is the letter ㅏ; `syllable-a.mp3` is the block 아.

Filenames stay ASCII even when the sound palatalizes (시 → `syllable-si.mp3`).

## Quiz 단어 (words)

Easy 20, Next 20, and Class unlock flashcards are Hangul → romanization + English. There are **no** `word-*.mp3` files yet. Do not add silent placeholder MP3s. Quiz Play stays on the 모음/자음 cards that already have Jung’s clips.

## Bottom Sounds, Numbers, Conversation

Same folder and lookup as the vowels: `/audio/{audioId}.mp3`. These three menu sections are open with or without a class code. If the file is missing, the row says **Recording coming soon** and Record still works. Do not add silent placeholders.

| # | Say | File |
| --- | --- | --- |
| 1 | 간장 (gahn-jahng) soy sauce | `batchim-gan-jang.mp3` |
| 2 | 나방 (nah-bahng) moth | `batchim-na-bang.mp3` |
| 3 | 다람쥐 (dah-rahm-jwee) squirrel | `batchim-da-ram-jwi.mp3` |
| 4 | 마늘 (mah-neul) garlic | `batchim-ma-neul.mp3` |
| 5 | 방 (bahng) room | `batchim-bang.mp3` |
| 6 | 사슴 (sah-seum) deer | `batchim-sa-seum.mp3` |
| 7 | 아들 (ah-deul) son | `batchim-a-deul.mp3` |
| 8 | 자동차 (jah-dohng-chah) car | `batchim-ja-dong-cha.mp3` |
| 9 | 책 (chehk) book | `batchim-chaek.mp3` |
| 10 | 콩 (kohng) bean | `batchim-kong.mp3` |
| 11 | 탑 (tahp) tower | `batchim-tap.mp3` |
| 12 | 팔 (pahl) arm | `batchim-pal.mp3` |
| 13 | 하늘 (hah-neul) sky | `batchim-ha-neul.mp3` |
| 14 | 밥 (bahp) rice | `batchim-bap.mp3` |
| 15 | 물 (mool) water | `batchim-mul.mp3` |
| 16 | 집 (jeep) house | `batchim-jip.mp3` |
| 17 | 김밥 (geem-bahp) kimbap | `batchim-gim-bap.mp3` |
| 18 | 라면 (rah-myuhn) ramen | `batchim-ra-myeon.mp3` |
| 19 | 사랑 (sah-rahng) love | `batchim-sa-rang.mp3` |
| 20 | 공 (gohng) ball | `batchim-gong.mp3` |
| 21 | 하나 (hah-nah) 1 | `number-ha-na.mp3` |
| 22 | 둘 (dool) 2 | `number-dul.mp3` |
| 23 | 셋 (seht) 3 | `number-set.mp3` |
| 24 | 넷 (neht) 4 | `number-net.mp3` |
| 25 | 다섯 (dah-suht) 5 | `number-da-seot.mp3` |
| 26 | 여섯 (yuh-suht) 6 | `number-yeo-seot.mp3` |
| 27 | 일곱 (eel-gohp) 7 | `number-il-gop.mp3` |
| 28 | 여덟 (yuh-duhl) 8 | `number-yeo-deol.mp3` |
| 29 | 아홉 (ah-hohp) 9 | `number-a-hop.mp3` |
| 30 | 열 (yuhl) 10 | `number-yeol.mp3` |
| 31 | 일 (eel) 1 | `number-il.mp3` |
| 32 | 이 (ee) 2 | `number-i.mp3` |
| 33 | 삼 (sahm) 3 | `number-sam.mp3` |
| 34 | 사 (sah) 4 | `number-sa.mp3` |
| 35 | 오 (oh) 5 | `number-o.mp3` |
| 36 | 육 (yook) 6 | `number-yuk.mp3` |
| 37 | 칠 (cheel) 7 | `number-chil.mp3` |
| 38 | 팔 (pahl) 8 | `number-pal.mp3` |
| 39 | 구 (goo) 9 | `number-gu.mp3` |
| 40 | 십 (sheep) 10 | `number-sip.mp3` |
| 41 | 십일 (shee-beel) 11 | `number-si-bil.mp3` |
| 42 | 이십이 (ee-shee-bee) 22 | `number-i-si-bi.mp3` |
| 43 | 삼십삼 (sahm-sheep-sahm) 33 | `number-sam-sip-sam.mp3` |
| 44 | 사십사 (sah-sheep-sah) 44 | `number-sa-sip-sa.mp3` |
| 45 | 오십오 (oh-sheep-oh) 55 | `number-o-sip-o.mp3` |
| 46 | 육십육 (yook-sheep-yook) 66 | `number-yuk-sip-yuk.mp3` |
| 47 | 칠십칠 (cheel-sheep-cheel) 77 | `number-chil-sip-chil.mp3` |
| 48 | 팔십팔 (pahl-sheep-pahl) 88 | `number-pal-sip-pal.mp3` |
| 49 | 구십구 (goo-sheep-goo) 99 | `number-gu-sip-gu.mp3` |
| 50 | 안녕하세요 (ahn-nyuhng-hah-seh-yoh) Hello | `phrase-an-nyeong-ha-se-yo.mp3` |
| 51 | 이거 얼마예요? (ee-guh uhl-mah-yeh-yoh) How much is this? | `phrase-i-geo-eol-ma-ye-yo.mp3` |
| 52 | 이거 주세요 (ee-guh joo-seh-yoh) This one, please | `phrase-i-geo-ju-se-yo.mp3` |
| 53 | 감사합니다 (gahm-sah-hahm-nee-dah) Thank you | `phrase-gam-sa-ham-ni-da.mp3` |
| 54 | 네 (neh) Yes | `phrase-ne.mp3` |
| 55 | 아니요 (ah-nee-yoh) No | `phrase-a-ni-yo.mp3` |
| 56 | 맛있어요 (mah-shee-ssuh-yoh) It's delicious | `phrase-ma-si-sseo-yo.mp3` |
| 57 | 화장실 어디예요? (hwah-jahng-sheel uh-dee-yeh-yoh) Where is the restroom? | `phrase-hwa-jang-sil-eo-di-ye-yo.mp3` |
| 58 | 다시 말해 주세요 (dah-shee mahl-heh joo-seh-yoh) Please say it again | `phrase-da-si-mal-hae-ju-se-yo.mp3` |
| 59 | 안녕히 계세요 (ahn-nyuhng-hee gyeh-seh-yoh) Goodbye | `phrase-an-nyeong-hi-gye-se-yo.mp3` |
| 60 | 다음에 뵈요 (dah-eu-meh bweh-yoh) See you next time | `phrase-dah-eu-meh-bweh-yoh.mp3` |
| 61 | 몇 시예요? (myuht-shee-yeh-yoh) What time is it? | `phrase-myuht-shee-yeh-yoh.mp3` |
| 62 | 아니에요 (ah-nee-eh-yoh) It's nothing / you're welcome | `phrase-ah-nee-eh-yoh.mp3` |
| 63 | 여기요 (yuh-gee-yoh) Excuse me / over here | `phrase-yuh-gee-yoh.mp3` |
| 64 | 진짜요? (jin-jjah-yoh) Really? | `phrase-jin-jjah-yoh.mp3` |

`아니에요` is not `아니요` (`phrase-a-ni-yo.mp3`). Free `여기요` is `phrase-yuh-gee-yoh.mp3`. Real Talk keeps its own `realtalk-yuh-gee-yoh.mp3`. 일상 대화 has no clips yet.

## Sound Workout and Real Talk

Same lookup: `/audio/{audioId}.mp3`. If the file is missing, the row says **Recording coming soon**. Do not add silent placeholders.

Sound Workout is open to every student. Real Talk weeks 3 and 4 are open. Weeks 5–7 are served only to a full-course code, so this public list names those files without the lines.

Reused clips (already in this folder): `batchim-mul.mp3` 물 (mool), `batchim-bang.mp3` 방 (bahng), `batchim-pal.mp3` 팔 (pahl), `syllable-ba.mp3` 바 (bah), `syllable-pa.mp3` 파 (pah), and the matching `phrase-*.mp3` lines (안녕하세요, 이거 주세요, 네, 감사합니다, 이거 얼마예요?, 맛있어요).

### New Sound Workout clips

| Say | File |
| --- | --- |
| 다다다 (dah-dah-dah) | `sound-dah-dah-dah.mp3` |
| 라라라 (rah-rah-rah) | `sound-rah-rah-rah.mp3` |
| 나라 (nah-rah) country | `sound-nah-rah.mp3` |
| 다리 (dah-ree) leg | `sound-dah-ree.mp3` |
| 발 (bahl) foot | `sound-bahl.mp3` |
| 물이 (moo-ree) | `sound-moo-ree.mp3` |
| 빨리 빨리 (ppahl-lee ppahl-lee) hurry, hurry | `sound-ppahl-lee.mp3` |
| 빠 (ppah) | `sound-ppah.mp3` |
| 불 (bool) fire | `sound-bool.mp3` |
| 풀 (pool) grass | `sound-pool.mp3` |
| 뿔 (ppool) horn | `sound-ppool.mp3` |
| 팡 (pahng) pop! | `sound-pahng.mp3` |
| 빵 (ppahng) bread | `sound-ppahng.mp3` |
| 비자 (bee-jah) visa | `sound-bee-jah.mp3` |
| 피자 (pee-jah) pizza | `sound-pee-jah.mp3` |

### Real Talk weeks 3–4 (free)

| Say | File |
| --- | --- |
| 이거 뭐예요? (ee-guh mwuh-yeh-yoh) What is this? | `realtalk-ee-guh-mwuh-yeh-yoh.mp3` |
| 빵이에요 (ppahng-ee-eh-yoh) It’s bread. | `realtalk-ppahng-ee-eh-yoh.mp3` |
| 와, 싸요! (wah ssah-yoh) Wow, cheap! | `realtalk-wah-ssah-yoh.mp3` |
| 네 (neh) Yes. Week 3 cashier, and the same word on later Real Talk cards. | `realtalk-neh.mp3` |

### Real Talk weeks 5–7 (full course only)

Record these filenames. The lines stay off the public page until a full-course code asks for them.

`realtalk-gwah-jah-yeh-yoh.mp3`
`realtalk-gwah-jah-joo-seh-yoh.mp3`
`realtalk-yuh-gee-yoh.mp3`
`realtalk-geem-bahp-joo-seh-yoh.mp3`
`realtalk-mah-shee-ssuh-yoh-question.mp3`
`realtalk-neh-mah-shee-ssuh-yoh.mp3`
`realtalk-ee-guh-meh-wuh-yoh.mp3`
`realtalk-neh-meh-wuh-yoh.mp3`
`realtalk-ah-nee-yoh-ahn-meh-wuh-yoh.mp3`
`realtalk-geem-bahp-hah-nah-joo-seh-yoh.mp3`
`realtalk-geem-bahp-doo-geh-joo-seh-yoh.mp3`
`realtalk-oh-dahl-luh-yeh-yoh.mp3`

## Bonus: Real Korean

Open to every student at `/real-korean`. Same lookup as the other clips: `/audio/{audioId}.mp3`. These six files are Jung’s recordings. If a file is missing, the card says **Recording coming soon**. Do not replace them with silent placeholders.

| # | Say | File |
| --- | --- | --- |
| 1 | 그거 뭐지? (geu-guh mwoh-jee) What's that called? | `bonus-real-korean/01.mp3` |
| 2 | 그게 뭐였더라? (geu-geh mwoh-yuht-duh-rah) What was it again? | `bonus-real-korean/02.mp3` |
| 3 | 그거 있잖아요 (geu-guh eet-jahn-ah-yoh) You know that thing... | `bonus-real-korean/03.mp3` |
| 4 | 얼마예요? (uhl-mah-yeh-yoh) How much is it? | `bonus-real-korean/04.mp3` |
| 5 | 매워요? (meh-woh-yoh) Is it spicy? | `bonus-real-korean/05.mp3` |
| 6 | 지금 어디쯤이세요? (jee-geum uh-dee-jjeum-ee-seh-yoh) About where are you now? (polite) | `bonus-real-korean/06.mp3` |

## Grammar

Intermediate 1 lines are not listed here. When Jung records them, the files are `grammar-i1-ida-1.mp3` through `grammar-i1-ida-3.mp3`, `grammar-i1-have-1.mp3` through `grammar-i1-have-3.mp3`, and `grammar-i1-polite-1.mp3` through `grammar-i1-polite-3.mp3`. A missing file says **Recording coming soon**.
