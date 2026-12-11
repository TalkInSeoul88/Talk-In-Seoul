import ClipRow from '../components/ClipRow'
import { BATCHIM_WORDS } from '../data/practice-sections.ts'

export default function Batchim() {
  return (
    <div className="stack">
      <header>
        <p className="kicker">
          Bottom Sounds · 받침 <span className="spoken">(baht-cheem)</span>
        </p>
        <h2 className="page-title">받침 (baht-cheem)</h2>
        <p className="lede">
          A bottom letter at the end of a block changes the ending sound. Coral syllables have that
          letter. No class code needed.
        </p>
      </header>

      <section className="card" id="what-is-batchim">
        <h2>
          Batchim (받침, <span className="word-roman">baht-cheem</span>) = the bottom letter
        </h2>
        <p className="grammar-explain">
          A Korean syllable is a block. Usually it&apos;s a consonant + a vowel, like 바{' '}
          <span className="word-roman">(bah)</span>. Sometimes a third letter sits underneath. That bottom
          letter is the batchim. It closes the sound.
        </p>
        <ul className="explain-list">
          <li>
            바 <span className="word-roman">(bah)</span> + ㅂ = 밥 <span className="word-roman">(bahp)</span> rice
          </li>
          <li>
            바 <span className="word-roman">(bah)</span> + ㅇ = 방 <span className="word-roman">(bahng)</span> room
          </li>
        </ul>
        <p className="callout">
          Many letters can be at the bottom, but they only make 7 end sounds: k, n, t, l, m, p, ng. ㅅ, ㅈ,
          ㅊ, ㅌ, ㅎ, ㅆ at the bottom all sound like “t.”
        </p>
      </section>

      <section className="card" id="why-batchim-slides">
        <h2>Why does the bottom letter slide over?</h2>
        <p className="grammar-explain">
          The ㅇ at the start of a syllable is silent. It&apos;s an empty seat. So the bottom letter before it
          moves into that seat, and the words flow smoothly.
        </p>
        <ul className="explain-list">
          <li>
            맛있어요 <span className="word-roman">(mah-shee-ssuh-yoh)</span> sounds like 마시써요{' '}
            <span className="word-roman">(mah-shee-ssuh-yoh)</span>.
          </li>
          <li>
            ㅆ slides over whole: 있어요 <span className="word-roman">(ee-ssuh-yoh)</span> sounds like 이써요{' '}
            <span className="word-roman">(ee-ssuh-yoh)</span>.
          </li>
          <li>
            Two different bottom letters: the first stays, the second slides. 없어요{' '}
            <span className="word-roman">(uhp-ssuh-yoh)</span> sounds like 업써요{' '}
            <span className="word-roman">(uhp-ssuh-yoh)</span>.
          </li>
        </ul>
        <p className="grammar-explain">
          English does this too: “an apple” sounds like “a-napple,” and “pick it up” sounds like “pi-ki-tup.”
        </p>
        <p className="grammar-explain">
          Why spell 있어요 <span className="word-roman">(ee-ssuh-yoh)</span> and not 잇어요{' '}
          <span className="word-roman">(ee-suh-yoh)</span>? Korean spells the root of the word, not just the
          sound. On its own you hear only one bottom sound, but when 어요 <span className="word-roman">(uh-yoh)</span>{' '}
          comes after, the hidden sound slides over and you can hear it.
        </p>
      </section>

      <section className="card">
        <h2>20 easy words</h2>
        <p className="tiny">
          Ordered from 가 <span className="word-roman">(gah)</span>. Tap Play when Jung’s clip is here, or Record
          yourself.
        </p>
        <div className="jamo-list">
          {BATCHIM_WORDS.map((item) => (
            <ClipRow key={item.audioId} item={item} markBatchim />
          ))}
        </div>
      </section>
    </div>
  )
}
