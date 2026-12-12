# Simple Teacher AI: Use Case Batch 7 (tested)

Researched 2026-12-12. Revised after a Codex review, then every prompt that could be tested in a plain chat was tested.

**Privacy rule for every card:** no student names or identifying details go into an AI tool. Removing names is not always enough: a small detail (a rare diagnosis, a family situation, a tiny class) can still identify a child. Use your district-approved tool, and when in doubt, describe a made-up student instead of a real one. The US Department of Education's [student privacy guidance](https://studentprivacy.ed.gov/faq/i-want-use-online-tool-or-application-part-my-course-however-i-am-worried-it-violation-ferpa) says to check with your school or district before using any online tool with student information.

**How we tested:** each prompt was filled in with a sample classroom (1st, 2nd, 3rd, 4th, 7th, 8th, 9th, or 10th grade, noted on each idea) and sent to OpenAI's GPT-6.2 model, the family behind ChatGPT, with no other context. Other chatbots and other grades may answer differently. We checked every answer: we worked every math problem, added up every schedule, counted the words in every writing prompt with a script, checked every person's dates and work against published sources, checked the science and safety of every experiment, and opened the practice page in Chrome and tried every question with right, wrong, and blank answers. Prompts that fell short were fixed and tested again. The unedited replies are in `use-cases-batch-7-test-outputs.md`.

**Results:** all 11 tested in a plain chat. 8 worked on the first try. 3 needed a better prompt, and all 3 now work. The two ideas about new features were tested outside those features: we opened the practice page in Chrome, not in Google Drive, and we tested the practice checklist in a plain chat, not inside Microsoft's Speaker Coach.

**One tip for every card:** if fractions or math symbols look strange when you paste them into a doc, add "write math as plain text, like 1/2" to the end of the prompt.

"Takes about" is our own estimate of hands-on time, including the time to check what comes back. It is not a researched stat.

---

## PLANNING

### 1. 100th day of school activities that practice real math
**Category:** Planning · **Grades:** K-2 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 10 min, plus 5 min to count the materials yourself · **Slug:** 100th-day-of-school-activities

**Prompt:**
> Plan [4] math activities for the 100th day of school for my [grade] class. I have [number] students and [time] in total, and the activities will run as [whole class / stations at the same time]. Each activity must have students build, count, or compare 100 in a different way (for example groups of 10, a hundreds chart, or estimating and then counting). For each one, give the materials with exact amounts for my whole class, the steps in words a [grade] student understands, and one question I can ask while they work. If activities run at the same time, total the materials for all of them at once. Solve any counting or math yourself and give the answer. Write all math as plain text, like 10 + 10 = 20. Don't use food unless you also give a non-food swap.

**Example from our test (1st grade, 22 students, four 15-minute stations):**

**Guess, then count by fives**

1. Look at the buttons in your container. Take turns guessing how many are inside.
2. Pour them out. Put 5 buttons in each circle.
3. Touch each circle and count by fives. Was your guess too low, too high, or exactly right?

**Ask:** "If you've counted to 95 and have one circle left, how many buttons are there altogether?"

**Why it works:** The 100th day is a natural reason to count to 100, but a lot of the popular ideas are crafts with very little math in them. Asking for a different way to build 100 in each activity keeps the counting front and center, and totaling the materials up front saves the scramble the morning of.

**We tested it: worked first try.**
- **What came back:** Four stations: snap-cube trains of 10, filling 8 missing numbers on a hundreds chart, estimating and then counting buttons by fives, and comparing dot cards with 96 and 104 dots to a 100-dot card. It split 22 students into groups of 6, 6, 5, and 5 and gave 13 minutes of work plus 2 to move at each station.
- **What we checked:** Every number. 3 workspaces of 100 cubes is 300 cubes, 8 blanks on 3 charts is 24 number cards, and 20 circles of 5 is 100 buttons. The materials list covered all four stations at once, as asked, and it used no food.
- **Your check:** The hundreds charts with blanks and the dot cards are things you make ahead, so add prep time. The questions it gives you to ask are easy; push your faster groups with "how many more to get to 100?"

