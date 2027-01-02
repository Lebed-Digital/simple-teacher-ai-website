# Simple Teacher AI: Use Case Batch 10 (tested)

Researched 2027-01-02. Revised after a Codex review, then every prompt that could be tested in a plain chat was tested.

**Privacy rule for every card:** no student names or identifying details go into an AI tool. Removing names is not always enough: a small detail (a rare diagnosis, a family situation, a tiny class) can still identify a child. Use your district-approved tool, and when in doubt, describe a made-up student instead of a real one. The US Department of Education's [student privacy guidance](https://studentprivacy.ed.gov/faq/i-want-use-online-tool-or-application-part-my-course-however-i-am-worried-it-violation-ferpa) says to check with your school or district before using any online tool with student information.

**How we tested:** each prompt was filled in with a sample classroom (2nd, 3rd, 4th, 7th, or 10th grade, or Algebra 1, noted on each idea) and sent to OpenAI's GPT-6.3 Astra model, one of the models behind ChatGPT, with no other context. Other chatbots and other grades may answer differently. We checked every answer: we solved every system and balanced every equation with a script, worked the circle and multiplication problems, added up every schedule, counted the days in every calendar, matched quotes to their passages with a script, and looked up the main dates and dollar amounts in the biographies. Prompts that fell short were fixed and tested again. The unedited replies are in `use-cases-batch-10-test-outputs.md`.

**Results:** all 11 tested in a plain chat. 7 worked on the first try. 4 needed a better prompt, and all 4 now work. After a review, we also tightened 2 prompts that had already worked (state test review and balancing equations) and tested them again. For the Gemini Notebook idea, we tested the directions, listening sheet, and checklist. We did not make the audio itself.

**One tip for every card:** if fractions or math symbols look strange when you paste them into a doc, add "write math as plain text, like 1/2" to the end of the prompt.

"Takes about" is our own estimate of hands-on time, including the time to check what comes back. It is not a researched stat.

---

## PLANNING

### 1. Read Across America activities that are about reading, not just dressing up
**Category:** Planning · **Grades:** K-5 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min · **Slug:** read-across-america-activities

**Prompt:**
> Plan [5] Read Across America activities for my [grade] class, one a day for the week of [March 1-5, 2027], each [15] minutes or less. Every activity must have students reading, listening to, or talking about a real book, not only crafts, costumes, or snacks. Each must work with any book from our classroom library, so don't name specific books or authors. Use only paper, pencils, and books we have. Nothing from home, no costumes, no prizes, and no counting who read the most. Students who can't read on their own yet must be able to join in every activity. On at least [2] of the days, students pick and hold their own book instead of listening to me read. For each day, give the steps in order with minutes for each step, the exact words I say to start it, and one question that gets students talking about the book. Make the five days different from each other: no two should have the same kind of task. Check that the minutes for each day add up to [15] or less.

**Why it works:** Read Across America Day is March 2, 2027, and many schools celebrate all week. The week fills up fast with dress-up days that cost families money and don't involve much reading. Ruling those out, and asking for activities that work with any book, gets you five short plans you can run with what's on your shelf.

**We tested it: works after a fix.**
- **What came back first:** Five 2nd grade activities that fit every rule (no costumes, prizes, or reading counts). But all five had the teacher reading aloud from one book. Over the whole week, no child ever picked up a book.
- **What we changed:** Asked for at least two days where students pick and hold their own book.
- **What came back after:** Three days with their own books (book detectives, partner "book tours," and recommending a book to a friend) and two read-aloud days (drawing what you imagine, and acting out a part with frozen poses). Each day has a way in for kids who can't read on their own yet, like pointing to a picture. We added up the minutes: 12, 15, 14, 13, and 15.
- **Your check:** Two minutes for a whole class to choose books is tight. Put a few on each table first.

