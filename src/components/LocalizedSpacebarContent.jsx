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

export default function LocalizedSpacebarContent({ lang }) {
  const c = useLocalizedContent('spacebarContent', lang)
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
          <Icon path={ICON_PATHS.bolt} className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-1 sm:mt-0" strokeWidth={2} />
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
            <RichText text={c.intent} lang={lang} />
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Space Bar Counter? */}
      <SectionCard labelledBy="what-is-a-spacebar-counter">
        <SectionHeader id="what-is-a-spacebar-counter" title={c.whatIs.title} iconPath="keyboard" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whatIs.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Spacebar Counter */}
      <SectionCard labelledBy="how-to-use-the-spacebar-counter">
        <SectionHeader id="how-to-use-the-spacebar-counter" title={c.howTo.title} iconPath="clipboard" />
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
              <Icon path={ICON_PATHS.clock} className="w-4 h-4" strokeWidth={1.9} />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              {c.howTo.modesTitle}
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            <RichText text={c.howTo.modesLead} lang={lang} />
          </p>

          <Table
            head={[c.howTo.colMode, c.howTo.colShows, c.howTo.colBestFor]}
            rows={c.howTo.modeRows.map((r) => [r.mode, r.shows, r.bestFor])}
            nowrapFirst
          />
        </div>
      </SectionCard>

      {/* Section 5: Space Bar Clicker Test and Speed Test */}
      <SectionCard labelledBy="spacebar-speed-test">
        <SectionHeader id="spacebar-speed-test" title={c.speedTest.title} iconPath="bolt" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.speedTest.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 6: How to Hit the Spacebar Faster */}
      <SectionCard labelledBy="hit-spacebar-faster">
        <SectionHeader id="hit-spacebar-faster" title={c.fasterTips.title} iconPath="checkCircle" />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.fasterTips.lead} lang={lang} />
        </p>

        <ul className="space-y-3">
          {c.fasterTips.items.map((item, idx) => (
            <li
              key={idx}
              className="w-full flex items-start gap-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-[1.65]"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2.5"
              />
              <span>
                <RichText text={item} lang={lang} />
              </span>
            </li>
          ))}
        </ul>

        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.fasterTips.closingParagraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 7: Keyboard Counter: Testing Your Space Bar */}
      <SectionCard labelledBy="keyboard-counter">
        <SectionHeader id="keyboard-counter" title={c.keyboardCheck.title} iconPath="cog" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.keyboardCheck.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 8: Spacebar Test vs CPS Test */}
      <SectionCard labelledBy="spacebar-vs-cps-test">
        <SectionHeader id="spacebar-vs-cps-test" title={c.vsCps.title} iconPath="scale" />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsCps.lead} lang={lang} />
        </p>

        <Table
          head={[c.vsCps.colFeature, c.vsCps.colSpacebar, c.vsCps.colCps]}
          rows={c.vsCps.rows.map((r) => [r.feature, r.spacebar, r.cps])}
          highlightCol={1}
          nowrapFirst
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsCps.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" title={c.faqTitle} iconPath="question" />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      {/* Section 10: More Counting Tools */}
      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="spacebar-counter" />
    </article>
  )
}

