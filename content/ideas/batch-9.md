# Simple Teacher AI: Use Case Batch 9 (tested)

Researched 2026-12-26. Revised after a Codex review, then every prompt that could be tested in a plain chat was tested.

**Privacy rule for every card:** no student names or identifying details go into an AI tool. Removing names is not always enough: a small detail (a rare diagnosis, a family situation, a tiny class) can still identify a child. Use your district-approved tool, and when in doubt, describe a made-up student instead of a real one. The US Department of Education's [student privacy guidance](https://studentprivacy.ed.gov/faq/i-want-use-online-tool-or-application-part-my-course-however-i-am-worried-it-violation-ferpa) says to check with your school or district before using any online tool with student information.

**How we tested:** each prompt was filled in with a sample classroom (1st, 2nd, 3rd, 4th, 5th, 7th, 9th, 10th, or 11th grade, noted on each idea) and sent to OpenAI's GPT-6.2 model, the family behind ChatGPT, with no other context. Other chatbots and other grades may answer differently. We checked every answer: we worked every math problem with a script, counted the words in the read-aloud, checked every historical fact and date, checked every materials total and schedule, matched every poem quote against the poem with a script, and checked every statistic against the survey we pasted. Prompts that fell short were fixed and tested again. The unedited replies are in `use-cases-batch-9-test-outputs.md`.

**Results:** all 11 tested in a plain chat. 7 worked on the first try. 4 needed a better prompt, and all 4 now work. After a review, we also tightened 3 prompts that had already worked (opinion writing, exponential problems, and poetry analysis) and tested them again. The Learning Zone idea was tested with a made-up lesson typed to look like an export, not inside Learning Zone.

**One tip for every card:** if fractions or math symbols look strange when you paste them into a doc, add "write math as plain text, like 1/2" to the end of the prompt.

"Takes about" is our own estimate of hands-on time, including the time to check what comes back. It is not a researched stat.

---

## PLANNING

### 1. Presidents' Day activities for elementary: true stories, real thinking, and no cherry tree
**Category:** Planning · **Grades:** K-5 · **Subject:** Social studies · **Tool:** Any chatbot · **Takes about:** 10 min, plus 10 min to check the facts · **Slug:** presidents-day-activities

**Prompt:**
> Plan a [30]-minute Presidents' Day lesson for my [grade] class. The holiday is on [Monday, February 15, 2027]. Include: (1) a read-aloud of [200] words or fewer, in words a [grade] student understands, that says what the holiday is (its official federal name is Washington's Birthday), what a president's job is, and one true, specific story each about George Washington and Abraham Lincoln, with the year it happened. Pick stories historians agree really happened, not myths (no cherry tree, no wooden teeth). Before you write, check each story; if you are not sure it happened the way you tell it, pick a different one; (2) [5] discussion questions, from easy to harder, that ask students to think, not just remember; (3) one [10]-minute activity about what a president does or how a president is chosen, with no voting on real current politicians or parties. After the plan, write out every date, number, name, and fact about a president you used, one per line, and mark each one sure or (check). Don't quote a president unless you're sure of the exact words, and say where they said them.

**Why it works:** Presidents' Day lessons often run on myths (the cherry tree, wooden teeth) and on a holiday name that isn't the official one. Ruling out the myth and asking for true stories gets you something worth reading aloud, and keeping current politicians out keeps the activity about how the job works. The facts list makes checking quick.

**Example from our test (2nd grade):**

In 1789, George Washington stood on a balcony in New York City. People gathered in the street below. Washington made a promise called an oath to do his job and protect the Constitution, our country's basic set of rules. He was the first person to take that oath as president.

In 1864, Abraham Lincoln signed a bill to give California land that included Yosemite Valley. The law said the land had to be kept for people to visit and enjoy.

