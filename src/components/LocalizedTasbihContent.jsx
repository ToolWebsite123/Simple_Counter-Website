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

const BOX_ICONS = ['book', 'checkCircle', 'chart', 'translate', 'sound']

function Paragraphs({ items, lang, className = '' }) {
  return (
    <div className={`space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400 ${className}`}>
      {items.map((p, i) => (
        <p key={i}>
          <RichText text={p} lang={lang} />
        </p>
      ))}
    </div>
  )
}

// Translated article for /<lang>/tasbih-counter. Same structure, sections and ids as the English TasbihContent.
export default function LocalizedTasbihContent({ lang }) {
  const c = useLocalizedContent('tasbihContent', lang)
  if (!c) return null

  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & intent block */}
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

      {/* What is */}
      <SectionCard labelledBy="what-is-a-digital-tasbih-counter">
        <SectionHeader id="what-is-a-digital-tasbih-counter" iconPath="clock" title={c.whatIs.title} />
        <Paragraphs items={c.whatIs.paragraphs} lang={lang} className="space-y-3.5 leading-[1.75]" />
      </SectionCard>

      {/* How to use */}
      <SectionCard labelledBy="how-to-use-the-tasbih-counter">
        <SectionHeader id="how-to-use-the-tasbih-counter" iconPath="clipboard" title={c.howTo.title} />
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

      {/* Features */}
      <SectionCard labelledBy="tasbeeh-counter-features">
        <SectionHeader id="tasbeeh-counter-features" iconPath="grid" title={c.features.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.features.lead} lang={lang} />
        </p>
        <div className="space-y-4 pt-1">
          {c.features.boxes.map((box, idx) => (
            <StackedFeatureBox key={box.title} iconPath={BOX_ICONS[idx]} title={box.title}>
              {box.paragraphs && <Paragraphs items={box.paragraphs} lang={lang} />}
              {box.bullets && (
                <ul className="list-disc list-outside ps-5 marker:text-blue-500 dark:marker:text-blue-400 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
                  {box.bullets.map((b, i) => (
                    <li key={i}>
                      <RichText text={b} lang={lang} />
                    </li>
                  ))}
                </ul>
              )}
            </StackedFeatureBox>
          ))}
        </div>
      </SectionCard>

      {/* After salah */}
      <SectionCard labelledBy="tasbih-after-salah">
        <SectionHeader id="tasbih-after-salah" iconPath="book" title={c.salah.title} />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.salah.lead} lang={lang} />
        </p>
        <Table
          head={[c.salah.colDhikr, c.salah.colMeaning, c.salah.colCount]}
          highlightCol={2}
          rows={c.salah.rows.map((row) => [
            <div key="d">
              <div>{row.dhikr}</div>
              <div className="font-arabic text-base text-emerald-800 dark:text-emerald-300 mt-0.5" dir="rtl" lang="ar">
                {row.arabic}
              </div>
            </div>,
            row.meaning,
            <span key="n" className="font-semibold text-slate-900 dark:text-zinc-100 tabular-nums">
              {row.count}
            </span>,
          ])}
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.salah.note} lang={lang} />
        </p>
      </SectionCard>

      {/* Digital vs beads */}
      <SectionCard labelledBy="digital-vs-prayer-beads">
        <SectionHeader id="digital-vs-prayer-beads" iconPath="scale" title={c.comparison.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.comparison.lead} lang={lang} />
        </p>
        <Table
          head={[c.comparison.colFeature, c.comparison.colDigital, c.comparison.colBeads]}
          highlightCol={1}
          nowrapFirst
          rows={c.comparison.rows.map((r) => [r.feature, r.digital, r.beads])}
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.comparison.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* When to use */}
      <SectionCard labelledBy="when-to-use-a-dhikr-counter">
        <SectionHeader id="when-to-use-a-dhikr-counter" iconPath="checklist" title={c.whenToUse.title} />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.whenToUse.lead} lang={lang} />
        </p>
        <ul className="space-y-3">
          {c.whenToUse.items.map((item) => (
            <li
              key={item.title}
              className="w-full flex items-start gap-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-[1.65]"
            >
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2.5" />
              <span>
                <strong className="text-slate-900 dark:text-zinc-100">{item.title}</strong>{' '}
                <RichText text={item.body} lang={lang} />
              </span>
            </li>
          ))}
        </ul>
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.whenToUse.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* FAQ */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" iconPath="question" title={c.faqTitle} />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="tasbih-counter" />
    </article>
  )
}

