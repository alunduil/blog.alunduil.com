---
pubDatetime: 2027-01-12T08:00:00Z
title: Milestones as Measurements
type: story
description: "Placeholder until the body is finished."
tags:
  - methodology
---

On 2026-07-18 I [tightened the settings][harden] for Renovate, the tool that
keeps my dependencies up to date, in one of my Haskell libraries. A week later
I was back in the same file, [switching off the security alerts][unblock] I had
just switched on, because they were stopping every run. The next morning I
[took out][align] the weekly schedule and the branch setting, both of them
eight days old. In September I [switched the alerts back on][realert].

Each of those changes had a good reason when I made it, and each one merged. By
any count of finished work, I was doing well. But I had no picture of how I
wanted Renovate to behave across all of my projects, so every change answered
the problem in front of it, and some of them undid work I had just done.

I chose most of my work that way. Every open issue I have sits on one board,
and when I had time I took the next one by when it had last been updated, which
was close to picking at random. That was fine while there were a few hundred of
them. Now there are around a thousand, and the board could always hand me
another issue to close. It couldn't tell me whether closing it would get me
anywhere.

[harden]: https://github.com/alunduil/collection-json.hs/pull/169
[unblock]: https://github.com/alunduil/collection-json.hs/pull/181
[align]: https://github.com/alunduil/collection-json.hs/pull/184
[realert]: https://github.com/alunduil/collection-json.hs/pull/366
