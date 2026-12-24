---
pubDatetime: 2027-01-12T08:00:00Z
title: Why I Wasn't Finishing My Milestones
type: story
description: "I kept closing issues and not finishing my milestones. Then I found the rule I'd written that said closing issues was enough."
tags:
  - agentic-coding
  - methodology
linkedin: true
---

On 2026-07-18, in one of my Haskell libraries, I [tightened the
settings][harden] for Renovate, the tool that keeps my dependencies up to date.
A week later I was back in the same file. The security alerts I had just
switched on were stopping every run, so I [switched them off][unblock]. The
next morning I [took out][align] the weekly schedule and the branch setting,
both of them eight days old. In September I [switched the alerts back
on][realert].

Each of those changes had a good reason when I made it, and each one merged. By
any count of finished work, I was doing well. But I had no picture of how I
wanted Renovate to behave across all of my projects, so every change answered
the problem in front of it, and some of them undid work I had just done.

I chose most of my work that way. Every open issue I have sits on one board.
When I had time, I sorted the board by last update and took the next issue,
which was close to picking at random. That was fine while there were a few
hundred issues. Now there are around a thousand, and the board could always
hand me another issue to close. It couldn't tell me whether closing it would
get me anywhere.

On 2026-10-11 I re-sorted the board by whose move it was, so that I could see
what was waiting on me and what was waiting on somebody else. It was tidier. It
still couldn't tell me what mattered.

What I needed was a way to handle a lot of unrelated small jobs as one thing. I
read John Doerr's [_Measure What Matters_][doerr] a while back, and I still
reach for its rough format whenever I have to discuss an outcome and how we'll
know whether it was delivered. An objective says what should be true, and a few
key results say how to tell. I like it because it's concise.

So the next afternoon I [rewrote my milestones][okrs] that way. A milestone on
GitHub is a named group of issues, and most of mine had been named for a
release. A milestone was finished when its last issue closed and the release
went out. Now each one was an objective for a month, with two or three key
results that anyone could check. One of the objectives is "Renovate pull
requests reach my review queue only when they need me." That is the picture I
didn't have in July.

That evening I [wrote the rules][playbook-pr] from [Google's OKR
playbook][playbook] into my milestones skill. Every objective became either a
commitment or an aspiration, and every key result earned a score from 0.0 to
1.0. I haven't needed to go back to the playbook since, because Claude works
from the skill.

The old habits took a day longer to go. Since June my skill for working an
issue had told Claude to [leave alone][gate] anything that belonged to a later
milestone. On the day of the rewrite it [turned down][refused] two issues I had
asked for, one because it was filed under December and the other because it was
filed under January. The months were there to put the objectives in order, not
to stop me working on one. The next day I [dropped that instruction][ungate].

Late in October I set an objective for three of my Haskell libraries: a pull
request should get its test results within ten minutes. The slowest step was
installing GHC, the Haskell compiler, so I filed an issue in each library to
[restore it from a cache][cache]. All three were closed by 2026-10-27. Under my
old milestones, that would have been the end of it.

On 2026-11-07 my weekly [digest][digest] scored the key results against live
numbers for the first time. Every issue I had filed for the objective was
closed, but its key result for the compiler [came back as 0.0][score]. It had
never asked whether I built a cache. It asked whether the compiler was ready
within 60 seconds in nine runs out of ten, and about one run in ten was still
installing it from scratch.

The issues and the key result were both right. I had done the work I said I
would do, and pull requests were still waiting on the compiler. The closed
issues could only tell me about the work.

The whole board had the same gap. By 2026-11-28 I had finished 332 issues that
month, and [twenty-nine of them][audit] belonged to an objective I had ranked
for November. I use the months to say what comes first, so working ahead is
allowed. But nine times out of ten, I was finishing something other than the
work I had ranked first.

The week before, I had read an article by Colin Boylan about [low-effort work
that feels rewarding and changes little][snacking]. He calls it snacking. "The
default position for a smart team without a clear plan is to snack," he writes.
I had a plan by then, and I was snacking anyway.

