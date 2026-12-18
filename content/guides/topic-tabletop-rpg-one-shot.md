---
slug: run-a-tabletop-rpg-one-shot
title: 'Run a Tabletop RPG One-Shot: Dice, Initiative and Encounters'
description: Roll ability scores with 4d6kh3, sort initiative by number, spin a random encounter table, break ties with a coin and keep your game notes in Markdown.
tags: [Games, Tabletop RPG, Dice, How-to]
---

To run a one-shot tabletop RPG game with no physical dice or printed tables, you need five things on a laptop or phone: a dice roller that understands notation like `4d6kh3` and `1d20+5`, a way to put initiative scores in order, a random encounter table, a tie-breaker and a page of notes. On Emojar these are the [Dice Roller](/online-tool/security-generators/dice-roller), [Sort Lines](/online-tool/text-tools/sort-lines), the [Wheel Spinner](/online-tool/security-generators/wheel-spinner), the [Coin Flip](/online-tool/security-generators/coin-flip) and the [Markdown Previewer](/online-tool/text-tools/markdown-previewer). They all run in your browser, and nothing you type is uploaded.

The example below is a single evening. Jonah is running a three-hour fantasy adventure, "The Goblin Bridge", for four friends who have never played. Nobody owns dice, and the table is a kitchen table with one laptop on it.

## How do you write the session plan before anyone arrives?

Jonah writes his notes first. He opens the Markdown Previewer, deletes the sample text and types his plan on the left. The preview on the right updates as he types and supports GitHub Flavored Markdown, so tables and checkboxes work:

```markdown
## The Goblin Bridge

- [ ] Players make characters (30 min)
- [ ] Road to the bridge, first encounter
- [ ] Goblin boss at the toll gate

| NPC | Wants | Armor |
| --- | --- | --- |
| Grub, goblin boss | the toll money | 15 |
| Goblin archer | to stay alive | 13 |
```

The tool does not save your text: close the tab and it's gone. Jonah clicks **.md** to download it as `document.md`, and he could also use **Copy HTML** to paste the formatted version into an email to the players.

## How do you roll ability scores with 4d6, dropping the lowest?

Many fantasy RPGs build a character's six ability scores the same way: roll four six-sided dice, ignore the lowest and add the other three. In dice notation that is `4d6kh3`, which means "roll 4d6, keep the highest 3".

Each player takes the laptop in turn. They type `4d6kh3` into the **Dice notation** box and press **🎲 Roll** six times. Since these are d6s, the result shows real die faces. The dropped die is greyed out and struck through, and the line under the total spells out the sum, for example `4d6kh3: 6 + 5 + 3 = 14`.

Under each roll there are five small stats: **Lowest die**, **Highest die**, **Average die**, **Possible total** and **Expected total**. For `4d6kh3` the possible total is 3 to 18 and the expected total is 12.24, worked out exactly from the order of the dice. The session line below adds up every roll ("This session: 6 rolls, average total …"), so a player can see whether their character came out above or below that 12.24. When the next player sits down, **Reset session** clears the history.

The box rejects anything it can't read and tells you why. It takes 1 to 100 dice at a time, with 2 to 1,000 sides, so `d20`, `3d8+2`, `d%` and a homebrew `1d7` all work. For a die with an odd number of sides there are also **Dice** and **Custom sides (2–1000)** fields.

## How do you work out the odds of hitting with advantage?

The first fight starts on the road. Mira, the ranger, has +5 to hit, and the goblin archer's armour is 13. She needs 13 or more on `1d20+5`, which means 8 or higher on the die. That is 13 faces out of 20, a 65% chance. Type `1d20+5` and the stats show a possible total of 6 to 25 and an expected total of 15.5.

