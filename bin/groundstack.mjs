#!/usr/bin/env node

import { main } from "../cli/index.mjs";

process.stdout.on("error", (error) => {
  if (error.code === "EPIPE") process.exit(0);
  throw error;
});

main(process.argv.slice(2)).catch((error) => {
  console.error(error.message);
  process.exit(1);
});
