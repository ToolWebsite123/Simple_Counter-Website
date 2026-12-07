import { useLocalizedContent } from '../data/contentStore'
import {
  RichText,
  SectionCard,
  SectionHeader,
  Table,
  FaqList,
  MoreToolsSection,
  Icon,
  ICON_PATHS,
} from './article/ArticleParts'

// Translated article for /<lang>/stopwatch. Same structure, sections and ids as the English StopwatchContent.
export default function LocalizedStopwatchContent({ lang }) {
  const c = useLocalizedContent('stopwatchContent', lang)
  if (!c) return null

  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            <RichText text={c.intro} lang={lang} />
          </p>
        </div>
        <div className="px-5 sm:px-8 py-3.5 sm:py-4 bg-[#F8FAFC] dark:bg-zinc-900/60 border-t border-[#E2E8F0] dark:border-zinc-800 flex items-start sm:items-center gap-2.5">
          <span className="text-blue-600 dark:text-blue-400 shrink-0 mt-1 sm:mt-0" aria-hidden="true">
            <Icon path={ICON_PATHS.bolt} className="w-4 h-4" strokeWidth={2} />
          </span>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
            <RichText text={c.intent} lang={lang} />
          </p>
        </div>
      </div>

      {/* Section 3: How to Use + Keyboard Shortcuts */}
      <SectionCard labelledBy="how-to-use-the-online-stopwatch">
        <SectionHeader id="how-to-use-the-online-stopwatch" iconPath="clipboard" title={c.howTo.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.howTo.lead} lang={lang} />
        </p>

        <ol className="list-none space-y-3">
          {c.howTo.steps.map((step, idx) => (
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
                <RichText text={step} lang={lang} />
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
              <Icon path={ICON_PATHS.keyboard} className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              {c.shortcuts.heading}
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            <RichText text={c.shortcuts.lead} lang={lang} />
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    {c.shortcuts.colKey}
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    {c.shortcuts.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {c.shortcuts.rows.map((row) => (
                  <tr
                    key={row.key}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3 px-4 sm:px-5 sm:whitespace-nowrap">
                      <kbd className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800/90 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-xs font-medium text-slate-800 dark:text-zinc-200">
                        {row.key}
                      </kbd>
                    </td>
                    <td className="py-3 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      {/* Section 4: Lap Times */}
      <SectionCard labelledBy="lap-times">
        <SectionHeader id="lap-times" iconPath="flag" title={c.laps.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.laps.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 5: How to Read a Stopwatch */}
      <SectionCard labelledBy="how-to-read-a-stopwatch">
        <SectionHeader id="how-to-read-a-stopwatch" iconPath="clock" title={c.reading.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.reading.introParagraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-start border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  {c.reading.colDisplay}
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  {c.reading.colMeaning}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {c.reading.rows.map((row) => (
                <tr
                  key={row.display}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td dir="ltr" className="py-3.5 px-4 sm:px-5 font-mono font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap text-start">
                    {row.display}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.reading.outroParagraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 6: Export Lap Times to CSV */}
      <SectionCard labelledBy="export-csv">
        <SectionHeader id="export-csv" iconPath="download" title={c.exportCsv.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.exportCsv.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 7: Ways to Use a Stopwatch */}
      <SectionCard labelledBy="stopwatch-uses">
        <SectionHeader id="stopwatch-uses" iconPath="checkCircle" title={c.uses.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.uses.lead} lang={lang} />
        </p>
        <ul className="space-y-3">
          {c.uses.items.map((item, idx) => (
            <li
              key={idx}
              className="w-full flex items-start gap-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-[1.65]"
            >
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2.5" />
              <span>
                <RichText text={item} lang={lang} />
              </span>
            </li>
          ))}
        </ul>
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.uses.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 8: Online Stopwatch vs Countdown Timer */}
      <SectionCard labelledBy="stopwatch-vs-timer">
        <SectionHeader id="stopwatch-vs-timer" iconPath="scale" title={c.vsTimer.title} />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsTimer.lead} lang={lang} />
        </p>
        <Table
          head={[c.vsTimer.colFeature, c.vsTimer.colStopwatch, c.vsTimer.colCountdown]}
          highlightCol={1}
          nowrapFirst
          rows={c.vsTimer.rows.map((r) => [r.feature, r.stopwatch, r.countdown])}
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsTimer.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" iconPath="question" title={c.faqTitle} />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="stopwatch" />
    </article>
  )
}

