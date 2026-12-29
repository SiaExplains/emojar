---
slug: pendulum-lab-report-calculate-g
title: 'Pendulum Lab Report: Time the Swings and Calculate g'
description: Time ten swings with laps, average the runs, calculate g from the pendulum formula, then work out the percent error and uncertainty for your lab report.
tags: [Physics, Students, Calculators]
---

To calculate g from a pendulum, measure the length L from the pivot to the centre of the bob, time ten full swings several times, and divide the average by ten to get the period T. Then g = 4π²L ÷ T². With a length of 0.800 m and an average of 17.964 s for ten swings, that gives 9.79 m/s², which is 0.20% below the textbook value of 9.81. The tools for each step run in your browser, and nothing you type is uploaded.

The example is Tom, who has a steel ball on a thread, a tape measure and a laptop next to the clamp stand. The readings are made up for this post, and the results come from putting them through the calculators.

## How do I time a pendulum accurately?

Time ten swings at once. If your finger is 0.2 s late, that is a large error on a single swing of about 1.8 s. Spread over ten swings, it adds only 0.02 s to the period.

Pull the bob back by less than about 10 degrees, because the formula assumes a small angle. Let it swing a few times first, then open the [Online Stopwatch](/online-tool/date-time-tools/stopwatch) and do this:

1. Press the space bar as the bob passes the lowest point. Count "zero" at that moment.
2. Count one each time it passes the lowest point in the same direction.
3. At ten, press **L** to record a lap, and start counting from zero again.
4. After the last lap, press the space bar to stop.

The table shows a **Lap time** and a **Split** for each lap. The lap time is the one you want, since the split is the total since the start. The newest lap is at the top. Copy the lap times into your notes before you press **Reset**, which clears the table.

Tom records six laps: 17.98, 17.85, 19.79, 18.06, 17.91 and 18.02 seconds.

## What should I do with a reading that looks wrong?

The stopwatch marks the slowest lap, and Tom's is 19.79 s. It is about 1.8 s longer than the others, which is the length of one swing. He almost certainly counted eleven.

Paste the numbers into the [Average Calculator](/online-tool/calculators/average-calculator) with and without that reading to see what it does:

| Result                    | All six laps | Without 19.79 |
| ------------------------- | ------------ | ------------- |
| Average (mean)            | 18.268       | 17.964        |
| Median                    | 18           | 17.98         |
| Range                     | 1.94         | 0.21          |
| Sample standard deviation | 0.749        | 0.084         |

One miscount moves the mean by 0.3 s, while the median hardly changes. Left in, it would bring g down to 9.46.

You can drop a reading when you can explain it, and you should say so in the report: "Run 3 was excluded because eleven swings were counted." If you can't find a reason, keep the reading or repeat the run.

Type the times as plain seconds. The stopwatch shows 00:17.98, and the calculator skips entries with a colon because they aren't numbers. Check that **Count** matches the number of runs you typed.

## How do I calculate g from the period?

Tom's average for ten swings is 17.964 s, so the period is 1.7964 s. In the [Scientific Calculator](/online-tool/calculators/scientific-calculator), he types the whole formula on one line and presses Enter:

```
4π^2*0.800/1.7964^2
```

The result is 9.7868657487065, or 9.79 m/s² to three significant figures. His length has only three figures, so he can't claim more than that. You can type `pi` if you don't have a π key. The formula has no sine or cosine in it, so the **DEG** and **RAD** setting makes no difference here.

The size of the answer gives away two common mistakes:

- Forgetting to square the period gives 17.58, nowhere near 9.8.
- Measuring to the top of the ball gives a length that is too short. With a ball 5 cm across, L would be 0.775 m and g would come out as 9.48.

You can also run the formula the other way as a check. `2π*sqrt(0.8/9.81)` gives 1.794 s, the period you would expect at this length. If your own period is far from that, look at the timing or the tape measure before you write anything up.

## Is it percent error or percentage difference?

Use percent error when you compare your result with an accepted value, and percentage difference when you compare two results of your own. The [Percentage Difference Calculator](/online-tool/calculators/percentage-difference-calculator) shows both at once.

For percent error, enter the accepted value as **Value A** and your result as **Value B**. With 9.81 and 9.79, read the line **Percentage change A → B**: -0.20% (decrease). Tom's result is 0.20% too low. The order matters, because this figure is divided by Value A.

Next, Tom shortens the thread to 0.400 m and repeats the experiment. Five runs average 12.67 s, so the period is 1.267 s and g comes out as 9.84. Neither of his results is the "correct" one, so he compares 9.79 and 9.84 with the line **Percentage difference (symmetric)**, which shows 0.51%.

## How do I work out the uncertainty?

Many school reports ask for a value such as 9.79 ± 0.05 m/s². Your teacher may want a simpler method, such as half the range, so check the instructions first. Tom's course combines the two sources of error like this:

1. **Timing.** Divide the sample standard deviation by the square root of the number of runs: `0.0844/sqrt(5)` gives 0.038 s. Compared with 17.964 s, that is 0.21%.
2. **Length.** He can read the tape to about 2 mm, and 0.002 out of 0.800 is 0.25%.
3. **Together.** The period is squared in the formula, so its percentage counts twice: `sqrt(0.25^2+(2*0.21)^2)` gives 0.49%.

0.49% of 9.79 is 0.05. The accepted 9.81 lies between 9.74 and 9.84, so Tom can write in his conclusion that his result agrees with it within the uncertainty.

The Average Calculator prints two standard deviations on one line, population first and sample second. Use the second one here, because five runs are a sample of all the runs you could have made.

## How do I type π, ± and ² in the report?

Search for "plus-minus" or "pi" in [Math Symbols](/online-tool/reference-tools/math-symbols) and click the symbol to copy it. If you write in LaTeX, the small button next to it copies the command instead, such as `\pm`. For ² and other raised or lowered digits, open the "Superscript & subscript" group in [Special Characters](/online-tool/text-tools/special-characters).

## FAQ

### Does the weight of the bob change the period?

Not in this formula, which contains only the length and g. A small, heavy bob is still a good choice because air slows it down less.

### How many runs do I need?

Tom uses five good ones. More runs make the timing uncertainty smaller, but slowly: you need four times as many to halve it. At some point the tape measure limits you more than the stopwatch.

### Can I switch tabs while the stopwatch is running?

Yes. It keeps counting in the background. If you close the page, the time and the laps are gone.

### Why is my value of g too high?

A period that is too short or a length that is too long will do it. Counting nine swings as ten is a common cause, and so is measuring to the bottom of the ball instead of its centre.

More number tools are in [Calculators](/online-tool/calculators), and the timers are in [Date & Time Tools](/online-tool/date-time-tools).
