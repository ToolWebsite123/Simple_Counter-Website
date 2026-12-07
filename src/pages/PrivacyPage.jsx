import { Link } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'

export default function PrivacyPage() {
  const route = ROUTE_BY_ID.privacy
  return (
    <ToolPageLayout route={route}>
      <div className="max-w-3xl space-y-6 text-slate-600 dark:text-zinc-400 mt-4">
        <section className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-6 sm:p-8 space-y-4">
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">Last updated: December 7, 2026</p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">1. Summary</h2>
          <p className="leading-relaxed">
            Number-Counter.com does not require an account, does not show ads, does not run analytics scripts, and does not set cookies today. Your counts, timers, drafts, and tool settings stay in your browser on your own device.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">2. Data Saved on Your Device</h2>
          <p className="leading-relaxed">
            Our tools save your data locally in your browser&apos;s{' '}
            <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 text-blue-700 dark:text-blue-400 text-xs">localStorage</code>{' '}
            so your work is still there when you refresh or return later. That data never gets uploaded to our servers.
          </p>
          <ul className="space-y-2 list-disc list-inside leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Number Counter and Tally Counter:</strong> counter names, current totals, step and limit settings, colors, and activity history.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Tasbih, Click, Multi, Auto, People, Score, Rep, and Habit Counters:</strong> counts, dhikr totals and custom dhikr, grid layouts, occupancy limits, team scores, workout logs, habit streaks, and sound preferences.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Speed tests, timers, and utilities:</strong> CPS Test and Spacebar Counter best scores, Countdown Timer duration, Stopwatch elapsed time and laps, Word Counter text drafts, Random Number Generator recent rolls and range settings, and your light or dark theme choice.
            </li>
          </ul>
          <p className="leading-relaxed">
            Number-Counter.com also registers a browser service worker that caches the site&apos;s pages, scripts, styles, and icons on your device. This offline cache lets the tools load without an internet connection and work as an installable Progressive Web App (PWA).
          </p>
          <p className="leading-relaxed">
            You can delete your saved data anytime. Use the Reset, Clear, or Clear History buttons inside each tool to remove specific records, or clear site data and cached files in your browser settings to wipe everything stored by this site.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">3. Share Links</h2>
          <p className="leading-relaxed">
            When you create a Share Link on Number Counter or Tally Counter (or configure an embed widget), your counter&apos;s name, current number, step, limits, and colors are placed directly inside the URL query string. Nothing is stored in a database on our side.
          </p>
          <p className="leading-relaxed">
            Anyone who receives that link can see the values inside the URL. Because web addresses can appear in browser history, bookmarks, messaging apps, and normal web server logs, do not include private or sensitive details in a counter name before sharing a link.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">4. Voice Counting and Screen Wake Lock</h2>
          <p className="leading-relaxed">
            Voice Counting and Screen Wake Lock are turned off by default and only run when you click their toggle buttons. Number-Counter.com does not record, receive, or store audio from your microphone.
          </p>
          <p className="leading-relaxed">
            Voice Counting uses your browser&apos;s built-in Web Speech API. In some browsers, such as Google Chrome, speech audio is sent to the browser maker&apos;s servers for recognition, so please check your browser&apos;s privacy policy before turning Voice Counting on. Screen Wake Lock only tells your browser to keep the screen awake while you count and does not collect personal information.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">5. Server Logs and Hosting</h2>
          <p className="leading-relaxed">
            Like most websites, the web server hosting Number-Counter.com may keep standard access logs when you visit a page. These logs usually include your IP address, browser type, requested page URL, referring address, and the date and time of the request.
          </p>
          <p className="leading-relaxed">
            Our hosting provider uses these server logs to protect the site from abuse, diagnose technical errors, and keep the service running reliably.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">6. Fonts</h2>
          <p className="leading-relaxed">
            The Inter and Noto Naskh Arabic fonts used on this site are served directly from Number-Counter.com. Your browser does not contact Google Fonts or any other third-party font service when you visit our pages.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">7. Emails You Send Us</h2>
          <p className="leading-relaxed">
            Our Contact form opens a draft in your own email app and does not send anything to our server. If you choose to email us at{' '}
            <a href="mailto:contact@number-counter.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              contact@number-counter.com
            </a>
            , we use your email address and message only to reply to you. We do not sell, rent, or share your email with third parties.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">8. Analytics and Ads</h2>
          <p className="leading-relaxed">
            Number-Counter.com does not run analytics or display advertising today, and we do not set tracking cookies. If we add analytics or ads later, we will update this page before they go live and clearly explain any cookies used and the choices you have.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">9. Children</h2>
          <p className="leading-relaxed">
            Number-Counter.com is a general-purpose tool site and is not directed to children under 13. Under the US Children&apos;s Online Privacy Protection Act (COPPA), we do not knowingly collect personal information from children under 13. If you believe a child has emailed us personal information, please contact us so we can delete it.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">10. Your Choices and US State Privacy Rights</h2>
          <p className="leading-relaxed">
            We do not sell or share personal information as defined under US state privacy laws, including the California Consumer Privacy Act (CCPA/CPRA) and similar state laws. Most data created on this site lives only in your own browser, where you can view, export, or delete it at any time.
          </p>
          <p className="leading-relaxed">
            If you have emailed us and would like to request access to or deletion of your correspondence, or submit any other privacy request, email{' '}
            <a href="mailto:contact@number-counter.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              contact@number-counter.com
            </a>
            .
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">11. Visitors in the EU, UK, Brazil, and Other Regions</h2>
          <p className="leading-relaxed">
            If you are in the European Union, the United Kingdom, Brazil, or another region with a comprehensive privacy law (such as the GDPR, UK GDPR, or LGPD), the operator of Number-Counter.com is the controller of the limited personal data described in this policy.
          </p>
          <ul className="space-y-2 list-disc list-inside leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Server logs:</strong> processed on the basis of our legitimate interest in keeping the site secure and working, and kept only as long as our hosting provider needs them for that purpose.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Emails you send us:</strong> processed to answer your message (your request, or our legitimate interest in replying), and deleted when they are no longer needed.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Data in your browser:</strong> stays on your device and is never sent to us, so we cannot see, access, or delete it for you. You control it fully through the tools and your browser settings.
            </li>
          </ul>
          <p className="leading-relaxed">
            Our hosting provider may process server logs outside your country, including in the United States, under its own safeguards for international transfers. You have the right to request access to, correction of, deletion of, or a copy of personal data we hold about you, to object to or restrict its processing, and to lodge a complaint with your local data protection authority. To make a request, email us using the address in the Contact section below. We do not use your data for automated decision-making or profiling.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">12. Do Not Track</h2>
          <p className="leading-relaxed">
            Some browsers send a Do Not Track (DNT) header to websites you visit. Because Number-Counter.com does not track visitors or run third-party tracking scripts, nothing changes on the site whether or not a DNT signal is sent.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">13. Changes to This Policy</h2>
          <p className="leading-relaxed">
            We may update this Privacy Policy from time to time if our tools or practices change. When we make changes, we will publish the updated version here and update the &quot;Last updated&quot; date at the top of this page.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">14. Contact</h2>
          <p className="leading-relaxed">
            If you have questions about this Privacy Policy, email us at{' '}
            <a href="mailto:contact@number-counter.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              contact@number-counter.com
            </a>{' '}
            or visit our{' '}
            <Link to="/contact" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </ToolPageLayout>
  )
}
