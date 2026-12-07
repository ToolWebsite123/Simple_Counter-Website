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

// Translated article for /<lang>/score-counter. Same structure, sections and ids as the English ScoreContent.
export default function LocalizedScoreContent({ lang }) {
  const c = useLocalizedContent('scoreContent', lang)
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

      {/* Section 3: What Is a Point Counter? */}
      <SectionCard labelledBy="what-is-a-score-counter">
        <SectionHeader id="what-is-a-score-counter" iconPath="chart" title={c.whatIs.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whatIs.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 4: How to Use */}
      <SectionCard labelledBy="how-to-use-the-score-counter">
        <SectionHeader id="how-to-use-the-score-counter" iconPath="clipboard" title={c.howTo.title} />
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

      {/* Section 5: Online Scoreboard Features */}
      <SectionCard labelledBy="online-scoreboard-features">
        <SectionHeader id="online-scoreboard-features" iconPath="grid" title={c.features.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.features.lead} lang={lang} />
        </p>

        <Table
          head={[c.features.colFeature, c.features.colDoes]}
          nowrapFirst
          rows={c.features.rows.map((r) => [r.feature, r.does])}
        />
      </SectionCard>

      {/* Section 6: Point Presets for Each Sport */}
      <SectionCard labelledBy="point-presets">
        <SectionHeader id="point-presets" iconPath="sliders" title={c.presets.title} />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.presets.lead} lang={lang} />
        </p>

        <Table
          head={[c.presets.colPreset, c.presets.colButtons, c.presets.colGoodFor]}
          highlightCol={1}
          nowrapFirst
          rows={c.presets.rows.map((r) => [r.preset, r.buttons, r.goodFor])}
        />

        {c.presets.closingParagraphs.map((p, i) => (
          <p key={i} className="text-sm sm:text-[15px] leading-[1.75]">
            <RichText text={p} lang={lang} />
          </p>
        ))}
      </SectionCard>

      {/* Section 7: Board Games and Quizzes */}
      <SectionCard labelledBy="score-tally">
        <SectionHeader id="score-tally" iconPath="checklist" title={c.boardGames.title} />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.boardGames.lead} lang={lang} />
        </p>

        <ul className="space-y-3">
          {c.boardGames.items.map((item, idx) => (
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

        {c.boardGames.closingParagraphs.map((p, i) => (
          <p key={i} className="text-sm sm:text-[15px] leading-[1.75]">
            <RichText text={p} lang={lang} />
          </p>
        ))}
      </SectionCard>

      {/* Section 8: Online Scoreboard vs Paper Scoresheet */}
      <SectionCard labelledBy="vs-paper-scoresheet">
        <SectionHeader id="vs-paper-scoresheet" iconPath="scale" title={c.vsPaper.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.vsPaper.lead} lang={lang} />
        </p>

        <Table
          head={[c.vsPaper.colFeature, c.vsPaper.colOnline, c.vsPaper.colPaper]}
          highlightCol={1}
          nowrapFirst
          rows={c.vsPaper.rows.map((r) => [r.feature, r.online, r.paper])}
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsPaper.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" iconPath="question" title={c.faqTitle} />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="score-counter" />
    </article>
  )
}

