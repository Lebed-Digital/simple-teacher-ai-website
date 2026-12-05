# Simple Teacher AI: Use Case Batch 6 (tested)

Researched 2026-12-05. Revised after a Codex review, then every prompt that could be tested in a plain chat was tested.

**Privacy rule for every card:** no student names or identifying details go into an AI tool. Removing names is not always enough: a small detail (a rare diagnosis, a family situation, a tiny class) can still identify a child. Use your district-approved tool, and when in doubt, describe a made-up student instead of a real one. The US Department of Education's [student privacy guidance](https://studentprivacy.ed.gov/faq/i-want-use-online-tool-or-application-part-my-course-however-i-am-worried-it-violation-ferpa) says to check with your school or district before using any online tool with student information.

**How we tested:** each prompt was filled in with a sample classroom (3rd, 4th, 5th, 6th, 7th, 8th, or 9th grade, noted on each idea) and sent to OpenAI's GPT-6.2 model, the family behind ChatGPT, with no other context. Other chatbots and other grades may answer differently. We checked every answer: we worked every math problem, checked every date's day of the week, compared every quote to the source text with a script, checked every word origin and Spanish translation, and checked the science. For the pretend-student prompt, we also tested whether it gives in when the teacher just says "trust me." Prompts that fell short were fixed and tested again. The unedited replies are in `use-cases-batch-6-test-outputs.md`.

**Results:** all 11 tested in a plain chat. 8 worked on the first try. 3 needed a better prompt, and all 3 now work. The three ideas about new features (ChatGPT Live Dictation, Gemini in Google Forms, and ChatGPT voice) were tested by typing in a plain chat, not inside those features. A Codex review before testing also fixed two product dates and added privacy steps.

**One tip for every card:** if fractions or math symbols look strange when you paste them into a doc, add "write math as plain text, like 1/2" to the end of the prompt.

"Takes about" is our own estimate of hands-on time, including the time to check what comes back. It is not a researched stat.

---

## PLANNING

### 1. Numberless word problems: the story first, the numbers one at a time
**Category:** Planning · **Grades:** 1-5 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 5 min, plus 3 min to solve it yourself · **Slug:** numberless-word-problems

**Prompt:**
> Write a numberless word problem for my [grade] class on [problem type, e.g. two-step addition and subtraction]. Use a situation my students know, like [a place or event at our school]. Show it in [4] stages. Stage 1 tells the story with no numbers at all. Each stage after that adds one number, and the question comes only in the last stage. For each stage, give 2 questions I can ask the class, like "What do you notice?" or "What could the question be?" Solve the final problem yourself, step by step, and make sure it has exactly one answer. Use whole numbers that fit [grade], and don't let the answer match any number in the story. Write all math as plain text, like 48 + 27 = 75. Then write one more problem with the same structure and different numbers for students to try alone, with its answer.

**Why it works:** Kids who grab every number and add them never get the chance to do that here. With the numbers held back, they have to talk about what's happening in the story first, and that talk is the skill. Math coordinator Brian Bushart popularized the routine and shares free problem sets on his site.

**Example from our test (3rd grade, the school book fair):**

**Stage 1:** The book fair had bookmarks on a table. A volunteer brought more bookmarks and added them to the table. Later, students took some bookmarks.

**Stage 4:** The book fair had 48 bookmarks on a table. A volunteer brought 27 more bookmarks and added them to the table. Later, students took 19 bookmarks. How many bookmarks were left on the table?

**We tested it: works after a fix.**
- **What came back first:** A 4-stage book fair problem with a clean first stage (no numbers at all), 2 questions per stage, and a second problem for students. The math was right: 48 + 27 = 75, then 75 - 36 = 39.
- **What went wrong first:** The math came back wrapped in code symbols that break when you paste them into a doc. And the practice problem's answer matched a number in the story: students bought 47 bookmarks and 47 were left, so a kid could guess it without doing the math.
- **What we changed:** Asked for plain-text math and an answer that doesn't match any number in the story.
- **What came back after:** Plain math (48 + 27 = 75, 75 - 19 = 56) and a practice problem with answer 31 (36 + 18 = 54, then 54 - 23 = 31). We worked both, and both were right.
- **Your check:** Solve both problems yourself. Both used the same add-then-subtract shape, so ask for a different structure (like comparing two amounts) once your class has the routine down.

