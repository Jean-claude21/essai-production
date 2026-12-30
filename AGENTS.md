# Working on Essai production

Read before coding:

- `brief.md`: what the application is for.
- `.pono/plan.yaml`: the roadmap, phases in order, each with its specs.
- `DECISIONS.md`: choices already made. Follow them; change one only with a new entry.
- `LEARNINGS.md`: lessons from earlier specs.

How work happens:

- One spec = one branch = one pull request to `staging`. `main` is production: it changes only
  on the person's word.
- In the same pull request as the code: list the spec in `.pono/plan.yaml` under its phase and
  mark it `done` (states: todo, in_progress, waiting, done, abandoned); one `DECISIONS.md` entry
  per choice that matters; one `LEARNINGS.md` entry per lesson worth keeping.
- Never change the CI workflow files: the checks belong to Pono.
- Commit; never push. Never commit a secret.
## The application (Pono starter)

TanStack Start, in Pono's shape:

- `src/routes/` stays thin: a route reads its parameters and shows a feature's component.
- `src/features/<name>/` holds what a need is about: `README.md`, `domain.ts` (rules, no I/O),
  `server.ts` (server functions), its components and `texts.ts` (French and English).
- `src/platform/` holds what every feature shares (language, e-mail…); `src/design/` the styles.
- Every visible text is in a `texts.ts`, in French and English, read with `useT(texts)`. The
  FR/EN switch stays at the top of every page; the logo leads home.
- `src/site.ts` holds facts the person gave (publisher, contact, host, processors, data uses). A
  legal page exists only when its facts are there: never invent them, ask the person.
- Ready features (contact, e-mails…) are in `~/.pono/features/`: copy one, then follow its README.
- `npm start` serves the preview; `npm test`, `npm run typecheck` and `npm run build` must pass.
- `npm run build && npm run serve` serves it as once online. `server.mjs`, `Dockerfile` and
  `netlify.toml` are what the hosts read: keep them working, with no secret inside.
- Once online, errors are told to Pono (`src/platform/errors.ts`, `src/start.ts`): keep it working,
  let real errors through, and never put what a person typed in an error message.
- Once online, visits are told to the audience tool the person chose (`src/platform/visits.ts`), without a
  cookie: keep it so, and say it on the privacy page with the facts the person gives.
- Once online, Pono asks the application for its own figures (`src/figures.ts`, ready feature `figures`):
  when you build something the person will want to follow (sign-ups, orders, bookings), add its entry.
  Totals only, never a person.
