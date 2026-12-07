import { Link } from 'react-router-dom'
import { SCORE_FAQS } from '../data/scoreFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const FEATURE_ROWS = [
  {
    feature: '2 to 6 team cards',
    does: 'Starts with Home and Away; add up to 6 teams with custom names and colors',
  },
  {
    feature: 'Leading badge',
    does: 'Highlights a sole front-runner automatically with a Leading badge',
  },
  {
    feature: 'Three point presets',
    does: 'Switches button steps instantly between +1/+2/+3, +1/+4/+6, and +1/+5/+10',
  },
  {
    feature: '30-step Undo',
    does: 'Reverses recent point taps across any team without clearing the board',
  },
  {
    feature: 'Swap sides',
    does: 'Reverses team card order cleanly at halftime or between sets',
  },
  {
    feature: 'Round & match clock',
    does: 'Tracks round number (starting at 1) plus an elapsed count-up MM:SS clock',
  },
  {
    feature: 'Sound & auto-save',
    does: 'Toggleable click audio, mobile vibration, local browser save, and offline PWA use',
  },
]

const PRESET_ROWS = [
  {
    preset: 'Basketball',
    buttons: '−1, +1, +2, +3',
    goodFor: 'Free throws, field goals, three-pointers, and casual pickup games',
  },
  {
    preset: 'Cricket',
    buttons: '−1, +1, +4, +6',
    goodFor: 'Backyard or club cricket singles, boundaries, and sixes',
  },
  {
    preset: 'Volleyball / Racket',
    buttons: '−1, +1, +5, +10',
    goodFor: 'Rally points, bonus rounds, table games, and high-scoring quizzes',
  },
]

const BOARD_GAME_USES = [
  {
    title: 'Trivia and pub quizzes:',
    body: 'Track up to 6 quiz tables side by side with +1, +5, or +10 bonus buttons.',
  },
  {
    title: 'Board and card games:',
    body: 'Keep a crisp number score for dominoes, Scrabble rounds, Catan, or spades without passing a notepad.',
  },
  {
    title: 'Classroom team challenges:',
    body: "Project the large color-coded digits so every student sees each group's score total immediately.",
  },
  {
    title: 'Backyard lawn games:',
    body: 'Score cornhole, horseshoes, ladder toss, or washers on a phone with haptic tap feedback.',
  },
  {
    title: 'Party tournaments:',
    body: 'Use Swap and Round to track bracket heats and maintain a clear tally score between turns.',
  },
]

