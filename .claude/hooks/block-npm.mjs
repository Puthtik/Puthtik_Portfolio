#!/usr/bin/env node
// PreToolUse hook: refuse Bash commands that invoke npm / npx / yarn / bun.
// This project uses pnpm only (see CLAUDE.md). Exit code 2 blocks the call
// and sends stderr back to Claude.
let input = "";
process.stdin.on("data", (c) => (input += c));
process.stdin.on("end", () => {
  let command = "";
  try {
    command = JSON.parse(input)?.tool_input?.command ?? "";
  } catch {
    process.exit(0);
  }

  // Match the tools only in command position: start of line or after ; & | ( ` $(
  // optionally preceded by env assignments, sudo, time, exec or command.
  const re =
    /(?:^|[;&|(`\n]|\$\()\s*(?:[A-Za-z_][A-Za-z0-9_]*=\S*\s+)*(?:(?:sudo|time|exec|command)\s+)*(npm|npx|yarn|bun|bunx)(?=\s|$|;|&|\|)/m;
  const m = command.match(re);
  if (!m) process.exit(0);

  const tool = m[1];
  const hint = {
    npm: "npm install → pnpm install, npm install <pkg> → pnpm add <pkg>, npm run <s> → pnpm <s>",
    npx: "npx <bin> → pnpm exec <bin> (local) or pnpm dlx <pkg> (one-off)",
    yarn: "yarn → pnpm install, yarn add → pnpm add",
    bun: "bun → pnpm",
    bunx: "bunx → pnpm dlx",
  }[tool];
  process.stderr.write(
    `Blocked: this project uses pnpm only — \`${tool}\` is not allowed (see developer-portfolio/CLAUDE.md).\nUse: ${hint}\n`,
  );
  process.exit(2);
});
