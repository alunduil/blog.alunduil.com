---
pubDatetime: 2027-01-03T08:00:00Z
title: What the Single Reports Missed
reviewed: "An Investigation of the Therac-25 Accidents"
description: "Leveson and Turner's review of the Therac-25 accidents is worth reading for its full timeline, which shows what each separate report missed."
ogImage: ../../assets/images/therac-25-accidents-cover.jpg
tags:
  - incident-review
  - software-safety
---

[*An Investigation of the Therac-25 Accidents*][paper] is a fascinating read.
Nancy Leveson and Clark Turner look at the Therac-25, a radiation machine that
gave six people massive overdoses between 1985 and 1987. Read it as an
excellent example of what a full timeline adds, which I say having read other
incident reports, public and at work, and crafted some of my own. The timeline
shows how contributing factors and triggers worked together in ways that each
report on its own had missed. By the end, I had a good understanding of the
events.

The wrong cause in one report hid a later accident. When a Therac-25 in
Hamilton, Ontario, gave a patient an overdose in July 1985, its maker, AECL,
blamed a switch that it could never make fail in tests. AECL changed how the
machine checked its switches and said the change made it "at least five orders
of magnitude" safer. That December, a patient in Yakima, Washington, came out
in a striped burn. The staff didn't suspect an overdose because, as one of them
later wrote, they had read that claim and believed it. The burn stayed "cause
unknown" until a second Yakima patient had the same stripes in January 1987.
AECL then found a flaw in the software. Ed Miller of the FDA wrote that the
same thing had probably happened in Hamilton.

The trigger alone didn't decide how things turned out. The bug behind two
deaths in Tyler, Texas, was in the older Therac-20 too. In Chicago, new
students kept blowing the fuses on a Therac-20. A physicist there heard about
Tyler and traced the blown fuses to the same bug. The bug hurt no one there,
because the Therac-20 had its own circuits to keep the beam off. The Therac-25
left that to its software.

The layout makes the timeline harder to follow, since long sidebars on the
software, the operator's screen, and the turntable break it up. If you don't
hold much context in mind while you read, expect to go back over parts of it.

[paper]: https://doi.org/10.1109/MC.1993.274940