The work I had ranked first was stuck. Of the sixty-two open issues in the
nearest three months, thirty-three were blocked, and most of what blocked them
sat in no milestone at all. One Renovate issue, a week old, was at the root of
[seventy chains][blocked-work] of blocked work, and nothing on the board said
that it mattered. I [moved the blockers][blockers] into the milestones they
were holding up. The Renovate issue was closed the same morning.

Two weeks later I was still asking why I wasn't finishing my milestones and why
I kept working on other things. I write down how I work in skills, and I file
issues to make them more exact over time, so on 2026-12-13 I went to the
milestones skill for the answer. It says that key results are "measurable
outcomes that prove the objective." A few lines further down it sorts them into
two kinds, and the first kind comes with a short rule: "closing issues finishes
it."

The rule wasn't left over from the old milestones. It had [gone in][blockers]
on 2026-11-28, in the same change that moved the blockers. By then I had
already watched a key result come back as 0.0 with every issue closed.

The rule is upside down. I create an issue to track a piece of tactical work,
and that work is there to help deliver a key result. The key result is the
thing the work puts into the world, and I grade it like a progress bar, by
looking at how much of it is there. Closing the issue fills in none of the bar.
A closed issue is an extremely weak key result, and I had been letting closed
issues stand in for the real ones. If closing issues was what counted, then any
issue would do, and I had around a thousand to choose from.

So I [filed one more][fix], to take the rule out.

Taking the rule out matters because of what I'm working towards, which is a
software factory for my personal projects. I want an agent that is always
available, and I want to direct it through interfaces as small as a GitHub
issue and a pull request review. Email and Matrix might join them, but I
haven't decided. An agent like that could close issues all night, and in the
morning the closed issues could only tell me that it had been busy.

Without deterministic verification I don't trust that setup at all. A key
result with its own check is the eval I want on the agent's work. The check
gives the same answer whoever did the work and however many issues they closed
on the way. An LLM is just another actor, like any human, so I want all of us
to have the same safety systems helping us reach the goals we share.

I'm not there yet. The rule I found is [still in the skill][fix], and the skill
that would score every key result from its own check is [still an
issue][scorer]. I can't tell yet why my milestones keep losing track of the
work they depend on. One of November's objectives was that every coding agent
reads the same guide in each of my repositories. When I checked on 2026-12-24
it stood at 0.92, because two repositories out of sixteen didn't have the
guide.

[harden]: https://github.com/alunduil/collection-json.hs/pull/169
[unblock]: https://github.com/alunduil/collection-json.hs/pull/181
[align]: https://github.com/alunduil/collection-json.hs/pull/184
[realert]: https://github.com/alunduil/collection-json.hs/pull/366
[doerr]: https://www.whatmatters.com/the-book
[okrs]: https://github.com/alunduil/alunduil-chezmoi/pull/905
[playbook-pr]: https://github.com/alunduil/alunduil-chezmoi/pull/915
[playbook]: https://www.whatmatters.com/resources/google-okr-playbook
[gate]: https://github.com/alunduil/alunduil-chezmoi/pull/355
[refused]: https://github.com/alunduil/alunduil-chezmoi/issues/912
[ungate]: https://github.com/alunduil/alunduil-chezmoi/pull/919
[cache]: https://github.com/alunduil/collection-json.hs/issues/428
[digest]: /posts/the-bottleneck-isnt-the-blank-page
[score]: https://github.com/alunduil/blog.alunduil.com/issues/840#issuecomment-6706796618
[audit]: https://github.com/alunduil/blog.alunduil.com/issues/840#issuecomment-7237993047
[snacking]: https://www.intercom.com/blog/first-rule-prioritization-no-snacking/
[blocked-work]: https://github.com/alunduil/alunduil-chezmoi/issues/1332
[blockers]: https://github.com/alunduil/alunduil-chezmoi/pull/1333
[fix]: https://github.com/alunduil/alunduil-chezmoi/issues/1443
[scorer]: https://github.com/alunduil/agent-plugins/issues/4