**Sources:** [NEA, Read Across America](https://www.nea.org/professional-excellence/student-engagement/read-across-america), [Reading Rockets, NEA's Read Across America](https://www.readingrockets.org/books-and-authors/literacy-calendar/neas-read-across-america)

---

### 2. Women's History Month activities: "Who am I?" biography cards with facts you can check
**Category:** Planning · **Grades:** 3-6 · **Subject:** Social studies · **Tool:** Any chatbot · **Takes about:** 10 min, plus 20 min to check the facts · **Slug:** womens-history-month-activities

**Prompt:**
> Make [6] "Who am I?" biography cards for my [grade] class for Women's History Month. The theme is [women in business and money]. Choose real American women from different times and backgrounds who clearly fit the theme, and check each one against the theme before you write. Use only women whose stories are told by a museum, the National Park Service, or the Library of Congress. For each woman, write: (1) three clues, from hard to easy, that don't give any part of her name, even inside the name of a company or product; (2) a biography of [60] to [80] words, in words a [grade] student understands, about one specific thing she did, the year, and a problem she had to solve; (3) one question that asks students to think, not just remember. Don't use quotations. Don't say anyone was "the first" unless you give the exact wording of the claim (first at what, and where). Check that the three clues together point to only her. After the cards, make a fact table with every fact you used in the clues and biographies, not only the dates, one per line, and the museum or organization where I can check each one. Mark any fact you are not sure of with (check). Don't make up web addresses.

**Why it works:** Women's History Month starts March 1. The National Women's History Alliance's 2027 theme is "Financial Literacy, Liberation, and Leadership: Women in Business." The clues make it a game you can play in the last five minutes of class, and the fact table gives you a list to check instead of a hunt.

**Example from our test (4th grade):**

Clue 1: I grew up on the Blackfeet Indian Reservation in Montana.

Clue 2: I worked as a tribal treasurer and helped start a bank.

Clue 3: In 1996, I helped bring a major court case against the United States government over money belonging to Native American people.

Answer: Elouise Cobell

**We tested it: works after a fix.**
- **What came back first:** Six 4th grade biographies, all on theme. But the easy clue for Madam C. J. Walker said she trained women "known as Walker Agents," which gives away her name. The fact table also listed only the dates, so most of what you'd need to check wasn't on it.
- **What we changed:** Asked for clues with no part of her name, even inside a company name, and a table with every fact, marking any it wasn't sure of.
- **What came back after:** Elizabeth Keckley, Maggie Lena Walker, Madam C. J. Walker, Mary McLeod Bethune, Ruth Handler, and Elouise Cobell, with no names in the clues. Each biography is 64 to 69 words (we counted with a script). The main dates and dollar amounts we looked up held up, like Keckley's $1,200 in 1855 and Cobell's $3.4 billion settlement in 2009.
- **Your check:** The table is long: 91 facts, and only 5 marked (check). Start with the dates and dollar amounts. It names a museum or park site for each fact, but it hadn't opened any of them, so treat those as places to look, not proof. Mary McLeod Bethune started a school, so she's a looser fit for "business."

**Sources:** [National Women's History Alliance, 2027 theme](https://nationalwomenshistoryalliance.org/2027-national-womens-history-month-theme-officially-confirmed-as-financial-literacy-liberation-and-leadership-women-in-business/), [National Park Service, Maggie L. Walker](https://www.nps.gov/people/maggie-l-walker.htm)

---

### 3. Pi Day activities for middle school: measure real circles and find pi yourselves
**Category:** Planning · **Grades:** 6-8 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 10 min, plus 10 min to check the math · **Slug:** pi-day-activities

**Prompt:**
> Plan a [45]-minute Pi Day lesson for my [grade] math class on [Friday, March 12, 2027]. Students work in groups of [4] to measure round objects with string and a ruler, divide the distance around by the distance across, and see what they get. Use only [string, rulers, paper, calculators, and round things already in a school]. Include: (1) a minute-by-minute plan that adds up to [45], with cleanup; (2) a data table for students, plus one filled in with made-up but realistic measurements for [5] objects in centimeters, so I know what to expect, with each ratio worked out to the nearest hundredth; (3) the measuring mistakes that will push the answer too high or too low, and how I'd spot each one in a group's numbers; (4) [4] circle problems from easy to hard that use things students know, each with exactly one correct answer, solved step by step using 3.14; (5) one question for students who finish early that can't be answered by looking it up. Don't have students recite digits of pi. Write all math as plain text, like 3.14 x 8 = 25.12. Work every calculation twice before you answer.

**Why it works:** Pi Day is Sunday, March 14, 2027, so you'll need to pick Friday or Monday. Reciting digits is fun for a few kids. Measuring circles lets everyone find out that the same number keeps turning up, and the list of measuring mistakes tells you what to say when a group gets 2.7.

**We tested it: worked first try.**
- **What came back:** A 45-minute 7th grade plan with 3 minutes of cleanup. It tells you to "Keep 3.14 a secret for now." The made-up data looks like real student work: 3.17 for a bottle cap, 3.10 for a tape roll, and an average that rounds to 3.14.
- **The best part:** A chart of what wrong answers mean. Around 6.28, they measured the radius or wrapped the string twice. Around 0.32, they divided in the wrong order. It also explains why small objects give wilder answers.
- **What we checked:** Every division and all four circle problems (a cookie, a plate, a bike wheel, and string around signs). All were right, and the minutes add up to 45.
- **Your check:** Five objects in 14 minutes is a lot; three may be plenty. A wall clock's string is about 75 cm, so groups will need to move a 30 cm ruler. The first problem reuses the numbers from our sample math in the prompt (3.14 x 8).

**Sources:** [Exploratorium, Pi Day activities](https://www.exploratorium.edu/pi/activities), [NASA JPL, Pi Day activities for the classroom](https://www.jpl.nasa.gov/edu/resources/collection/pi-day-activities-for-the-classroom/)

---

### 4. State test review plan: a calendar that spends the most time where it counts
**Category:** Planning · **Grades:** 3-8 · **Tool:** Any chatbot · **Takes about:** 15 min, including finding your state's test blueprint · **Slug:** state-test-review-plan

**Before you paste:** use class totals only, like "9 of 24 missed this." No names, no student rows, and no scores for small groups that could point to one child. If almost everyone or almost no one missed a topic, a total can still give someone away, so write "most" or "few" instead. Never paste real questions from a secure state test.

**Prompt:**
> Make a state test review calendar for my [grade] [subject] class. I have [15] minutes a day on these school days: [list the dates, leaving out days off]. The test blueprint gives these topics this share of the points: [paste topics and percents, or ranges]. On our last check, this many of my [24] students missed each topic: [topic: number who missed it]. First, decide how many days each topic gets, using both the blueprint and what my class missed, and show your reasoning in a small table so I can change it. Then make the calendar, one row per date: the topic, what students do in the [15] minutes, and what I look at to see if it worked. Rules: come back to each topic on at least two days that are not next to each other; mix in short review of earlier topics; no more than one day a week of silent practice questions; the last day before the test is light. If I don't have enough days to follow every rule, tell me which rule breaks and what you'd give up, before you make the calendar. Count the days in your calendar for each topic and check that they match your table. Don't tell me what is on the real test beyond the blueprint I pasted.

**Why it works:** Test review often turns into starting at chapter 1 and running out of time. Your state's blueprint (search your state's name plus "test blueprint") says how much each topic counts. Putting that next to what your class missed gives you a plan you can defend, and the US Department of Education's research arm recommends spacing review out over time instead of doing it all at once.

**We tested it: worked first try.**
- **What came back:** A 19-day 4th grade calendar for March. Fractions and word problems got 5 days each, place value 4, measurement 3, and geometry 2. Word problems got as many days as fractions, even though they count for less, because 14 of 24 students missed them. It showed the math so you can change it. Almost every day opens with a 3-minute review of something earlier.
- **What we checked:** The weighting math, every date against its table, and the days per topic. All matched, and it skipped the day off.
- **What we changed:** After a review, we let you paste ranges (many blueprints say "25-35%") and told it to say so if the days don't fit the rules. Then we gave it only 8 days. It covered two topics a day, used the middle of each range, and every day still added up to 15 minutes.
- **Your check:** It picks the skills inside each topic (like equivalent fractions) from general 4th grade math. Swap in what you've really taught. Two topics in 15 minutes moves fast.

**Sources:** [Edutopia, Teacher tips for state test prep](https://www.edutopia.org/article/teacher-tips-state-test-prep/), [Institute of Education Sciences, Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/PracticeGuide/1)

---

### 5. Making inferences passages: short stories where the answer is never stated
**Category:** Planning · **Grades:** 3-6 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to check the clues · **Slug:** making-inferences-passages

**Prompt:**
> Write [4] short passages for my [grade] class to practice making inferences. Each passage is [60] to [90] words, at a [grade] reading level, with everyday situations any student would understand. In each one, leave one important thing unsaid (how someone feels, where they are, what just happened, or why someone did something), and put in at least three clues that point to it. Never state the answer or use a word that gives it away. After each passage, write one inference question and a sentence starter: "I think ___ because the text says ___." Then, in a separate teacher key, give: the best inference, the exact words from the passage that are the clues, one reasonable answer a student might give that the clues don't fully support, and what to ask that student. If a passage has a second answer the clues support just as well, either add a clue that rules it out or tell me to accept both. Make the four passages about four different kinds of inference, and don't start them all the same way. Go from easier to harder: in the last two, no single clue should be enough, so students have to put clues together. Check that each question still makes sense after the last sentence of its passage.

**Why it works:** Lots of inference worksheets give the answer away in the passage or have an answer no child could reach. Asking for three clues, and making the AI list the exact words, lets you check that the answer can really be worked out. The "reasonable but not supported" answer gets you ready for the one you'll hear most.

**Example from our test (4th grade):**

When Ben came back from the office, two book titles were written on the board. There were fourteen tally marks under one title and nine under the other. Ben counted twenty-three students in the room besides himself. His teacher handed him a piece of paper and asked him to write down the title he liked better. After Ben handed it back, she added one more mark to the board.

What had the class been doing while Ben was at the office?

**We tested it: works after a fix.**
- **What came back first:** Four 4th grade passages with real clues, but most were easy. One had a dog with turkey on its chin next to an empty plate. Another asked "Where is Noah?" after the last sentence said he "headed home."
- **What we changed:** Asked for passages that go from easier to harder, where no single clue is enough in the last two, and told it to check that each question still makes sense at the end.
- **What came back after:** The third passage, shown above, is a real puzzle: students have to add 14 and 9, match it to 23 classmates, and notice the new mark. All 21 clues in the key are word for word from the passages (we checked with a script), and each passage is 68 to 73 words.
- **Your check:** The last one asks why Ava asked a new student for help folding a paper plane. The key says to accept more than one answer, and you should. The library passage is still an easy one.

**Sources:** [Reading Rockets, Inferencing](https://www.readingrockets.org/classroom/classroom-strategies/inferencing), [Common Core State Standards, Reading Literature grade 4](https://www.thecorestandards.org/ELA-Literacy/RL/4/)

---

### 6. Would you rather math questions where the better deal isn't obvious
**Category:** Planning · **Grades:** 2-5 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to check the math · **Slug:** would-you-rather-math-questions

**Prompt:**
> Write [8] "Would you rather" math questions for my [grade] class that practice [skill, e.g. multiplication and division within 100]. Each gives two choices, and students have to do math to compare them before they pick. Make the choices close enough that you can't tell by looking. In at least [3] of the questions, a student could sensibly pick the smaller amount for a real reason, like less work or less waiting. Use things [grade] students care about, but nothing about money their family has. Keep each question under [35] words. Don't put the answer or a hint in the question. Work out both choices yourself. Then give a key with the math for each choice as plain text, like 6 x 8 = 48, which choice is more and by how much, and one good reason a student might give for picking the other one. Check that the two choices in a question never come out equal, and that every number fits the skill I named.

**Why it works:** Students have to do the math before they can have an opinion, and then they get to argue about it. John Stevens' free site Would You Rather Math made the routine popular. This makes a set that fits the exact skill you're teaching this week.

**Example from our test (3rd grade):**

1. Would you rather get A) 7 sheets of 7 dinosaur stickers each or B) 6 sheets of 8 superhero stickers each?
4. Would you rather wait your turn behind A) 42 students who ride in groups of 7 or B) 40 students who ride in groups of 8?
5. Would you rather build a tower with A) 6 bags of 6 blocks each or B) 5 bags of 7 blocks each?
7. Would you rather complete A) 3 sets of 3 jumping jacks or B) your share of 64 jumping jacks divided equally among 8 students?

