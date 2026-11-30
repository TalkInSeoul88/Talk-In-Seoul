import { Link } from 'react-router-dom'
import JamoAudioBar from '../components/JamoAudioBar'
import { SpokenLine } from '../components/ClipRow'
import { BONUS_INTRO, BONUS_REAL_KOREAN, BONUS_TEASER } from '../data/bonus-real-korean.ts'
import { toClip, type SpokenItem } from '../data/practice-sections.ts'

function PhraseCard({ item }: { item: SpokenItem }) {
  const file = item.audioId.split('/').pop()
  return (
    <article className="card" id={`bonus-${file}`}>
      <SpokenLine item={item} />
      <p className="tiny clip-detail">{item.english}</p>
      <JamoAudioBar jamo={toClip(item)} soonText="Recording coming soon" />
    </article>
  )
}

export default function BonusRealKorean() {
  return (
    <div className="stack">
      <header>
        <p className="kicker">
          Bonus · 보너스 <span className="spoken">(boh-nuh-sseu)</span>
        </p>
        <h2 className="page-title">Bonus: Real Korean</h2>
        <p className="lede">{BONUS_INTRO}</p>
      </header>

      {BONUS_REAL_KOREAN.map((item) => (
        <PhraseCard key={item.audioId} item={item} />
      ))}

      <Link className="home-link" to={BONUS_TEASER.to}>
        <span>
          <strong>{BONUS_TEASER.title}</strong>
          <span className="tiny">{BONUS_TEASER.detail}</span>
        </span>
        <Chevron />
      </Link>
    </div>
  )
}

function Chevron() {
  return (
    <svg className="home-link-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
