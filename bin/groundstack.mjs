#!/usr/bin/env node

import { main } from "../cli/index.mjs";

main(process.argv.slice(2)).catch((error) => {
  console.error(error.message);
  process.exit(1);
});