Mira then gets advantage, because the archer can't see her. Type `2d20kh1` for "roll two d20s, keep the higher one". The expected total jumps to 13.83, against 10.5 for a single d20. Her chance of rolling 8 or more becomes 1 − (7 ÷ 20)², about 88%. Disadvantage is the same roll with the lowest die kept, `2d20kl1`. That brings the expected value down to 7.18 and her chance of rolling 8 or more down to (13 ÷ 20)², about 42%.

Damage works the same way: `1d8+3` for a sword gives 4 to 11, with an expected 7.5. The seven buttons at the top (d4, d6, d8, d10, d12, d20 and d100) roll one die with a single tap.

## How do you put initiative in order quickly?

Everyone rolls initiative and Jonah types the results into Sort Lines, one per line, score first:

```text
14 Mira
9 Goblin archer
21 Bram
14 Wolf
6 Tess
```

Under **Order**, pick **Natural (item 2 before item 10)**. A plain **Z → A** sort compares the text character by character, so it puts `9 Goblin archer` and `6 Tess` above `21 Bram`. Natural order compares the numbers by value and gives 6, 9, 14, 14, 21. That's lowest first. To get highest first, copy the result into the input box and choose **Reverse current order**:

```text
21 Bram
14 Wolf
14 Mira
9 Goblin archer
6 Tess
```

The tool sorts as you change the options, with no button to press, and you can copy the list or download it as `output.txt`.

## How do you break a tie fairly?

Mira and the wolf both rolled 14. Rather than argue, Jonah opens the Coin Flip, calls heads for Mira and presses **🪙 Flip (space)**. The space bar works too, which is handy with the laptop sitting between the players. The coin spins and shows **Heads!** or **Tails!**, and a tally of heads, tails and the **Longest streak** builds up below.

He uses the same coin for quick yes-or-no questions he hasn't planned for, such as whether the goblin archer runs away or keeps shooting. Every flip comes from the browser's cryptographic random generator and is independent of the ones before it, so five heads in a row says nothing about the next flip. **Reset tally** starts the count again.

## How do you make a random encounter table you can spin?

Between scenes, the party walks to the toll gate. Jonah wants something to happen on the road, but he doesn't want to choose it himself. In the Wheel Spinner, he types one entry per line into the **Entries** box:

```text
Goblin patrol
Goblin patrol
Lost merchant
Wolf pack
Collapsed bridge
Nothing happens
Nothing happens
Nothing happens
```

Each line is its own slice of the wheel, so entering an option twice doubles its chance. With eight lines, "Goblin patrol" has a 2 in 8 (25%) chance and "Nothing happens" has 3 in 8 (37.5%). Press **Spin (space)**. The winner is picked before the wheel starts turning, and the animation just lands on it. When an event has happened and shouldn't come up again, the **Remove “Collapsed bridge”** button takes it off the wheel. The last ten results are listed under **Previous winners**.

The entries box counts your lines, e.g. **Entries (8)**, and the wheel uses up to 200 of them. Names longer than 16 characters are shortened on the wheel itself, so keep entries short. **Shuffle** and **Sort** reorder the list. The list is saved in the browser, so next week's table is still there when Jonah opens the page again.

## FAQ

### What does 4d6kh3 mean in dice notation?

Roll four six-sided dice and keep the highest three. The Dice Roller shows the dropped die struck through and gives an expected total of 12.24, with a possible range of 3 to 18.

### Is an online dice roller fair?

The Dice Roller, Coin Flip and Wheel Spinner all use the browser's cryptographic random generator with unbiased sampling, so every face, side or slice has the same chance.

### How do I give one encounter a higher chance on the wheel?

Type it on more than one line. Each line is its own slice, so an entry listed three times out of eight lines comes up 37.5% of the time.

### Will my game notes still be there tomorrow?

The Markdown Previewer doesn't keep your text after you close the tab, so download it with the .md button first. The Wheel Spinner list is the exception: it is remembered in your browser.

More random pickers are in [Security & Generators](/online-tool/security-generators), and the list and writing tools are in [Text Tools](/online-tool/text-tools).
