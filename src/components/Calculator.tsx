import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Baby,
  Check,
  ChevronDown,
  Clock3,
  CloudMoon,
  Heart,
  Info,
  MoonStar,
  ShieldCheck,
  Sparkles,
  SunMedium,
} from 'lucide-react'

type DayMoment = 'morning' | 'middle' | 'evening'

type WakeProfile = {
  min: number
  max: number
  naps: string
  sleep: string
  note: string
}

const WAKE_WINDOWS: WakeProfile[] = [
  { min: 35, max: 60, naps: '4–6+', sleep: '14–17 h', note: 'Ritmo ancora irregolare: segui soprattutto fame e segnali di sonno.' },
  { min: 45, max: 75, naps: '4–6', sleep: '14–17 h', note: 'Le finestre restano brevi e possono cambiare molto nella stessa giornata.' },
  { min: 60, max: 90, naps: '4–5', sleep: '14–17 h', note: 'Inizia a emergere un ritmo, ma la regolarità non è ancora l’obiettivo.' },
  { min: 75, max: 110, naps: '4–5', sleep: '14–17 h', note: 'La prima finestra del mattino tende a essere la più corta.' },
  { min: 90, max: 120, naps: '3–4', sleep: '12–16 h', note: 'I segnali del bambino contano più del minuto esatto.' },
  { min: 120, max: 150, naps: '3–4', sleep: '12–16 h', note: 'Una giornata con pisolini brevi può richiedere finestre più contenute.' },
  { min: 135, max: 180, naps: '3', sleep: '12–16 h', note: 'La transizione verso tre sonnellini può rendere alcune giornate variabili.' },
  { min: 150, max: 195, naps: '2–3', sleep: '12–16 h', note: 'Allunga con gradualità, osservando umore e facilità di addormentamento.' },
  { min: 165, max: 210, naps: '2–3', sleep: '12–16 h', note: 'Molti bambini iniziano a consolidare due sonnellini.' },
  { min: 180, max: 225, naps: '2', sleep: '12–16 h', note: 'La finestra serale può essere leggermente più lunga di quella mattutina.' },
  { min: 190, max: 240, naps: '2', sleep: '12–16 h', note: 'Mantieni margine dopo notti frammentate o sonnellini brevi.' },
  { min: 195, max: 245, naps: '2', sleep: '12–16 h', note: 'L’orario è una bussola: non serve trattenere un bambino già stanco.' },
  { min: 200, max: 260, naps: '2', sleep: '11–14 h', note: 'La routine può stabilizzarsi, con naturale variabilità tra i giorni.' },
  { min: 210, max: 270, naps: '2', sleep: '11–14 h', note: 'Non anticipare il passaggio a un solo sonnellino basandoti su un giorno difficile.' },
  { min: 220, max: 280, naps: '1–2', sleep: '11–14 h', note: 'Possibile fase di transizione: alternare uno e due sonnellini è comune.' },
  { min: 240, max: 300, naps: '1–2', sleep: '11–14 h', note: 'Valuta il quadro per almeno una settimana prima di cambiare ritmo.' },
  { min: 255, max: 315, naps: '1', sleep: '11–14 h', note: 'Con un solo sonnellino, la prima finestra spesso resta più breve.' },
  { min: 270, max: 330, naps: '1', sleep: '11–14 h', note: 'Una nanna centrale regolare aiuta a proteggere la sera.' },
  { min: 285, max: 345, naps: '1', sleep: '11–14 h', note: 'Giornate molto attive possono accorciare la tolleranza alla veglia.' },
  { min: 300, max: 360, naps: '1', sleep: '11–14 h', note: 'Osserva irritabilità e iperattività, non solo sbadigli e occhi stanchi.' },
  { min: 310, max: 370, naps: '1', sleep: '11–14 h', note: 'Proteggi la regolarità senza rendere l’orario rigido.' },
  { min: 320, max: 380, naps: '1', sleep: '11–14 h', note: 'Se il sonnellino salta, anticipa la routine serale.' },
  { min: 330, max: 390, naps: '1', sleep: '11–14 h', note: 'La qualità del sonnellino modifica la finestra successiva.' },
  { min: 340, max: 400, naps: '1', sleep: '11–14 h', note: 'La routine resta più utile di una scadenza al minuto.' },
  { min: 350, max: 420, naps: '1', sleep: '11–14 h', note: 'A due anni il bisogno di sonno resta individuale e cambia gradualmente.' },
  { min: 355, max: 420, naps: '1', sleep: '10–13 h', note: 'Mantieni il sonnellino se sostiene umore, sera e sonno notturno.' },
  { min: 360, max: 425, naps: '1', sleep: '10–13 h', note: 'Resistere alla nanna non significa sempre essere pronti a eliminarla.' },
  { min: 360, max: 430, naps: '1', sleep: '10–13 h', note: 'Considera anche l’orario di risveglio e la durata della notte.' },
  { min: 360, max: 435, naps: '1', sleep: '10–13 h', note: 'Un riposo tranquillo può sostituire occasionalmente il sonnellino.' },
  { min: 365, max: 440, naps: '0–1', sleep: '10–13 h', note: 'La transizione fuori dal sonnellino può richiedere diversi mesi.' },
  { min: 365, max: 445, naps: '0–1', sleep: '10–13 h', note: 'Alternare giorni con e senza sonnellino può essere del tutto normale.' },
  { min: 370, max: 450, naps: '0–1', sleep: '10–13 h', note: 'Nei giorni senza nanna, una sera anticipata può evitare sovrastanchezza.' },
  { min: 370, max: 450, naps: '0–1', sleep: '10–13 h', note: 'Osserva il comportamento nel tardo pomeriggio prima di togliere la nanna.' },
  { min: 375, max: 455, naps: '0–1', sleep: '10–13 h', note: 'Il bisogno di pausa resta utile anche quando il sonno diurno diminuisce.' },
  { min: 375, max: 460, naps: '0–1', sleep: '10–13 h', note: 'La routine serale coerente aiuta più di una finestra perfetta.' },
  { min: 380, max: 465, naps: '0–1', sleep: '10–13 h', note: 'A tre anni alcuni bambini dormono ancora di giorno, altri non più.' },
  { min: 380, max: 470, naps: '0–1', sleep: '10–13 h', note: 'Usa la fascia come riferimento e adatta il ritmo al bambino reale.' },
]

