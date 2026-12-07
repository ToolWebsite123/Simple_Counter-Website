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

export default function LocalizedAutoContent({ lang }) {
  const c = useLocalizedContent('autoContent', lang)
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

      {/* Section 3: What Is an Automatic Counter? */}
      <SectionCard labelledBy="what-is-an-automatic-counter">
        <SectionHeader id="what-is-an-automatic-counter" title={c.whatIs.title} iconPath="clock" />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          {c.whatIs.paragraphs.map((p, i) => (
            <p key={i}>
              <RichText text={p} lang={lang} />
            </p>
          ))}
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Auto Counter */}
      <SectionCard labelledBy="how-to-use-the-auto-counter">
        <SectionHeader id="how-to-use-the-auto-counter" title={c.howTo.title} iconPath="clipboard" />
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
              <Icon path={ICON_PATHS.keyboard} className="w-4 h-4" strokeWidth={1.9} />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              {c.howTo.shortcutsTitle}
            </h3>
          </div>

          <Table
            head={[c.howTo.colKey, c.howTo.colAction]}
            rows={c.howTo.shortcuts.map((r) => [
              <kbd
                key={r.keys}
                className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800/90 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-xs font-medium text-slate-800 dark:text-zinc-200"
              >
                {r.keys}
              </kbd>,
              r.action,
            ])}
            nowrapFirst
          />

          <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
            <RichText text={c.howTo.shortcutsNote} lang={lang} />
          </p>
        </div>
      </SectionCard>

      {/* Section 5: Speed, Step and Target Settings */}
      <SectionCard labelledBy="settings">
        <SectionHeader id="settings" title={c.settings.title} iconPath="sliders" />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.settings.lead} lang={lang} />
        </p>

        <Table
          head={[c.settings.colSetting, c.settings.colOptions, c.settings.colExample]}
          rows={c.settings.rows.map((r) => [r.setting, r.options, r.example])}
          nowrapFirst
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.settings.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 6: Count Up or Count Down Automatically */}
      <SectionCard labelledBy="count-up-or-down">
        <SectionHeader id="count-up-or-down" title={c.upDown.title} iconPath="switchVertical" />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.upDown.body} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 7: What Can You Use an Automatic Counter For? */}
      <SectionCard labelledBy="uses">
        <SectionHeader id="uses" title={c.uses.title} iconPath="checklist" />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.uses.lead} lang={lang} />
        </p>

        <ul className="space-y-3">
          {c.uses.items.map((item, idx) => (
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

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.uses.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 8: Automatic vs Manual Counting */}
      <SectionCard labelledBy="auto-vs-manual">
        <SectionHeader id="auto-vs-manual" title={c.vsManual.title} iconPath="scale" />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          <RichText text={c.vsManual.lead} lang={lang} />
        </p>

        <Table
          head={[c.vsManual.colFeature, c.vsManual.colAuto, c.vsManual.colManual]}
          rows={c.vsManual.rows.map((r) => [r.feature, r.auto, r.manual])}
          highlightCol={1}
          nowrapFirst
        />

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          <RichText text={c.vsManual.closing} lang={lang} />
        </p>
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader id="faq" title={c.faqTitle} iconPath="question" />
        <FaqList faqs={c.faqs} lang={lang} />
      </SectionCard>

      {/* Section 10: More Counting Tools */}
      <MoreToolsSection lang={lang} title={c.moreToolsTitle} currentToolId="auto-counter" />
    </article>
  )
}

