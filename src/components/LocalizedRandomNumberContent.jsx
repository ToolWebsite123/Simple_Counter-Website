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

// Translated article for /<lang>/random-number. Same structure, sections and ids as the English RandomNumberContent.
export default function LocalizedRandomNumberContent({ lang }) {
  const c = useLocalizedContent('randomContent', lang)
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

      {/* Section 3: How to Use + Options at a Glance */}
      <SectionCard labelledBy="how-to-use-the-random-number-generator">
        <SectionHeader id="how-to-use-the-random-number-generator" iconPath="clipboard" title={c.howTo.title} />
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
              <Icon path={ICON_PATHS.sliders} className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              {c.options.heading}
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            <RichText text={c.options.lead} lang={lang} />
          </p>

          <Table
            head={[c.options.colOption, c.options.colWhat]}
            nowrapFirst
            rows={c.options.rows.map((r) => [r.option, r.what])}
          />
        </div>
      </SectionCard>

      {/* Section 4: Pick a Number: Quick Presets */}
      <SectionCard labelledBy="pick-a-number">
        <SectionHeader id="pick-a-number" iconPath="list" title={c.presets.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.presets.lead} lang={lang} />
        </p>

        <Table
          head={[c.presets.colPreset, c.presets.colRange, c.presets.colGoodFor]}
          nowrapFirst
          rows={c.presets.rows.map((r) => [r.preset, r.range, r.goodFor])}
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.presets.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 5: Generate Several Numbers with No Repeats */}
      <SectionCard labelledBy="no-repeats">
        <SectionHeader id="no-repeats" iconPath="checkCircle" title={c.noRepeats.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.noRepeats.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 6: Uses: Giveaways, Classrooms and Games */}
      <SectionCard labelledBy="uses">
        <SectionHeader id="uses" iconPath="gift" title={c.uses.title} />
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

      {/* Section 7: How Does a Random Number Generator Work? */}
      <SectionCard labelledBy="how-it-works">
        <SectionHeader id="how-it-works" iconPath="cog" title={c.howItWorks.title} />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.howItWorks.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 8: vs Dice and Drawing Names */}
      <SectionCard labelledBy="vs-dice">
        <SectionHeader id="vs-dice" iconPath="scale" title={c.vsDice.title} />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsDice.lead} lang={lang} />
        </p>
        <Table
          head={[c.vsDice.colFeature, c.vsDice.colTool, c.vsDice.colDice, c.vsDice.colHat]}
          highlightCol={1}
          nowrapFirst
          rows={c.vsDice.rows.map((r) => [r.feature, r.tool, r.dice, r.hat])}
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsDice.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" iconPath="question" title={c.faqTitle} />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="random-number" />
    </article>
  )
}

