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

export default function LocalizedRepContent({ lang }) {
  const c = useLocalizedContent('repContent', lang)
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

      {/* Section 3: How to Use This Reps Counter */}
      <SectionCard labelledBy="how-to-use-the-rep-counter">
        <SectionHeader id="how-to-use-the-rep-counter" title={c.howTo.title} iconPath="clipboard" />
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
              <Icon path={ICON_PATHS.sliders} className="w-4 h-4" strokeWidth={1.9} />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              {c.howTo.settingsTitle}
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            <RichText text={c.howTo.settingsLead} lang={lang} />
          </p>

          <Table
            head={[c.howTo.colSetting, c.howTo.colDefault, c.howTo.colWhat]}
            rows={c.howTo.settingsRows.map((r) => [r.setting, r.defaultVal, r.what])}
            nowrapFirst
          />

          <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
            <RichText text={c.howTo.shortcutsNote} lang={lang} />
          </p>
        </div>
      </SectionCard>

      {/* Section 4: Why Count Reps? */}
      <SectionCard labelledBy="why-count-reps">
        <SectionHeader id="why-count-reps" title={c.whyCount.title} iconPath="trendingUp" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whyCount.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 5: How Does Rep Counting Affect Muscle Growth? */}
      <SectionCard labelledBy="rep-count-muscle-growth">
        <SectionHeader id="rep-count-muscle-growth" title={c.muscleGrowth.title} iconPath="chart" />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.muscleGrowth.lead} lang={lang} />
        </p>

        <Table
          head={[c.muscleGrowth.colGoal, c.muscleGrowth.colReps, c.muscleGrowth.colRest]}
          rows={c.muscleGrowth.rows.map((r) => [r.goal, r.reps, r.rest])}
          nowrapFirst
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.muscleGrowth.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 6: What Counts as a Rep? */}
      <SectionCard labelledBy="what-counts-as-a-rep">
        <SectionHeader id="what-counts-as-a-rep" title={c.whatCounts.title} iconPath="checkCircle" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whatCounts.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 7: How to Count Reps for Russian Twists */}
      <SectionCard labelledBy="russian-twist-reps">
        <SectionHeader id="russian-twist-reps" title={c.russianTwists.title} iconPath="switchHorizontal" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.russianTwists.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 8: Free Web Tool or Rep Counter App? */}
      <SectionCard labelledBy="rep-counter-app">
        <SectionHeader id="rep-counter-app" title={c.vsApps.title} iconPath="phone" />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsApps.lead} lang={lang} />
        </p>

        <Table
          head={[c.vsApps.colFeature, c.vsApps.colWeb, c.vsApps.colCamera, c.vsApps.colLog]}
          rows={c.vsApps.rows.map((r) => [r.feature, r.web, r.camera, r.log])}
          highlightCol={1}
          nowrapFirst
        />
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" title={c.faqTitle} iconPath="question" />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      {/* Section 10: More Counting Tools */}
      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="rep-counter" />
    </article>
  )
}
