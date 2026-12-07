import { Link } from 'react-router-dom'
import { TASBIH_FAQS } from '../data/tasbihFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const SALAH_ROWS = [
  {
    dhikr: 'SubhanAllah',
    arabic: 'سُبْحَانَ اللَّهِ',
    meaning: 'Glory be to Allah',
    count: '33',
  },
  {
    dhikr: 'Alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    meaning: 'All praise is due to Allah',
    count: '33',
  },
  {
    dhikr: 'Allahu Akbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    meaning: 'Allah is the Greatest',
    count: '34 (or 33)',
  },
  {
    dhikr: 'La ilaha illallahu wahdahu la sharika lahu',
    arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    meaning: 'Completing 99 to 100',
    count: '1 (in the 33-33-33+1 pattern)',
  },
]

const COMPARISON_ROWS = [
  {
    feature: 'Carry',
    digital: 'Already on your phone or laptop',
    beads: 'Physical strand',
  },
  {
    feature: 'Targets',
    digital: '3, 7, 33, 34, 99, 100, 1000, Unlimited',
    beads: 'Fixed 33 or 99 beads',
  },
  {
    feature: 'Undo',
    digital: 'One-tap Undo (including finished rounds)',
    beads: 'Slide bead back',
  },
  {
    feature: 'Totals',
    digital: 'Saved rounds and lifetime totals',
    beads: 'Not recorded',
  },
  {
    feature: 'Sound',
    digital: 'Mute, wood-bead click, or vibration',
    beads: 'Quiet beads',
  },
  {
    feature: 'Battery',
    digital: 'Phone or laptop; offline PWA',
    beads: 'None',
  },
]

