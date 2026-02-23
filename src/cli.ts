#!/usr/bin/env node
import { Command } from 'commander';
import { registerRecordCommand } from './commands/record.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const packageJson = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf-8')
);

const program = new Command();

program
  .name('prompt-replay')
  .description('AI prompt testing & regression framework')
  .version(packageJson.version);

// Register commands
registerRecordCommand(program);

program.parse();
