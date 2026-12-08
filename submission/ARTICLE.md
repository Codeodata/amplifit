# AmpliFit — building an AI coaching platform on the new AWS Amplify

**Category: #workplace-efficiency**

## What I built

AmpliFit is a training-management platform for personal trainers and their
clients. Trainers manage memberships, class schedules, and a library of 150+
real exercises; they build multi-day workout plans and assign them to each
client, who then sees their routine, logs sessions, and tracks progress. On top
of that day-to-day tooling I added an AI copilot powered by Amazon Bedrock:

- **AI routine generator (the hero feature).** A trainer describes a client —
  goal, level, days per week, available equipment, injuries — and AmpliFit
  drafts a complete multi-day routine, choosing only from the real exercise
  library so nothing is invented. The trainer reviews the draft and saves it as
  an editable template in one click.
- **AI coach for clients.** A chat widget that answers questions about the
  client's current routine, suggests safe exercise swaps, and explains
  technique — grounded in the same library.
- **Smart substitution.** Given an exercise and a constraint ("no equipment",
  "my shoulder hurts"), it returns alternatives from the same muscle group.

The whole thing runs on AWS: **AWS Amplify (Gen 3)** for hosting, managed
PostgreSQL, and auth; **Amazon Bedrock (Claude Haiku)** for the AI.

## Why it matters

Building and personalizing routines is the most repetitive part of a trainer's
week. Multiply "design a plan from scratch" by dozens of clients and it becomes
hours of copy-paste. AmpliFit turns that into minutes: the trainer describes the
client in one short form and gets a structured, library-grounded draft to refine
— not a blank page. That's the #workplace-efficiency thesis: keep the human in
control of what ships, but delete the busywork in front of it.

## The "aha" moment

I expected the hardest part to be re-platforming authentication. The app already
used **Better Auth + PostgreSQL + Drizzle**, and I assumed moving to Amplify's
managed backend would mean a Cognito rewrite touching ~30 API routes. Then I read
the launch post and the Amplify skill and saw that the new Amplify Gen 3 backend
is itself built on **PostgreSQL, Better Auth, and PostgREST** — the exact stack I
already had. The "migration" collapsed into a single-file change: I rewired my
`getDb()` to connect through `@aws-amplifygen3/db-js` (which hands the `pg` pool a
rotating-token password function) instead of a `DATABASE_URL`, kept Better Auth
and Drizzle untouched, and all my existing routes kept working. Zero call-site
changes. Signup wrote straight into Amplify's managed Postgres on the first try.

## A tip / resource that helped

The **Amplify skill in the Agent Toolkit for AWS** was the unlock. Installed with
`aws agent-toolkit add-skill --skill-name aws-amplify`, it taught my coding agent
the exact `aws amplifygen3` workflow — `local init --type fullstack`, `local run`,
SQL migrations with row-level security, `deploy` — and the non-obvious rules
(tables go in `public`; never put `DATABASE_URL` in app code; the ORM connects via
`db-js`). Reading its `backend-database-orm.md` reference saved me from guessing
how an ORM talks to the managed database.

## What I learned / would do differently

- **Local-first is the right default.** `aws amplifygen3 local run` spins up the
  whole backend in Docker, so I validated the schema, auth, and seed data before
  touching the cloud.
- **Model access is a gotcha.** Bedrock needs the Anthropic model agreement
  accepted per account/region before `Converse` works — I wired the AI routes to
  degrade gracefully (a clear 503) until that's enabled.
- **Next time** I'd design the AI output schema to mirror my existing "create
  plan" API from the start — I did land there (the generator emits the same shape
  my `/api/trainer/plans` endpoint already accepts, so saving reuses all the
  existing insert logic), and it made the hero feature cheap to build.

## What it costs to run

- **AWS Amplify:** the **Basic plan is $0/month** with no time limit — hosting,
  managed Postgres, and auth included. The backend is serverless and sleeps when
  idle, so there's nothing to pay for an app between demo sessions.
- **Amazon Bedrock:** pay-per-token. Using Claude Haiku 4.5 (~$1 / 1M input,
  ~$5 / 1M output), a routine generation is a few thousand tokens — fractions of a
  cent each; a full demo runs for pennies.

Effectively: **$0 fixed, cents of variable AI cost.**
