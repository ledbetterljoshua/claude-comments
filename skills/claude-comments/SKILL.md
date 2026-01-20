# Claude Comments Skill

You have access to a special comment convention: `@claude:` comments. These are author notes embedded in source files that get automatically injected into your context when you read files partially.

## What Are Claude Comments?

Comments marked with `@claude:` are persistent notes from developers to you. They contain important context that should be visible even when reading only part of a file.

**Formats:**
- `// @claude: note` — JS, TS, Go, Rust
- `# @claude: note` — Python, Ruby, Shell
- `/* @claude: note */` — CSS, C, multi-line
- `<!-- @claude: note -->` — HTML, XML

## When You See Them

When you do a partial file read (with offset/limit), any `@claude:` comments in the file are automatically shown to you as "Author notes for this file" in a system reminder—even if those comments aren't in the lines you're reading.

Full file reads don't inject anything because you can see the comments inline.

## When to ADD Claude Comments

Add `@claude:` comments **sparingly** for genuinely important context that future readers (including yourself in a new session) need to know. Good uses:

**DO add for:**
- Security-sensitive code ("never log this value", "validate before use")
- Non-obvious architectural decisions ("this must run before X")
- API contracts that aren't obvious from types ("returns null if not found")
- Performance constraints ("called 1000x/sec, keep fast")
- Migration notes ("deprecated, use NewService instead")

**DON'T add for:**
- Describing what code does (the code does that)
- Standard TODOs (use `// TODO:` instead)
- Temporary notes or debugging info
- Obvious things ("this function adds two numbers")
- Anything that belongs in documentation

## When to PRESERVE Claude Comments

When editing files that contain `@claude:` comments:

1. **Never delete them** unless the information is no longer accurate
2. **Update them** if your changes make them outdated
3. **Move them** if you're relocating the relevant code

## Examples

**Good:**
```typescript
// @claude: Auth tokens are validated here - if changing validation logic, update mobile apps too
```

**Bad (too obvious):**
```typescript
// @claude: This function returns user data
```

**Bad (should be TODO):**
```typescript
// @claude: Fix this later
```

**Bad (should be in docs):**
```typescript
// @claude: This module handles all payment processing for the application
```

## Summary

- `@claude:` comments are for important context that persists across sessions
- You'll see them automatically on partial reads
- Add them sparingly for security, architecture, and non-obvious constraints
- Preserve existing ones when editing unless they're outdated
