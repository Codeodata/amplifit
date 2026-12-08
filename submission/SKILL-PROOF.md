# Proof: Amplify skill installed in the Agent Toolkit for AWS (requirement #1)

## Install command
```
aws agent-toolkit add-skill --skill-name aws-amplify --agent claude-code
# → Installed aws-amplify (v3) to Claude Code — ~/.claude/skills.
```

## Verification (live output of `aws agent-toolkit list-installed-skills`)
```json
{
    "skills": [
        {
            "agent": "Claude Code",
            "name": "aws-amplify",
            "path": "/home/codeodata/.claude/skills/aws-amplify/SKILL.md"
        }
    ]
}

```

## On disk
```
aws-amplify/SKILL.md
aws-amplify/references
```

The agent used this skill's `aws amplifygen3` SOP (create → local init → migrations → deploy) to build AmpliFit's backend.