const WHEN_TO_USE = [
  {
    title: 'After each salah:',
    body: 'Follow the guided 33-33-34 sequence or a 33-33-33+1 pattern.',
  },
  {
    title: 'Morning and evening adhkar:',
    body: 'Filter the library to Morning & Evening remembrances.',
  },
  {
    title: 'Istighfar goals:',
    body: 'Set a 100 or 1000 target and log completed rounds.',
  },
  {
    title: 'Ramadan nights:',
    body: 'Use dark mode, muted audio, and Keep Awake for quiet focus.',
  },
  {
    title: 'Daily goals:',
    body: 'Check lifetime totals and save a PNG card at milestones.',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'tasbih-counter')

function KeyCap({ children }) {
  return (
    <kbd className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 shadow-[0_1px_0_rgba(15,23,42,0.08)] dark:shadow-[0_1px_0_rgba(0,0,0,0.45)] text-xs font-mono font-medium text-slate-800 dark:text-zinc-200">
      {children}
    </kbd>
  )
}

function CodePill({ children, accent = false }) {
  return (
    <code
      className={`px-1.5 py-0.5 rounded-md border text-xs font-mono ${
        accent
          ? 'bg-blue-50/70 dark:bg-blue-500/10 border-blue-200/80 dark:border-blue-500/25 text-blue-700 dark:text-blue-400'
          : 'bg-slate-100 dark:bg-zinc-800/90 border-slate-200/80 dark:border-zinc-700/80 text-slate-800 dark:text-zinc-200'
      }`}
    >
      {children}
    </code>
  )
}

function SectionCard({ labelledBy, children }) {
  return (
    <section
      aria-labelledby={labelledBy}
      className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none p-5 sm:p-8 space-y-5"
    >
      {children}
    </section>
  )
}

function SectionHeader({ id, icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0"
      >
        {icon}
      </span>
      <h2
        id={id}
        className="scroll-mt-24 text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
      >
        {title}
      </h2>
    </div>
  )
}

function StackedFeatureBox({ icon, title, children }) {
  return (
    <div className="w-full rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-5 sm:p-6">
      <div className="flex items-start gap-3.5 sm:gap-4">
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-700/80 text-blue-600 dark:text-blue-400 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-center shrink-0 mt-0.5"
        >
          {icon}
        </span>
        <div className="min-w-0 flex-1 space-y-2.5">
          <h3 className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-zinc-100 leading-snug">
            {title}
          </h3>
          {children}
        </div>
      </div>
    </div>
  )
}

const HOW_TO_STEPS = [
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Choose a dhikr or add your own:</strong> Pick from the top bar, open{' '}
      <strong className="text-slate-900 dark:text-zinc-100">All Tasbihs (54)</strong>, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+ Custom</strong>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Pick a target:</strong> Select{' '}
      <CodePill>3</CodePill>, <CodePill>7</CodePill>, <CodePill>33</CodePill>,{' '}
      <CodePill>34</CodePill>, <CodePill>99</CodePill>, <CodePill>100</CodePill>,{' '}
      <CodePill>1000</CodePill>, or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Unlimited</strong>, or tap{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Tasbih-e-Fatimah</strong> (33-33-34).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tap to count:</strong> Click the ring or beads, or press{' '}
      <KeyCap>Space</KeyCap>, <KeyCap>↑</KeyCap>, or <KeyCap>Enter</KeyCap>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Watch the beads and rounds:</strong> Switch{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Ring</strong> and{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Beads</strong> views. Reaching your target adds one to{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Rounds</strong>, chimes, vibrates, and resets the ring.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Undo or reset:</strong> Press{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Undo</strong> (<KeyCap>↓</KeyCap>,{' '}
      <KeyCap>Backspace</KeyCap>, <KeyCap>U</KeyCap>) to step back, even after a round finishes. Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> to clear only the active round.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Check lifetime totals:</strong> View{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Lifetime</strong> above the ring and{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Total All Dhikr</strong> below.
    </>
  ),
]

export default function TasbihContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free tasbih counter online to count dhikr on your phone, tablet, or computer with 54 presets and custom phrases. Start tasbih online with no signup, browser auto-save, and offline access after your first visit.
          </p>
        </div>
        <div className="px-5 sm:px-8 py-3.5 sm:py-4 bg-[#F8FAFC] dark:bg-zinc-900/60 border-t border-[#E2E8F0] dark:border-zinc-800 flex items-start sm:items-center gap-2.5">
          <svg
            className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-1 sm:mt-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
            Pick a dhikr and a target, then tap to count while counting tasbih, or jump to{' '}
            <a
              href="#how-to-use-the-tasbih-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Tasbih Digital Counter? */}
      <SectionCard labelledBy="what-is-a-digital-tasbih-counter">
        <SectionHeader
          id="what-is-a-digital-tasbih-counter"
          title="What Is a Tasbih Digital Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A tasbih (also spelled tasbeeh) is a string of prayer beads, commonly 33 or 99 beads, used to track spoken remembrance (dhikr). A tasbih digital counter brings that routine to your screen with one tap per phrase and clear progress visuals.
          </p>
          <p>
            Whether you call it a digital tasbih or digital tasbeeh, a browser tool saves completed rounds and lifetime totals in{' '}
            <CodePill accent>localStorage</CodePill> while displaying Arabic, Urdu, and English text together.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Tasbih Counter */}
      <SectionCard labelledBy="how-to-use-the-tasbih-counter">
        <SectionHeader
          id="how-to-use-the-tasbih-counter"
          title="How to Use the Tasbih Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Follow these steps for simple counting tasbeeh and tasbih counting online above:
        </p>

        <ol className="list-none space-y-3">
          {HOW_TO_STEPS.map((stepContent, idx) => (
            <li
              key={idx}
              className="w-full flex items-start gap-3.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-4"
            >
              <span
                data-step={idx + 1}
                aria-hidden="true"
                className="w-7 h-7 rounded-lg bg-blue-600 dark:bg-blue-500/20 text-white dark:text-blue-300 border border-transparent dark:border-blue-500/30 text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5 before:content-[attr(data-step)]"
              />
              <span className="text-sm sm:text-[15px] leading-[1.65] text-slate-600 dark:text-zinc-400">
                {stepContent}
              </span>
            </li>
          ))}
        </ol>
      </SectionCard>

      {/* Section 5: Tasbeeh Counter Features */}
      <SectionCard labelledBy="tasbeeh-counter-features">
        <SectionHeader
          id="tasbeeh-counter-features"
          title="Tasbeeh Counter Features"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Unlike basic tasbih counters, this tasbeeh online counter combines a quiet tap pad with 54 presets and saved totals.
        </p>

        <div className="space-y-4 pt-1">
          <StackedFeatureBox
            title="54 Preset Adhkar and Custom Dhikr"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            }
          >
            <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <p>
                This online tasbeeh counter includes 54 presets across Essential, Istighfar, Durood, Morning &amp; Evening, Quranic Duas, and Asma-ul-Husna. Examples include SubhanAllah (<span className="font-arabic text-slate-900 dark:text-zinc-100" dir="rtl">سُبْحَانَ اللَّهِ</span>), Alhamdulillah (<span className="font-arabic text-slate-900 dark:text-zinc-100" dir="rtl">الْحَمْدُ لِلَّهِ</span>), Allahu Akbar (<span className="font-arabic text-slate-900 dark:text-zinc-100" dir="rtl">اللَّهُ أَكْبَرُ</span>), Astaghfirullah (<span className="font-arabic text-slate-900 dark:text-zinc-100" dir="rtl">أَسْتَغْفِرُ اللَّهَ</span>), Durood Shareef (<span className="font-arabic text-slate-900 dark:text-zinc-100" dir="rtl">اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ</span>), and SubhanAllahi wa bihamdihi (<span className="font-arabic text-slate-900 dark:text-zinc-100" dir="rtl">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</span>). Star favorites or save custom phrases in this dhikr counter.
              </p>
              <p>
                Inside the <strong className="text-slate-900 dark:text-zinc-100">All Tasbihs</strong> library, instant search filters by English transliteration, English meaning, Arabic script, or Urdu translation so you can jump straight to a phrase without scrolling. Tapping the star button pins your daily phrases to the top bar, keeping your most recited remembrances one tap away every time you return.
              </p>
            </div>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Targets, Rounds and Bead Progress"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          >
            <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <p>
                Switch targets anytime among <CodePill>3</CodePill>, <CodePill>7</CodePill>, <CodePill>33</CodePill>, <CodePill>34</CodePill>, <CodePill>99</CodePill>, <CodePill>100</CodePill>, <CodePill>1000</CodePill>, or{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Unlimited</strong>, or enable{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Tasbih-e-Fatimah</strong> to advance through 33, 33, and 34 automatically. Toggle{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Ring</strong> or{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Beads</strong> view on this tasbeeh counter online.
              </p>
              <p>
                In <strong className="text-slate-900 dark:text-zinc-100">Ring</strong> view, a smooth emerald arc fills around your current count as you approach the active target, while{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Beads</strong> view slides an 11-bead string across the screen with each tap. If you accidentally tap twice at the end of a cycle, pressing{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Undo</strong> restores the finished round cleanly.
              </p>
            </div>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Lifetime Totals"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Every tap updates both the individual <strong className="text-slate-900 dark:text-zinc-100">Lifetime</strong> count for that phrase and your combined{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Total All Dhikr</strong> total. To pair your dhikr tracker with daily streaks and a 14-day grid, open our{' '}
              <Link
                to="/habit-counter"
                className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                daily habit tracker
              </Link>
              .
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Arabic, Urdu and English Text"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
              </svg>
            }
          >
            <div className="space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <p>
                Each preset displays Arabic script with English transliteration, English meaning, and Urdu translation above the tap button.
              </p>
              <p>
                For a full right-to-left interface, open our{' '}
                <Link
                  to="/ar/tasbih-counter"
                  className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  Arabic tasbih page
                </Link>{' '}
                or switch to Arabic in the language menu.
              </p>
            </div>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Sound, PNG Save and Offline Use"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            }
          >
            <ul className="list-disc list-outside ps-5 marker:text-blue-500 dark:marker:text-blue-400 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Audio and vibration:</strong> Toggle synthesized wood-bead clicks, completion chimes, and haptic vibration.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Keep Awake and fullscreen:</strong> Use the sun icon for Screen Wake Lock (where supported) or press{' '}
                <KeyCap>F</KeyCap> for fullscreen.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">PNG save and offline:</strong> Click{' '}
                <strong className="text-slate-900 dark:text-zinc-100">PNG</strong> for a 960×540 summary card; counts persist in{' '}
                <CodePill accent>localStorage</CodePill> and work offline after your first visit.
              </li>
            </ul>
          </StackedFeatureBox>
        </div>
      </SectionCard>

      {/* Section 6: Tasbih After Salah: 33, 33 and 34 */}
      <SectionCard labelledBy="tasbih-after-salah">
        <SectionHeader
          id="tasbih-after-salah"
          title="Tasbih After Salah: 33, 33 and 34"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Tasbih counter tools keep counting tasbih and tasbeeh counting steady after prayer, or whenever you use an istighfar counter. Two Sahih Muslim narrations record common post-prayer counts:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Dhikr
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Meaning
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10 sm:whitespace-nowrap">
                  Count
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {SALAH_ROWS.map((row) => (
                <tr
                  key={row.dhikr}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100">
                    <div>{row.dhikr}</div>
                    <div className="font-arabic text-base text-emerald-800 dark:text-emerald-300 mt-0.5" dir="rtl">
                      {row.arabic}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.meaning}</td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] font-semibold text-slate-900 dark:text-zinc-100 tabular-nums">
                    {row.count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <strong className="text-slate-900 dark:text-zinc-100">Sahih Muslim 596</strong> (Ka&apos;b bin &apos;Ujrah) mentions saying SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times after every obligatory prayer.{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Sahih Muslim 597</strong> (Abu Huraira) mentions 33 each (99), completed to 100 with &ldquo;La ilaha illallah wahdahu la sharika lah...&rdquo;.
        </p>
      </SectionCard>

      {/* Section 7: Digital Tasbih vs Prayer Beads */}
      <SectionCard labelledBy="digital-vs-prayer-beads">
        <SectionHeader
          id="digital-vs-prayer-beads"
          title="Digital Tasbih vs Prayer Beads"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Compare a digital tasbeeh counter with physical beads; for general multi-tab counting outside dhikr, try the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Tally Counter</strong> (listed below).
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Digital tasbih
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Prayer beads
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] text-slate-800 dark:text-zinc-200">
                    {row.digital}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.beads}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Whether you search for counter tasbih or online counter tasbih (or spell it counter tasbeeh), both serve the same quiet focus.
        </p>
      </SectionCard>

      {/* Section 8: When to Use a Dhikr Counter */}
      <SectionCard labelledBy="when-to-use-a-dhikr-counter">
        <SectionHeader
          id="when-to-use-a-dhikr-counter"
          title="When to Use a Dhikr Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          A dhikr counter online helps stay focused when physical tasbeeh counters are not nearby:
        </p>

        <ul className="space-y-3">
          {WHEN_TO_USE.map((item) => (
            <li
              key={item.title}
              className="w-full flex items-start gap-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-[1.65]"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2.5"
              />
              <span>
                <strong className="text-slate-900 dark:text-zinc-100">{item.title}</strong> {item.body}
              </span>
            </li>
          ))}
        </ul>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Keeping your tasbih in a browser tab also helps during daily commutes, quiet waiting rooms, or travel when carrying physical prayer beads is inconvenient. Because every count, completed round, and custom entry saves directly in local browser storage, you can close the tab mid-session and resume later on the same device from the exact number where you stopped. Switching to fullscreen mode with the{' '}
          <KeyCap>F</KeyCap> key clears navigation menus off the screen for calm concentration. After completing a milestone, export a PNG summary card to keep a personal record of your lifetime remembrance.
        </p>
      </SectionCard>

      {/* Section 9: Digital Tasbih FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader
          id="faq"
          title="Digital Tasbih FAQs"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />

        <div className="space-y-3">
          {TASBIH_FAQS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group w-full rounded-xl border border-[#E2E8F0] dark:border-zinc-800 bg-[#F8FAFC] dark:bg-zinc-900/50 open:bg-white dark:open:bg-[#111113] open:border-blue-200 dark:open:border-blue-500/35 open:shadow-sm transition-all"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none select-none text-slate-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors [&::-webkit-details-marker]:hidden">
                <h3 className="text-sm sm:text-base font-semibold leading-snug">
                  {item.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-slate-600 dark:text-zinc-400 group-open:bg-blue-50 dark:group-open:bg-blue-500/15 group-open:border-blue-200 dark:group-open:border-blue-500/30 group-open:text-blue-600 dark:group-open:text-blue-400 flex items-center justify-center shrink-0 transition-colors"
                >
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0">
                <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400 pt-3 border-t border-slate-100 dark:border-zinc-800/80">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </SectionCard>

      {/* Section 10: More Counting Tools */}
      <section aria-labelledby="more-counting-tools" className="w-full space-y-5 pt-2">
        <SectionHeader
          id="more-counting-tools"
          title="More Counting Tools"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          }
        />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MORE_TOOLS.map((tool) => (
            <li key={tool.id}>
              <Link
                to={tool.path}
                className="group flex items-center justify-between gap-2 px-4 py-3.5 rounded-xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-md hover:border-blue-300 dark:hover:border-zinc-700 hover:-translate-y-0.5 transition-all"
              >
                <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {tool.h1}
                </span>
                <span
                  className="w-6 h-6 rounded-md bg-slate-50 dark:bg-zinc-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/15 text-slate-600 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center text-xs transition-colors"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