**Sources:** [WeAreTeachers, 100th day of school ideas](https://www.weareteachers.com/celebrate-100th-day/)

---

### 2. Winter writing prompts every student can answer
**Category:** Planning · **Grades:** 2-8 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 5 min to read them all · **Slug:** winter-writing-prompts

**Prompt:**
> Write [15] winter writing prompts for my [grade] class: [5] narrative, [5] opinion, and [5] informational. Every student must be able to answer every prompt, including students who don't celebrate a winter holiday, didn't travel or get gifts, and live where it never snows, so don't assume any of those. Keep winter in every prompt through things every student shares, like shorter days and longer nights, the start of a new year, or how animals and plants change in winter. Keep each prompt under 25 words, and vary the wording so they don't all start the same way. For each opinion prompt, make sure a student could argue either side with real reasons. Then pick one opinion prompt and write a model response a strong [grade] student could write, [5] sentences long, that I can show the class.

**Example from our test (3rd grade):**

Tell a story about a tiny seed waiting through winter and dreaming about spring.

Is the start of a new year a good time to set a goal, or is any day just as good? Give reasons.

Explain what it means for a winter day to have fewer hours of daylight.

**Why it works:** Plenty of winter prompts assume snow, presents, and a trip somewhere, which leaves some kids with nothing to write. Naming those assumptions gets prompts every child can answer, and naming what everyone does share (short days, a new year, animals and plants) keeps them about winter. The model response gives students something to aim for.

**We tested it: works after a fix.**
- **What came back first:** 15 prompts with no snow, gifts, or trips, all under 25 words, and a clean 5-sentence model answer. But winter had mostly dropped out: "Which would make a better winter class project, a mural or a play?" is a school question with the word "winter" in it.
- **What we changed:** Told it to keep winter in every prompt through things every student shares: shorter days and longer nights, the new year, and how animals and plants change.
- **What came back after:** 15 prompts that are really about winter, like a seed waiting for spring and a bird resting "on a long winter night." We counted the words with a script: the longest is 23. The model answer argued for playing outside before homework because "it might be dark by the time I finish."
- **Your check:** The informational prompts about animals and plants in winter need some background knowledge, so use them after you've read about it. Swap any prompt that doesn't fit your students, like one that assumes homework.

**Sources:** [The New York Times Learning Network, Picture Prompts](https://www.nytimes.com/column/learning-picture-prompt)

---

### 3. Valentine's Day math activities that still practice the skill
**Category:** Planning · **Grades:** 1-4 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 10 min, plus 5 min to check the answer key · **Slug:** valentines-day-math-activities

**Prompt:**
> Make a Valentine's Day math activity for my [grade] class on [skill, e.g. making and reading a bar graph, or fractions of a set]. Each student gets [a small box of candy hearts, or a bag of paper hearts in 5 colors]. Every bag will have different counts, so write directions and [8] questions that work for any counts, from easier to harder, and include one question where students compare their results with a partner. Then make one sample bag with made-up counts, and solve every question for that sample bag yourself as an answer key. Write all math as plain text, like 3/12. Give me a non-candy version for students who can't have the candy.

**Example from our test (3rd grade, fractions of a set):**

5. Use the same two colors as in Question 4. What fraction of your hearts are neither color? Show how you found the number on top.

8. Imagine adding one new heart in the color you chose in Question 2. What fraction of the new set is that color? Explain why both numbers in the fraction change.

**Why it works:** Candy hearts are a classic for sorting and graphing because every box comes out different, so every student gets their own data. The catch is that the questions have to work for any counts, and the sample bag gives you a key to check against.

**We tested it: worked first try.**
- **What came back:** Directions, 8 questions from "How many hearts are in your whole set?" up to adding a heart and finding the new fraction, a sample bag of 20 hearts in 6 colors, and a worked key. It planned for odd boxes on its own: "If a color is missing from your box, record 0" and "If there's a tie, pick one of the tied colors."
- **What we checked:** Every answer in the key: 5 + 4 + 4 + 3 + 2 + 2 = 20, then 7/20, 13/20, and 6/21 for the added heart. All right. The partner question had students compare 4/20 with a partner's 4/22 and explain why the top numbers match and the bottom numbers don't.
- **Your check:** "Either of those colors" in question 4 may trip up 3rd graders, so read it aloud with an example. The non-candy version is paper hearts in envelopes, so make those ahead.

**Sources:** [Scholastic, Valentine's Day activities for school](https://scholastic.com/teachers/teaching-tools/articles/lessons/valentines-day-activities-school.html)

---

### 4. Science fair project ideas that are real experiments, with the variables named
**Category:** Planning · **Grades:** 5-8 · **Subject:** Science · **Tool:** Any chatbot · **Takes about:** 10 min, plus 10 min to check the science and safety · **Slug:** science-fair-project-ideas

**Prompt:**
> Suggest [8] science fair project ideas for [grade] students who are interested in [topics]. Each one must be a real experiment where students change one thing and measure another, not a demonstration or a model. For each idea, give: the testable question, the independent variable (what students change, with at least 3 levels), the dependent variable (what they measure, with the tool and the unit), at least 3 variables to keep the same, how many trials, the materials with a rough cost, and how many days it takes. Choose levels far enough apart that a difference is likely to show up, and tell me if any level might be too close to the others to see a difference. Don't suggest anything with live vertebrate animals, people eating or drinking anything, growing bacteria or mold, or open flames. If any part needs an adult, say so, and list every safety hazard, most serious first. For each idea, also say what result students might expect and what could make the results come out messy.

**Why it works:** The most common science fair problem is a project that's really a demonstration (a volcano) instead of a test. Naming the independent, dependent, and controlled variables for every idea forces a real experiment, which is how Science Buddies teaches it. Asking for levels far enough apart heads off the other classic letdown: a careful experiment that shows no difference at all. Ruling out animals, food tasting, and bacteria up front skips the projects many fairs need special forms for.

**We tested it: works after a fix.**
- **What came back first:** 8 real experiments for 7th graders who like plants, sports, and water, from salt water and radish seeds to a tennis ball bouncing on three surfaces. Every one had its variables, trials, cost, and time, and none broke our rules.
- **What went wrong first:** Some levels were too close together to show much. The salt experiment used 0, 2, and 5 grams of salt per liter, and radish seeds can sprout fine at those amounts, so a student could do everything right and see no difference. It didn't warn about that.
- **What we changed:** Asked for levels far enough apart to show a difference, and a warning when one might be too close.
- **What came back after:** The salt levels became 0, 5, and 15 grams per liter, with a warning that "the 0 and 5 g/L groups could overlap if the seed variety tolerates mild salinity." It flagged small results it couldn't promise, like a 2 cm evaporation opening where the loss "may be near the scale's 1 gram resolution." The math held up: 1 gram in 200 mL is 5 grams per liter.
- **Your check:** Check every idea against your fair's rules. Where it says an adult should make holes in bottles or cut covers with a craft knife, plan who does that.

**Sources:** [Science Buddies, Variables in your science fair project](https://www.sciencebuddies.org/science-fair-projects/science-fair/variables), [Society for Science, ISEF international rules](https://www.societyforscience.org/isef/international-rules/)

---

### 5. Black History Month research project: people and questions beyond the famous few
**Category:** Planning · **Grades:** 6-12 · **Subject:** Social studies · **Tool:** Any chatbot · **Takes about:** 10 min, plus 15 min to check the facts · **Slug:** black-history-month-research-project

**Prompt:**
> My [grade] students will each research a Black American in [field, e.g. science and invention, or music, or law and civil rights] for Black History Month. Suggest [10] people, and skip the few names students already hear every year, like [names your students already know]. Check every person against what I asked for before you write the list, and leave out anyone who doesn't fit. For each person, give: their lifetime, one sentence on what they did, and one research question a student can't answer in one sentence, that needs a source to answer. Don't give web links. Instead, name a collection where a student could look, like the Library of Congress, the National Archives, or the Smithsonian. Use people with enough published information that a [grade] student can find it. After the list, write out every date and every "first" you gave, and mark each one "sure" or "(check)".

**Example from our test (8th grade, science and invention):**

**Otis Boykin (1920–1982)** patented designs for resistors, components that control electric current in a circuit.
**Research question:** What problems did Boykin identify in earlier resistor designs, and how did the materials or construction in one of his patents address those problems?
**Collection:** U.S. Patent and Trademark Office's patent collection.

**Why it works:** The month can turn into the same five reports every year. A list built around your field and the names your students already know widens it, and a research question that needs a source turns it into real research. AI does get people and details wrong, so the prompt makes it check each person and list every date and "first" in one place for you to verify.

**We tested it: works after a fix.**
- **What came back first:** 9 strong picks, like Alice Ball, Percy Julian, and Marie Maynard Daly, each with a question that needs a source. But one person didn't fit at all: it listed Ellen Ochoa, who is not Black, then patched the same table row with "Replacement for this assignment: Guion Bluford." It also marked nothing with "(check)," even though we asked it to.
- **What we changed:** Told it to check every person against the request before writing the list, and to list every date and "first" at the end, each marked "sure" or "(check)."
- **What came back after:** 10 people who all fit, including Otis Boykin, Charles Drew, and Mary W. Jackson, with a date table at the end. We checked all 20 birth and death years against published biographies, and all 20 were right.
- **Your check:** It marked every date "sure," so its own check isn't proof; verify the dates yourself before students copy them. One detail was off: it says Lewis Latimer "co-invented" his 1882 process for making carbon filaments, but that patent is in his name alone.

**Sources:** [BlackHistoryMonth.gov, For Teachers (Library of Congress, National Archives, National Park Service, Smithsonian, and others)](https://blackhistorymonth.gov/ForTeachers.html), [Library of Congress, Teaching with the Library of Congress: primary source sets for African American History Month](https://blogs.loc.gov/teachers/2026/02/resources-for-african-american-history-month-primary-source-sets/)

---

## CLASSROOM ROUTINES

### 6. First day back after winter break: a plan that resets routines without a lecture
**Category:** Classroom routines · **Grades:** K-5 · **Tool:** Any chatbot · **Takes about:** 10 min · **Slug:** first-day-back-after-winter-break

**Prompt:**
> Plan my first day back after winter break for my [grade] class. Here is my schedule with times: [paste it]. These routines slipped before break or will need a refresh: [list, e.g. lining up, independent reading, turning in work]. For each routine, plan a practice of about 5 minutes that isn't a lecture, for example I model it the wrong way and students spot the mistakes. Plan short times for students to share about their break, with an easy option for students who don't want to share or had a hard break. Keep new teaching light: review a skill from before break instead. Fit everything into my schedule, and give me a table with the times. Then add up the minutes and check they match my schedule.

**Example from our test (2nd grade):**

For both share times, offer the same choices: "Tell us one small thing from break, tell us something you like doing on an ordinary day, or say 'pass.'" Give each partner one turn, and let students pass without explaining.

**Why it works:** Kids come back from break excited to talk and rusty on routines. Kindergarten teacher Kendall Stallings, writing for Edutopia, turns routine practice into a game where students catch the teacher doing it wrong, and builds in sharing time so the stories don't take over the day. The prompt plans both, plus a way out for kids whose break wasn't a happy one.

**We tested it: worked first try.**
- **What came back:** A full-day table from 8:30 to 3:00 with all four routines (finished-work bin, bathroom sign-out, independent reading, and lining up) practiced in 5-minute slots, each one modeled wrong first. It put the lining-up practice at 10:25, right before recess, so the class practices on the way out the door.
- **What we checked:** We added every block and every smaller slot inside them. The day came to 390 minutes, which matches 8:30 to 3:00, and the reading block's 7 parts added up to its 80 minutes. It also matched independent reading to the class's real stamina: "read independently for 8 minutes, matching the class's pre-break stamina."
- **Your check:** It doesn't know your exact steps for each routine, so it says things like "model skipping a step in your classroom's routine." Fill in your own steps. It gave 10 minutes just to put books away, which you can trim.

**Sources:** [Edutopia, 5 Ways to Help Early Elementary Students Readjust After Winter Break (December 8, 2026)](https://www.edutopia.org/article/elementary-classroom-management-winter-break), [Responsive Classroom, Seven tips for the transition back to school from winter break](https://www.responsiveclassroom.org/seven-tips-for-the-transition-back-to-school-from-winter-break/)

---

### 7. Student goal setting sheet for January, with goals kids can actually control
**Category:** Classroom routines · **Grades:** 3-8 · **Tool:** Any chatbot · **Takes about:** 5 min · **Slug:** student-goal-setting-sheet

**Prompt:**
> Make a one-page goal setting sheet for my [grade] students to fill out in January. Each student picks one learning goal for the rest of the year in [subject, or any subject]. Include: 3 questions that look back at the first half of the year; [8] example goals written the way a [grade] student would say them, each paired with an action they can do every day or every week (like "read 20 minutes every night," not just "get better at reading"); a tracker to check off the action each week for [6] weeks; and a check-in question for week 3. Every example goal must be something a student can control. Don't use goals that are only about grades or test scores.

**Example from our test (4th grade):**

| Example goal | Action I can take |
|---|---|
| I want to remember my multiplication facts. | I'll practice five facts for five minutes each school day. |
| I want to show how I solve word problems. | Each week, I'll solve one word problem and show my steps. |

**Week 3 check-in:** What could I keep doing or change to make my action easier to stick with?

**Why it works:** "Get better at math" isn't a goal a kid can act on. Pairing each goal with a daily or weekly action gives students something they can do tomorrow, and the tracker and week 3 check-in keep the sheet from going in a folder and staying there. Responsive Classroom suggests revisiting students' hopes and goals in the middle of the year.

**We tested it: worked first try.**
- **What came back:** A one-page sheet with 3 look-back questions ("What helped me learn when I got stuck?"), 8 example goals with actions across reading, writing, math, science, maps, and Spanish, a 6-week checkbox tracker, and the week 3 question.
- **What we checked:** Every example goal was something a 4th grader controls, none was about grades or scores, and every one had a real action with a "how often."
- **Your check:** Swap out any example that doesn't fit your class (ours included speaking Spanish). The finished sheets are about real students, so keep them on paper, not in a chatbot.

**Sources:** [Responsive Classroom, Hopes, goals, and classroom rules](https://www.responsiveclassroom.org/hopes-goals-and-classroom-rules/)

---

## ASSESSMENT

### 8. Exam wrapper: a reflection sheet for when you hand back the test
**Category:** Assessment · **Grades:** 6-12 · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min of class time · **Slug:** exam-wrapper

**Prompt:**
> Make an exam wrapper for my [grade] [subject] students to fill out when I hand back their [unit test or midterm]. The test covered: [list the topics or question types]. One page, about 10 minutes. Three parts: (1) how they prepared, with checkboxes of real study methods and how much time they spent; (2) what kinds of mistakes they made, with categories that fit my test, such as careless slips, didn't know the idea, misread the question, and ran out of time, where students count how many points they lost in each from their own test; (3) a plan for the next test with one specific change. Use words a [grade] student reads easily. Don't ask anything a student would be embarrassed to answer honestly in front of me. Then write 2 sentences on how I can use the class totals.

**Example from our test (9th grade biology midterm):**

| Why I lost points | Points lost |
|---|:---:|
| **Punnett square steps.** I had trouble setting up or filling in the square or using it to find the chance of a trait. | ___ |
| **Graph or evidence.** I had trouble reading the axes, finding a pattern, or using data from the enzyme graph to support my answer. | ___ |
| **Question directions.** I missed a word, answered a different question, or skipped part of what it asked. | ___ |

**Why it works:** Students usually look at the score and put the test away. Carnegie Mellon's Eberly Center describes exam wrappers as short handouts students fill out when a test comes back, so they look at how they prepared and what kinds of mistakes they made before the next one. Counting lost points by type shows a student whether studying more or slowing down would help most.

**We tested it: worked first try.**
- **What came back:** A one-page sheet with times for each part (2, 6, and 2 minutes), study-method checkboxes that matched the test ("Solved practice questions or Punnett squares and checked my answers"), 7 mistake categories built around the actual topics, and a plan with an example: "Two days before the test, I'll solve three Punnett squares and check my answers."
- **What we checked:** The points added up: 30 multiple choice, 20 short answer, and 10 for the graph question make the 60 it used. It added a rule so no point gets counted twice ("pick the main one so you count it only once") and a total row that has to match.
- **Your check:** The study-time choices ("0 minutes" up to "More than 60 minutes") get honest answers only if students know it isn't graded. Say so out loud.

**Sources:** [Carnegie Mellon University, Eberly Center, Exam Wrappers](https://www.cmu.edu/teaching/designteach/teach/examwrappers/)

---

## STUDENTS AND AI

### 9. Think a student used AI? Questions for a calm 3-minute conversation about their own work
**Category:** Students and AI · **Grades:** 6-12 · **Tool:** Any chatbot · **Takes about:** 5 min, plus the conversation · **Slug:** student-used-ai-conversation-questions

**Before you use it:** don't paste the student's essay into a chatbot your district hasn't approved. Write your own short notes on what the essay argues, with nothing about the student (no name, no class period, no details about their life).

**Prompt:**
> A [grade] student turned in an essay for this assignment: [paste the assignment]. Here are my own notes on what the essay argues and the evidence it uses (no student name): [3 to 5 bullet points]. I'm not sure the student wrote it. Write [6] questions for a calm 3-minute conversation where the student can show me they understand their own work: about their choices, their sources, a word or phrase they used, and what they would change. They should be questions a student who wrote it could answer, and none should sound like an accusation. For each question, say what a confident answer and a worrying answer might sound like. Then tell me plainly what this conversation can and can't prove.

**Example from our test (10th grade, an argument essay on a later school start):**

The conversation can show how well the student can explain their argument, evidence, and choices today. It can also show where they need help. It can't prove who wrote the essay or whether the student used AI or received other help. A student can understand an essay they had help writing, and a student who wrote it independently can freeze or struggle to explain it aloud.

**Why it works:** AI detectors aren't reliable enough to accuse a student on their own: in a Stanford study, popular detectors flagged 61% of a set of essays by non-native English writers as AI-written, while doing well on essays by US 8th graders. A short conversation about the student's own choices tells you more, and it gives a student who did the work a fair way to show it. Let the student bring notes or a draft, or answer in writing if talking on the spot is hard for them.

**We tested it: worked first try.**
- **What came back:** An opening line ("I'd like to hear how you put your argument together. You can look at your essay and the packet as we talk."), then 6 questions in a table. They asked about the two reasons the student chose, both sources, the counterargument, the phrase "circadian misalignment," and what they'd revise.
- **What we checked:** None of the questions sounded like an accusation, and it went softer than we asked: it renamed our "worrying answer" column "An answer worth following up on." Each question could be answered by a student who wrote the essay, with the essay in front of them.
- **Your check:** Take its last paragraph seriously: the conversation can't prove who wrote the essay. Follow your school's academic integrity policy for what happens next.

**Sources:** [Liang et al., GPT detectors are biased against non-native English writers (arXiv, 2023; published in Patterns)](https://arxiv.org/abs/2304.02819), [Stanford HAI, AI detectors biased against non-native English writers](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers)

---

## NEW TOOLS

### 10. Google Drive now shows HTML files: make a one-page practice quiz with AI and share it from Drive
**Category:** Tools · **Grades:** 3-12 · **Tool:** Any chatbot, then Google Drive · **Takes about:** 10 min, plus 5 min to try every question yourself · **Slug:** interactive-practice-page-google-drive

**What's new:** Google announced on December 10, 2026 that Google Drive now opens HTML files as an interactive preview instead of showing a wall of code, with a gradual rollout that started December 8 and can take up to 15 days. Open an .html file in Drive on the web and it runs as a working page, under Drive's usual sharing settings. Everything has to be inside the one file: Google says outside images, styles, and other linked files won't load. It's for all Google Workspace users and personal Google accounts. That fits a self-checking practice page a chatbot can write for you.

**Prompt:**
> Make a single HTML file my [grade] students can use to practice [skill]. Put everything (styles and scripts) inside the one file, with no links to other websites, images, or fonts. Include [10] questions. Students type or pick an answer, click Check, and see whether it's right, with a one-sentence hint if it's wrong. Don't save a score, and don't ask for a name or a login. Use big text and make it work on a Chromebook. Solve every question yourself and make sure each has exactly one correct answer. Count an answer as right even if it has extra spaces or different capital letters. After the file, list every question with its answer so I can check them.

**How to share it:** copy the code into a plain text file, save it with a name ending in .html, upload it to Google Drive, and open it there to check it works. Before you share the link with your class, open it once from a student account on a Chromebook, since school settings can differ.

**Why it works:** A chatbot can write a working practice page in one go, and now Drive will open it like a web page instead of as code. Students get instant feedback, and the page is built to run without collecting names or saving answers. Asking for the answer list lets you check the math before students see it.

**We tested it: worked first try (we opened the page in Chrome; we didn't test it inside Google Drive).**
- **What came back:** One HTML file with 10 problems, from 12 x 3 to 79 x 9, a Check button for each, and an answer key. The hint breaks the number into tens and ones: "Hint: Multiply 70 and 9 each by 9, then add the two products."
- **What we checked:** We opened the file in Chrome and tried all 10 problems three ways. The right answer with extra spaces around it showed "Correct!", a wrong answer showed "Try again." with the hint, and a blank showed "Type an answer." The page had no outside links, saved nothing, and used 20-pixel text. All 10 answers in the key were right.
- **Your check:** Try every question yourself before sharing. The hint is the same for every wrong answer, so it doesn't catch a specific mistake.

**Sources:** [Google Workspace Updates, Preview HTML files natively in Google Drive (December 10, 2026)](https://workspaceupdates.googleblog.com/2026/12/preview-html-files-natively-in-google-drive.html), [Google Drive Help, View and open files](https://support.google.com/drive/answer/2423485)

---

### 11. Presentation practice checklist for students, and Speaker Coach coming to Learning Activities
**Category:** Tools · **Grades:** 6-12 · **Tool:** Any chatbot for the checklist, Microsoft Learning Activities for Speaker Coach · **Takes about:** 5 min · **Slug:** presentation-practice-checklist

**What's new:** In its December 8, 2026 update, Microsoft said Speaker Coach (from Speaker Progress in Teams for Education) is coming to Learning Activities, rolling out in December. Teachers can create a practice activity, and students rehearse a speech on their own and get a rehearsal report on pace, pitch, filler words, and body language, plus AI feedback on what they said. Whether your students can use it depends on your school's Microsoft 365 settings, so ask your tech team first, including who can see the recordings and reports and how long they're kept.

**Prompt:**
> My [grade] students are giving [length]-minute presentations on [topic]. Make a practice plan they can follow on their own before the real one: [3] practice runs, each with one focus (what to say, then how to say it, then timing). For each run, give a short checklist in words a [grade] student would use, of what to listen for when they play back their own recording. Include one way to cut filler words like "um" and "like," and one way to practice a strong first sentence. Then write 3 questions a classmate can ask after a practice run. Don't make it about memorizing a script word for word.

**Example from our test (8th grade, a 3-minute talk on an invention):**

**Run 2 · How to say it**

**Before you record:** When you feel an "um" or "like" coming, take a quick, quiet breath and keep going.

**On playback, listen for:**

- [ ] Can I hear every word clearly?
- [ ] Do I slow down when I get to the most important idea?
- [ ] Where did I use a quiet pause? Where could I try one next time?

**Why it works:** Students "practice" by reading their slides once in their head. Three runs with one focus each gives practice a purpose, and the checklist tells them what to listen for. If your school has Speaker Coach, it can measure the pace and filler words, and the checklist covers what it can't, like whether the main point is clear.

**We tested it: worked first try (we tested the checklist in a plain chat; we didn't test Speaker Coach).**
- **What came back:** A one-page plan with 3 runs, a "before you record" tip and a 3-item checklist for each, and 3 classmate questions. For the first sentence, it had students try two openings out loud, like "Before refrigerators, keeping milk fresh was a daily challenge," and keep the one that "makes you want to hear more."
- **What we checked:** Every checklist item was in student words, each run stuck to its one focus, and it steered away from a script: "Keep a few keywords on a note card so you can explain your ideas in your own words."
- **Your check:** The run 2 checklist doesn't ask students to count their "ums," so add that line if filler words are the big problem. Students who don't want to record themselves can practice with a partner instead.

**Sources:** [Microsoft Education Blog, What's New in Microsoft EDU, December 2026](https://techcommunity.microsoft.com/blog/educationblog/whats-new-in-microsoft-edu---december-2026/4576019)
