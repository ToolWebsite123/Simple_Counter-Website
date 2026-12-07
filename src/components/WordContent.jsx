import { Link } from 'react-router-dom'
import { WORD_FAQS } from '../data/wordFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const CARD_MEANING_ROWS = [
  {
    card: 'Words',
    counts: 'Groups of non-space characters separated by spaces, tabs, or line breaks',
  },
  {
    card: 'Characters',
    counts: 'Total length including every letter, number, punctuation mark, space, and line break',
  },
  {
    card: 'No Spaces',
    counts: 'Total characters after removing spaces, tabs, and line breaks (punctuation stays)',
  },
  {
    card: 'Sentences',
    counts: 'Segments separated by ., !, ?, Arabic ؟, or Urdu ۔',
  },
  {
    card: 'Paragraphs',
    counts: 'Blocks separated by at least one blank line',
  },
  {
    card: 'Reading',
    counts: 'Estimated silent reading duration at 225 words per minute',
  },
  {
    card: 'Speaking',
    counts: 'Estimated spoken delivery duration at 135 words per minute',
  },
  {
    card: 'Top Keywords',
    counts: 'Up to 6 most frequent words (3+ characters, common stop words excluded) with count and %',
  },
]

const PRESET_ROWS = [
  {
    preset: 'No Limit',
    limit: 'None (default)',
    use: 'Long articles, transcripts, notes, and full chapters',
  },
  {
    preset: 'Meta Desc (160)',
    limit: '160 characters',
    use: 'Search meta descriptions and concise page summaries',
  },
  {
    preset: 'X / Tweet (280)',
    limit: '280 characters',
    use: 'Short social updates, headlines, and bio blurbs',
  },
  {
    preset: 'Essay (500 words)',
    limit: '500 words',
    use: 'College prompts, short essays, and scholarship responses',
  },
]

const KEYWORD_BULLETS = [
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Top Keywords (%):</strong> Counts words of at least three characters, strips edge punctuation, leaves out <CodePill>39</CodePill> common English stop words (such as <CodePill>the</CodePill>, <CodePill>and</CodePill>, <CodePill>for</CodePill>, <CodePill>that</CodePill>, and <CodePill>with</CodePill>), and displays each term&apos;s count and percentage of total words.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Case buttons (<CodePill>AA</CodePill>, <CodePill>aa</CodePill>, <CodePill>Aa</CodePill>):</strong> Convert your entire draft to <strong className="text-slate-900 dark:text-zinc-100">UPPERCASE</strong>, <strong className="text-slate-900 dark:text-zinc-100">lowercase</strong>, or <strong className="text-slate-900 dark:text-zinc-100">Title Case</strong> in a single click.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Trim Spaces:</strong> Collapses repeated spaces or tabs into a single space, tightens three or more consecutive line breaks down to one blank line, and trims leading or trailing whitespace.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Sound &amp; Undo Clear:</strong> Toggle the speaker button (<CodePill>🔊</CodePill> / <CodePill>🔇</CodePill>) for subtle click feedback on formatting actions, and click <strong className="text-slate-900 dark:text-zinc-100">↶ Undo Clear</strong> if you accidentally empty the box.
    </>
  ),
]

const DOCS_COMPARISON_ROWS = [
  {
    feature: 'Where the count is',
    page: 'Always visible above the editor',
    word: 'Bottom-left status bar (Review > Word Count)',
    docs: 'Tools > Word count (optional live box)',
  },
  {
    feature: 'Keyboard shortcut',
    page: 'None needed (always live)',
    word: 'Ctrl+Shift+G (Cmd+Shift+G on Mac)',
    docs: 'Ctrl+Shift+C (Cmd+Shift+C on Mac)',
  },
  {
    feature: 'Extra numbers',
    page: 'Reading/speaking time, limit presets, Top Keywords',
    word: 'Pages, lines, characters with/without spaces',
    docs: 'Pages, characters with/without spaces',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'word-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Paste or type your draft:</strong> Drop any text into the editor box to count words, characters, and sentences immediately.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Pick a limit preset (optional):</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">No Limit</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Meta Desc (160)</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">X / Tweet (280)</strong>, or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Essay (500 words)</strong> to show a live progress bar above the box.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Read the live metrics:</strong> Check the four top cards (<strong className="text-slate-900 dark:text-zinc-100">Words</strong>, <strong className="text-slate-900 dark:text-zinc-100">Characters</strong>, <strong className="text-slate-900 dark:text-zinc-100">No Spaces</strong>, <strong className="text-slate-900 dark:text-zinc-100">Sentences</strong>) plus <strong className="text-slate-900 dark:text-zinc-100">Paragraphs</strong>, <strong className="text-slate-900 dark:text-zinc-100">Reading</strong>, <strong className="text-slate-900 dark:text-zinc-100">Speaking</strong>, and <strong className="text-slate-900 dark:text-zinc-100">Top Keywords</strong> below the editor.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tidy up formatting:</strong> Use <strong className="text-slate-900 dark:text-zinc-100">AA</strong> (uppercase), <strong className="text-slate-900 dark:text-zinc-100">aa</strong> (lowercase), <strong className="text-slate-900 dark:text-zinc-100">Aa</strong> (title case), or <strong className="text-slate-900 dark:text-zinc-100">Trim Spaces</strong> to clean messy spacing in one click.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Copy, export, or clear:</strong> Click <strong className="text-slate-900 dark:text-zinc-100">Copy Text</strong> to copy to your clipboard, <strong className="text-slate-900 dark:text-zinc-100">↓ Export .TXT</strong> to save <CodePill>text-&#123;words&#125;-words.txt</CodePill>, or <strong className="text-slate-900 dark:text-zinc-100">Clear</strong> (with a one-click <strong className="text-slate-900 dark:text-zinc-100">↶ Undo Clear</strong> banner if you clear by mistake).
    </>
  ),
]