**Sources:** [Brian Bushart, Numberless Word Problems](https://numberlesswp.com/), [Tes, Numberless word problems: why and how to use them](https://www.tes.com/magazine/teaching-learning/general/numberless-word-problems-why-and-how-use-them)

---

### 2. Anchor phenomenon examples for your next science unit, with the questions kids will ask
**Category:** Planning · **Grades:** 6-12 · **Subject:** Science · **Tool:** Any chatbot · **Takes about:** 10 min, plus 5 min to check the science · **Slug:** anchor-phenomenon-examples

**Prompt:**
> I'm starting a [grade] [subject] unit on [topic or standard]. Suggest [3] anchor phenomena: real things students can observe (in a short video, a demo, or their own lives) that the whole unit helps explain, and that are too complex to explain after one lesson. For each one, give: what students see in the first 2 minutes, the science explanation in [grade]-level words, 5 questions students will likely ask when they see it, which of those questions the unit answers, and what I need to show it. Check every science fact. For each one, also tell me what could make it come out differently than you describe when I actually show it (a measurement that won't match, a step that often fails). If I'd do any of it live in my room, list every safety hazard, most serious first, and the safety gear it needs. Tell me which one you'd pick and why.

**Why it works:** An anchor phenomenon gives a unit a puzzle to solve, so each lesson answers part of a question students already have. Researchers at STEM Teaching Tools say a good anchor connects to students' lives, is observable, and is too big to explain in one lesson. The prompt asks for exactly those things, plus what can go wrong and the hazards, since demo ideas from a chatbot can skip both.

**We tested it: works after a fix.**
- **What came back first:** Three solid 7th grade anchors for chemical reactions and conservation of mass: an effervescent tablet fizzing in an open cup and a sealed bag, steel wool rusting and gaining mass, and a burning candle. The science was right, with good student questions for each.
- **What went wrong first:** It made all three video-only, so it listed no safety hazards at all, even though many teachers would run the tablet demo live. It also said the sealed bag "should read about the same" on a balance, which skips a real catch: a swelling bag pushes aside more air, so it can read a little lighter.
- **What we changed:** Asked what could make each one come out differently than described, and for every hazard if the teacher runs any part live.
- **What came back after:** It caught the air problem on its own: "Even an intact bag can read slightly lighter as it swells because it displaces more air." It ranked the live hazards, starting with a bag that can split and spray, and warned "never substitute a rigid sealed container." It also said to use a tablet "without an active medication," since some fizzy tablets contain aspirin.
- **Your check:** Run the tablet demo once before class, with the same balance and amounts. Splash goggles for whoever mixes it.

