---
name: digest
description: Find blog-post topics in a window (default 7d) of GitHub activity, milestones closed in every `alunduil`, `dungeon-studio`, or `qua-world` repo, Readwise highlights, Reader archives, and Todoist completions and upcoming tasks, plus finished games from the Notion Media Log and an interactive check-in on books (Readwise Books: what you're reading, with completions inferred from whatever dropped off the active list). Use via /digest [cadence] where cadence is `Nd|Nw|Nm|Ny` (e.g. `7d`, `4w`, `6m`), or when asked for blog-post ideas or what to write about. Output is thematically clustered in chat; its only writes are book shelf updates and, on request, idea issues and Todoist tasks. Promising kernels → `gh issue create --label idea`. Score milestones with `alunduil-workflow:score-milestone`.
---

# Digest

Pipeline: **collect → analyze data (incl. book check-in) → synthesize themes → analyze themes → present**. Each stage has a different owner; keep them separate. The check-in is the interactive write-back step, and §5 writes idea issues and Todoist tasks on request. Everything else is read-only.

**Hard gate: the interactive steps block synthesis.** Present the reading question (§2 step 2) *alone*, as the only content of its message, and stop. Send the review question (§2 step 5) alone in the same way. Synthesize, score, and print themes once the author has answered. Completions from the check-in add and reshape themes, and holding the themes back keeps the questions visible.

**Every message that needs the author ends with a numbered `## Questions for you` list**, holding each decision or action the author owes and nothing else. Sections above it report what was done and what was found, and ask for nothing. Cut any line that is neither done-work nor input to a numbered question.

## 1. Collect (script)

```bash
bash .claude/skills/digest/collect.sh "$cadence"
```

The script owns cadence parsing, the `gh` query fan-out, heuristic noise filters (commits a merged PR already stands for, `alunduil/alunduil-claustre-state` sync noise, `task/*` + `release-please--*` agent branches), URL→repo parsing, truncation detection, and the per-repo rollup. It also reads the `YYYY-MM:` milestones closed in the window from every repo owned by `alunduil`, `dungeon-studio`, and `qua-world`, the owners of the repos on the Inbox project board. Exits non-zero with a stderr message on invalid cadence. The digest is stateless: each run resolves `since` from the cadence alone, so a few days of boundary overlap between back-to-back digests is expected and fine.

JSON shape:

```json
{
  "window": {
    "since": "YYYY-MM-DD", "now": "ISO-8601-UTC",
    "events_included": true,
    "limit": 300, "truncated": ["issues_opened", ...]
  },
  "repos": {
    "owner/repo": {
      "commits": N, "prs_opened": N, "prs_reviewed": N,
      "issues_opened": N, "issues_closed": N, "commented": N,
      "days_active": ["YYYY-MM-DD", ...]
    }
  },
  "milestones_closed": [{
    "repo": "owner/repo", "number": N, "title": "YYYY-MM: <name>",
    "url": "...", "closed_at": "ISO-8601",
    "objective": "<first paragraph of the description>"
  }],
  "commits": [...], "prs_opened": [...], "prs_reviewed": [...],
  "issues_opened": [...], "issues_closed": [...],
  "commented": [...], "events": [...]
}
```

## 2. Analyze data (Claude pre-synthesis)

Fetch Readwise, Reader, Todoist, and Notion for the same window via MCP (using `window.since`, append `T00:00:00Z`), then run the book check-in:

- `readwise_list_highlights` — `highlighted_at_gt=<since>T00:00:00Z`, `page_size=100`, `response_fields=["text","note","url","highlighted_at","book_title","book_author"]`.
- `reader_list_documents` — `location="archive"`, `updated_after=<since>T00:00:00Z`, `limit=100`, `response_fields=["title","author","source","url","last_moved_at","saved_at","category","first_opened_at"]`. **Omit the category filter** — Reader's save/dismiss flow already filters at feed-time, so archive = engaged-with.
- Todoist completions — `user-info` for the author's `userId` and timezone, then `find-activity` with `objectType="task"`, `eventType="completed"`, `initiatorId=<userId>`, `dateFrom=<since>T00:00:00Z`, `dateTo=<window.now>`, `limit=100`, paging on `cursor`.
- Todoist plans — `find-tasks-by-date` with `startDate="today"`, `daysCount=14`, `limit=100`: overdue and upcoming tasks. Planning context for themes, never a kernel by itself.
- Finished games — Notion Playing tracker (`collection://a37ceaff-e104-4298-b117-aa6ca386a0e6`), one `notion-query-data-sources` call in SQL mode: `SELECT "Title", "date:Finished:start" FROM "<collection>" WHERE "Status" = 'Finished' AND "date:Finished:start" >= '<since>'`. The author keeps this tracker current, so report its rows as they stand. Undated rows are old finishes.

**Book check-in — Readwise Books (`books_*` tools).** Derive completions from one "what's active now?" answer. Every known-active title absent from the answer is a **drop**, and resolves to one of three dispositions: finished, abandoned, or **hiatus** — a title the author put down to resume later. The digest writes only `status`, `started_reading_at`, and `finished_reading_at`, and leaves rating, review, and page counts to the author.

- *Known-active*: `books_list_books` `status="currently_reading"`.
- *On hiatus*: `want_to_read` books with a `started_reading_at`, a non-null `progress`, or sessions. The rest of `want_to_read` is unstarted.
- *Settled*: shelf moves the author made in the Readwise app during the window. Read them with `books_list_books` `order="updated"`, `updated_after=<since>T00:00:00Z`, keeping books whose `status_changed_at` falls in the window. Report them; don't ask about them.
- Writes, in one `books_update_books` call; check each item's result `status`:
  - **finished** → `status="finished"`, `finished_reading_at` = the day the author names, else the check-in time.
  - **abandoned** → `status="did_not_finish"`.
  - **hiatus** → `status="want_to_read"`, keeping `started_reading_at` and progress, which mark it as on hiatus.
  - **resumed** from hiatus → `status="currently_reading"`.
  - **newly started** → find it with `books_list_books` (ISBN or ASIN when known, else scan by title) → `status="currently_reading"` with `started_reading_at`; when the library lacks it, `books_create_books` with `status="currently_reading"`, identifying the book by `isbn` first, then `asin`, then `title` with `author`.

Before synthesis:

1. **Read** the known-active set, the books on hiatus, and the settled books.
2. **Prompt and stop**, with one question. Show the known-active titles and ask "what are you actually reading right now — and did you finish, abandon, or set aside for later any of the rest?" Also list the books on hiatus and ask whether any resumed.

   That question and its lists are the *entire* message. Wait for the author's reply before doing anything else.
3. **Classify, then write back.** A "currently reading" list omits hiatus titles too, so the drop set mixes finished, abandoned, and hiatus. Resolve each drop to a disposition from the author's reply; if the reply doesn't say, **ask** before writing (a wrong Finish needs a manual revert). An answer title outside the known-active set is **newly started**; a title in both is unchanged. Apply the writes.
4. Show the derived diff (finished / abandoned / hiatus / resumed / started / unchanged, plus the settled books and the finished games) and confirm in one line before moving on.
5. **Run `review-draft`'s gate while the work is fresh.** Skip a finished game that has a review in `src/content/reviews/` or a `Review: <title>` issue, open or closed (`gh search issues --repo alunduil/blog.alunduil.com --match title --json number,title,state <title>`), and report that review or issue. For everything else that finished — books in this check-in, settled books, and games — send one more message that lists the titles and asks `review-draft` §1's question for each. For a magazine or anthology issue, ask which story carries it. Wait for the reply and apply §1's go/no-go.

A **finished** item that passes the gate is a **completion** kernel for synthesis (review, almost always `[short]` — see §4); its answer goes verbatim into the idea issue's Spark. One that fails stays a shelf or Media Log entry. **Abandoned** items are just recorded — a did-not-finish can still seed commentary, but only if the author calls it out. Still-active and newly-started books are light "currently reading" context that colors adjacent themes.

If a source's MCP is unavailable, note which (e.g. "Readwise Books unavailable — skipped the book check-in") and continue with the rest.

Mechanical patterns to extract before synthesis:

- **Cross-source links**: archived Reader docs whose `url` matches a Readwise highlight → tag `has_highlights = true`. A highlight is a stronger engagement signal than archive alone.
- **Completion arcs**, work finished in the window: issues in both `issues_opened` and `issues_closed`, finished books and games, objective arcs (below), and Todoist completions that close out work the other sources show. Narrative-ready ("started and finished this week"; "finished this book/game — worth a review").
- **Cross-project signals**: use `repos[].days_active` to spot repos with simultaneous activity bursts. Same kind of work hitting multiple repos on the same days is often a single underlying decision worth surfacing.
- **Truncation**: if `window.truncated` is non-empty (excluding `commits`-only — PR dedup destroys most raw items so commits-only truncation is usually noise), surface as a warning above the themed clusters.

### Objective arcs

`milestones_closed` holds the `YYYY-MM:` milestones closed in the window. One objective can have a copy in several repos, each with the same title; group those copies. A copy whose `objective` reads `Supports: <url>` takes its objective text from the milestone at that URL. When that milestone isn't in `milestones_closed`, take owner, repo, and number from the URL and read that milestone's description: `gh api repos/<owner>/<repo>/milestones/<number> --jq .description`. Its first paragraph is the objective text. A milestone whose `objective` is empty or records a merge or abandonment, such as `Merged into …`, colors adjacent themes but is not an arc. Every other milestone, with its copies, is one **objective arc**: a completion arc whose objective text is the candidate moment of change for §4's screen.

## 3. Synthesize themes (Claude)

Cluster items across all sources into **4–8 themes** that might seed a blog post. Select the strongest signals. Each theme:

- 1–2 sentence summary of what makes it interesting.
- Bullet list of supporting items (link + terse identifier), ordered **neutrally** — date desc within the theme. Engagement weighting happens in §4.
- If a theme's tail exceeds ~10 items, collapse with `+N more — see <gh query | url>`.

Direct-to-trunk commits and merged PRs are equivalent for clustering and ranking — pair-heavy repos use direct writes interchangeably with PRs.

## 4. Analyze themes (Claude)

Score each theme by signal-of-engagement-with-the-topic, present themes in descending score. Engagement is at the topic layer, not the item layer:

- **Source breadth**: how many of {commits, PRs, issues_opened, issues_closed, comments, highlights, archives, Todoist completions} contribute. Upcoming Todoist tasks don't count toward breadth; note them on the theme as already planned. Theme spanning 4+ sources beats theme drawn from one.
- **Cross-source resonance**: theme has both a GitHub item AND a Readwise highlight on the same topic. External validation. Heavy weight.
- **Completion arc presence**: theme contains an opened+closed issue, a merged PR-with-explicit-Closes, an objective arc, or a finished book/game. Narrative-ready, easier to write.
- **Time span**: spans the whole window > single-day burst (sustained interest > momentary distraction).
- **Cross-project**: same theme across multiple repos = pattern at a higher altitude, often the post-worthy angle.
- **Volume**: tiebreaker only.

After scoring, tag each theme **short** or **long** by shape (independent of score):

- **short** — single idea worth amplifying. External quote/highlight + a paragraph of own commentary. Themes dominated by one strong cross-source link with little code activity usually land here, as do most finished-book/game reviews.
- **long** — multi-step narrative, how-to, tutorial, or explanation that names a pattern with a worked example. Themes with completion arcs, cross-project sweeps, or pipeline/architecture decisions usually land here.

A theme can warrant both — a short signal-boost now and a long synthesis later. Say so.

**Screen each theme against the collected data before offering it as a kernel:**

- **Moment of change.** The post needs a point where the author's practice or view changed. Name the candidate moment from the data for the author to confirm.
- **Not a corpus repeat.** Compare the landing sentence against published posts in `src/content/posts/`. The same conclusion pointed at a new target is a repeat.
- **Survives the wait.** A kernel tied to a live news event or an undecided downstream issue must be writable now, or framed so the outcome doesn't matter.

A theme that fails moves to a short **Screened out** list in §5 with its reason, so the author can overrule it. The checks that need source reads run at filing (§5).

## 5. Present + wait

Only reachable once every hard-gate message is answered and its writes are done. Print the themed digest to chat. Truncation warning (if any) above clusters. Prefix each theme heading with its form tag, e.g. `## 1. [long] Claude/agent tooling buildout...`. After the themes, a `## Screened out` list (one line each: theme, failed check, evidence), then an empty `## Idea kernels` section. The questions list closes the message and asks which themes to file.

Wait for the author's call on each theme:

- "file idea X" (one or many) → for each, in order:
  1. Search open and closed `idea` issues: `gh search issues --repo alunduil/blog.alunduil.com --label idea --json number,title,state <keywords>`.
     - Open match → comment the new material on that issue and stop.
     - Not-planned match → read its closing comment. Continue only when the new material answers why it closed; link it in Source material.
  2. Run the source checks. A failure goes back to the author with the evidence instead of filing.
     - **Causality holds.** When the angle rests on an order of events ("X made Y possible"), the `merged_at` and touched files of the cited PRs and commits must support that order.
     - **The source hasn't written it.** When the theme leans on a highlight or article, the kernel must add lived material the source lacks.
  3. File via `gh issue create --label idea --title "<outcome>"`, passing `--body` directly with Spark / Why interesting / Open questions / Source material filled from conversation. The idea template auto-applies its labels; pass `--body` alone (gh rejects it alongside `--template`).
- "add task X" (one or many, e.g. drafting a filed idea or a review that passed the gate) → propose each task's `content`, project (default `"inbox"`), and due date, link the idea issue in `description`, and create them with one `add-tasks` call after the author confirms.
- Anything else (silence, "let me think", "re-run") → drop it; next digest will rediscover anything still relevant.

Skipped ≥2 weeks? Pass an explicit cadence (`/digest 3w`) — the default is 7d.
