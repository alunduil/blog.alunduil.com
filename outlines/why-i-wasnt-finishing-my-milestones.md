# Why I wasn't finishing my milestones — outline

**Status.** locked

Logline: the moment I saw that closing issues had been standing in for key
results. Issues track the tactical work toward an outcome, and the key
result is the output I grade. The story opens on Scene 1, finished work
that undoes other finished work, and lands on Scene 6, a method still being
tuned.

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

## 1. Work that undoes work — *the opposite*

1. I tighten one library's Renovate settings *(collection-json.hs#169, 2026-07-18)*.
2. A week later I switch off the security alerts I had just switched on *(collection-json.hs#181, 2026-07-25)*.
3. The next morning I take out the weekly schedule and branch setting *(collection-json.hs#184, 2026-07-26)*.
4. In September the alerts go back on *(collection-json.hs#366, 2026-09-28)*.
5. Every change merges, so a count of finished work looks healthy.
6. I pick most work from one board by last update, close to random.
7. The board can't say whether closing an issue gets me anywhere *(around a thousand open issues)*.

## 2. One afternoon of OKRs — *the lift*

1. The board sorts by whose move it is, not by what matters *(alunduil-infrastructure#747, 2026-10-11)*.
2. Milestones become monthly objectives with key results *(alunduil-chezmoi#905, 2026-10-12)*.
3. Each objective is committed or aspirational, scored 0.0–1.0 *(alunduil-chezmoi#915)*.
4. The old milestone gate refuses two issues I chose to work *(alunduil-chezmoi#912)*.
5. I remove the gate the next day *(alunduil-chezmoi#919)*.

## 3. Every issue closed, key result at 0.0 — *the warning*

1. The CI-speed objective has every caching issue closed *(2026-11-07 digest, #840 comment)*.
2. Its key result scores 0.0: one run in ten still misses the cache.
3. The issues say the work is done, and the key result says pull requests still wait.

## 4. Snacking with a plan — *the reshaping*

1. Most of what I finish isn't what I ranked first *(29 of 332 closes in November, #840 comment 2026-11-28)*.
2. An article names the habit: snacking *(Colin Boylan, Intercom, archived in Reader 2026-11-22)*.
3. The ranked work is stuck behind blockers with no milestone *(33 of 62 near-term issues, alunduil-chezmoi#1332)*.
4. The blockers move into the milestones they block *(alunduil-chezmoi#1333)*.

## 5. Upside-down key results — *the turn*

1. I ask why I'm not finishing my milestones and working on other things.
2. The milestones skill says closing issues finishes a key result *(its `deliverable` kind: "closing issues finishes it")*.
3. The rule went in after I had seen a key result score 0.0 with every issue closed *(alunduil-chezmoi#1333, 2026-11-28)*.
4. Issues track the tactical work toward a key result.
5. A key result is an output or an observable state, graded like a progress bar.
6. I file the fix to the skill *(alunduil-chezmoi#1443, 2026-12-13)*.

## 6. Still tuning — *the landing*

1. I'm working towards a software factory: an always available agent, directed through issues and pull request reviews.
2. Closed issues could only tell me the agent had been busy.
3. A key result with its own check is the eval, the same for a person or an agent *(alunduil/agent-plugins#4: issue state is never evidence of a score)*.
4. The fix to the skill and the scoring skill are both still open issues *(alunduil-chezmoi#1443, alunduil/agent-plugins#4)*.
5. Why milestones lose track of their dependencies is still open *(alunduil-chezmoi#1087)*.
6. November's repo guide objective stands at 0.92, two repositories short *(network-arbitrary and zfs-replicate have no AGENTS.md, checked 2026-12-24)*.
