export const STOPWATCH_FAQS = [
  {
    question: 'How accurate is this stopwatch?',
    answer:
      "The tool calculates elapsed time from your device's system clock (Date.now()), refreshes the screen about 40 times per second, and displays results in hundredths (0.01s). In any real stopwatch accuracy test, human reaction time when tapping Space or clicking Stop adds noticeably more variation than the browser clock itself.",
  },
  {
    question: 'Does it keep running if I switch tabs or lock my phone?',
    answer:
      'Yes, because elapsed time compares against your initial start timestamp (Date.now()), the clock stays accurate even if a browser slows down background tabs or your screen locks, provided the tab stays open in memory. On phones, click ☀ Keep Awake (where supported) so the display stays lit while you record laps, and pause before closing if you want your run saved in localStorage.',
  },
  {
    question: 'Can I time several things at once?',
    answer:
      'No, each browser tab runs one stopwatch at a time so keyboard shortcuts (Space, L, R) always control a single clock cleanly. If you need to time two separate activities concurrently, open this page in a second browser tab.',
  },
  {
    question: 'Is there a time limit?',
    answer:
      'There is no fixed upper time limit built into the code. Because the display uses MM:SS.HH without a separate hours column, the minute digits keep counting upward past 59:59.99 (60:00.00, 90:00.00, and beyond) as long as the tab remains open.',
  },
  {
    question: 'What does the CSV file contain?',
    answer:
      'The exported file (stopwatch_laps_YYYY-MM-DD.csv) contains three columns: Lap, Split Time, and Total Time. Laps export in chronological order starting at Lap 1, with both time columns formatted as MM:SS.HH.',
  },
  {
    question: 'Can I hear a sound on each lap?',
    answer:
      'Yes, 🔊 Sound is on by default and plays a crisp click whenever you press Start, Resume, or Lap, plus a reset tone when you click Reset (clicking Stop stays silent). Toggle 🔊 Sound to 🔇 Muted anytime, and your audio preference saves automatically.',
  },
]

