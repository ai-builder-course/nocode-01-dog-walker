# Greta's Dog Walks

Day 1, challenge 1. About 55 minutes. You make a page for a dog walker, with Claude. Each message you send has one verb.

First exercise, or stuck on how to start? [How to approach exercises in this course?](https://ai-builder-course.com/c/no-code/approach)

## Background and objectives

Greta is a made-up dog walker. She walks dogs in a few streets, in the morning and at lunch, and she has no website. Her name, prices and times are made up.

This folder holds a small page that already works, with its drawing, its look brief and its rules file. It is a page for a different made-up business. You will turn it into Greta's.

You learn five verbs: PLAN, BUILD, RUN, EXPLAIN and CHECK. A message starts with one of them and asks for one job. When a plan is wrong, you find it out before anything is built.

At the end:

- The page names Greta, shows three walks with made-up prices, says where she walks and how to reach her.
- Two of the three walks are full. A button hides them, and it works.
- On a narrow window the page is one column.
- The plan was corrected once, in your own words, before anything was built.
- You have read every line of the rules file.

## Before you start

- The Claude extension is open in VS Code, in a tab in the middle, with this folder open. Your page will open in your browser, beside it.
- Read `WIRING.md` (the drawing) and `CLAUDE.md` (the rules Claude reads first). You do not change either yet.

## Before you ask Claude

Write these in `ANSWERS.md`, under "Before I asked". Save the file before your first BUILD message.

1. **Your own list** of what Greta's page should have, written before you read any plan. The trade-off is time now against not knowing what Claude left out later.
2. **One decision on the look.** Name one real site you like, and say what you take from it. "Warm, simple style" is not enough, because everyone imagines another page. A named site pins the look down, and it can also turn the page into a copy. Greta's look is `garden`, with a green accent of your own, taken from something a dog walker owns, like a lead or a bag. Put it in `LOOK.md`.
3. **One prediction.** What will the plan leave out? Write one thing.

## Step 1: See what you start from

No message yet. This is the page in your folder now, as it looks in the browser:

![The page you start from: Marlow Bindery, a bookbinder](readme-pictures/1-start-page.png)

It's a bookbinder's page. Nothing on it is Greta's yet. You'll open your own page in the browser in step 5.

Which parts of this page will stay in Greta's page, and which will go? Write two lines in your notes. Then read your own list from above once more.

## Step 2: PLAN

Ask Claude for a plan for Greta's page. Say the verb first. Tell it not to build anything. Ask for the parts, the order, and what it needs from you.

If your note in `ANSWERS.md` is still empty, Claude may stop and ask for it first. In our run it said:

> The order matters here. If you read my plan first, my list becomes your list. Then you can't see what is missing, and finding the missing part is the point of this challenge.

Fill in the three lines, save, and send PLAN again. The plan comes with a drawing of the page. In our run, a little shorter:

```
┌─────────────────────────────┐
│ Greta's Dog Walks           │  her name and one line on what she does
├─────────────────────────────┤
│ My walks     [Hide full]    │  three walks with made-up prices and times
├─────────────────────────────┤
│ Where I walk                │  a few made-up streets
├─────────────────────────────┤
│ Who I am                    │  a few lines about Greta
├─────────────────────────────┤
│ Get in touch                │  an email link
└─────────────────────────────┘
```

It also says it has not changed anything yet. Yours will differ in words and parts.

Now put your plan next to your own list. Is anything on your list missing from it? Was your prediction right?

<details>
<summary>My message asks for several things at once</summary>

How many jobs are in this message? If step two is wrong, when would you find out?
</details>

## Step 3: Correct the plan in your own words

Write one message that says what the plan is missing, in your words. Start it with PLAN again, not BUILD: you're still planning. Claude gives you a new plan with your change in it.

Check that it is still only a plan. In our run, Claude said "I have still not changed any files." If it started to build, say you wanted the plan first.

In `ANSWERS.md`, under "What the plan left out", write what you added and how you knew.

<details>
<summary>The plan came and I want to say "build"</summary>

Read your own list again. What does the plan leave out that you know about Greta?
</details>

## Step 4: BUILD

Send one BUILD message. Tell Claude to build the plan as it stands now, with the look from `LOOK.md`. If you have a sentence that must be true, like one about your own addition, give it now.

Claude makes a save point first, a name you can go back to. Then something happens that you should read twice. The old proof in `proofs/` looks for the words "Marlow Bindery", and `DONT-TOUCH.md` protects that folder. In our run Claude had already said so in its plan:

> The old proof checks for "Marlow Bindery" and will fail once the name changes. I'll change it to "Greta's Dog Walks" only if you say "yes, change the proof".

That yes is yours to give. Open `DONT-TOUCH.md` and read why the folder is protected before you answer.

Claude should also say the proofs failed before the build, and pass after. It may say what it has not checked yet. In our run it said no proof checked the "Hide full walks" button yet.

<details>
<summary>"Make it look nicer" does nothing useful</summary>

What do you see that you don't like? Say what you see. Then say what you would rather see.
</details>

## Step 5: RUN, and look yourself

Send a RUN message: open the page in your browser. Look at it at laptop width first.

![Greta's page on a wide window](readme-pictures/4-wide-page.png)

Then drag the edge of the Chrome window until it is as narrow as a phone. The page should become one column.

![Greta's page at phone width](readme-pictures/4-phone-page.png)

Your page will look different. It should still name Greta, show three walks with prices, and say two are full.

Now press the button yourself. Two walks go, one stays, and the button changes its words.

![After pressing the button](readme-pictures/5-phone-hidden.png)

Take a screenshot of what you see at phone width and put it in the `evidence` folder. Write in `ANSWERS.md` what happened to the full walks.

<details>
<summary>The page doesn't open, or it stopped</summary>

Tell Claude what the browser says, word for word. Ask it to say why before it starts the page again.
</details>

## Step 6: EXPLAIN the rules file

Open `CLAUDE.md` and read every line. Pick one line you don't understand.

Send an EXPLAIN message about it. Ask what the line does, and how you would know that Claude followed it. Don't ask for a change.

Decide one line you would cut and one you would add. Write both in `ANSWERS.md`, under "Evidence".

## Step 7: CHECK

Send a CHECK message: go through the self-check at the end of this page, one item at a time. Claude looks at your files and answers each item. In our run it said, a little shorter:

> Not ready yet. Two items are missing, and the last part is still empty.

and told the student to count the messages sent, then count the rows in the table. Do that. Then fill in the table "My five messages" in `ANSWERS.md`, one row per message, with its one verb. Claude can't know which verb you meant. You do.

## Evidence

This part comes from a place Claude can't see. Put the phone-width screenshot from step 5 in the `evidence` folder. In `ANSWERS.md`, write what happened to the walks that were full when you pressed the button.

## Send it

Open this challenge on the course's Exercises tab. Send three things.

- The files of your page: `page.tsx` and the files it uses in `src/app/`, like `walks.tsx`. Up to eight files.
- Your rules file, `CLAUDE.md`.
- `ANSWERS.md`.

The course checks that the page names Greta, shows three prices and has a button that hides the full walks. It checks that the rules file has at least four lines, and that "Before I asked" is filled in. It checks that your table "My five messages" names all five verbs. It can't see your messages or how the page looks, so the self-check is yours. If a key is in any file you send, the course stops and tells you before it reads anything.

## Self-check

- Did you write your own list and your look decision before the plan?
- Is the plan's correction your own idea, made in words, and not one of Claude's?
- Can you say which of your messages was PLAN, BUILD, RUN, EXPLAIN and CHECK, and did each one have only one verb?
- Does the page work at phone width, in one column?
- Do the full walks disappear when you press the button, and does everything else stay?
- Does the page match your look decision, in colours, type and spacing?
- Have you read every line of the rules file, and is there no key or password in it?

## Going further

Ask Claude to read your rules file and say which line it follows least. Then ask what would make it follow that line, and decide if you agree.

## Key learning points

Answer these in `ANSWERS.md`, about your own build.

1. Which of your messages would you write differently now, and which verb was it?
2. What did your plan leave out, and how did you know?
3. Why does a rule in the rules file last when a message doesn't?
4. Which line of your rules file would you cut, and which would you add?

## What is made up

Greta, her dogs, the streets, the prices and the times. No real person, and no real shop.
