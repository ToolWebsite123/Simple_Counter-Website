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

export default function LocalizedMultiContent({ lang }) {
  const c = useLocalizedContent('multiContent', lang)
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

      {/* Section 3: What Is a Multiple Tally Counter? */}
      <SectionCard labelledBy="what-is-a-multiple-tally-counter">
        <SectionHeader id="what-is-a-multiple-tally-counter" title={c.whatIs.title} iconPath="grid" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whatIs.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Multi Counter */}
      <SectionCard labelledBy="how-to-use-the-multi-counter">
        <SectionHeader id="how-to-use-the-multi-counter" title={c.howTo.title} iconPath="clipboard" />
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
      </SectionCard>

      {/* Section 5: Grid Counter Features */}
      <SectionCard labelledBy="features">
        <SectionHeader id="features" title={c.features.title} iconPath="sliders" />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.features.lead} lang={lang} />
        </p>

        <Table
          head={[c.features.colFeature, c.features.colDoes]}
          rows={c.features.rows.map((r) => [r.feature, r.does])}
          nowrapFirst
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.features.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 6: Dual, Triple or 12 Counters: Examples */}
      <SectionCard labelledBy="examples">
        <SectionHeader id="examples" title={c.examples.title} iconPath="checklist" />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.examples.lead} lang={lang} />
        </p>

        <Table
          head={[c.examples.colSetup, c.examples.colExample, c.examples.colCounters]}
          rows={c.examples.rows.map((r) => [r.setup, r.example, r.counters])}
          highlightCol={2}
          nowrapFirst
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.examples.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 7: One Counter Grid vs Separate Tally Counters */}
      <SectionCard labelledBy="vs-separate-counters">
        <SectionHeader id="vs-separate-counters" title={c.vsSeparate.title} iconPath="scale" />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsSeparate.lead} lang={lang} />
        </p>

        <Table
          head={[c.vsSeparate.colFeature, c.vsSeparate.colGrid, c.vsSeparate.colTabs]}
          rows={c.vsSeparate.rows.map((r) => [r.feature, r.grid, r.tabs])}
          highlightCol={1}
          nowrapFirst
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsSeparate.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 8: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" title={c.faqTitle} iconPath="question" />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      {/* Section 9: More Counting Tools */}
      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="multi-counter" />
    </article>
  )
}