**We tested it: works after a fix.**
- **What came back first:** A 2nd grade lesson with the right holiday name, but the stories were weak. The Washington story was vague (he moved to Philadelphia and lived in a house "that had been home to a family with children"), and the Lincoln story was one it couldn't back up. It said so itself: "I made an error in the read-aloud. I can't verify the claim about Lincoln and free postage," then swapped in the true Grace Bedell beard letter. It still marked every fact on its list "sure."
- **What we changed:** Asked for a story "with the year it happened," that "historians agree really happened," and told it to check each story first and pick a different one if it wasn't sure.
- **What came back after:** A 185-word read-aloud (we counted with a script) with Washington's 1789 oath on the Federal Hall balcony in New York and Lincoln signing the 1864 Yosemite Grant. Both are true. The activity has partners play the president deciding whether to sign a made-up park bill, so no real politicians come up.
- **Your check:** It again marked all 29 facts "sure," so its sure-marks prove nothing: check the stories yourself (Mount Vernon and the National Park Service have both). Questions 1 and 2 are easy feelings questions; the harder thinking starts at question 4.

**Sources:** [U.S. Office of Personnel Management, Federal holidays](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/), [George Washington's Mount Vernon, The cherry tree myth](https://www.mountvernon.org/library/digitalhistory/digital-encyclopedia/article/cherry-tree-myth/)

---

### 2. Kindness activities for Random Acts of Kindness Week that every child can join
**Category:** Planning · **Grades:** K-5 · **Tool:** Any chatbot · **Takes about:** 5 min · **Slug:** kindness-activities

**Prompt:**
> Plan [5] kindness activities for my [grade] class for Random Acts of Kindness Week, [February 14-20, 2027], one per day, each [15] minutes or less. Use only things already in a classroom: no money, nothing from home, and no candy or food. Every student must be able to take part, including students who are shy or can't write much yet. No activity should single out a student, rank students, or ask anyone to share something private about their family. Mix kindness to classmates, to adults at school, and to the school or community. For each one, give the steps in words a [grade] student understands, what I need, and one question to ask afterward that gets kids thinking about how kindness feels to the person who gets it. Vary the activities so they don't all follow the same pattern (not five card-writing activities).

**Why it works:** Kindness week ideas online lean on things that cost money or leave someone out (candy grams, "kindness awards"). Naming the limits up front gets you activities every child can do with what's already in the room, and the follow-up question turns a nice moment into a short lesson.

**We tested it: worked first try.**
- **What came back:** Five activities for 1st grade, one a day: drawing a playground with a partner on one shared sheet while leaving room for each other, a thank-you mural for school helpers on the whiteboard, tidying the class library "for the next reader," inviting someone into a block-building game without words, and walking quietly past classes that are reading. Children who can't write yet draw, point, or answer by pointing to a face on the board.
- **What we checked:** No money, food, or anything from home. Nothing ranks or singles out a child. It mixed classmates, adults at school, and the school itself, and every activity was 10 to 15 minutes. Each follow-up question is about the other person, like "How might the next reader feel when they can find a favorite book all by themselves?"
- **A nice catch:** It noticed that Monday, February 15, 2027 is Presidents' Day: "If school is closed Monday, you can do Monday's and Tuesday's activities at different times on Tuesday."
- **Your check:** The block town needs building toys, which not every room has. The quiet hallway walk is closer to manners than kindness; swap it if you want five different kinds of kindness.

**Sources:** [Random Acts of Kindness Foundation, free Kindness in the Classroom lessons for educators](https://www.randomactsofkindness.org/for-educators), [CASEL, What is the CASEL framework?](https://casel.org/fundamentals-of-sel/what-is-the-casel-framework/)

---

### 3. Engineering design challenges for Engineers Week, with a fair test and the materials math done
**Category:** Planning · **Grades:** 3-8 · **Subject:** Science · **Tool:** Any chatbot · **Takes about:** 10 min, plus 10 min to check the materials and safety · **Slug:** engineering-design-challenges

**Prompt:**
> Give me [3] engineering design challenges for my [grade] class for Engineers Week ([February 21-27, 2027]), using only [materials I have, e.g. index cards, tape, paper cups, straws, string, pennies, a ruler, scissors]. Each must follow the design process: a problem, constraints (materials and time), a test with a number students measure (like how many pennies it holds), time to improve the design, and a second test. Give exact amounts of materials per group of [4], how long each part takes, and the total of each material for [6] groups. Say what makes a design succeed, in words a [grade] student understands, and the real science or engineering idea behind it. List every hazard. Tell me what could make the test unfair between groups (like pennies added at different speeds) and how to keep it fair. Warn me if any test might not show a difference between designs. The whole challenge, including cleanup, must fit in one [45]-minute class period. Before you finish, check that each design can really be built with the amounts and sizes you list (for example, whether one card is long enough to span a gap), and tell me if a challenge is likely too easy or too hard for [grade].

**Why it works:** "Build the tallest tower" is fun, but without a measured test and a second try, it isn't engineering. Asking for a number to measure, a redesign, and a fair-test check makes it a real design cycle, and the materials totals save you a trip to the supply closet with a calculator.

**We tested it: works after a fix.**
- **What came back first:** Three challenges for 5th grade (a penny bridge, a tower that holds a cup of pennies, a penny landing pad), with materials per group and totals for 6 groups that we checked (all right), a 40-minute schedule, fair-test rules, and a full hazard list. But the bridge had to cross a 15 cm gap using 3 x 5 inch index cards, which are only about 12.7 cm long, and it never said so.
- **What we changed:** Asked it to fit everything, cleanup included, in one 45-minute period, to check that each design can really be built with the sizes it lists ("whether one card is long enough to span a gap"), and to say which challenge is too easy or too hard.
- **What came back after:** A 45-minute schedule with 3 minutes for cleanup, a 4-inch gap ("A 5-inch card spans 4 inches with ½ inch resting on each support"), and an honest rating of each: the bridge is "the easiest challenge" and may max out at 50 pennies, and a new paper crane arm is "the hardest challenge," with a tip to demonstrate the fold if teams struggle. We checked every materials total and the timing again, and all were right.
- **Your check:** The bridge supports are stacks of 10 index cards, which are very low; books or blocks give the bridge more room to bend before it touches the table. It has the recorder scratch scores into a card with a ruler corner, since pencils weren't on our list: just hand out pencils. Test that masking tape comes off your tables cleanly.

**Sources:** [DiscoverE, Engineers Week](https://discovere.org/programs/engineers-week/), [NGSS, Grades 3-5 engineering design standards](https://www.nextgenscience.org/topic-arrangement/3-5engineering-design), [NGSS, Middle school engineering design standards](https://www.nextgenscience.org/topic-arrangement/msengineering-design)

---

### 4. Opinion writing prompts for elementary, with a graphic organizer and a model paragraph
**Category:** Planning · **Grades:** 2-5 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 5 min to read the list · **Slug:** opinion-writing-prompts

**Prompt:**
> Write [12] opinion writing prompts for my [grade] class. Each must be about something a [grade] student has real experience with and could give at least two reasons for, on either side, without looking anything up. No prompts about religion, politics, family money, or things only some kids have done (like trips or pets). Keep each prompt under 20 words, and vary the wording so they don't all start with "Should." Then make a one-page graphic organizer for opinion writing at [grade] level: opinion, [2] reasons, an example for each reason, and a closing, with a sentence starter for each part. Finally, write one model paragraph for one prompt at [grade] level, and a second version of the same paragraph that sounds like a real [grade] student wrote it, with two common mistakes: a reason that only repeats the opinion, and a reason with no example. Label both mistakes in a separate teacher key below the student version, not in the student version itself.

**Why it works:** Opinion prompts fail when kids have nothing to say ("Should we explore Mars?") or when only some kids have the experience. Ruling those out keeps every student in. The weak paragraph shows two mistakes young writers often make, so you can teach the fix instead of just naming it.

**Example from our test (3rd grade):**

1. Would you rather have one long recess or two short recesses?
2. Is it better to write a first draft in pencil or in pen?
4. Which is more fun to read, a funny story or a mystery?
10. Which helps you learn more, explaining your answer out loud or writing it down?

**We tested it: worked first try.**
- **What came back:** 12 prompts, all about school life every child shares (recess, seats, read-alouds, partner work), each 10 to 17 words (we counted with a script), with varied openings. The organizer has a sentence starter for each part ("One reason is that," "For example," "That's why I think"). The model paragraph argues for two short recesses with an example for each reason.
- **The weak version:** "My first reason is that I like having recess two times better than having it just once," which only repeats the opinion, and a second reason with no example.
- **What we changed:** After the review, we asked for the mistake labels in a separate teacher key, so students can find the mistakes themselves. Tested again, the labels moved to the key, each with a question to ask the writer: "Can you tell me about a time you missed the start of a game?"
- **Your check:** Both lists leaned on school routines (recess, seats, read-alouds). Every child shares those, but if you want more variety, ask for a few about games and books.

**Sources:** [Common Core State Standards, Writing standard W.3.1 (opinion pieces)](https://www.thecorestandards.org/ELA-Literacy/W/3/), [Reading Rockets, Persuasive writing (classroom strategy)](https://www.readingrockets.org/classroom/classroom-strategies/persuasive-writing)

---

### 5. Math journal prompts that make kids explain their thinking, with an answer key
**Category:** Planning · **Grades:** 2-5 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to check the answers · **Slug:** math-journal-prompts

**Prompt:**
> Write [10] math journal prompts for my [grade] class about [topic, e.g. comparing fractions]. Mix kinds: explain how you know, which one doesn't belong, find and fix a mistake, show it two ways, and a real-life question. Each should take about [5] minutes and be answerable in a few sentences or a drawing. Solve every prompt yourself and make sure each has exactly one correct answer. For which-one-doesn't-belong, either make sure only one choice fits the rule, or ask students to defend any choice they pick. For find-the-mistake prompts, use a mistake from a real misunderstanding and show the mistaken steps. Write math as plain text, like 3/4. Vary the wording so they don't all start the same way. Then give a short answer key: what a strong answer includes and the most likely wrong idea for each.

**Why it works:** Journal prompts are only useful if the math in them is right and the answer takes thinking to explain. Asking the AI to solve each one and to build mistakes from real misunderstandings cuts down on the nonsense errors AI likes to invent, though you still need to check the key. The answer key tells you what to look for when you read 25 journals.

**Example from our test (4th grade):**

2. Which one doesn't belong? Three of these fractions are greater than 1/2. Which one is less than 1/2? Show how you checked all four. 2/3, 3/8, 4/6, 5/9

8. Find and fix the mistake. Eli wrote, "I know eighths are smaller than sixths. So 5/8 < 3/6." Which part of Eli's thinking is correct? Fix the comparison and explain why.

**We tested it: works after a fix.**
- **What came back first:** 10 prompts on comparing fractions, with real-misunderstanding mistakes (comparing tops and bottoms separately; changing the denominator without the numerator). We worked every problem, and the math was right, but the which-one-doesn't-belong prompt had two right answers: 5/8 and 2/3 both miss 1 by more than 1/4. The key caught it ("Correction: 2/3 also fits") instead of fixing the prompt.
- **What we changed:** Asked it to make sure each prompt has exactly one correct answer, and for which-one-doesn't-belong, either make only one choice fit the rule or ask students to defend any choice.
- **What came back after:** 10 new prompts, and we worked all 10: one answer each, including 2/3, 3/8, 4/6, 5/9 above (only 3/8 is below 1/2) and a closer-to-1 question (5/6 vs 7/10) with the gaps shown as 5/30 and 9/30.
- **Your check:** A stray invisible character showed up inside one word of the answer key ("Fifths"), which can look odd when pasted; retype it if it does. Several "most likely wrong idea" entries are guesses, like choosing 2/3 "because it has the smallest numerator."

**Sources:** [NCTM, Principles to Actions (mathematical discourse and explaining reasoning)](https://www.nctm.org/PtA/), [Common Core State Standards, Grade 4 Number and Operations: Fractions](https://www.thecorestandards.org/Math/Content/4/NF/)

---

### 6. Career exploration activities for middle school: an interest survey, real jobs, and no made-up salaries
**Category:** Planning · **Grades:** 6-8 · **Tool:** Any chatbot · **Takes about:** 10 min, plus 5 min to check the job list · **Slug:** career-exploration-activities

**Prompt:**
> Plan a [45]-minute career exploration lesson for my [grade] class for CTE Month in February. Start with a short interest survey (10 questions, no right answers, nothing private) that students score themselves, and use the scores to point each student to [6] broad career areas. For each area, list 4 jobs, including at least one that usually starts with a certificate or apprenticeship instead of a 4-year degree, and one question a student could ask someone who does that job. Don't give salaries, job growth numbers, or years of school unless you say exactly where the number comes from. Instead, show students how to look a job up in the U.S. Bureau of Labor Statistics Occupational Outlook Handbook. Don't steer anyone toward or away from jobs based on gender. Count every survey question in the scoring, and check that the scoring table matches what you tell students about it. End with a 3-question exit ticket.

**Why it works:** Career lessons often stop at the jobs students already see around them. A self-scored survey gives every student a starting point, the certificate and apprenticeship jobs widen the list, and sending students to the Occupational Outlook Handbook teaches them where real pay and training numbers live instead of trusting a number the AI made up.

**We tested it: works after a fix.**
- **What came back first:** A full 45-minute plan: a 10-question survey ("Would you enjoy figuring out why a computer game keeps freezing?"), 6 career areas with 4 jobs each, a starred certificate or apprenticeship job in every area (electrician, plumber, EMT, dental assistant, barber, firefighter), an Occupational Outlook Handbook walkthrough, and no salaries or growth numbers. But the scoring didn't match its own directions: it said "Questions 3 and 10 each count in two areas," while the table counted question 8 twice and question 3 only once.
- **What we changed:** Asked it to count every survey question in the scoring and check that the scoring table matches what it tells students.
- **What came back after:** A new survey where each answer gives one point to one area, with a self-check for students: "Your six scores should add up to 10. Each area appears exactly five times in the scoring table." We counted, and that's true. The handbook walkthrough uses the real section names (What They Do, Work Environment, How to Become One), and the teacher script says "Anyone can explore any job here, regardless of gender."
- **Your check:** Look up a couple of the starred jobs in the handbook before class. Computer support specialist is starred, but the handbook lists several ways in, so it's a weaker example than electrician or dental assistant.

**Sources:** [U.S. Bureau of Labor Statistics, Occupational Outlook Handbook](https://www.bls.gov/ooh/), [ACTE, CTE Month](https://www.acteonline.org/cte-month/)

---

### 7. Exponential growth and decay word problems, with every step worked out
**Category:** Planning · **Grades:** 9-12 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to check the answer key · **Slug:** exponential-growth-decay-word-problems

**Prompt:**
> Write [8] exponential growth and decay word problems for my [Algebra 1] class, set in real situations (savings with interest, a population, a cooling drink, medicine in the body, a phone losing value). Mix growth and decay. Include at least two where students must find the multiplier from the story (like "loses 15% of its value each year" means multiply by 0.85), one with doubling or a half-life, and one that compares a linear option with an exponential one. Use realistic numbers, but don't claim they are real data. Don't let any answer match a number in the problem. Solve every problem yourself, round money to the cent, round people, animals, and other things you count to whole numbers, and round other answers to the nearest hundredth, and write all math as plain text, like 500(1.04)^3. Then give an answer key that shows the equation and each step, and for one problem show the most common wrong answer (like using 1.15 for a 15% decrease) and why it's wrong.

**Why it works:** The hard part of exponential word problems is turning words into a multiplier, so the prompt asks for problems that make students do exactly that. Showing each step makes the key quick to check, and the common-mistake problem gives you a ready-made discussion.

**Example from our test (Algebra 1):**

2. Phone resale value. You buy a phone for $800. Each year, it loses 15% of its value at the start of that year. How much will the phone be worth after 3 years?

8. Comparing two raises. Two jobs each start at $16 per hour. Job A gives you a $0.75 hourly raise every year. Job B increases your current hourly pay by 4% every year. After 8 annual raises, which job pays more per hour, and by how much?

**We tested it: worked first try.**
- **What came back:** 8 problems: savings, a phone losing value, a population, cooling tea (the difference from room temperature shrinks 20% every 5 minutes), medicine with a half-life, doubling bacteria, a leaking water tank, and a linear vs exponential comparison. The key shows the multiplier, the equation, and each step, and the phone problem shows the common wrong answer: "Using 900(1.15)^3 makes the phone gain 15% each year."
- **What we checked:** Every answer with a script, and all were right. No answer matched a number in its problem.
- **What we changed:** Round 1 gave "1,700.61 fish" and "11,200.00 bacteria," because we'd said to round everything to the hundredth. After the review, we added "round people, animals, and other things you count to whole numbers" and tested again: "About 532 rabbits," and all 8 new answers checked out.
- **Your check:** In the retest, the linear job wins ($22.00 vs $21.90 after 8 raises), so the exponential option doesn't always win; that's a great discussion question, but make sure it's what you want. Students will ask why the phone loses value "at the start" of each year; the wording is a little odd.

**Sources:** [Illustrative Mathematics, Algebra 1 Unit 5: Introduction to Exponential Functions](https://im.kendallhunt.com/HS/teachers/1/5/index.html)

---

### 8. TP-CASTT poetry analysis guide for any poem, with every claim backed by a quote
**Category:** Planning · **Grades:** 9-12 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to check the quotes · **Slug:** tpcastt-poetry-analysis

**Prompt:**
> Make a TP-CASTT poetry analysis guide for my [grade] class for the poem below. For each step (Title, Paraphrase, Connotation, Attitude or tone, Shifts, Title again, Theme), give the question students answer and a model answer for this poem. Every claim about the poem must quote the exact words it's based on, in quotation marks. Paraphrase in plain words, part by part, without adding meaning that isn't there. For tone and theme, give two different readings a student could defend with quotes if the poem supports two; if it really supports only one, say so instead of stretching. Give the line number with each quote. Write each theme as a full sentence, not one word. After the guide, list every quote you used, one per line, so I can check it against the poem. [paste the poem]

**Why it works:** TP-CASTT is a common way to walk students through a poem, but model answers are easy to fake with vague words like "hopeful." Requiring a quote for every claim keeps the guide tied to the poem, and two defensible readings for tone and theme show students that analysis is an argument, not a guess at the teacher's answer.

**We tested it: worked first try.**
- **What came back:** A full TP-CASTT guide for Emily Dickinson's "Hope" is the thing with feathers (11th grade), with a question and model answer for every step, a line-by-line paraphrase table ("Even in times of extreme difficulty, the bird never asked the speaker for a single crumb"), two tones (admiring; grateful), shifts at "And sweetest - in the Gale," "I've heard it," and "Yet," and two full-sentence themes, including "Hope can comfort people without asking anything of them in return."
- **What we checked:** Every quote against the poem with a script: 75 of 75 matched word for word.
- **What we changed:** After the review, we asked for a second reading only when the poem really supports one, and a line number with each quote. Tested again: 67 of 67 quotes matched, and we checked every line number by eye. It still gave two readings, which this poem supports.
- **Your check:** The model answers are strong enough that students may copy them, so give students the questions and keep the answers as your key. Test it on your own poem; a poem with no clear shift is where it might stretch.

**Sources:** [Poetry Foundation, "Hope" is the thing with feathers by Emily Dickinson](https://www.poetryfoundation.org/poems/42889/hope-is-the-thing-with-feathers-314)

---

## STUDENTS AND AI

### 9. Safer Internet Day lesson: what to tell an AI chatbot, and what to keep private
**Category:** Students and AI · **Grades:** 6-10 · **Tool:** Any chatbot · **Takes about:** 10 min, plus the class period · **Slug:** safer-internet-day-ai-lesson

**Before you teach:** you run the prompt and print the message cards, so students don't need a chatbot account. If students will use a chatbot later, check your district's rules and the app's own age limits first.

**Prompt:**
> Plan a [45]-minute Safer Internet Day lesson ([February 9, 2027]) for my [grade] class on what to share with an AI chatbot and what to keep private. Write [8] made-up messages a student might type to a chatbot (for example, homework help with their full name and school in it, a photo that shows a street sign, or something private about a friend). Students sort each one into: fine to send, send after removing something, or don't send. Give the answer key with the reason for each. Include at least two tricky ones, where there's no name but the details could still identify someone. Explain, in words a [grade] student understands, why what you type might be stored or seen by people, without claiming what any specific company does. Tell students to check the app's own privacy settings and age rules. Include what to do if a chatbot conversation makes them uncomfortable (tell a trusted adult). End with a 3-question exit ticket. Make it practical, not scary.

**Why it works:** Students are told "don't share personal information," but they rarely get practice spotting it when there's no name in the message. Sorting made-up messages, including tricky ones, builds the same habit teachers need for their own AI use. Not letting the AI make claims about specific companies keeps the lesson accurate as policies change.

**Example from our test (7th grade):**

"Can you write a cheer for me? I'm the only seventh grader who made the varsity team at the only high school in Lakebell County. I wear number 14."

"Help me plan when to finish my homework. Every Tuesday I get off the 4:15 bus at Juniper Lane and walk home alone past the old clock tower. I have 45 minutes before dinner."

**We tested it: worked first try.**
- **What came back:** A 45-minute plan with eight made-up messages, from a math question with a full name and school, to a tree photo showing a street sign and house number, to a screenshot of a friend's private chat. The two tricky ones are above, and the key explains them: "The day, time, stop, and landmark reveal where someone regularly walks alone. The chatbot only needs the 45-minute homework window." It added a good one we didn't ask for: a school sign-in code ("Don't send").
- **What we checked:** It made no claims about any company. It said "Depending on the app and its settings, people who work on the service may be able to review some chats." It told students to check the minimum age and whether they need a parent's permission, and gave them words for a trusted adult: "Something in this chat made me uncomfortable. Can you help me figure out what to do?" The timings add up to 45 minutes.
- **Your check:** The key says the varsity message is fine after removing details; some teachers would say don't send it at all, which is a good debate. The made-up messages use invented names; make sure none matches a student in your class.

**Sources:** [ConnectSafely, Safer Internet Day USA](https://safer.connectsafely.org/get-involved/), [Common Sense Education, AI literacy lessons](https://www.commonsense.org/education/collections/ai-literacy-lessons-for-grades-6-12)

---

### 10. Does AI make you think less? A class discussion built on a real survey of students
**Category:** Students and AI · **Grades:** 7-12 · **Tool:** Any chatbot · **Takes about:** 10 min, plus the class discussion · **Slug:** ai-critical-thinking-discussion

**What it's based on:** In a RAND survey of 1,214 young people ages 12 to 29 in December 2025 (published March 2026), 67 percent agreed that "The more students use AI for their schoolwork, the more it will harm their critical thinking skills," up more than 10 points in ten months. The share of students in middle school and up who used AI for homework rose from 48 percent in May 2025 to 62 percent in December 2025. RAND's first recommendation is for schools to talk with students directly about it.

**Before you teach:** you run the prompt; students work from what you print or project, so no student needs a chatbot account. Edutopia named it one of the most significant education studies of 2026.

**Prompt:**
> Plan a [30]-minute class discussion for my [grade] class on whether using AI for schoolwork helps or hurts thinking. Use only the survey findings I paste below for any numbers, and quote them exactly; don't add other statistics. Include: (1) a 2-minute intro that explains the findings in plain words and says what a survey of opinions can and can't prove; (2) [6] discussion questions from easy to harder, with at least one that asks students to argue the side they disagree with; (3) a sorting activity with [10] specific ways a student might use AI for homework, sorted into "does the thinking for me" or "helps me think more" (the report calls these cognitive offloading and cognitive augmentation), including at least two that could go either way depending on how they're used, with a short answer key; (4) a closing where each student writes one rule for their own AI use. Don't tell students AI is good or bad; let them decide with reasons. [paste the findings]

**Why it works:** Most AI rules are handed to students. This one starts with what students from middle school through college said, and two out of three agreeing that AI can hurt thinking is a strong opener for teenagers. The survey measures what students believe, not whether their thinking actually changed, and the prompt asks the AI to say so. The sort makes "it depends how you use it" concrete, and pasting the findings keeps the AI from inventing numbers.

**We tested it: worked first try.**
- **What came back:** A 30-minute 10th grade plan. The intro reads RAND's findings word for word, then says what a survey can't do: "These findings can't tell us whether students' thinking skills actually changed or whether AI caused a change." Six questions, including "Argue the side you disagree with." A sort of 10 homework uses, from "I paste in an algebra problem and copy the steps and answer" (does the thinking) to "I ask AI to find the first mistake in my geometry proof, then I explain the mistake and redo the proof myself" (helps me think). Two go either way, with what tips them: a chapter summary before reading, and an essay outline.
- **What we checked:** Every number in the reply against the findings we pasted, with a script. It added no statistics. The parts add up to 30 minutes.
- **Your check:** Reading the findings word for word is accurate but dense for a read-aloud; put them on a slide. The survey covered ages 12 to 29, so say "young people," as the plan does, not "high schoolers."

**Sources:** [RAND, More Students Use AI for Homework, and More Believe It Harms Critical Thinking (March 2026)](https://www.rand.org/pubs/research_reports/RRA4742-1.html), [Edutopia, The 10 Most Significant Education Studies of 2026](https://www.edutopia.org/visual-essay/the-10-most-significant-education-studies-of-2026/)

---

## NEW TOOLS

### 11. Microsoft Learning Zone closes January 15, 2027: export your lessons, then turn them into quizzes you can keep
**Category:** Tools · **Grades:** K-12 · **Tool:** Microsoft Learning Zone (export), then any chatbot · **Takes about:** 10 min per lesson · **Slug:** learning-zone-export-quiz

**What's new:** Microsoft is retiring Learning Zone, its app for making interactive lessons with AI. Since December 16, 2026, you can't create Learning Zone lessons from Teach in Copilot or attach new ones to Teams or LMS assignments. You can still use and export your lessons through January 15, 2027. From January 16, every lesson link and join code shows "This lesson is no longer available." In Learning Zone, go to Lessons and select Export all. You get a ZIP file with a folder for each lesson you own: a PDF of the lesson with every slide and the correct answers, and, if you assigned it, an Excel workbook of learner results. Lessons a colleague shared with you aren't included unless you copy them into My lessons first. Microsoft says interactive lessons will come to Teach in Copilot "in the coming months."

**Before you paste:** paste only the text of the lesson PDF. Never paste the learner results workbook: it lists each student's scores. Read the PDF text before you paste it, in case a slide has a student's name on it. Keep the PDFs as teacher copies, since they show the answers, and store the ZIP (with its results workbooks) in your school's approved storage, such as your school OneDrive.

**Prompt:**
> Below is the text from a lesson I exported from Microsoft Learning Zone (slides and answer key). Turn its exercises into [10] quiz questions I can paste into [Microsoft Forms or Google Forms]. Keep my questions and answers word for word where you can. Mark any question you changed with (changed) and say why. Keep the correct answers from my answer key; if you think an answer in my key is wrong, tell me, but don't change it. Use multiple choice with 4 options or short answer, and write each one as: question, options, correct answer. If the export is missing an answer, say so instead of guessing. [paste the lesson text]

**Why it works:** The PDF keeps your lesson, but not as something students can take. This turns it back into a quiz you can rebuild in Forms. Keeping your wording and your key, and flagging anything that looks wrong instead of fixing it quietly, means you stay in charge of the answers.

**We tested it: worked first try (with a made-up lesson typed to look like an export, not a real Learning Zone file).**
- **What came back:** 8 questions ready for Google Forms from a 5th grade lesson on comparing fractions. We planted two problems: an answer key that said 1/3 is greater than 3/8, and a question with no answer. It caught both at the top: "Question 2's key lists B) 1/3, but 3/8 is greater. With a common denominator, 3/8 = 9/24 and 1/3 = 8/24. I kept B as requested. Question 6 has no answer in the export." It did not guess the missing answer.
- **What it changed:** It added a fourth choice to two three-choice questions and turned a true/false item into short answer, marking each one (changed) with the reason. The other questions kept our wording.
- **Your check:** Fix the wrong key yourself before you build the Form, since it kept the wrong answer as told. Delete any added choices you don't want. Check how your real PDF's text pastes; slide layouts can scramble.

**Sources:** [Microsoft Support, Microsoft Learning Zone is retiring](https://support.microsoft.com/en-us/education/learning-zone/microsoft-learning-zone-retirement)
