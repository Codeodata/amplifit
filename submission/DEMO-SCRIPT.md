# AmpliFit — demo video script (< 3 min)

Goal: show (1) the Amplify skill was installed in the Agent Toolkit and used to
build/deploy, and (2) a live app with the AI features. Keep it under 3:00.

Demo logins (seeded): trainer `trainer@gym.com` / `Galileo26`; client
`sofia@gym.com` / `password`.

---

### 0:00–0:25 — Hook + what it is
- Screen: AmpliFit login (branded) → trainer dashboard with real data.
- VO: "AmpliFit is an AI coaching platform for personal trainers, built end-to-end
  on AWS Amplify. Trainers manage clients, classes and plans — and an AI copilot
  does the heavy lifting."

### 0:25–0:50 — Proof: Amplify skill in the Agent Toolkit (requirement #1)
- Screen: terminal showing
  `aws agent-toolkit add-skill --skill-name aws-amplify --agent claude-code`
  then `aws agent-toolkit list-installed-skills` (shows `aws-amplify` →
  `~/.claude/skills/aws-amplify/SKILL.md`).
- VO: "I installed the Amplify skill into the Agent Toolkit for AWS, and my coding
  agent used it to build the whole backend."

### 0:50–1:15 — Built on Amplify Gen 3
- Screen: `amplify.jsonc`, `migrations/…_initial_schema.sql`, then
  `aws amplifygen3 local run` output (backend + migrations applied) / or the
  deployed `*.amplify.app` URL.
- VO: "Amplify Gen 3 gives managed Postgres, Better Auth and PostgREST — the exact
  stack the app already used — so the backend was a one-file change."

### 1:15–2:05 — Hero: AI routine generator (trainer)
- Screen: Plantillas → "Generar con IA" → fill the form (goal: hypertrophy, level,
  3 days, equipment, injury) → Generate → draft appears (days + real exercises)
  → Save → lands on the new plan.
- VO: "The trainer describes the client; Amazon Bedrock drafts a full multi-day
  routine using only real library exercises. Review, tweak, save — minutes, not
  hours."

### 2:05–2:40 — Client AI coach
- Screen: log in as a client → floating coach button → ask "can you swap the bench
  press? my shoulder hurts" → AI replies with a safe alternative from the library.
- VO: "Clients get an AI coach grounded in their own routine — substitutions,
  technique, plan questions."

### 2:40–3:00 — Close + cost
- Screen: the live public URL.
- VO: "Live on AWS Amplify's free Basic plan — zero fixed cost, cents of Bedrock
  per demo. That's AmpliFit."

---

Shot list / b-roll: branded login, trainer dashboard, the generate-with-AI modal
mid-generation, the saved plan, the client coach chat. Capture the terminal
skill-install and `amplifygen3 deploy` output for the proof segment.