**We tested it: worked first try.**
- **What came back:** Eight 3rd grade questions on multiplication and division within 100. The two choices are never more than 2 apart, so kids can't just eyeball it: 7 x 7 = 49 stickers or 6 x 8 = 48.
- **What we checked:** All 16 answers, and all were right. No pair came out equal. In at least three, picking the smaller number makes sense, like fewer jumping jacks or a shorter line.
- **Your check:** One question is worded oddly ("clean up 56 crayons shared equally among 7 students"). Change it to "your share of 56 crayons." A few reasons in the key are only about taste ("I like superheroes more"), so ask students for a reason that uses the numbers too.

**Sources:** [Would You Rather Math, by John Stevens](https://www.wouldyourathermath.com/), [Common Core State Standards, Standards for Mathematical Practice](https://www.thecorestandards.org/Math/Practice/)

---

### 7. Systems of equations word problems with clean answers and a full key
**Category:** Planning · **Grades:** 8-10 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 5 min, plus 15 min to check the key · **Slug:** systems-of-equations-word-problems

**Prompt:**
> Write [8] systems of equations word problems for my [Algebra 1] class. Mix the types: tickets or items sold, two plans with a starting fee and a rate, a mixture, two people or vehicles moving, and a perimeter or number puzzle. Include at least [2] that are easiest by substitution and [2] that are easiest by elimination. Also include one where the two lines never meet, set in a story where "no solution" makes sense. Each of the others must have exactly one answer, and the answer must make sense in the story (no half people, no negative time). Don't tell students which method to use. Don't let an answer match a number given in the problem. In a separate key, for each problem: say what each variable stands for, write both equations, solve step by step, and check the answer in both equations. Then answer the question in a sentence with units. For two of the problems, show a mistake students often make when they write the equations. Write all math as plain text, like 3x + 2y = 18.

**Why it works:** The hard part for students is turning the story into two equations, so the key starts there. Making the AI plug each answer back into both equations gives you a quick check: if the two sides don't match, you've found a mistake.

**Example from our test (Algebra 1):**

1. A school sells adult tickets for $8 each and student tickets for $5 each. The school sells 90 tickets and collects $564 in ticket sales. How many adult tickets and student tickets were sold?

5. A rectangular school garden has a perimeter of 84 feet. Its length is 3 feet more than twice its width. What are the length and width of the garden?

7. Fitness First charges a $12 registration fee plus $3 per visit. Active Life charges a $20 registration fee plus $3 per visit. After how many visits will the total cost of the two gym memberships be equal? Explain your answer.

**We tested it: worked first try.**
- **What came back:** Eight problems: tickets, kayak rentals, a juice mixture, two bike riders, a garden's perimeter, school supplies, gym memberships that never cost the same, and a number puzzle. The key names the variables, writes both equations, solves, and checks the answer in both.
- **What we checked:** We solved all eight with a script. Every answer matched, all are whole numbers, and the gym problem really has no solution.
- **The mistakes it showed:** Switching the two ticket prices, and writing 0.28 instead of 0.28(50) in the mixture problem.
- **Your check:** In the school supplies problem, a folder costs $7 and a notebook costs $6, which will get some looks. The key has the "no solution" problem solved one way; have students graph it too, so they see the parallel lines.

**Sources:** [Illustrative Mathematics, Algebra 1 Unit 2: Linear Equations, Inequalities, and Systems](https://im.kendallhunt.com/HS/teachers/1/2/index.html)

---

### 8. Balancing chemical equations practice, sorted from easy to hard, with atom counts to check
**Category:** Planning · **Grades:** 8-11 · **Subject:** Science · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to check the key · **Slug:** balancing-chemical-equations-practice

**Prompt:**
> Make a balancing chemical equations practice page for my [grade] [chemistry] class with [12] real reactions: [4] easy, [4] medium, and [4] hard. Use only reactions that really happen, with correct formulas. Easy ones need only one or two numbers added. Medium ones need several. Hard ones include a polyatomic ion or an odd-even problem, like burning ethane. In exactly one equation, every blank should be 1. Don't tell students which one. Put a blank in front of every formula and leave every blank empty, in plain text, like ___ H2 + ___ O2 -> ___ H2O. Then, in a separate key, give each balanced equation with the smallest whole numbers, the type of reaction, and a table that counts the atoms of each element on both sides. After the key, show one common wrong answer where a student changed a small number inside a formula instead of adding a number in front, and explain in two sentences why that changes the substance. Count every atom again before you answer.

**Why it works:** Balancing is easy to check and easy to get wrong, for students and for AI. The atom-count table lets you check a whole key quickly, and students can use the same table to check themselves.

**Example from our test (10th grade), with the blanks still to fill in:**

Easy: Mg + HCl -> MgCl2 + H2

Medium: Al + HCl -> AlCl3 + H2

Medium: NH3 + O2 -> NO + H2O

Hard: C2H6 + O2 -> CO2 + H2O

Hard: Fe2(SO4)3 + KOH -> Fe(OH)3 + K2SO4

**We tested it: worked first try.**
- **What came back:** 12 real reactions in three levels, with a key and an atom count for each one. The common mistake it chose is the one to teach: changing H2O to H2O2 balances the equation but turns water into hydrogen peroxide.
- **What we checked:** We counted the atoms in every equation with a script, both times we ran it. All 24 were balanced with the smallest whole numbers.
- **What we changed:** Our first prompt said to write every equation unbalanced and also include one that was already balanced. It worked around that, but we fixed the wording ("in exactly one equation, every blank should be 1") and tested again.
- **Your check:** The key doesn't point out which equation has all 1s (it was the third one, CaCO3). Look over the reaction types too, and make sure they match the names you teach.

**Sources:** [PhET, Balancing Chemical Equations simulation (free)](https://phet.colorado.edu/en/simulations/balancing-chemical-equations), [NGSS, HS-PS1-7](https://www.nextgenscience.org/pe/hs-ps1-7-matter-and-its-interactions)

---

### 9. Ethos, pathos, logos examples that students have to argue about
**Category:** Planning · **Grades:** 8-12 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 5 min to check the key · **Slug:** ethos-pathos-logos-examples

**Prompt:**
> Write [12] short examples of persuasion for my [grade] class to sort into ethos, pathos, and logos. Each is [1 to 3] sentences from a made-up ad, speech, email, or post about something teenagers know. Don't use real brands, real people, or real politics. Any statistic or expert must be clearly made up for the exercise, and say so at the top of the page. Make [8] with one clear main appeal and [4] that mix two appeals, so students can disagree. Don't use giveaway words like "expert," "heartbreaking," or "statistics" in every example. Include [3] where the appeal is weak or misleading, such as a famous person talking about something they know nothing about, or a number that doesn't prove the point. Mix up the order. Then, in a separate key, name the main appeal, the exact words that show it, and, for the mixed ones, the case for each side. For the [3] weak ones, say what is wrong with them. End with one writing task: students rewrite one example using a different appeal.

**Why it works:** Most practice sets are so obvious ("9 out of 10 doctors agree") that students sort by keyword. Mixed and misleading examples make them point to the words and defend a choice, which is the same thing they have to do in a rhetorical analysis essay.

**Example from our test (10th grade):**

1. School speech: Imagine walking into the cafeteria every day and having nowhere to sit. One invitation to your table could change someone's entire school year.

2. Backpack advertisement: The TrailCore backpack costs $60 and lasts four years. Buying a $25 replacement every year would cost you $100 over the same period.

7. Study app advertisement: More than 50,000 students have downloaded StudySpark. That proves it's the most effective study app available.

**We tested it: worked first try.**
- **What came back:** 12 made-up examples for 10th grade, with a note at the top that every person, product, and number is invented. Eight are clear and four are mixed. The weak ones are good: a singer selling memory vitamins, an app that says 50,000 downloads "proves" it works, and a prom ad that tells students they'll be forgotten.
- **What we checked:** Every quoted phrase in the key against the examples, with a script: 17 of 17 matched.
- **Your check:** Number 12 (driving instructors with "500 hours of professional training") is called a mix of ethos and logos, but most students will say ethos, and they'd have a good case. The prom ad and the one about having nowhere to sit at lunch may hit close to home for some students. Swap them if you need to.

**Sources:** [Purdue OWL, Rhetorical strategies](https://owl.purdue.edu/owl/general_writing/academic_writing/establishing_arguments/rhetorical_strategies.html)

---

## STUDENTS AND AI

### 10. AI makes up sources. A lesson where students catch the fake citations.
**Category:** Students and AI · **Grades:** 8-12 · **Tool:** Any chatbot · **Takes about:** 20 min, plus the class period · **Slug:** ai-fake-citations-lesson

**Before you teach:** you run the prompt and print the list, so no student needs a chatbot account. Start with [4] real sources you have opened yourself, from your library database. Students need a way to search, such as your library database or Google Scholar.

**Prompt:**
> Make a [45]-minute lesson for my [grade] class on checking citations an AI tool gives you. Below are [4] real sources I have checked myself. Make a numbered list of [8] citations for students to investigate, all in the same format: two of my real sources copied exactly; two of my real sources with one detail changed, a different kind of detail in each (for example, the year in one and an author in the other); and four invented ones that look real but use made-up authors, made-up titles, and made-up journal names. Don't use any other real person, article, or journal. Mix up the order and don't mark which is which. Let students answer "can't tell yet" if they say what they'd try next. Then give: (1) a student checklist of [5] steps for checking a citation, where step 1 is searching the exact title, and a later step is opening the source to see if it really says what the AI claimed; (2) a minute-by-minute plan that adds up to [45]; (3) a teacher key that labels each citation real, changed, or invented, and for the changed ones gives the original detail and the wrong one; (4) one made-up AI claim about one of my real sources that says more than its title supports, for students to check against the source; (5) a discussion question about why a fake citation can look so convincing. Explain in plain words why chatbots can make up sources, without giving any statistics. Remind me to search every invented title myself before class. [paste your 4 sources]

**Why it works:** Telling students "AI makes things up" doesn't stick. Searching for an article that doesn't exist does. The changed citations matter most: [Boston University's library](https://library.bu.edu/gen-ai/verifying-citing) warns that AI often gets titles or years slightly wrong, so a real-looking result isn't the end of the check.

**We tested it: works after a fix.**
- **What came back first:** A full 10th grade lesson. But both "changed" citations had the same kind of mistake, a wrong year, so students could catch the second one without thinking.
- **What we changed:** Asked for a different kind of mistake in each, let students answer "can't tell yet," and added a made-up AI claim for them to check against a real article.
- **What came back after:** One wrong year and one wrong page number. The made-up claim says a real study "proved that all high school students who take handwritten notes earn higher final grades in every subject," and students list what goes too far. We checked every citation against the four we pasted. The minutes add up to 45.
- **The fakes:** We searched the four invented articles and journals and found no matches. Yours will be different, so search them yourself.
- **Your check:** Eight citations in 15 minutes is too many for one pair. Give each pair three. It also uses the first real citation for the demo, so that one's answer is given away.

**Sources:** [Boston University Libraries, Verifying and citing generative AI](https://library.bu.edu/gen-ai/verifying-citing)

---

## NEW TOOLS

### 11. Gemini Notebook can now make audio scenes with sound effects. Write the directions so it sticks to your notes.
**Category:** Tools · **Grades:** 5-12 · **Tool:** Gemini Notebook (18 and older), plus any chatbot for the directions · **Takes about:** 20 min, including listening to all of it · **Slug:** gemini-notebook-immersive-audio-overview

**What's new:** On December 18, 2026, Google added an Immersive format to Audio Overviews in Gemini Notebook (the app that used to be NotebookLM). Instead of two hosts chatting, it makes a scene with several speakers, music, and sound effects, and you can ask for a tone or a type of show. It's in beta, it's only for users 18 and older, and Google's help page says it's still rolling out, so you may not see it yet. That means you make it, and students listen. To find it: open a notebook, go to the Studio panel, choose Audio Overview, and look for Immersive.

**Before you start:** use only teaching notes, with no student work, names, or comments in them. Your notes go into two AI tools, so make sure your district allows both.

**Before you share it:** Google says Audio Overviews "may contain inaccuracies or audio glitches." Listen to the whole thing first. Sharing by public link is turned off for school accounts, so download the audio and post the file where your students already get their work.

**Prompt (for any chatbot, before you open Gemini Notebook):**
> I'm going to make an Immersive Audio Overview in Gemini Notebook from the notes below, for my [grade] [subject] class. Write three things. (1) Directions I can paste into Gemini Notebook, under [150] words: the setting, [3] speakers and what each one does, a calm or exciting tone, a length of about [5] minutes, and a rule to use only facts from my notes, with no invented events, numbers, or quotes from real people. Tell it to say clearly at the start that the scene is made up but the facts are real. (2) A listening sheet with [5] questions students answer while they listen, in the same order as my notes, with an answer key that quotes the exact words in my notes. (3) A checklist for me of every fact, number, and name in my notes, one per line, so I can tick them off while I listen, plus [3] places where a dramatic scene is most likely to change or exaggerate my facts. If anything in my notes looks wrong or unclear, tell me first, before the three parts. Don't fix it yourself. [paste your notes]

**Why it works:** A dramatic scene is where AI is most tempted to add things. The directions set the limits before you generate, and the checklist makes the one listen you have to do anyway count. The listening sheet gives students a job, so it isn't just background noise.

**We tested it: worked first try (the directions and sheets only; we did not make the audio).**
- **What came back:** Directions of 132 words for a 7th grade scene on an Erie Canal boat, with a narrator, a made-up captain, and a made-up merchant. It tells Gemini Notebook to open with "This scene is made up, but the historical facts are real." You also get five questions and a 29-item checklist.
- **The mistake we planted:** Our notes said the canal reached "Lake Ontario at Buffalo" (it's Lake Erie). It flagged that first and didn't change it, like we asked.
- **What we checked:** Every quote in the answer key matched our notes word for word.
- **Where it says to listen closely:** Made-up speeches by Governor Clinton, drama in the locks, and claims that New York became the busiest port right away.
- **Your check:** Fix your notes before you paste anything into Gemini Notebook, or the audio will repeat the mistake. The five minutes and three speakers are requests, and you may not get them. After you listen, cut any question the audio doesn't answer, and give a written version to students who need one.

**Sources:** [Google Workspace Updates, Immersive Audio Overviews and comics in Gemini Notebook (December 18, 2026)](https://workspaceupdates.googleblog.com/2026/12/more-ways-to-learn-with-immersive-audio-Overviews-and-comics-in-Gemini-Notebook.html), [Gemini Notebook Help, Generate Audio Overviews](https://support.google.com/gemininotebook/answer/16212820)
