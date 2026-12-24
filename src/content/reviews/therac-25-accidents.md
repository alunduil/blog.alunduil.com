---
pubDatetime: 2027-01-03T08:00:00Z
title: What the Single Reports Missed
reviewed: "An Investigation of the Therac-25 Accidents"
description: "Leveson and Turner's paper on the Therac-25 shows how the full timeline of an incident points out problems that each separate report missed."
ogImage: ../../assets/images/therac-25-accidents-cover.jpg
tags:
  - incident-review
  - software-safety
---

Between June 1985 and January 1987, a machine for treating cancer called the
Therac-25 gave six patients massive overdoses of radiation. Nancy Leveson and
Clark Turner piece the story together from lawsuits and government files in
[*An Investigation of the Therac-25 Accidents*][paper]. Read it, because it's
an excellent example of what the full timeline for an incident can show. It
points out problems that the people handling different pieces at different
times had missed. I'm judging it by the incident reports I've read, public and
at work, and the ones I've crafted in the past. It's dry, and nothing stood out
as I read, but I had a good understanding of the events after.

One of the overdoses happened in Hamilton, Ontario, in July 1985. The maker,
AECL, blamed a switch that tracked where the machine's turntable sat, though it
couldn't make the switch fail. It changed how the switches worked and wrote to
hospitals that the new setup was safer by "at least five orders of magnitude"
than the old one. That December, a patient in Yakima, Washington, came away
from treatment with a striped burn. The staff had read the letter and didn't
think the machine could have done it. They put the burn down to "cause unknown"
in the end. When a second Yakima patient came up in the same stripes in 1987,
AECL found a race condition in the software. Ed Miller of the FDA noted that
Hamilton had probably been the same fault.

The paper also shows why a bug can hurt people on one machine and not on
another. The bug blamed for two deaths in Tyler, Texas, was in the older
Therac-20 as well. A physicist in Chicago had seen his machine blow fuses each
time a new class of students used it, and he traced the fuses to that bug. The
Therac-20 had separate hardware that kept the beam off when the bug struck. The
Therac-25 left most of that job to its software.

The timeline shares its pages with sidebars on the software, the screen the
staff used, and the turntable. If you don't hold much context in your head, I'd
expect it to take a second read.

[paper]: https://doi.org/10.1109/MC.1993.274940
