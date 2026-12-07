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

export default function LocalizedHabitContent({ lang }) {
  const c = useLocalizedContent('habitContent', lang)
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

      {/* Section 3: What Is a Habit Tracker? */}
      <SectionCard labelledBy="what-is-a-habit-tracker">
        <SectionHeader id="what-is-a-habit-tracker" title={c.whatIs.title} iconPath="calendar" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whatIs.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Habit Tracker */}
      <SectionCard labelledBy="how-to-use-the-habit-tracker">
        <SectionHeader id="how-to-use-the-habit-tracker" title={c.howTo.title} iconPath="clipboard" />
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
              <Icon path={ICON_PATHS.columns} className="w-4 h-4" strokeWidth={1.9} />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              {c.howTo.screenTitle}
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            <RichText text={c.howTo.screenLead} lang={lang} />
          </p>

          <Table
            head={[c.howTo.colItem, c.howTo.colMeaning]}
            rows={c.howTo.screenRows.map((r) => [r.item, r.meaning])}
            nowrapFirst
          />
        </div>
      </SectionCard>

      {/* Section 5: How Streaks Work */}
      <SectionCard labelledBy="how-streaks-work">
        <SectionHeader id="how-streaks-work" title={c.streaks.title} iconPath="flame" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.streaks.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 6: Habits to Track and Daily Goal Ideas */}
      <SectionCard labelledBy="habits-to-track">
        <SectionHeader id="habits-to-track" title={c.ideas.title} iconPath="checkCircle" />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.ideas.lead} lang={lang} />
        </p>

        <Table
          head={[c.ideas.colHabit, c.ideas.colGoal]}
          rows={c.ideas.rows.map((r) => [r.habit, r.goal])}
          nowrapFirst
        />

        {c.ideas.closingParagraphs.map((p, i) => (
          <p key={i} className="text-sm sm:text-[15px] leading-[1.75]">
            <RichText text={p} lang={lang} />
          </p>
        ))}
      </SectionCard>

      {/* Section 7: Daily, Weekly or Monthly Tracking */}
      <SectionCard labelledBy="daily-weekly-monthly">
        <SectionHeader id="daily-weekly-monthly" title={c.cadence.title} iconPath="clock" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.cadence.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 8: Online Tool vs Apps and Printables */}
      <SectionCard labelledBy="apps-vs-printables">
        <SectionHeader id="apps-vs-printables" title={c.comparison.title} iconPath="scale" />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.comparison.lead} lang={lang} />
        </p>

        <Table
          head={[
            c.comparison.colFeature,
            c.comparison.colPage,
            c.comparison.colApps,
            c.comparison.colPaper,
            c.comparison.colNotion,
          ]}
          rows={c.comparison.rows.map((r) => [r.feature, r.page, r.apps, r.paper, r.notion])}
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
      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="habit-counter" />
    </article>
  )
}

