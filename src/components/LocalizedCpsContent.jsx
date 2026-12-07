import { useLocalizedContent } from '../data/contentStore'
import {
  RichText,
  SectionCard,
  SectionHeader,
  StackedFeatureBox,
  Table,
  FaqList,
  MoreToolsSection,
  Icon,
  ICON_PATHS,
} from './article/ArticleParts'

const TECHNIQUE_ICONS = ['hand', 'bolt', 'switchHorizontal', 'trendingUp']

// Translated article for /<lang>/cps-test. Same structure, sections and ids as the English CpsContent.
export default function LocalizedCpsContent({ lang }) {
  const c = useLocalizedContent('cpsContent', lang)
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

      {/* Section 3: What Is a CPS Test? */}
      <SectionCard labelledBy="what-is-a-cps-test">
        <SectionHeader id="what-is-a-cps-test" iconPath="bolt" title={c.whatIs.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whatIs.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 4: How to Take + Test Lengths Table */}
      <SectionCard labelledBy="how-to-take-the-cps-test">
        <SectionHeader id="how-to-take-the-cps-test" iconPath="clipboard" title={c.howTo.title} />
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
              <Icon path={ICON_PATHS.clock} className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              {c.lengths.heading}
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            <RichText text={c.lengths.lead} lang={lang} />
          </p>

          <Table
            head={[c.lengths.colLength, c.lengths.colMeasures, c.lengths.colBestFor]}
            nowrapFirst
            rows={c.lengths.rows.map((r) => [r.length, r.measures, r.bestFor])}
          />
        </div>
      </SectionCard>

      {/* Section 5: What Is a Good CPS Score? */}
      <SectionCard labelledBy="good-cps-score">
        <SectionHeader id="good-cps-score" iconPath="chart" title={c.goodScore.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.goodScore.introParagraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>

        <Table
          head={[c.goodScore.colCps, c.goodScore.colRating]}
          highlightCol={0}
          nowrapFirst
          rows={c.goodScore.rows.map((r) => [r.cps, r.rating])}
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.goodScore.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 6: Clicking Techniques */}
      <SectionCard labelledBy="clicking-techniques">
        <SectionHeader id="clicking-techniques" iconPath="cursor" title={c.techniques.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.techniques.lead} lang={lang} />
        </p>

        <div className="space-y-4 pt-1">
          {c.techniques.items.map((item, i) => (
            <StackedFeatureBox key={item.title} iconPath={TECHNIQUE_ICONS[i] || 'bolt'} title={item.title}>
              <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
                <RichText text={item.body} lang={lang} />
              </p>
            </StackedFeatureBox>
          ))}
        </div>
      </SectionCard>

      {/* Section 7: How to Improve */}
      <SectionCard labelledBy="improve-cps">
        <SectionHeader id="improve-cps" iconPath="trendingUp" title={c.improve.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.improve.lead} lang={lang} />
        </p>

        <ul className="space-y-3">
          {c.improve.items.map((item, idx) => (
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
          <RichText text={c.improve.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 8: Mouse Click Tests: Right Click and Double Click */}
      <SectionCard labelledBy="mouse-click-tests">
        <SectionHeader id="mouse-click-tests" iconPath="monitor" title={c.mouseTests.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.mouseTests.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 9: CPS Test vs Click Counter */}
      <SectionCard labelledBy="cps-test-vs-click-counter">
        <SectionHeader id="cps-test-vs-click-counter" iconPath="scale" title={c.vsClickCounter.title} />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsClickCounter.body} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 10: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" iconPath="question" title={c.faqTitle} />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="cps-test" />
    </article>
  )
}