const momentOptions: Array<{ id: DayMoment; label: string; hint: string; factor: number }> = [
  { id: 'morning', label: 'Prima finestra', hint: 'Di solito più breve', factor: -0.08 },
  { id: 'middle', label: 'Metà giornata', hint: 'Fascia di base', factor: 0 },
  { id: 'evening', label: 'Prima della notte', hint: 'Spesso più lunga', factor: 0.08 },
]

function addMinutes(time: string, minutes: number) {
  const [hours = 0, mins = 0] = time.split(':').map(Number)
  const total = (hours * 60 + mins + minutes) % 1440
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (!hours) return `${mins} min`
  if (!mins) return `${hours} h`
  return `${hours} h ${mins} min`
}

export default function Calculator() {
  const [age, setAge] = useState(8)
  const [wakeTime, setWakeTime] = useState('07:10')
  const [moment, setMoment] = useState<DayMoment>('morning')
  const [showGuide, setShowGuide] = useState(false)

  useEffect(() => {
    if (!showGuide) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowGuide(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [showGuide])

  const result = useMemo(() => {
    const profile = WAKE_WINDOWS[age] ?? WAKE_WINDOWS[8]!
    const adjustment = momentOptions.find((option) => option.id === moment)?.factor ?? 0
    const min = Math.round((profile.min * (1 + adjustment)) / 5) * 5
    const max = Math.round((profile.max * (1 + adjustment)) / 5) * 5
    return {
      ...profile,
      min,
      max,
      start: addMinutes(wakeTime, min),
      end: addMinutes(wakeTime, max),
    }
  }, [age, moment, wakeTime])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#inizio" aria-label="Nanna Serena, torna all'inizio">
          <span className="brand-mark"><MoonStar size={21} /></span>
          <span><strong>Nanna Serena</strong><small>ritmi gentili, dati chiari</small></span>
        </a>
        <nav aria-label="Navigazione principale">
          <a href="#calcolatore">Calcolatore</a>
          <a href="#guida-eta">Guida 0–36 mesi</a>
          <a href="#sicurezza">Sonno sicuro</a>
        </nav>
        <a className="header-cta" href="#calcolatore">Calcola la finestra <ArrowRight size={16} /></a>
      </header>

      <main id="inizio">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> Uno strumento, non un cronometro</span>
            <h1>La prossima nanna<br /><em>inizia dall’ascolto.</em></h1>
            <p className="hero-lead">Finestre di veglia realmente differenziate mese per mese, adattate al momento della giornata e sempre accompagnate dai segnali del tuo bambino.</p>
            <div className="hero-actions">
              <a className="button primary" href="#calcolatore">Trova la fascia di oggi</a>
              <button className="button quiet" type="button" onClick={() => setShowGuide(true)}>Come funziona <ChevronDown size={16} /></button>
            </div>
            <div className="trust-row">
              <div><Check size={16} /><span><strong>0–36 mesi</strong>mese per mese</span></div>
              <div><Check size={16} /><span><strong>Niente orari rigidi</strong>fasce, non scadenze</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Anteprima della finestra di veglia">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="sleep-card floating-card">
              <span className="card-kicker">PROSSIMA FASCIA INDICATIVA</span>
              <div className="time-range"><strong>{result.start}</strong><i /><strong>{result.end}</strong></div>
              <p>Dopo un risveglio alle {wakeTime}</p>
              <div className="mini-track"><span style={{ width: `${Math.min(86, 42 + age)}%` }} /></div>
              <div className="sleep-card-footer"><SunMedium size={18} /><span>{formatDuration(result.min)} – {formatDuration(result.max)} di veglia</span></div>
            </div>
            <div className="note-card note-one"><Heart size={18} /><span>Prima i segnali,<br />poi l’orologio.</span></div>
            <div className="note-card note-two"><Baby size={18} /><span>{age} {age === 1 ? 'mese' : 'mesi'}<small>{result.naps} sonnellini indicativi</small></span></div>
          </div>
        </section>

        <section className="calculator-section" id="calcolatore">
          <div className="section-heading">
            <span className="eyebrow dark">CALCOLATORE GENTILE</span>
            <h2>Parti dall’ultimo risveglio.<br /><em>Il resto è una fascia.</em></h2>
            <p>Seleziona età e momento della giornata. Il risultato non sostituisce l’osservazione né il parere del pediatra.</p>
          </div>

          <div className="calculator-layout">
            <form className="control-panel" onSubmit={(event) => event.preventDefault()}>
              <div className="field-block age-field">
                <div className="field-heading"><label htmlFor="age">Età del bambino</label><output htmlFor="age">{age} {age === 1 ? 'mese' : 'mesi'}</output></div>
                <input id="age" type="range" min="0" max="36" value={age} onChange={(event) => setAge(Number(event.target.value))} />
                <div className="range-scale"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span><span>30</span><span>36 mesi</span></div>
              </div>

              <div className="field-block">
                <label htmlFor="wake">Ultimo risveglio</label>
                <div className="time-input-wrap"><Clock3 size={20} /><input id="wake" type="time" value={wakeTime} onChange={(event) => setWakeTime(event.target.value)} /></div>
              </div>

              <fieldset className="field-block">
                <legend>Quale finestra stai calcolando?</legend>
                <div className="moment-grid">
                  {momentOptions.map((option) => (
                    <button className={moment === option.id ? 'moment active' : 'moment'} type="button" key={option.id} onClick={() => setMoment(option.id)}>
                      {option.id === 'morning' ? <SunMedium size={19} /> : option.id === 'middle' ? <CloudMoon size={19} /> : <MoonStar size={19} />}
                      <span><strong>{option.label}</strong><small>{option.hint}</small></span>
                      <i><Check size={12} /></i>
                    </button>
                  ))}
                </div>
              </fieldset>
            </form>

            <article className="result-panel" aria-live="polite">
              <div className="result-topline"><span>FASCIA CALCOLATA</span><span className="soft-pill">{age} {age === 1 ? 'mese' : 'mesi'}</span></div>
              <div className="result-clock"><span>{result.start}</span><i>—</i><span>{result.end}</span></div>
              <p className="result-intro">Inizia a osservare i segnali verso le <strong>{result.start}</strong>. Se il bambino è sereno, la fascia può estendersi indicativamente fino alle <strong>{result.end}</strong>.</p>
              <div className="result-track"><i /><span /><i /></div>
              <div className="result-labels"><span>{wakeTime}<small>risveglio</small></span><span>{result.start}<small>inizio fascia</small></span><span>{result.end}<small>fine fascia</small></span></div>
              <div className="result-note"><Info size={19} /><p><strong>Per questa età</strong>{result.note}</p></div>
              <div className="result-stats">
                <div><small>VEGLIA ORIENTATIVA</small><strong>{formatDuration(result.min)} – {formatDuration(result.max)}</strong></div>
                <div><small>SONNELLINI / GIORNO</small><strong>{result.naps}</strong></div>
                <div><small>SONNO TOTALE / 24 H</small><strong>{result.sleep}</strong></div>
              </div>
            </article>
          </div>
        </section>

        <section className="signals-section" id="guida">
          <div className="signals-intro">
            <span className="eyebrow dark">LEGGERE IL BAMBINO</span>
            <h2>Il tempo suggerisce.<br /><em>I segnali decidono.</em></h2>
            <p>La finestra diventa utile quando la metti accanto a ciò che osservi, non quando sostituisce l’osservazione.</p>
          </div>
          <div className="signal-list">
            <article><span>01</span><div><h3>Segnali iniziali</h3><p>Sguardo meno presente, attività che rallenta, ricerca di contatto, interesse ridotto per il gioco.</p></div></article>
            <article><span>02</span><div><h3>Segnali più evidenti</h3><p>Sbadigli, occhi arrossati, sfregamento del viso, lamenti o maggiore difficoltà a restare coinvolto.</p></div></article>
            <article><span>03</span><div><h3>Possibile sovrastanchezza</h3><p>Iperattività, irritabilità intensa, pianto e opposizione possono indicare che la fase più facile è passata.</p></div></article>
          </div>
        </section>

        <section className="age-guide" id="guida-eta">
          <div className="guide-header">
            <div><span className="eyebrow dark">PANORAMICA RAPIDA</span><h2>Ogni fase ha<br /><em>un ritmo diverso.</em></h2></div>
            <p>Queste macro-fasce aiutano a orientarsi. Il calcolatore usa invece valori progressivi per ciascun mese.</p>
          </div>
          <div className="guide-table" role="table" aria-label="Finestre di veglia per fascia di età">
            {[
              ['0–2 mesi', '35–90 min', '4–6+', 'Ritmo variabile'],
              ['3–4 mesi', '1 h 15–2 h', '3–5', 'Prime routine'],
              ['5–6 mesi', '2–3 h', '3–4', 'Ritmo in crescita'],
              ['7–9 mesi', '2 h 30–3 h 45', '2–3', 'Verso due nanne'],
              ['10–13 mesi', '3–4 h 30', '2', 'Due nanne stabili'],
              ['14–18 mesi', '3 h 40–5 h 45', '1–2', 'Transizione'],
              ['19–24 mesi', '5–7 h', '1', 'Una nanna'],
              ['25–36 mesi', '6–7 h 50', '0–1', 'Pausa o nanna'],
            ].map(([range, awake, naps, phase]) => (
              <div className="guide-row" role="row" key={range}>
                <strong role="cell">{range}</strong><span role="cell">{awake}</span><span role="cell">{naps} sonnellini</span><small role="cell">{phase}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="safety-section" id="sicurezza">
          <div className="safety-icon"><ShieldCheck size={30} /></div>
          <div><span className="eyebrow">PRIMA DI OGNI CALCOLO</span><h2>Sonno sicuro, sempre.</h2><p>Per il primo anno: bambino supino, superficie piana e rigida, spazio di sonno libero da cuscini, paracolpi, coperte morbide e giochi.</p></div>
          <div className="safety-source"><small>RIFERIMENTI</small><p>Durata totale: National Sleep Foundation (0–3 mesi) e AASM (da 4 mesi). Sicurezza: American Academy of Pediatrics.</p></div>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark"><MoonStar size={21} /></span><span><strong>Nanna Serena</strong><small>uno strumento di orientamento</small></span></div>
        <p>Le finestre di veglia sono stime pratiche, non soglie cliniche. Per prematurità, crescita, respirazione, alimentazione o sonno persistentemente difficile, confrontati con il pediatra.</p>
        <span>© 2026 Nanna Serena</span>
      </footer>

      {showGuide && (
        <div className="modal-backdrop" role="presentation" onClick={() => setShowGuide(false)}>
          <section className="info-modal" role="dialog" aria-modal="true" aria-labelledby="guide-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setShowGuide(false)} aria-label="Chiudi">×</button>
            <span className="eyebrow dark">COME USARLO BENE</span>
            <h2 id="guide-title">Una bussola in tre passi.</h2>
            <ol><li><strong>Inserisci l’età esatta.</strong><span>Il modello cambia progressivamente per ogni mese.</span></li><li><strong>Parti dal vero risveglio.</strong><span>Non dall’orario in cui il bambino viene tolto dal lettino.</span></li><li><strong>Osserva prima della fine.</strong><span>La fascia indica quando iniziare a cercare i segnali, non quando imporre il sonno.</span></li></ol>
            <button className="button primary full" type="button" onClick={() => setShowGuide(false)}>Ho capito</button>
          </section>
        </div>
      )}
    </div>
  )
}
