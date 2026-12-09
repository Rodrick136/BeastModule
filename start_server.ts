/// <reference types="bun" />

// Foundry 14.371+ needs real Node (>=26.13.1); under Bun its WebSocket message limits fail.
const runtime = Bun.spawn({
  cwd: "./foundry/runtime",
  cmd: ["node", "./main.js", "--dataPath=../data"],
  stdin: "inherit",
  stdout: "inherit",
});

await runtime.exited;
process.exit(runtime.exitCode ?? 1);
