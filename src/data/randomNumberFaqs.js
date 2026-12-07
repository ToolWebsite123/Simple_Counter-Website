export const RANDOM_NUMBER_FAQS = [
  {
    question: 'Are the numbers truly random?',
    answer:
      "No, the tool uses the browser's pseudo-random Math.random() function rather than physical hardware noise. It works well for games, classrooms, and casual draws, but should not be used for passwords, security keys, or official lotteries.",
  },
  {
    question: 'Can I get the same number twice?',
    answer:
      'When No duplicate numbers is checked (the default), every number within a single roll is unique, though a later roll can pick a number you saw earlier. Uncheck No duplicate numbers if you want repeats allowed inside the same multi-number draw.',
  },
  {
    question: 'Can I use negative numbers or decimals?',
    answer:
      'Negative whole numbers are fully supported in both Minimum and Maximum (for example, -50 to 50). Decimals are not supported; inputs parse as integers and the generator outputs whole numbers only.',
  },
  {
    question: 'What is the largest range I can use?',
    answer:
      'There is no small fixed cap on Minimum or Maximum in the form inputs, so you can enter ranges up to standard JavaScript safe integer limits (in the trillions and beyond). Keep in mind that Quantity is capped at 50 numbers per roll.',
  },
  {
    question: 'Is my roll history saved?',
    answer:
      "Yes, your last 20 rolls (including the numbers, range, and time) plus your range and checkbox settings save locally in your browser's localStorage. Click Clear History anytime to wipe the recent rolls list.",
  },
  {
    question: 'Can I pick a random number between 1 and 10 with one tap?',
    answer:
      'Yes, tap the 1–10 preset button along the top bar to load 1 and 10 immediately, then click Generate Number or press Space or Enter to roll.',
  },
]

