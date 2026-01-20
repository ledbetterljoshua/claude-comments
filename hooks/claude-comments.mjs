#!/usr/bin/env node

// Claude Comments Hook
//
// Extracts specially-marked comments from files when Claude reads them partially.
// Comments marked with @claude: are injected into context ONLY when reading
// partial files (with offset or limit), since full reads already see everything.
//
// Supported formats:
//   // @claude: Single-line comment
//   # @claude: Python/Ruby/Shell comment
//   /* @claude: Block comment */
//   <!-- @claude: HTML/XML comment -->

import { readFileSync } from 'fs';

// Read from stdin synchronously
const input = readFileSync(0, 'utf8').trim();

try {
  if (!input) {
    process.exit(0);
  }

  const hookInput = JSON.parse(input);
  const toolInput = hookInput.tool_input;
  const filePath = toolInput?.file_path;

  if (!filePath) {
    process.exit(0);
  }

  // Only inject comments for partial reads
  const isPartialRead = toolInput?.offset !== undefined || toolInput?.limit !== undefined;
  if (!isPartialRead) {
    process.exit(0);
  }

  // Read the full file to find all @claude comments
  let fileContent;
  try {
    fileContent = readFileSync(filePath, 'utf8');
  } catch (e) {
    process.exit(0);
  }

  // Extract @claude comments
  const patterns = [
    /(?:\/\/|#)\s*@claude:\s*(.+)$/gm,
    /\/\*\*?\s*@claude:\s*([\s\S]*?)\*\//g,
    /<!--\s*@claude:\s*([\s\S]*?)-->/g,
  ];

  const comments = [];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(fileContent)) !== null) {
      const comment = match[1].trim();
      if (comment) comments.push(comment);
    }
  }

  if (comments.length > 0) {
    const output = {
      hookSpecificOutput: {
        hookEventName: "PostToolUse",
        additionalContext: `📝 Author notes for this file:\n${comments.map((c, i) => `  ${i + 1}. ${c}`).join('\n')}`
      }
    };
    console.log(JSON.stringify(output));
  }

} catch (e) {
  process.exit(0);
}