const PAPER_COMPARISON_ROWS = [
  {
    feature: 'Visibility',
    online: 'Huge color-coded digits readable across a room',
    paper: 'Small handwriting only visible up close',
  },
  {
    feature: 'Arithmetic',
    online: 'Automatic sums with instant Leading badge',
    paper: 'Manual addition prone to tally errors',
  },
  {
    feature: 'Corrections',
    online: 'One-tap −1 and 30-step Undo',
    paper: 'Scribbled cross-outs and messy margins',
  },
  {
    feature: 'Timing',
    online: 'Built-in count-up MM:SS match clock',
    paper: 'Requires a separate watch or phone',
  },
  {
    feature: 'Cost & setup',
    online: 'Free in any browser; works offline',
    paper: 'Needs paper, clipboard, and working pens',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'score-counter')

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

const HOW_TO_STEPS = [
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Name teams and pick colors:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Home Team</strong> or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Away Team</strong> to type custom names, and tap the color swatch beside each name to match jersey or player colors.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Add more teams:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+ Add Team</strong> in the top bar to track up to 6 teams on one screen, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">✕</strong> on extra cards to remove them (minimum 2 teams).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Choose a point preset:</strong> Pick{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Basketball (+1/+2/+3)</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Cricket (+1/+4/+6)</strong>, or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Volleyball / Racket (+1/+5/+10)</strong> along the preset row.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Add or subtract points:</strong> Tap the colored{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+</strong> buttons to award points or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">−1</strong> to take one away (scores stop at zero and never go negative).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Track rounds and the clock:</strong> Use{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Round − / +</strong> to advance sets, quarters, or innings, and press{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Clock</strong> to start or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Pause</strong> the elapsed{' '}
      <CodePill>MM:SS</CodePill> match timer (click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">↺</strong> to clear only the clock).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Undo or swap sides:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Undo</strong> to reverse up to 30 recent score changes, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Swap</strong> to flip card order when teams switch ends of the court.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Mute or reset:</strong> Toggle the speaker icon for click audio, and press{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> to confirm and clear all scores, the clock, and the round back to{' '}
      <CodePill>1</CodePill>.
    </>
  ),
]

export default function ScoreContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online score counter to track match points, game rounds, and elapsed time on any phone, tablet, or laptop. This browser scoreboard needs no signup, saves your current match automatically on your device, and works offline after your first visit.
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
            Name your teams, pick a point preset, then tap <strong className="text-slate-900 dark:text-zinc-100">+1</strong>,{' '}
            <strong className="text-slate-900 dark:text-zinc-100">+2</strong>, or{' '}
            <strong className="text-slate-900 dark:text-zinc-100">+3</strong> to update each team score, or jump to{' '}
            <a
              href="#how-to-use-the-score-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Point Counter? */}
      <SectionCard labelledBy="what-is-a-score-counter">
        <SectionHeader
          id="what-is-a-score-counter"
          title="What Is a Point Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A point counter is a digital scoreboard that keeps an instant score count for two or more players or teams on one clear screen. Instead of crossing out numbers on scrap paper during score counting, every tap updates huge color-coded digits everyone in the room can read from a distance.
          </p>
          <p>
            Whether you call it a points counter or a match tracker, point counting in a browser eliminates arithmetic mistakes. Built-in undo, side swapping, and automatic leader badges keep fast matches running smoothly.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Score Counter */}
      <SectionCard labelledBy="how-to-use-the-score-counter">
        <SectionHeader
          id="how-to-use-the-score-counter"
          title="How to Use the Score Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Everything for keeping match points sits inside the top control bar and team cards above:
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

      {/* Section 5: Free Online Scoreboard Features */}
      <SectionCard labelledBy="online-scoreboard-features">
        <SectionHeader
          id="online-scoreboard-features"
          title="Free Online Scoreboard Features"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Every tool on this free scoreboard online runs right in your browser with automatic{' '}
          <CodePill accent>localStorage</CodePill> persistence for quick score count online sessions:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  What it does
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {FEATURE_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.does}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Section 6: Point Presets for Each Sport */}
      <SectionCard labelledBy="point-presets">
        <SectionHeader
          id="point-presets"
          title="Point Presets for Each Sport"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Score counter presets switch button values across every team card at once so you can track each team score without tapping{' '}
          <CodePill>+1</CodePill> repeatedly. Switching presets never clears active scores, letting you adjust mid-match if a league or house rule uses bonus points.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Preset
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10 sm:whitespace-nowrap">
                  Buttons
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Good for
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {PRESET_ROWS.map((row) => (
                <tr
                  key={row.preset}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.preset}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] font-mono text-xs font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.buttons}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.goodFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Use the default preset for basketball games, or switch to{' '}
          <CodePill>+1/+5/+10</CodePill> for volleyball (keeping a clean volleyball score count to 25), for pickleball, for badminton, or for foosball matches using{' '}
          <CodePill>+1</CodePill> per goal and the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Round</strong> counter for sets.
        </p>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          For pickup basketball or scrimmages, <strong className="text-slate-900 dark:text-zinc-100">+1</strong>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">+2</strong>, and{' '}
          <strong className="text-slate-900 dark:text-zinc-100">+3</strong> handle free throws, layups, and long shots cleanly while{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Round</strong> tracks quarters or halves. Switching to{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Cricket (+1/+4/+6)</strong> lets you tap singles, fours, and sixes rapidly, and you can tap{' '}
          <strong className="text-slate-900 dark:text-zinc-100">+1</strong> twice or three times whenever batters run twos or threes between wickets. In rally games like volleyball, pickleball, badminton, or table tennis, keeping{' '}
          <strong className="text-slate-900 dark:text-zinc-100">+1</strong> ready while advancing{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Round</strong> at the end of each set keeps both current points and match progress easy to read across the court.
        </p>
      </SectionCard>

      {/* Section 7: Keeping a Score Tally for Board Games and Quizzes */}
      <SectionCard labelledBy="score-tally">
        <SectionHeader
          id="score-tally"
          title="Keeping a Score Tally for Board Games and Quizzes"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Beyond court sports, a browser score tally works cleanly as a living-room tally scoreboard or classroom scoreboard tally whenever you need a visible total score. If your game needs 7 to 12 players with a combined Grand Total and CSV export, switch to our{' '}
          <Link
            to="/multi-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            multi counter grid
          </Link>
          :
        </p>

        <ul className="space-y-3">
          {BOARD_GAME_USES.map((item) => (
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
          Setting custom team names and picking distinct jersey or table colors helps everyone read the screen from across a classroom or living room without asking which column belongs to them. During multi-round trivia or card nights, advance the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Round</strong> box after each question set or hand so players can see how far along the match sits alongside each live total. If a host accidentally awards points to the wrong table,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Undo</strong> steps backward cleanly through up to 30 recent taps without resetting anyone else. Because every change saves automatically in browser storage, even an accidental tab refresh preserves all active scores and team colors until you confirm{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Reset</strong>.
        </p>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          For tracking a single solo count with custom steps and timestamped history instead of competing teams, try our{' '}
          <Link
            to="/tally-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online tally clicker
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 8: Online Scoreboard vs Paper Scoresheet */}
      <SectionCard labelledBy="vs-paper-scoresheet">
        <SectionHeader
          id="vs-paper-scoresheet"
          title="Online Scoreboard vs Paper Scoresheet"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Compare an online score counter against pen and paper before your next game night or scrimmage:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Online scoreboard
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Paper scoresheet
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {PAPER_COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] text-slate-800 dark:text-zinc-200">
                    {row.online}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.paper}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          If your match requires a fixed countdown timer with an end-of-period alarm instead of an elapsed clock, open the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Countdown Timer</strong> (listed below).
        </p>
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader
          id="faq"
          title="FAQs"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />

        <div className="space-y-3">
          {SCORE_FAQS.map((item, idx) => (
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

