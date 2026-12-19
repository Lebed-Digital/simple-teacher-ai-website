# Simple Teacher AI: Use Case Batch 8 (tested)

Researched 2026-12-19. Revised after a Codex review, then every prompt that could be tested in a plain chat was tested.

**Privacy rule for every card:** no student names or identifying details go into an AI tool. Removing names is not always enough: a small detail (a rare diagnosis, a family situation, a tiny class) can still identify a child. Use your district-approved tool, and when in doubt, describe a made-up student instead of a real one. The US Department of Education's [student privacy guidance](https://studentprivacy.ed.gov/faq/i-want-use-online-tool-or-application-part-my-course-however-i-am-worried-it-violation-ferpa) says to check with your school or district before using any online tool with student information.

**How we tested:** each prompt was filled in with a sample classroom (1st, 2nd, 3rd, 4th, 7th, 8th, 9th, or 10th grade, noted on each idea) and sent to OpenAI's GPT-6.2 model, the family behind ChatGPT, with no other context. Other chatbots and other grades may answer differently. We checked every answer: we worked every math problem with a script, counted the words in every read-aloud, checked every date, name, and tradition against published sources, checked the science and safety of every experiment, and compared the syllabus with the policies we gave it, word for word, with a script. Prompts that fell short were fixed and tested again. The unedited replies are in `use-cases-batch-8-test-outputs.md`.

**Results:** all 11 tested in a plain chat. 9 worked on the first try. 2 needed a better prompt, and both now work. After a review, we also tightened 2 prompts that had already worked (Groundhog Day and indoor recess) and tested them again. The Copilot idea was tested in a plain chat, not inside Microsoft Copilot.

**One tip for every card:** if fractions or math symbols look strange when you paste them into a doc, add "write math as plain text, like 1/2" to the end of the prompt.

"Takes about" is our own estimate of hands-on time, including the time to check what comes back. It is not a researched stat.

---

## PLANNING

### 1. Martin Luther King Jr. Day activities for elementary: his real story, questions that make kids think, and a service project
**Category:** Planning · **Grades:** K-5 · **Subject:** Social studies · **Tool:** Any chatbot · **Takes about:** 10 min, plus 10 min to check the facts · **Slug:** mlk-day-activities

**Prompt:**
> Plan a [30]-minute Martin Luther King Jr. Day lesson for my [grade] class. Include: (1) a read-aloud about Dr. King's life, [250] words or fewer, in words a [grade] student understands, that covers more than the "I Have a Dream" speech (for example the Montgomery bus boycott and his work for voting rights) and is honest that he was killed, said in a way that fits [grade]; (2) [5] discussion questions, from easy to harder, that ask students to think, not just remember; (3) one service project the class can do at school in [20] minutes, with no money and nothing from home, and say how it connects to Dr. King's work. After the read-aloud, list every date, number, and name you used, one per line, so I can check them. Don't quote Dr. King unless you're sure of the exact words, and say where he said them.

**Example from our test (3rd grade):**

In 1955, a woman named Rosa Parks refused to give up her bus seat to a white passenger in Montgomery, Alabama. She was arrested. Dr. King helped lead a protest called the Montgomery Bus Boycott. Many people stopped riding city buses until the unfair bus rules were changed.

In 1968, Dr. King was shot and killed. Many people were deeply saddened, but they continued his work for fairness and equal rights.

**Why it works:** A lot of MLK Day lessons stop at one famous line. Naming the boycott and voting rights gets you the work he spent his life on, and asking for an honest, age-fitting sentence about his death saves you from writing it on the spot. The list of dates and names makes fact-checking quick.