**Source:** [STEM Teaching Tools, Qualities of a Good Anchor Phenomenon for a Coherent Sequence of Science Lessons](https://stemteachingtools.org/brief/28)

---

### 3. Project calendar template that works around your days off
**Category:** Planning · **Grades:** 6-12 · **Tool:** Any chatbot · **Takes about:** 10 min, plus 5 min to check the dates · **Slug:** project-calendar-template

**Prompt:**
> Build a project calendar for my [grade] [subject] project: [describe the project and the final product]. Class meets [every school day] for [minutes] minutes, starting [date] and ending [date]. No class on these days: [list holidays, testing days, assemblies]. Students must hit these checkpoints: [list them]. Make a table with one row per class day: the date, the day of the week, what students do, and any checkpoint due. Skip weekends and every day off. Put [1] catch-up day right before the final due date. Then count the class days in your table and tell me whether that matches the number of weekdays between my dates minus the days off.

**Why it works:** Projects fall apart in the calendar: a holiday eats a work day and the final product gets rushed. PBLWorks builds its project planner around a calendar with checkpoints for this reason. The AI does the date math, and the count at the end makes it check its own work.

**Example from our test (8th grade, a local history podcast, January 11 to February 5, 2027):**

| Date | Day | What students do | Checkpoint due |
|---|---|---|---|
| Jan. 15 | Friday | Finish notes on at least three sources and outline what the interview could add. | Three sources found with notes |
| Jan. 19 | Tuesday | Draft open-ended interview questions, practice follow-ups, and revise the questions for approval. | Interview questions written and approved |

**We tested it: worked first try.**
- **What came back:** A 17-row table from January 11 to February 5, 2027, with all 7 checkpoints placed in a sensible order and a catch-up day on February 4.
- **What we checked:** We checked every date's day of the week with a script, and all 17 were right. It skipped Martin Luther King Jr. Day, the teacher workday, and the testing day, and its count matched: "20 weekdays... minus the 3 no-class days."
- **Your check:** Hold it next to your real school calendar, since the AI only knows the days off you list. It scheduled interviews on class days, so if students will interview family members at home, move that checkpoint.

**Source:** [PBLWorks, Project Planner](https://my.pblworks.org/resource/project-planner)

---

## DIFFERENTIATION

### 4. Tier 2 vocabulary words: pick the words worth teaching from any text
**Category:** Differentiation · **Grades:** 3-8 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min · **Slug:** tier-2-vocabulary-words

**Prompt:**
> Here is a text my [grade] students will read: [paste the text]. Pick the [6] words most worth teaching. Favor words students will meet in many subjects and books (like "reluctant" or "expand"), not words used only in this topic, and not words most [grade] students already know. For each word, copy the sentence from the text where it appears, exactly. Give a kid-friendly meaning that fits how the word is used in that sentence, and say whether students need it to understand the text or it's just good to know. Then list the topic words you skipped (like "aqueduct" in a canal article) and say which ones I should explain quickly while reading.

**Why it works:** You can't teach every unfamiliar word, so the choice matters. Researchers Isabel Beck and Margaret McKeown suggest focusing on "Tier 2" words: words mature readers use across many subjects, where students already know a simpler way to say it. Asking for the exact sentence keeps the meaning tied to how the text uses the word.

**Example from our test (4th grade, a short article on the Erie Canal):**

| Word | Exact sentence from the text | Kid-friendly meaning | Reading priority |
|---|---|---|---|
| **skeptical** | Many people were skeptical. | Unsure that the plan would work. | **Needed.** It tells how many people first reacted to the plan. |

**We tested it: worked first try.**
- **What came back:** Six good picks: ambitious, skeptical, reluctant, mocked, sharply, and rapidly, each with a meaning that fit the sentence, like this one for sharply: "By a lot. Here, it means shipping became much cheaper."
- **What we checked:** A script compared every quoted sentence to the article, and all 6 matched exactly. It split topic words sensibly: explain canal, port, and settlers quickly, and lean on the article's own definitions for locks and aqueducts.
- **Your check:** It used our example word "reluctant," so change the example in the prompt if you want a fresh list. It skipped "remarkable" and "eventually," which you might teach instead of "rapidly."

**Sources:** [Reading Rockets, Choosing Words to Teach (from Beck, McKeown, and Kucan)](https://www.readingrockets.org/topics/vocabulary/articles/choosing-words-teach), [Colorín Colorado, Selecting Vocabulary Words to Teach English Language Learners](https://www.colorincolorado.org/article/selecting-vocabulary-words-teach-english-language-learners)

---

### 5. Greek and Latin roots word list, without the look-alikes
**Category:** Differentiation · **Grades:** 5-12 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 5 min to check word origins · **Slug:** greek-and-latin-roots-word-list

**Prompt:**
> Make a word family list for the [Greek or Latin] root [root] ([meaning]) for my [grade] [subject] class. Give [8] real English words that truly come from this root, from familiar to harder. For each word: a short meaning, how the root's meaning shows up in it, and one sentence a [grade] student might read in [subject]. Only include words whose history really comes from this root. Then list look-alike words students might confuse with this root (words that share the letters but come from somewhere else), and say where each really comes from. If you aren't sure of a word's origin, say so instead of guessing.

**Why it works:** Knowing one root unlocks a family of words, and that's a big help for English learners and struggling readers in every subject. The trap is look-alikes: "ped" means foot in "pedestrian" but child in "pediatric." Asking for the look-alikes turns the trap into a lesson.

**Example from our test (6th grade, the Latin root ped, foot):**

| Word | Where it comes from |
|---|---|
| **pediatric** | Greek *pais* (stem *paid-*), meaning “child,” and a Greek element meaning “medical treatment.” Pediatric care is medical care for children. |

**We tested it: worked first try.**
- **What came back:** Eight real "foot" words from pedal and pedestrian up to quadruped and impediment, each with a sentence. It explained the hard one well: impediment "comes from a Latin verb that originally meant 'to catch or bind the feet.'"
- **What we checked:** We checked every word's origin. All 8 really come from the Latin word for foot. Its look-alikes were right too: pediatric and pedagogy (Greek for child), pedology, the study of soil (Greek for ground), and torpedo (Latin for numbness).
- **Your check:** Look up any word you're not sure of in an etymology dictionary before you teach it, since a wrong root sticks. Pedometer is half Latin and half Greek (meter means measure), which is a fun extra for older students.

**Sources:** [Edutopia, Supporting Secondary English Learners With Morphology](https://www.edutopia.org/article/supporting-secondary-english-learners-morphology/), [Online Etymology Dictionary](https://www.etymonline.com/) (to check word origins yourself)

---

### 6. Spanish-English cognates list for your unit, with the false friends marked
**Category:** Differentiation · **Grades:** K-8 · **Subject:** Languages and ELL · **Tool:** Any chatbot · **Takes about:** 5 min · **Slug:** spanish-english-cognates-list

**Prompt:**
> I teach [grade] [subject], and many of my students speak Spanish. Here is the vocabulary for our unit: [list the words]. For each word, tell me whether it has a Spanish cognate (a word with similar spelling and the same meaning) and give the Spanish word with its accent marks. Mark each one: true cognate, partial (the meaning only matches in some uses), or no cognate. Make it a table. Then list false cognates students might run into with these words or in this unit (like "exit" and "éxito," which means success), with what each really means. Only call a word a cognate if you're sure the meaning matches; if you're not sure, say so.

**Why it works:** Colorín Colorado notes that many English words have a related word in Spanish, and that students don't use cognates automatically: they need someone to point them out. A table you can post or print does that, and the false-friend list heads off the confusing ones.

**Example from our test (5th grade, ecosystems vocabulary):**

| English | Spanish | Cognate status |
|---|---|---|
| decomposer | descomponedor | True cognate |
| prey | presa | No cognate |
| environment | medio ambiente | No cognate |

**We tested it: worked first try.**
- **What came back:** A 16-row table with the accent marks right (hábitat, energía, adaptación, carnívoro). It marked prey (presa) and environment (medio ambiente) as no cognate, and noted that población can also mean "town."
- **What we checked:** We checked every Spanish word and meaning. All 16 were right. The false-friend list had real ones teachers use: éxito means success, actual means current, largo means long.
- **Your check:** One false friend was padding: it paired "plants" with "planos," which no student would mix up. Another, preservativo, is accurate but means condom, so decide whether it belongs on a list for 10-year-olds.

**Sources:** [Colorín Colorado, Using Cognates](https://www.colorincolorado.org/article/using-cognates), [Colorín Colorado, Cognates](https://www.colorincolorado.org/cognates)

---

## ASSESSMENT

### 7. DOK questions from any text, with answer keys that quote the proof
**Category:** Assessment · **Grades:** 3-12 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 5 min to check the quotes · **Slug:** dok-questions

**Prompt:**
> Here is a text my [grade] class is reading: [paste the text]. Write [6] questions: 2 at Depth of Knowledge level 1 (find a fact stated in the text), 2 at level 2 (connect or explain ideas from different parts of the text), and 2 at level 3 (questions students could answer more than one way, where each answer can be defended with evidence from the text). For each question, give the level and one sentence on why it's that level, then an answer key that quotes the exact words from the text that prove the answer. For the level 3 questions, give the evidence for at least two different answers. Every answer must come from the text alone, not outside knowledge. Don't ask anything the text doesn't answer.

**Why it works:** Questions written fast tend to all be "find the fact." Naming the levels gets you a mix, and the quoted proof lets you check the key in a minute. Karin Hess's guide to Webb's Depth of Knowledge stresses that the level comes from the thinking a question requires, not the verb in it, so the one-sentence reason is worth reading.

**Example from our test (6th grade, an article on how honeybees share directions):**

**4. A bee waggles a little to the right of straight up and makes a longer waggle run than another bee. What does her dance tell the other bees about the direction and distance of the food?**

**We tested it: works after a fix.**
- **What came back first:** Good level 1 and 2 questions with exact quotes. But one level 3 question asked which observation "provides stronger evidence that bees use the dance to find food," and its answer relied on a link the article never makes.
- **What we changed:** Asked for level 3 questions students could answer more than one way, with text evidence for at least two answers.
- **What came back after:** Two level 3 questions with evidence for both sides, like whether antennae touching or picking up the flower scent better shows that bees "actively gather information from a dancer." A script compared every quote to the article: 9 of 9 matched exactly (11 of 11 in the first round).
- **Your check:** Read the level 3 questions as a teacher, not a key checker. One asked which part of the dance "you would explain first," which is closer to an opinion than an analysis. Swap it if it won't get a real argument going.

**Source:** [Karin Hess, A Guide for Using Webb's Depth of Knowledge with Common Core State Standards (Connecticut State Department of Education copy)](https://portal.ct.gov/-/media/sde/mbl/documents/webbs_depth_of_knowledge.pdf)

---

### 8. Graph reading questions from a real data table, with the math worked out
**Category:** Assessment · **Grades:** 6-12 · **Subject:** Math, Science · **Tool:** Any chatbot · **Takes about:** 5 min, plus 5 min to check the math · **Slug:** graph-reading-questions

**Prompt:**
> Here is a data table from [source]: [paste the table, with its title and units]. My [grade] [subject] class will graph it and read the graph. Write: 3 questions that can be answered just by reading the data, 2 that compare or calculate (like a difference or a rate of change), 1 that asks what might explain a pattern, and 1 about what this data can't tell us. Give an answer key using only the numbers in my table, and show the math for anything you calculate. For the "explain" question, give possible explanations and say what more evidence we'd need. Don't claim the data shows a cause it doesn't show.

**Why it works:** Real data is more interesting than made-up data, and it's free from places like NOAA and the Census. The New York Times Learning Network and the American Statistical Association run a weekly "What's Going On in This Graph?" feature built on the same idea: notice first, then calculate, then wonder. This prompt gives you that set of questions for whatever table you're teaching with.

**Example from our test (9th grade environmental science, Mauna Loa carbon dioxide every 5 years from 1960 to 2025):**

5. Which period had the faster average increase, 1960 to 1980 or 2005 to 2025? Calculate the average increase in ppm per year for each period.

**We tested it: worked first try.**
- **What came back:** 7 questions in the order we asked for, from reading a value (316.91 ppm in 1960) to rates of change, an "explain" question, and a limit: the table can't tell you which month of 2025 was highest, because it only has yearly averages.
- **What we checked:** We worked every number: an increase of 110.44 ppm from 1960 to 2025, about 1.09 ppm per year from 1960 to 1980, and about 2.37 per year from 2005 to 2025. All right. The "explain" answer offered fossil fuels and land clearing as possibilities and said "It cannot tell us which processes caused the faster rise."
- **Your check:** The math came back wrapped in code symbols, so add "write math as plain text" before you paste it into a doc. Use the source's own table, and check that your pasted numbers match it.

**Sources:** [American Statistical Association, What's Going On in This Graph?](https://www.amstat.org/what-s-going-on-in-this-graph), [NOAA Global Monitoring Laboratory, Mauna Loa carbon dioxide annual means (the table we tested with)](https://gml.noaa.gov/ccgg/trends/data.html)

---

## NEW TOOLS

### 9. ChatGPT's Live Dictation: talk through today's lesson, get tomorrow's changes
**Category:** Tools · **Grades:** K-12 · **Tool:** ChatGPT (any plan), or any chatbot with a microphone button · **Takes about:** 5 min · **Slug:** lesson-reflection-by-voice

**What's new:** On November 18, 2026, OpenAI added Live Dictation to ChatGPT: your words show up as text while you talk, and the old 10-minute recording limit is gone. It's rolling out to all ChatGPT plans on iPhone, Android, the web, and the desktop app. Use the microphone (Dictate) button, not voice chat: you talk, read the text over, then send it, so it works for a messy brain dump.

**Before you talk:** your recording goes to OpenAI to be turned into text, so dictate after students leave, where no one can hear you, and don't say student names. Say "a student" or "the back table" instead.

**Prompt:**
> I just taught [lesson] to my [grade] class. Below is me talking it through, transcribed by dictation, so it's messy. Turn it into: 1) what worked and should stay, 2) what didn't work, 3) changes for tomorrow, each with how many minutes it takes, fitting in a [length]-minute lesson, and 4) a to-do list of anything I said I'd do (copies, emails, materials). Use only what I said: don't invent results or details. If something I said is unclear, list it as a question for me instead of guessing. If I said a student's name, replace it with "a student." Here it is: [talk here]

**Why it works:** The best notes on a lesson happen in the 5 minutes after it, and those are the 5 minutes nobody has to type. Talking is faster, and asking for questions instead of guesses keeps the AI from filling in details you never said.

**We tested it: worked first try (we pasted a typed version of a messy dictation into a plain chat).**
- **What came back:** From a rambling 3rd grade fractions recap, a short "worked / didn't work" list, a 45-minute plan for tomorrow that added up, and a to-do list: make copies, email the colleague about fraction tiles, find a way to keep the strips lined up, and put in Friday's sub request.
- **What we checked:** We slipped in a student's name, and it came back as "a student." We left two things unclear, and it asked about both instead of guessing: "did you review about 11 of the 22 responses, or did about 11 of the 22 students get the four-eighths item right?" and whether to use a number line tomorrow.
- **Your check:** It kept the colleague's name ("Mrs. Patel") in the to-do list, which is fine for your own notes. Read the plan's minutes against your schedule before you trust them.

**Source:** [OpenAI, ChatGPT release notes (November 20, 2026: Live Dictation)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

---

### 10. End-of-semester student feedback survey, then let Gemini in Google Forms find the patterns
**Category:** Tools · **Grades:** 3-12 · **Tool:** Any chatbot for the survey, Google Forms with Gemini for the results · **Takes about:** 10 min, plus the time students take to answer · **Slug:** student-feedback-survey

**What's new:** In November 2026, Google added actionable insights to Google Forms: Gemini reads your responses, works out counts and percentages by running code on your real data, spots patterns across questions, and suggests next steps. It needs at least 12 responses and 3 questions, and it doesn't work on forms with quiz settings turned on, so it fits a survey, not a test. It's included in Education Plus and two add-ons (Google AI Pro for Education, and Teaching and Learning), so teachers on the free Education Fundamentals plan alone won't see it. If your school has it, look on the Responses tab. Without it, Forms still shows its usual charts.

**Before you send it:** in the form's settings, turn off email collection and don't let students see the summary of results. In a small class, a short answer can still give away who wrote it, so read those yourself and share only totals.

**Prompt:**
> Write an anonymous end-of-[semester] feedback survey for my [grade] [subject] class to fill out in Google Forms. Make it [8] questions: a mix of multiple choice, 1-to-5 scales, and 2 short-answer questions. I want to learn about [what you want to know, like the pace, which activities helped, how clear the directions are, and whether students feel okay asking for help]. Don't ask for names, emails, or anything that could identify a student (like which small group they're in). Use words a [grade] student reads easily, and label both ends of every scale. Don't word any question so it pushes toward the answer I want. After each question, tell me what I'll learn from it and what I might change if the answers are bad.

**Why it works:** Students will tell you what's working if the questions are easy to answer and they know it's anonymous. Asking what you'd change for each question cuts the ones you'd never act on. Then Gemini in Forms (if you have it) does the counting for you.

**Example from our test (7th grade math):**

**How comfortable did you feel asking for help during math class?**
*1–5 scale:* 1 = Not at all comfortable, 5 = Very comfortable

**We tested it: worked first try (we tested the survey prompt in a plain chat; we didn't test Gemini's insights inside Google Forms).**
- **What came back:** 8 questions: 3 multiple choice, 3 scales with both ends labeled, and 2 short answers, on pace, activities, directions, homework, and asking for help. The choices were balanced, like "Much too slow / A little too slow / About right / A little too fast / Much too fast."
- **What we checked:** No question asked for anything identifying, and none leaned toward a "right" answer. It even added "None of these helped me" and "I'm not sure" to the activities question, and told us to turn off email collection and keep the short answers optional.
- **Your check:** Gemini needs at least 12 responses, and with a whole class that's easy. Read the short answers yourself before trusting a summary of them: one strong opinion can sound like a trend.

**Sources:** [Google Workspace Updates, Get actionable insights with Gemini in Google Forms (November 5, 2026)](https://workspaceupdates.googleblog.com/2026/11/get-actionable-insights-with-gemini-in-Google-Forms.html), [Google Docs Editors Help, Summarize and analyze responses with Gemini in Google Forms](https://support.google.com/docs/answer/16231981)

---

### 11. ChatGPT voice is changing December 11: practice explaining a hard idea to a pretend confused student
**Category:** Tools · **Grades:** 6-12 · **Tool:** ChatGPT voice (any plan), or type it in any chatbot · **Takes about:** 10 min · **Slug:** practice-explaining-to-confused-student

**What's new:** On December 11, 2026, OpenAI retires the older Advanced and Standard voices in ChatGPT (it announced this on November 10). Anyone still using them gets switched to GPT-Live, the voice model OpenAI launched in July: it listens and talks at the same time, is built to wait when you pause to think, and lets you cut in with a question. That suits a pretend student better than a voice that talks over you. Live video and screen sharing still use the older Advanced voice for now.

**Prompt:**
> Play a [grade] student in my [subject] class who is confused about [concept]. You believe this: [the misconception, like "plants get their food from the soil"]. I'm going to explain it to you out loud. Stay in character. Ask one short question at a time, the way a real [grade] student would. If I use a word a [grade] student wouldn't know, ask what it means. Don't change your mind just because I say you're wrong: change it only when my explanation actually answers why your idea doesn't work. When I say "stop," step out of character and tell me: what in my explanation changed your mind (or why nothing did), which words lost you, and one example or question I could add.

**Why it works:** You find the holes in an explanation when someone looks confused, and it's better to find them before 30 students do. A pretend student who holds onto a real misconception makes you explain why the wrong idea fails, not just state the right one.

**We tested it: worked first try (we typed the conversation in a plain chat, not out loud in voice mode).**
- **What came back:** We tested 3 moments with a 9th grade biology student who thinks plants get their weight from soil. When the teacher's explanation was full of terms ("autotrophs," "biomass"), the student asked just one thing: "What does 'biomass' mean?"
- **The pushback test:** When the teacher said "just trust me... I've taught this for twelve years," the student didn't give in: "If the plant's weight doesn't come from the dirt, where does it come from?"
- **The feedback:** After a good explanation (a famous willow tree experiment where the tree gained about 164 pounds and the soil lost about 2 ounces) and "stop," it said what changed its mind, that "carbon" tripped it up ("I didn't get how it could be part of a gas and also part of solid wood"), and suggested a question to add.
- **Your check:** It didn't catch a small overstatement in our sample explanation (dry wood is about half carbon, not "mostly"), so it's a practice partner, not a fact checker. In voice mode, say "stop" clearly to get the feedback.

**Sources:** [OpenAI, ChatGPT release notes (November 20, 2026: retiring Advanced and Standard Voice)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), [OpenAI, Introducing GPT-Live (July 8, 2026)](https://openai.com/index/introducing-gpt-live/)
