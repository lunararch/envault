#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

program
  .name("envault")
  .description("Snapshot and restore local development environments")
  .version("0.1.0");

program.parse();