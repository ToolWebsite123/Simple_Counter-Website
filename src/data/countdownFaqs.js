export const COUNTDOWN_FAQS = [
  {
    question: 'Will the alarm ring if I switch to another tab?',
    answer:
      'The clock compares against your system time (Date.now()), so remaining seconds stay accurate even if a browser slows down background tabs. However, some browsers and mobile devices pause web audio in inactive tabs or locked screens, so keep this tab open and Alarm On enabled when you rely on hearing the chime.',
  },
  {
    question: 'Can I add time while the timer is running?',
    answer:
      'Yes, click +1 Min next to Start Timer anytime during an active run to add sixty seconds live without pausing the clock. You can also click +1 Min while paused or after reaching zero to extend your timer.',
  },
  {
    question: 'What is the longest timer I can set?',
    answer:
      'The Hr box accepts up to 99, Min accepts up to 999, and Sec accepts up to 59, letting you set standard durations up to 99:59:59 (and even longer if you enter extra minutes above 59). The shortest valid length is 1 second.',
  },
  {
    question: 'Can I count down to a calendar date?',
    answer:
      'No, this page measures a fixed length of time (such as 15 minutes or 2 hours) rather than counting to a future calendar date or holiday. Type the hours, minutes, and seconds you want to run, and the alert triggers when the dial reaches zero.',
  },
  {
    question: 'Can I turn the alarm sound off?',
    answer:
      "Yes, click 🔊 Alarm On in the top bar to switch to 🔇 Muted, and your choice saves automatically in browser storage. Even while muted, reaching zero still turns the ring green, flashes the border, displays Time's Up!, and triggers mobile vibration on supported devices.",
  },
  {
    question: 'Will my screen turn off during a long timer?',
    answer:
      'Click ☀ Wake in the top bar (shown whenever your browser supports Screen Wake Lock) so the button reads ☀ Awake and keeps your display lit during long meetings, workouts, or study blocks. Click it again anytime to release the lock.',
  },
]

