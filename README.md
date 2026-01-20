# Claude Comments

A Claude Code hook that extracts `@claude:` comments from files and injects them into Claude's context when reading partial files.

## The Problem

When Claude reads part of a file, it misses important context that exists elsewhere in the file. You might have architectural notes, security warnings, or implementation details that Claude should know about—but if they're not in the lines Claude reads, they're invisible.

## The Solution

Mark important comments with `@claude:` and they'll always be injected into Claude's context when it reads the file partially, regardless of which lines it's looking at.

Full file reads don't inject anything (you can already see the comments inline).

## Example

```typescript
// @claude: This file handles user authentication - be careful with security
// @claude: The JWT secret must come from environment variables, never hardcode

import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

/* @claude: Rate limit is set to 100 requests per minute per user */
const RATE_LIMIT = 100;

// Regular comment - won't show up in Claude's context
function authenticate(token: string) {
  return jwt.verify(token, JWT_SECRET);
}

// @claude: TODO: Add refresh token rotation before production
```

When Claude reads this file partially (e.g., just lines 10-20), it sees:

```
📝 Author notes for this file:
  1. This file handles user authentication - be careful with security
  2. The JWT secret must come from environment variables, never hardcode
  3. Rate limit is set to 100 requests per minute per user
  4. TODO: Add refresh token rotation before production
```

## Supported Comment Formats

| Format | Languages |
|--------|-----------|
| `// @claude:` | JavaScript, TypeScript, Go, Rust, C++, Java |
| `# @claude:` | Python, Ruby, Shell, YAML |
| `/* @claude: */` | CSS, C, multi-line in JS/TS |
| `<!-- @claude: -->` | HTML, XML, Markdown |

## Installation

### 1. Copy the hook script

```bash
mkdir -p ~/.claude/hooks
cp hooks/claude-comments.mjs ~/.claude/hooks/
chmod +x ~/.claude/hooks/claude-comments.mjs
```

### 2. Add to your Claude Code settings

Add this to your `~/.claude/settings.json`:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Read",
        "hooks": [
          {
            "type": "command",
            "command": "node ~/.claude/hooks/claude-comments.mjs"
          }
        ]
      }
    ]
  }
}
```

### 3. Restart Claude Code

The hook will now run on every file read.

## Use Cases

- **Security warnings** — Mark sensitive code sections
- **Architecture notes** — Explain why code is structured a certain way
- **API contracts** — Document expected inputs/outputs
- **Migration notes** — Flag deprecated patterns or planned changes
- **Performance notes** — Warn about expensive operations

## When NOT to Use

- Describing what code does (that's what code does)
- TODOs (use `// TODO:` instead)
- Temporary debugging notes
- Anything that should be in docs/README

## Optional: Claude Comments Skill

The `skills/` directory contains a skill that teaches Claude when and how to use `@claude:` comments. To install:

```bash
cp -r skills/claude-comments ~/.claude/skills/
```

This helps Claude:
- Understand what `@claude:` comments are for
- Know when to add them (sparingly, for genuinely important context)
- Preserve existing ones when editing files

## How It Works

The hook:
1. Runs after every `Read` tool call
2. Checks if it's a partial read (has `offset` or `limit`)
3. If partial, reads the full file and extracts all `@claude:` comments
4. Outputs them as `additionalContext` which Claude sees in a system reminder

## License

MIT
