import { Command } from 'commander';
import chalk from 'chalk';
import { db, initDb } from '../db/schema.js';
import { randomUUID } from 'crypto';

export function registerRecordCommand(program: Command) {
  program
    .command('record')
    .description('Record a new prompt test case')
    .argument('<name>', 'Test case name')
    .option('-p, --prompt <text>', 'Prompt text (or reads from stdin)')
    .option('-e, --expected <text>', 'Expected output for comparison')
    .action(async (name: string, options) => {
      initDb();

      const prompt = options.prompt || (await readStdin());
      
      if (!prompt) {
        console.error(chalk.red('Error: Prompt is required (use -p or pipe to stdin)'));
        process.exit(1);
      }

      const id = randomUUID();
      const createdAt = new Date().toISOString();

      const stmt = db.prepare(`
        INSERT INTO tests (id, name, prompt, expected_output, created_at)
        VALUES (?, ?, ?, ?, ?)
      `);

      stmt.run(id, name, prompt, options.expected || null, createdAt);

      console.log(chalk.green('✓ Test case recorded successfully'));
      console.log(chalk.dim(`  ID: ${id}`));
      console.log(chalk.dim(`  Name: ${name}`));
      console.log(chalk.dim(`  Prompt: ${prompt.substring(0, 50)}...`));
    });
}

async function readStdin(): Promise<string> {
  if (process.stdin.isTTY) {
    return '';
  }

  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf-8').trim();
}