export default function WordContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online word counter to check your exact word count, character count, sentence count, and estimated reading or speaking time right in your browser. Everything calculates locally with no sign-up, your draft stays saved in your browser while you edit, and the page works offline after your first visit.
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
            Paste or type your text to count words; the counts update as you type, or jump to{' '}
            <a
              href="#how-to-use-the-word-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: How to Use the Word Counter */}
      <SectionCard labelledBy="how-to-use-the-word-counter">
        <SectionHeader
          id="how-to-use-the-word-counter"
          title="How to Use the Word Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Checking a draft inside this word count checker takes five quick steps, whether you need a fast wordcounter for an article or a word calculator for social captions:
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

        <div className="pt-5 border-t border-[#E2E8F0] dark:border-zinc-800 space-y-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-slate-600 dark:text-zinc-300 flex items-center justify-center shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              What Each Number Means
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            Each metric on this word counter updates live so this words counter answers &ldquo;how many words is this&rdquo; without pressing a submit button:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Card
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    What it counts
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {CARD_MEANING_ROWS.map((row) => (
                  <tr
                    key={row.card}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                      {row.card}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.counts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      {/* Section 4: Character Counter: With and Without Spaces */}
      <SectionCard labelledBy="character-counter">
        <SectionHeader
          id="character-counter"
          title="Character Counter: With and Without Spaces"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Many publishing forms care more about character count than word total, so this page doubles as an online character counter showing both <strong className="text-slate-900 dark:text-zinc-100">Characters</strong> and <strong className="text-slate-900 dark:text-zinc-100">No Spaces</strong> side by side. <strong className="text-slate-900 dark:text-zinc-100">Characters</strong> measures the full string length (<CodePill>text.length</CodePill>), including spaces, tabs, punctuation, and line breaks, which is the exact figure used by search meta tags, SMS fields, and social platforms.
          </p>
          <p>
            <strong className="text-slate-900 dark:text-zinc-100">No Spaces</strong> strips all whitespace so editors, translators, and formatting checkers see pure visible characters without spacing bloat. If you searched for a characters counter, character count online tool, letter counter, or letter count display, note that punctuation marks and digits remain inside <strong className="text-slate-900 dark:text-zinc-100">No Spaces</strong>; this page does not count alphabet letters separately from numbers or punctuation.
          </p>
        </div>
      </SectionCard>

      {/* Section 5: Limit Presets: Meta Description, X Post and Essay */}
      <SectionCard labelledBy="limit-presets">
        <SectionHeader
          id="limit-presets"
          title="Limit Presets: Meta Description, X Post and Essay"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Selecting a preset activates a live progress bar right above the text box so you can use this text counter as a quick twitter character counter (to count characters for Twitter or X), a meta tag length check, or an essay word count guide:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Preset
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Limit
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Typical use
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {PRESET_ROWS.map((row) => (
                <tr
                  key={row.preset}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.preset}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-700 dark:text-zinc-300 sm:whitespace-nowrap font-medium">
                    {row.limit}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          While you type within a preset, the counter shows how many characters or words remain (<CodePill>X left</CodePill>), shifts the bar from blue to amber at <CodePill>85%</CodePill>, and turns red with <CodePill>+N over</CodePill> once you pass the cap. Going over a preset highlights the excess clearly without blocking input or cutting off your draft.
        </p>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Switching between <strong className="text-slate-900 dark:text-zinc-100">No Limit</strong>, <strong className="text-slate-900 dark:text-zinc-100">Meta Desc (160)</strong>, <strong className="text-slate-900 dark:text-zinc-100">X / Tweet (280)</strong>, and <strong className="text-slate-900 dark:text-zinc-100">Essay (500 words)</strong> never clears or edits your text, so you can test the same draft against multiple caps effortlessly. Writers often draft freely under <strong className="text-slate-900 dark:text-zinc-100">No Limit</strong> first, then click a preset afterward to trim extra words until the bar turns back from red to blue. Pairing a preset with <strong className="text-slate-900 dark:text-zinc-100">Trim Spaces</strong> catches hidden double spaces that silently eat into strict character budgets on search snippets and social feeds.
        </p>
      </SectionCard>

      {/* Section 6: Reading Time and Speaking Time */}
      <SectionCard labelledBy="reading-time">
        <SectionHeader
          id="reading-time"
          title="Reading Time and Speaking Time"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Knowing how many words sit in a draft is even more useful when translated into clock time for readers or live audiences. Underneath the editor, <strong className="text-slate-900 dark:text-zinc-100">Reading</strong> estimates silent reading time at <CodePill>225</CodePill> words per minute, and <strong className="text-slate-900 dark:text-zinc-100">Speaking</strong> estimates spoken delivery time at <CodePill>135</CodePill> words per minute.
          </p>
          <p>
            For example, a <CodePill>1,000</CodePill>-word article works out to about <CodePill>4.5</CodePill> minutes of reading time (<CodePill>4m 27s</CodePill> on the readout) and about <CodePill>7.5</CodePill> minutes of speaking time (<CodePill>7m 24s</CodePill> on the readout). Short drafts under one minute display in seconds (<CodePill>0s</CodePill> to <CodePill>59s</CodePill>), making it easy to pace podcast intros, classroom talks, and blog introductions before you publish or present.
          </p>
        </div>
      </SectionCard>

      {/* Section 7: Sentence and Paragraph Counter */}
      <SectionCard labelledBy="sentence-counter">
        <SectionHeader
          id="sentence-counter"
          title="Sentence and Paragraph Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Checking sentence count and paragraph rhythm helps break up dense walls of text before readers bounce. This built-in sentence counter (or sentences counter) splits your draft whenever it sees <CodePill>.</CodePill>, <CodePill>!</CodePill>, <CodePill>?</CodePill>, <CodePill>؟</CodePill>, or <CodePill>۔</CodePill>, and trims empty pieces so trailing punctuation never inflates the total.
          </p>
          <p>
            Because splitting happens strictly on those marks, abbreviations with periods like <CodePill>Dr.</CodePill>, <CodePill>U.S.</CodePill>, or <CodePill>e.g.</CodePill> can add an extra count when you count sentences. For paragraphs, the tool splits only on blank lines (two or more returns), so a single line break stays inside one paragraph while a blank line begins a new one. If you track daily writing targets across consecutive days, pair your drafts with our{' '}
            <Link
              to="/habit-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              daily habit tracker
            </Link>
            .
          </p>
          <p>
            Watching <strong className="text-slate-900 dark:text-zinc-100">Sentences</strong> alongside <strong className="text-slate-900 dark:text-zinc-100">Words</strong> makes it easy to spot overly long run-on sentences before publishing an article, email, or cover letter. If your paragraph count reads <CodePill>1</CodePill> after pasting an essay, check whether your source used single line breaks instead of blank lines between blocks, because inserting one empty line cleanly separates each paragraph. Checking both numbers together gives you a fast structural pass for readability without altering your tone or wording. You can then click <strong className="text-slate-900 dark:text-zinc-100">Copy Text</strong> or <strong className="text-slate-900 dark:text-zinc-100">↓ Export .TXT</strong> to save the cleaned draft straight to your computer.
          </p>
        </div>
      </SectionCard>

      {/* Section 8: Keyword Density and Case Tools */}
      <SectionCard labelledBy="keyword-density">
        <SectionHeader
          id="keyword-density"
          title="Keyword Density and Case Tools"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Below the action buttons, the <strong className="text-slate-900 dark:text-zinc-100">Top Keywords</strong> panel calculates quick keyword density for the top six words in your draft alongside one-click text cleanup tools:
        </p>

        <ul className="space-y-3">
          {KEYWORD_BULLETS.map((itemContent, idx) => (
            <li
              key={idx}
              className="w-full flex items-start gap-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-[1.65]"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2.5"
              />
              <span>{itemContent}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          For counting physical items, reps, or live events rather than typed text, head back to our{' '}
          <Link
            to="/"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online number counter
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 9: Word Counter vs Word and Google Docs */}
      <SectionCard labelledBy="word-counter-vs-docs">
        <SectionHeader
          id="word-counter-vs-docs"
          title="Word Counter vs Word and Google Docs"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Word counter pages let you check pasted text, emails, or pdf word count excerpts in one second without opening a heavy document suite or saving temporary files. Compare this browser page against Microsoft Word and Google Docs (including each app&apos;s built-in word count shortcut):
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  This page
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Microsoft Word
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Google Docs
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {DOCS_COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] text-slate-800 dark:text-zinc-200">
                    {row.page}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.word}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.docs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Use desktop editors when you need full document layout, footnotes, or tracked changes, and keep this browser page open whenever you want instant limits, case cleanup, and copy-paste counts.
        </p>
      </SectionCard>

      {/* Section 10: FAQs */}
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
          {WORD_FAQS.map((item, idx) => (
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

      {/* Section 11: More Counting Tools */}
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

