// Printables a teacher can get by joining the email list. The key is the id used on the idea card
// (**Freebie:** morning-meeting-jan-feb) and in the confirmation link.
// To add one: make the PDF (scripts/make-printable.mjs), add an entry here, add the id to the card.
// The build (scripts/build-ideas.mjs) fails if a card names an id that isn't here or the PDF is missing.
// `file` never goes into the page's own data: people get it on the "You're in!" page after they confirm.
export const FREEBIES = {
  'morning-meeting-jan-feb': {
    file: '/printables/morning-meeting-questions-january-february.pdf',
    // Used mid-sentence in the email and on the confirm page.
    name: '40 morning meeting questions for January and February',
    // Shown on the idea page.
    heading: 'Want 40 more?',
    blurb: 'Get the free printable: 20 more questions for January and 20 for February, as two lists plus cards to cut apart. None repeat the list above.',
    button: 'Send me the printable',
    jump: 'See the questions',
  },
}

// Only ids in the list above count. Anything else (or nothing) is a plain newsletter signup.
export const getFreebie = (id) => (typeof id === 'string' && Object.hasOwn(FREEBIES, id) ? FREEBIES[id] : null)
