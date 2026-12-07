export const WORD_FAQS = [
  {
    question: 'Is my text saved or sent anywhere?',
    answer:
      "All counting runs locally inside your browser and nothing is sent to any server. Your current draft auto-saves in your browser's localStorage so refreshing the page does not lose your work; click Clear (or clear browser site data) whenever you want it removed.",
  },
  {
    question: 'Does it count hyphenated words and numbers as words?',
    answer:
      'Yes, words are split strictly on whitespace, so any group of characters between spaces counts as one word. For example, well-known counts as 1 word, 2026 counts as 1 word, and 500 counts as 1 word.',
  },
  {
    question: 'How do I count words in a PDF?',
    answer:
      'Open the PDF in your viewer, select and copy the text (Ctrl+C or Cmd+C), and paste it into the editor box above (Ctrl+V or Cmd+V). This page focuses on instant pasted text and does not include direct PDF or document file import.',
  },
  {
    question: 'Does it work for Chinese or Japanese text?',
    answer:
      'Because word counting splits on spaces, unspaced Chinese or Japanese passages will not separate into accurate individual words under Words. However, Characters and No Spaces count every single character accurately, so use those two cards for non-spaced scripts.',
  },
  {
    question: 'Do spaces and punctuation count as characters?',
    answer:
      'Yes, Characters counts every letter, digit, punctuation mark, space, tab, and line break. No Spaces removes spaces, tabs, and line breaks only, so commas, periods, and symbols still remain in the No Spaces total.',
  },
  {
    question: 'Is there a limit on how much text I can paste?',
    answer:
      "No, No Limit is selected by default and there is no fixed word or character cap built into the editor. Practical length depends only on your browser's memory and local storage quota when auto-saving very large drafts.",
  },
]