**We tested it: worked first try.**
- **What came back:** A 195-word read-aloud (we counted with a script) that covers the unfair laws that kept Black and white people apart, Rosa Parks and the Montgomery Bus Boycott, the 1963 speech, the 1965 voting rights marches and the Voting Rights Act, and his death in 1968. The five questions went from "How would you feel if a rule treated you unfairly?" to "What could we do peacefully if we noticed someone being treated unfairly at our school?" The service project was 20 minutes of making "everyone belongs here" posters for the school with supplies already in the room.
- **What we checked:** Every date and name on its list (1929, 1955, 1963, 1965, 1968, Rosa Parks, Montgomery, the Voting Rights Act) against the historical record, and all were right. It used no quotes, so there was nothing to misquote. The three parts added up to 30 minutes.
- **Your check:** The boycott lasted more than a year (1955 to 1956), which the read-aloud doesn't say and is worth adding, since it shows how hard the work was. The first two questions are about feelings; if you want more thinking, ask for questions about how the boycott worked. Five minutes for the read-aloud is tight for younger grades.

**Sources:** [Stanford King Institute, Martin Luther King Jr. Research and Education Institute](https://kinginstitute.stanford.edu/), [AmeriCorps, Martin Luther King, Jr., National Day of Service](https://www.americorps.gov/serve/volunteer/mlk-day)

---

### 2. Lunar New Year activities for the classroom, with the facts checked
**Category:** Planning · **Grades:** K-5 · **Subject:** Social studies · **Tool:** Any chatbot · **Takes about:** 10 min, plus 10 min to check the facts · **Slug:** lunar-new-year-activities

**Prompt:**
> Plan [3] Lunar New Year activities for my [grade] class. Lunar New Year is on [February 6, 2027]. Include a read-aloud of [200] words or fewer that says Lunar New Year is celebrated in many places, including China, Korea, and Vietnam, with different names, and that not every family celebrates it the same way. Keep the holiday in it: name real traditions, say which place each one comes from, and include this year's zodiac animal. Then one math activity and one art or movement activity that are clearly about Lunar New Year, not just about new beginnings. No costumes, accents, or "dress up as" activities, and no food. If a student celebrates, they can share only if they want to, so don't build an activity around a student explaining their culture. After the plan, write out every fact about the holiday you used (names, dates, zodiac animals, traditions), one per line, with the place it belongs to, and mark each one sure or (check).

**Example from our test (2nd grade):**

During the Spring Festival in China, some families decorate with red paper and give red envelopes. During Seollal in Korea, some children bow to their elders to show respect. During Tết in Vietnam, some families decorate their homes with beautiful flowering branches.

In the Chinese zodiac, 2027 is the Year of the Goat, also called the Year of the Sheep.

**Why it works:** Lunar New Year lessons can slide into "everyone in China does this," or a craft that turns a culture into a costume. Naming three places, tying each tradition to its place, and saying families celebrate differently keeps it accurate. Ruling out "dress up as" and "tell us about your culture" protects the kids who do celebrate. The facts list matters because zodiac animals and dates are easy for an AI to get wrong.

**We tested it: works after a fix.**
- **What came back first:** A 109-word read-aloud with the right names (the Spring Festival in China, Seollal in Korea, Tết in Vietnam), but the holiday had almost disappeared. No tradition was tied to a place, there was no zodiac animal, and the activities were a "wishes for a new year" writing page and a paper-flower "Garden of Good Wishes" that could fit any week in January.
- **What we changed:** Told it to keep the holiday in: real traditions with the place each one comes from, this year's zodiac animal, and math and art activities "clearly about Lunar New Year, not just about new beginnings." We also asked for the place next to every fact.
- **What came back after:** A 147-word read-aloud with the traditions above, lantern word problems (8 + 7, 24 lanterns in 4 equal groups, 32 + 18), and a Tết blossom picture using pink peach blossoms (northern Vietnam) or yellow mai blossoms (southern Vietnam). We checked every fact, including the date and the Goat against the Hong Kong Observatory's 2027 calendar, and all were right. The math answers (15, 6, 50) were right too.
- **Your check:** It marked all 14 facts "sure." Its own sure-marks prove nothing, so check them anyway. Splitting 24 into 4 equal groups may be ahead of some 2nd graders, and the "lantern counters" are something you make or swap for any counters.

**Sources:** [Hong Kong Observatory, 2027 Gregorian-Lunar calendar](https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2027e.pdf), [Royal Museums Greenwich, Lunar New Year dates and zodiac animals](https://www.rmg.co.uk/stories/topics/lunar-new-year-dates-animals-zodiac)

---

### 3. Groundhog Day activities: a shadow experiment kids can actually test
**Category:** Planning · **Grades:** K-2 · **Subject:** Science · **Tool:** Any chatbot · **Takes about:** 5 min, plus 5 min to check the science · **Slug:** groundhog-day-shadow-experiment

**Prompt:**
> Plan a Groundhog Day science activity on shadows for my [grade] class. Students go outside [3] times in one day and trace the shadow of the same object, standing straight up in the same marked spot each time, on paper or with chalk. They record the time, how long the shadow is, and which way it points, then compare. Give: a question students try to answer, what they predict, the steps in words a [grade] student understands, what they should expect to see and the real science behind it in one or two sentences, and an indoor flashlight version for a cloudy day. If we can only go out twice, tell me which two times show the biggest difference. Include one sentence I can say about whether a groundhog can really predict the weather. Don't give any accuracy number unless you tell me where it comes from. If any part depends on where we live or the time of year, tell me.

**Why it works:** Groundhog Day is built on a shadow, so it's a natural way into how shadows change during the day. Keeping the same object in the same spot makes it a fair comparison, and the cloudy-day version means the activity works on February 2 whatever the weather. The groundhog question comes up every year; this gets you an honest answer ready.

**We tested it: worked first try.**
- **What came back:** A question ("How does the shadow of an object change during the day?"), a prediction, seven short steps, and the science: "Shadows are usually longer in the morning and afternoon and shorter around solar noon." The flashlight version moves the light from low on one side, to high above, to low on the other side. The groundhog line: "Groundhog Day is a fun tradition, but seeing a shadow cannot tell a groundhog how much longer winter will last." It gave no accuracy number.
- **What we changed:** After the review, we asked for the same upright object in the same marked spot, and for students to record the time, the length, and which way the shadow points. Tested again, it added a recording table and said early morning and late afternoon show the biggest change in direction, while early morning and around solar noon show the biggest change in length. It added: "Solar noon may occur at a different time than 12:00 p.m."
- **What we checked:** The science is right. Shadows are shortest when the sun is highest, and in February the sun stays low across most of the US, so shadows are long even at midday.
- **Your check:** It never says why the shadow moves to the other side. A shadow always falls on the side away from the sun, so in the US, morning shadows point roughly west and afternoon shadows roughly east. If someone asks how often the groundhog is right, NOAA's page below keeps score.

**Sources:** [NOAA National Centers for Environmental Information, Groundhog Day forecasts and climate history](https://www.ncei.noaa.gov/news/groundhog-day-forecasts-and-climate-history)

---

### 4. Winter science experiments that test something, even where it doesn't snow
**Category:** Planning · **Grades:** 2-5 · **Subject:** Science · **Tool:** Any chatbot · **Takes about:** 10 min, plus 10 min to check the science and safety · **Slug:** winter-science-experiments

**Prompt:**
> Give me [3] winter science experiments for my [grade] class, using only [materials I have, e.g. ice cubes, salt, sugar, sand, cups, thermometers, a freezer, a stopwatch]. They must work whether or not it snows where we live. Each must test one question, changing one thing and keeping everything else the same: name what changes, what stays the same, and what students measure. Give exact amounts (like 1 teaspoon of salt), about how long each takes, and how many times to repeat it. Use amounts far enough apart to show a difference, and warn me if any could come out too close to tell. For each one, list every hazard if I do it live, what could make it come out differently than you describe when we actually do it, and the result to expect with the real science behind it in words a [grade] student understands.

**Why it works:** Many winter "experiments" are demonstrations with nothing to test. Naming what changes and what stays the same makes each one a real experiment. Asking what could go differently in a real classroom (a warm room, uneven ice cubes, a thermometer that stops at 0) gets you the warnings a demo video skips.

**We tested it: works after a fix.**
- **What came back first:** Three fair tests (salt, sugar, or sand on ice; salt on ice with thermometers; paper towels as insulation), with honest warnings like "Sugar, sand and plain ice may be difficult to distinguish." But the amounts were loose: "enough salt to cover the ice in the first cup with a thin layer."
- **What we changed:** Asked for exact amounts, about how long each takes, and how many times to repeat it.
- **What came back after:** 0 or 2 teaspoons of salt on 3 ice cubes, with the temperature taken every minute for 10 minutes; 0 or 4 sheets of paper towel between two nested cups; and 0 or 1 teaspoon of salt in melted ice water, checked in the freezer every 15 minutes. Each named what changes, what stays the same, and what students measure, and rated the chance of a clear difference ("Moderate" for the paper towels, "High" for the other two).
- **What we checked:** The science holds up. Salt lowers the temperature at which water freezes, so a salt and ice mix drops below 0°C (32°F) while plain ice water stays near 0°C, and salt water takes longer to freeze. It named cold burns from salt and ice, said to use non-glass, non-mercury thermometers, and caught a flaw in its own setup: "The empty space between cups also provides insulation."
- **Your check:** The paper towel test takes 45 to 120 minutes and the freezer test 2 to 4 hours, and it asks for 3 repeats of each, so set the repeats up side by side at the same time. Make sure your thermometers read below 0°C (32°F), or the salt test shows nothing. Very cold freezers can freeze both cups, which it warns about.

**Sources:** [Science Buddies, Variables in your science fair project](https://www.sciencebuddies.org/science-fair-projects/science-fair/variables)

---

### 5. Percent word problems with discounts, tax, and tips, with every step worked out
**Category:** Planning · **Grades:** 6-8 · **Subject:** Math · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to check the answer key · **Slug:** percent-word-problems

**Prompt:**
> Write [10] percent word problems for my [grade] class about [discounts, sales tax, tips, and percent increase or decrease], with prices that look like real store prices. Go from easier to harder. Include at least two that take two steps (like a discount and then tax), and one where a common mistake gives a believable wrong answer (like taking 20% off and then adding 20% back and expecting the original price). Vary the wording so they don't all follow the same pattern, and don't let any answer match a number in the problem. Solve every problem yourself, round money to the cent, and write all math as plain text, like 0.2 x 45 = 9. Then give an answer key that shows each step, and for the common-mistake problem, show the wrong answer and why it's wrong.

**Example from our test (7th grade):**

8. A backpack regularly costs $64.95. The store offers a 30% discount, and you pay 8% sales tax on the discounted price. What is your final cost?

9. After a 15% discount, a pair of headphones costs $76.49 before tax. What was the original price?

10. A bicycle originally costs $249.99. The store reduces its price by 20%. The following week, the store increases the reduced price by 20%. What is the bicycle's final price? How much lower is it than the original price?

**Why it works:** Percent problems are easy to write and easy to get wrong in the key, especially when rounding money. Asking for every step makes the key fast to check, and building in one classic mistake gives you a ready-made discussion problem.

**We tested it: worked first try.**
- **What came back:** 10 problems, from 10% off a $24.99 cap up to the bicycle above. The two-step problems were a pizza bill with a tip and tax, and the backpack. Problem 9 works backward from a sale price, which is harder than it looks.
- **What we checked:** All 10 answers with a script, rounding money to the cent, and all were right. No answer matched a number in its problem. The bicycle ends at $239.99, $10.00 below where it started, and the key explains the trap: "the decrease is calculated using the original price, while the increase is calculated using the lower price."
- **Your check:** Tell students when to round. On the backpack, rounding the discount to the cent first or waiting until the end gives the same $49.10, but that won't always happen. The tax rates are made up; swap in yours if you want it local.

**Sources:** [Illustrative Mathematics, Grade 7 Unit 4: Proportional Relationships and Percentages](https://im.kendallhunt.com/MS/teachers/2/4/index.html)

---

### 6. Argumentative essay topics for high school that students can really argue both ways
**Category:** Planning · **Grades:** 9-12 · **Subject:** Reading and writing · **Tool:** Any chatbot · **Takes about:** 5 min, plus 10 min to read the list · **Slug:** argumentative-essay-topics

**Prompt:**
> Write [20] argumentative essay topics for my [grade] class. Each must be a question a student could argue either way using real evidence they can find (studies, data, laws, or news articles), not just opinion. Don't use topics where one side argues a group of people deserves fewer rights, and leave out [any topics my school doesn't allow]. Mix school life, technology, science, sports, and local or national policy. Keep each under 20 words. For [5] of them, give the kind of evidence each side could use and where a student could look for it, but don't name a study or give a number unless you're sure it's real. Then mark any topic with a settled answer, or one that might be out of date.

**Example from our test (10th grade):**

1. Should high schools start later in the morning?
7. Should social media platforms require age verification?
9. Should nuclear energy play a larger role in electricity production?
14. Should high schools limit full-contact football practices?
20. Should cities eliminate minimum parking requirements for new buildings?

**Why it works:** The hardest part of an argument essay is a topic with two real sides. Asking for evidence-based questions instead of opinion questions gets you topics students can research, and ruling out "should this group have rights" topics keeps the debate about policy, not about classmates.

**We tested it: worked first try.**
- **What came back:** 20 topics, all questions, the longest 10 words (we counted with a script). They covered school life (later start times, phone bans, four-day weeks), technology, science and energy, sports, and city and national policy. For 5 topics it gave the kind of evidence each side could use and places to look, like the U.S. Energy Information Administration for nuclear power and the RAND Corporation for four-day school weeks, with no made-up studies or numbers.
- **What it flagged:** Paying college athletes and test-optional college admissions, as topics where "Students should check the latest policies before researching." It said none had a settled answer, which is fair for this list.
- **Your check:** The rules on paying college athletes changed in 2025, so reword that one around today's rules. A few topics (parking rules, gas-powered lawn equipment) need local information to argue well.

**Sources:** [The New York Times Learning Network, Argumentative writing prompts](https://www.nytimes.com/spotlight/learning-network-argumentative-prompts)

---

## CLASSROOM ROUTINES

### 7. Snow day lesson plan: an e-learning day students can do without you
**Category:** Classroom routines · **Grades:** 2-8 · **Tool:** Any chatbot · **Takes about:** 10 min, plus 5 min to check the answer key · **Slug:** snow-day-e-learning-plan

**Prompt:**
> Write a snow day (e-learning day) plan for my [grade] class that students can do at home without me. It practices only things we've already learned: [list 2 or 3 recent skills]. Total work time is about [90 minutes] for the whole day. Every task works on paper or on a phone, with no printer and no new logins. Directions must be short enough that a [grade] student can do it alone, and no family member should have to teach anything. Include at least one task that gets them moving or off a screen. Write it as a one-page message I can post, with a time estimate for each task, then a separate answer key for anything with right answers. Solve every problem yourself and write math as plain text, like 3 x 4 = 12. After the plan, add up the time estimates and tell me the total.

**Example from our test (3rd grade):**

**4. Plant Parts Movement Break (10 minutes)**

Pretend you are a growing plant!

1. Crouch down and touch the floor like roots.
2. Slowly stand tall like a stem.
3. Stretch your arms out like leaves.
4. Open your hands above your head like a flower.
5. Repeat five times. Then walk around your home and gently stretch.

**Why it works:** Snow day work goes wrong when it needs a printer, a new login, or a parent to teach a new skill. Ruling those out and sticking to skills students already know gets you a plan students can do on their own, and adding up the minutes catches the plan that quietly asks for three hours.

**We tested it: worked first try.**
- **What came back:** A plan for 3-digit adding and subtracting, main idea, and parts of a plant: 30 minutes of math (10 problems, including 900 - 467), 20 minutes of reading with two short paragraphs, 20 minutes drawing and labeling a plant, the movement break above, and a 10-minute "Show What You Know." Its total: "30 + 20 + 20 + 10 + 10 = 90 minutes."
- **What we checked:** All 12 math answers with a script, and every one was right and needed regrouping. Nothing needs a printer or a login: "You only need paper and a pencil or a phone to type your answers." The answer key is separate, as asked.
- **Your check:** The 90 minutes is your number, so set it to what your district expects for an e-learning day. One reading paragraph is about playing in the snow, which fits a snow day but not a cold day or a power outage. Post it the day before if you know a snow day is coming.

**Sources:** [Education Week, 5 tips for switching from snow days to remote classes](https://www.edweek.org/leadership/5-tips-for-switching-from-snow-days-to-remote-classes/2023/01)

---

### 8. Indoor recess games for a classroom with desks, no screens, and no one sitting out
**Category:** Classroom routines · **Grades:** K-5 · **Tool:** Any chatbot · **Takes about:** 5 min · **Slug:** indoor-recess-games

**Prompt:**
> Give me [10] indoor recess games for my [grade] class of [number] students in a regular classroom with desks. Each game must need no screens and nothing I'd have to buy, work in the space between desks without running, and have rules a [grade] student can learn in under a minute. No touching or tagging games. Every child plays: no games where kids are out and sit for long, or say how they get back in quickly. Mix quiet games and moving games, in two separate lists. For each, give the rules in 3 steps or fewer and one thing to watch for so no one gets hurt or left out.

**Example from our test (2nd grade, 24 students):**

**8. Weather Moves**
1. Assign movements to weather words, such as rain (wiggle fingers), wind (sway), and snow (slow marching).
2. Call out different weather words.
3. Everyone performs the matching movement.

**Watch for:** Avoid wide arm swings.

**Why it works:** The CDC and SHAPE America's recess strategies call on schools to plan indoor recess spaces, but the games are usually left to whoever is on duty. Ruling out screens, running, touching, and long "you're out" time gets you games that work in a real classroom on a rainy day.

**We tested it: worked first try.**
- **What came back:** Five quiet games (like Silent Mirror, Mystery Object, and Story Circle) and five moving games (like Freeze Dance and Follow the Leader), each in three steps, needing nothing. No game put a child out: in Freeze Dance, "Everyone continues playing, even if they forget to freeze."
- **What we changed:** After the review, we added "No touching or tagging games" and tested again. The new list (Silent Detective, Weather Moves, Invisible Jump Rope, and more) had no touching and no one out: "Students who make a mistake keep playing."
- **Your check:** Several moving games need someone to call out the moves, so pick a caller. Tell it how much room you really have; "between desks" can mean very little space. Have a seated version ready for any child who can't do a movement, which it suggested for some games but not all.

**Sources:** [CDC and SHAPE America, Strategies for Recess in Schools](https://www.cdc.gov/physical-activity-education/media/pdfs/2019_04_25_SchoolRecess_strategies_508tagged.pdf), [CDC, Recess](https://www.cdc.gov/physical-activity-education/recess/index.html)

---

### 9. Syllabus template for second semester: your policies on one page, organized by students' questions
**Category:** Classroom routines · **Grades:** 6-12 · **Tool:** Any chatbot · **Takes about:** 10 min, plus 5 min to compare it with your policies · **Slug:** syllabus-template

**Before you paste:** use your course policies only, with nothing about a specific student.

**Prompt:**
> Rewrite my course policies below into a one-page syllabus for my [grade] [subject] students that they will actually read. Organize it around the questions students ask (How is my grade figured? What if I'm absent? Can I use AI?). Copy every rule, number, and deadline exactly as I wrote it, and don't add any rule I didn't write. After the syllabus, list every place you shortened or reworded a rule, and anything in my notes you left out, with the reason. Then write [5] quiz questions students can answer only by reading the syllabus, with answers. Here are my policies: [paste your policies]

**Example from our test (9th grade Biology):**

**Can I retake a test?**

One retake per unit test, within 2 weeks of getting the test back, and you must finish a test corrections sheet first. The highest score you can get on a retake is 85%.

**Why it works:** Students read the parts of a syllabus that affect their grade and skip the rest, so organizing it by their questions puts those parts first. The risk with AI is that it "improves" a rule while shortening it, which is why the prompt makes it copy rules exactly and list every change. The quiz gives students a reason to read it in the first week.

**We tested it: worked first try.**
- **What came back:** A one-page syllabus under headings like "How is my grade figured?", "What if I'm absent?", and "Can I use AI?", with the grade weights as a table, then a change log and 5 quiz questions.
- **What we checked:** We searched the syllabus for 16 rules from our policies, word for word, with a script, and all 16 were there (the grade weights as a table). The change log listed only small things (capital letters, a semicolon, bullets, and one added line: "Keep this syllabus handy throughout the semester.") and said "Information left out: None." The quiz answers were right, like 2 school days late = "20% off."
- **Your check:** It kept our wording so closely that any clunky rule stays clunky; that's the point, but read it once as a student would. If your policies run longer than a page, tell it what can go on a second page.

**Sources:** [University of Michigan LSA, Creating a syllabus students will actually use](https://sites.lsa.umich.edu/learningteachingconsulting/2026/08/27/creating-a-syllabus-students-will-actually-use/)

---

## STUDENTS AND AI

### 10. Is this image real or AI? A lesson that teaches checking, not guessing
**Category:** Students and AI · **Grades:** 6-12 · **Tool:** Any chatbot · **Takes about:** 10 min, plus the class period · **Slug:** ai-image-checking-lesson

**Prompt:**
> Plan a [45]-minute lesson for my [grade] class on checking whether an image online is real, AI-generated, or a real photo shown with a false caption. Don't teach that you can tell by looking (extra fingers, blurry text) as the main skill: say why those clues are getting less reliable. Teach checks students can actually do: who posted it and what else they post, whether trusted news outlets show the same image, a reverse image search, and whether the caption matches where and when it was taken. Write [4] made-up scenarios I can describe in words (the image, the caption, who shared it). For each one, say which checks would settle it and what students would likely find. Include at least one real photo with a false caption and one where the honest answer is "we can't tell yet." End with a 3-question exit ticket.

**Example from our test (8th grade):**

**Scenario 2: The flooded school**

- **Image:** A school building surrounded by deep floodwater.
- **Caption:** "Our school flooded this morning. No classes tomorrow!"
- **Shared by:** An anonymous account that posts school rumors.

**Checks and likely findings:** A reverse image search finds the same photograph in a news article about flooding in another state four years earlier. The school's official website confirms classes are continuing.

**Conclusion:** A genuine photograph with a false caption.

**Why it works:** Spot-the-fake quizzes teach students to hunt for glitches, and newer image tools leave fewer of them. Checking who posted it and whether anyone else shows the same image still works when the picture looks perfect. Describing scenarios in words means you don't need to find or show fake images, and the "we can't tell yet" scenario teaches the most honest answer of all.

**We tested it: worked first try.**
- **What came back:** A 45-minute lesson (5 + 10 + 20 + 5 + 5 minutes) that told students "visual clues such as extra fingers, strange shadows and blurry text are becoming less reliable. AI image generators are improving, and genuine photographs can also contain unusual details." It taught the four checks as a table, added "Finding no results does not prove an image is fake," and wrote four scenarios: a TV station's real hail photo, the flood photo above, an AI butterfly from an account that posts AI artwork, and a strange blue light in the sky with no matches anywhere, where the answer is "We can't tell yet."
- **What we checked:** Each scenario's checks lead to its answer, and both required cases (a false caption and "we can't tell yet") are there. The exit ticket asks why visual clues are less reliable, which two checks would test a caption, and what to do when there isn't enough evidence.
- **Your check:** Tell students the scenarios are made up. If you show real images, pick them yourself from a fact-checking site, and never run a reverse image search on a photo of a student. The hail scenario is "real" because a trusted station posted it; it's a good place to talk about how real outlets sometimes get things wrong too.

**Sources:** [The News Literacy Project, AI or not? lesson](https://newslit.org/news-and-research/ai-or-not/), [PBS News Hour Classroom, How to recognize AI-generated content](https://www.pbs.org/newshour/classroom/lesson-plans/2025/04/recognizing-ai-generated-content)

---

## NEW TOOLS

### 11. Copilot's new study guide for students is rolling out: check what it does with your notes first
**Category:** Tools · **Grades:** 8-12 · **Tool:** Any chatbot for the check, Microsoft Copilot Study and Learn for students · **Takes about:** 10 min · **Slug:** copilot-study-guide-check

**What's new:** In its December 8, 2026 update, Microsoft said a Study guide option in its Study and Learn agent was rolling out, available mid-December. Students attach their own handouts, slides, and notes from OneDrive, and Copilot builds a guide with an overview, the original diagrams, key topics, a glossary, and common misconceptions, plus flashcards, matching, and a quiz that explains each answer. The same update said teachers can already assign Study and Learn from an assignment. Whether your students have it depends on your school's Microsoft 365 settings, and students need to be 13 or older.

**The catch:** the guide is built from whatever students attach. If your notes are unclear in one spot, or a slide has a mistake, the guide may repeat it, and the "common misconceptions" section is written by the AI, not by you.

**Before you paste:** use your own class notes or slides only, with no student work or names.

**Prompt to check your notes first:**
> Make a study guide for [grade] students from my notes below: a short overview, the key topics, a glossary, the common misconceptions, and [5] quiz questions that explain each answer. Use only my notes, and mark anything that isn't in my notes with (added). Keep each fact complete: don't shorten a fact until it changes. After the guide, list every place my notes were unclear or could be read two ways, and any fact in my notes you think is wrong. [paste your notes]

**Why it works:** Running your own notes through a study-guide prompt shows you what an AI does with them before your students see it. The list of unclear spots tells you what to fix in the handout, and the (added) marks show where it went past your notes.

**We tested it: worked first try (we tested in a plain chat, not inside Copilot).**
- **What came back:** A study guide from 9th grade notes on photosynthesis and cellular respiration, with an overview, key topics, a glossary, misconceptions, and 5 quiz questions. We had planted two mistakes in the notes: "The light reactions happen in the stroma" and plants do "cellular respiration only at night." It caught both and listed them as errors: "The light reactions occur in the thylakoid membranes. The Calvin cycle occurs in the stroma." Everything it brought in from outside our notes was marked (added).
- **What else it found:** Vague spots, like "Respiration releases energy" (some of that energy is lost as heat), and that calling the two processes "a cycle" could suggest energy gets recycled: "The substances cycle, while energy flows through the processes."
- **What it missed:** To a 9th grader, "respiration" can just mean breathing, and it didn't flag that.
- **Your check:** A plain chat can't tell you what Copilot's own guide does with a mistake in your notes; it might repeat it or quietly fix it. Fix the handout before students attach it. Our two planted mistakes became its "common misconceptions," so that section depends on what you give it.

**Sources:** [Microsoft Education Blog, What's New in Microsoft EDU, December 2026](https://techcommunity.microsoft.com/blog/educationblog/whats-new-in-microsoft-edu---december-2026/4576019)
