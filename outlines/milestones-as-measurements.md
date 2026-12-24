# Milestones as measurements — outline

**Status.** locked

Logline: the moment I saw that closing issues had been standing in for key
results. Issues track the tactical work toward an outcome, and the key
result is the output I grade. The story opens on Scene 1, picking the next
issue from a backlog of about a thousand by last update, and lands on
Scene 6, a method still being tuned.

**Anchors beyond the beats.**

- alunduil/alunduil-infrastructure#747 (board sorted by whose move it is):
  <https://github.com/alunduil/alunduil-infrastructure/pull/747>
- alunduil-chezmoi PRs #905 and #915 (OKRs, Google's playbook):
  <https://github.com/alunduil/alunduil-chezmoi/pull/905>,
  <https://github.com/alunduil/alunduil-chezmoi/pull/915>
- Google's OKR playbook:
  <https://www.whatmatters.com/resources/google-okr-playbook>
- The author's words for the turn: "closing tickets is an extremely weak
  and upside down key result since the tickets should be created to track
  the tactical work towards the outcome and aid delivery of a key result."

## 1. Picking by last update — *the opposite*

1. The Inbox board pulls every open issue under three owners into one Backlog *(alunduil-infrastructure#62)*.
2. I pick the next issue almost at random, by last update.
3. That works while the Backlog holds hundreds.
4. The Backlog now hovers around a thousand or more *(1,124 unblocked Backlog cards, alunduil-infrastructure#1397)*.
5. I need something precise enough to run like a factory output line.

## 2. One afternoon of OKRs — *the lift*

1. The board sorts by whose move it is, not by what matters *(alunduil-infrastructure#747, 2026-10-11)*.
2. Milestones become monthly objectives with key results *(alunduil-chezmoi#905, 2026-10-12)*.
3. Each objective is committed or aspirational, scored 0.0–1.0 *(alunduil-chezmoi#915)*.
4. The old milestone gate refuses two issues I chose to work *(alunduil-chezmoi#912)*.
5. I remove the gate the next day *(alunduil-chezmoi#919)*.

## 3. Every issue closed, key result at 0.0 — *the warning*

1. The CI-speed objective has every caching issue closed *(2026-11-07 digest, #840 comment)*.
2. Its key result scores 0.0: one run in ten still misses the cache.
3. The digest files gap issues for the key result *(collection-json.hs#457, network-arbitrary#245, siren-json.hs#290)*.
4. Work on the gap issues follows, and three repos later score 1.0 *(collection-json.hs and network-arbitrary closed 2026-12-12, siren-json.hs 2026-12-19)*.

## 4. Months as a ranking — *the reshaping*

1. Almost nothing closes in its own month *(7 of 475 in October, #840 comment 2026-11-28)*.
2. I use the months to rank priority, not as targets *(alunduil-chezmoi#1332)*.
3. Unmilestoned blockers hide the ranked work, so they move into the milestones they block *(alunduil-chezmoi#1333)*.
4. December starts two committed objectives a month as an experiment *(alunduil-chezmoi#1146 comment, 2026-12-12)*.

## 5. Upside-down key results — *the turn*

1. Reading the setup back, I find the milestones skill still says closing issues finishes a key result *(its `deliverable` kind: "closing issues finishes it")*.
2. Issues track the tactical work toward a key result.
3. A key result is an output or an observable state, graded like a progress bar.
4. I file the fix to the skill *(alunduil-chezmoi#1443)*.

## 6. Still tuning — *the landing*

1. The fix to the skill and the single scoring skill are both still open issues *(alunduil-chezmoi#1443, alunduil/agent-plugins#4)*.
2. Why milestones don't account for their dependencies is still open.
3. November is the only month with most of its scores in, and some of its milestones are still open *(2026-11)*.
