# AmpliFit

**AI coaching for personal trainers.** AmpliFit is a training-management platform
where trainers build and assign workout routines, manage memberships and class
schedules, and track each client's progress — supercharged with an AI copilot that
generates full routines, answers clients' questions, and suggests smart exercise
swaps.

Built end-to-end on **AWS** with the **new AWS Amplify (Gen 3)** and **Amazon
Bedrock**, and scaffolded with the **Amplify skill in the Agent Toolkit for AWS**.

> Category: `#workplace-efficiency` — AmpliFit turns hours of routine-building and
> client admin into minutes.

## Live demo

- App: _added after first production deploy_ (`https://<app>.amplify.app`)
- Trainer and client demo logins are listed in the demo notes.

## What it does

**For trainers**
- Client roster with memberships, attendance, gender/frequency filters.
- Routine & plan builder over a library of **317 real exercises** (+ stretches).
- Weekly class scheduling and day-block assignment.
- **AI routine generator** — describe the client (goal, level, days/week, equipment,
  injuries) and get a full multi-day routine built from real library exercises,
  ready to edit and assign.

**For clients**
- Today's routine, weekly plan, and progress (weight, attendance, logs).
- Exercise library and stretches.
- **AI coach chat** — questions about their plan, exercise substitutions, and
  technique tips, grounded in the exercise library.
- **Smart search & substitution** — find or swap an exercise in natural language
  ("no equipment", "my shoulder hurts").

## Built on AWS

| Concern | Service |
| --- | --- |
| Hosting (Next.js SSR) | AWS Amplify Gen 3 (`aws amplifygen3`) |
| Database | Amplify managed **PostgreSQL** (migrations + row-level security) |
| Auth | **Better Auth** (native to the Amplify Gen 3 backend) |
| Data API | **PostgREST** (Amplify backend) |
| AI | **Amazon Bedrock** (Claude) |

The backend is serverless: it sleeps with no traffic and wakes in seconds. Amplify's
**Basic plan is $0/month**; the only usage-based cost is Bedrock tokens (cents for a
demo).

### Built with the Agent Toolkit for AWS

This app was built and deployed with an AI coding agent using the official
**Agent Toolkit for AWS**. The Amplify skill was installed with:

```bash
aws agent-toolkit add-skill --skill-name aws-amplify --agent claude-code
```

The skill (`~/.claude/skills/aws-amplify/`) taught the agent the `aws amplifygen3`
workflow it used to provision the backend, run it locally, and deploy.

## Tech stack

Next.js 16 (App Router, React 19) · TypeScript · Tailwind CSS 4 · Drizzle ORM ·
Better Auth · PostgreSQL · Amazon Bedrock · AWS Amplify Gen 3.

## Local development

```bash
pnpm install

# Run the Amplify Gen 3 backend (Postgres + auth) + the dev server locally (needs Docker):
aws amplifygen3 local run
```

Environment variables: copy `.env.example` to `.env.local` and fill in the values.
Secrets belong in Amplify secrets (`aws amplifygen3 var set <NAME> --secret`), never in
committed files.

## Deploy

```bash
npm run build                 # recommended before deploying
aws amplifygen3 deploy         # preview environment
aws amplifygen3 deploy --env production
```

## License

Original work created for the Amplify Your Ideas Hackathon. All rights reserved
unless a license file says otherwise.
