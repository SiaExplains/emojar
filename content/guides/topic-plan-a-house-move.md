---
slug: plan-a-house-move-timeline-and-box-labels
title: 'Plan a House Move: Timeline, Movers, Task Board and Box Labels'
description: Work back from moving day to real deadlines, sort the jobs, compare movers with a hired van, and label boxes so you can find the kettle on night one.
tags: [Moving House, Planning, Productivity]
---

To plan a house move, start from moving day and count backwards to get a date for each big job. Sort the jobs by how urgent they are, decide early who will carry the furniture, and put everything on a board with due dates. Then number every box and write down what is in it. The example below allows eight weeks for a small flat. The tools need no account, run in your browser and don't upload what you type.

The example is Nadia, who rents a two-room flat and moves on Saturday 27 February 2027. She has about two dozen boxes, a sofa, a bed and a washing machine.

## How do I work back from moving day?

Open [Add or Subtract Days from a Date](/online-tool/date-time-tools/date-add-subtract), set **Start date** to moving day and **Operation** to "Subtract (−)". Then change **Amount** and **Unit** for each milestone and note the result, which comes with its weekday.

| Before the move  | Date                 | Nadia's job for that date          |
| ---------------- | -------------------- | ---------------------------------- |
| 8 weeks          | Saturday 2 January   | List every job, ask for quotes     |
| 6 weeks          | Saturday 16 January  | Book the transport                 |
| 4 weeks          | Saturday 30 January  | Start packing what she rarely uses |
| 10 business days | Monday 15 February   | Book the bulky waste pickup        |
| 1 week           | Saturday 20 February | Pack all but the daily things      |
| 2 days           | Thursday 25 February | Empty and defrost the freezer      |

The waste company in her example wants ten working days' notice, so that row uses the unit "Business days (Mon–Fri)". It skips Saturdays and Sundays but knows nothing about public holidays. If one falls in the period, count with the [Working Days Calculator](/online-tool/date-time-tools/working-days-calculator), where you can enter holidays yourself.

Weeks and months give different answers. Four weeks before the move is 30 January, while one month before is 27 January. If your rental contract gives the notice period in months, use the "Months" unit and check the contract for the exact rule.

## Which moving jobs should I do first?

Nadia types her list into the [Eisenhower Matrix](/online-tool/productivity-tools/eisenhower-matrix), picking a quadrant for each job and pressing **Add task**. Eight weeks out, part of it looks like this:

- Do first: give notice on the flat, get three transport quotes.
- Schedule: move the internet contract, change her address at the bank, sort the cellar.
- Delegate: find someone to take the old wardrobe, which her brother offered to do.
- Eliminate: repaint the hallway. Her contract doesn't ask for it.

The matrix has no due dates, so she uses it once at the start and again about four weeks before the move. By then the internet contract has become urgent, and she changes its menu from "In: Schedule" to "Move to Do first". Ticked tasks stay in place with a "done" tag until she presses **Clear completed**.

## Should I hire movers or rent a van?

Nadia has three options: a moving company, a rented van with friends, or a driver who brings a van and helps carry. She compares them in the [Decision Matrix](/online-tool/productivity-tools/decision-matrix), with the options as columns and what she cares about as rows. For cost, effort and damage risk she scores the amount and ticks **Lower is better**, so on the 1 to 10 scale a 9 counts as 2.

| Criterion              | Weight | Moving company | Van and friends | Driver with van |
| ---------------------- | ------ | -------------- | --------------- | --------------- |
| Cost (lower is better) | 35%    | 9              | 3               | 5               |
| Effort (lower)         | 30%    | 2              | 9               | 5               |
| Damage risk (lower)    | 20%    | 2              | 6               | 4               |
| Easy to change date    | 15%    | 5              | 8               | 7               |
| **Weighted total**     |        | **5.95**       | **5.6**         | **6.35**        |

The driver with a van wins by only 0.4 points, so she tries other weights. With effort at 40% and cost at 25%, the moving company comes out on top with 6.65 against 6.35, and the van with friends drops to 5. The answer depends on whether money or effort matters more to her. Money is tight this winter, so she keeps the first set of weights and books the driver.

An empty score counts as 0, which drags an option down. The tool tells you how many cells are missing, so fill them all before you trust the ranking.

## How do I keep track of everything until moving day?

Move the jobs to a [Kanban Board](/online-tool/productivity-tools/kanban-board), which shows how far along each one is. It opens with To Do, In Progress and Done. Nadia types "Waiting" under **New column**, presses **Add column** and uses the ← button to move it in front of Done. Quotes she has asked for and calls she expects back go there.

She adds each job as a card, then clicks its title to set a due date from the table above. A card whose date has passed gets a red border and an "Overdue" label. The exception is a column with the word "Done" in its name, so if you rename that column to "Finished", old cards there will show as overdue.

If several people are helping, add a label with a name to each card, such as "Brother", and type that name into **Filter cards** to see only those jobs.

## How do I label boxes so I can find things later?

Writing "kitchen" on six boxes doesn't tell you which one has the kettle. Give every box a number and keep a list. The Kanban board can hold it: add a column called "Boxes", then one card per box, with the number as the title, the room as a label and the contents in the description. **Filter cards** searches titles, descriptions and labels, so typing "kettle" brings up the card for Box 7.

For the boxes you'll open first, put the list on the box as well. In the [QR Code Generator](/online-tool/security-generators/qr-code-generator), set **Content type** to "Plain text" and enter:

```
Box 7, kitchen
Kettle, mugs, tea towels, cutlery tray
Open first
```

The text is stored in the code itself. Under **Design & size**, set **Error correction** to "Quartile (25%)", which leaves some room for a scuffed label. Download the SVG for printing. Every file is called `qr-code.svg`, so rename each one before you make the next.

If a phone's camera app doesn't show plain text, open the [QR Code Scanner](/online-tool/security-generators/qr-code-scanner) on it and press **Start camera**. Anyone else can scan the label too, so leave valuables off it and write only the box number.

## What should I do before I pack the laptop?

The matrix, the decision table and the board are saved only in the browser where you made them. Press **Export JSON** in each one and copy the files to your phone or a USB stick. **Import JSON** loads them on another device. Nadia exports the board on the Thursday before the move and imports it on her phone, so she has the box list with her on the day.

## FAQ

### How far ahead should I start planning a move?

The example uses eight weeks, which puts the first jobs on 2 January for a move on 27 February. If your notice period is longer than that, count back from moving day by the notice period first and start there.

### Can two people use the same Kanban board?

Not at the same time. The board lives in one browser and doesn't sync. You can export it as JSON and import it on another device, but changes made there won't come back to the first one by themselves.

### What if two options tie in the decision matrix?

They share a rank, and the summary names both. Look at the row where their scores differ most and decide how much that row matters to you.

### Does a QR code on a box stop working after a while?

No. The code contains the text itself and has no expiry date. You can't edit it either, so print a new one if you repack the box.

More planners are in [Productivity](/online-tool/productivity-tools), and the date calculators are in [Date & Time Tools](/online-tool/date-time-tools).
