import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const promptsDir = path.join(root, 'src', 'content', 'prompts');
const outPath = path.join(root, 'public', 'llms.txt');

const lines = [
  '# VulnVerse Prompts',
  '',
  '> Local-first, zero-telemetry AI prompt workbench for cybersecurity practitioners and everyday productivity.',
  '> Inputs are redacted in the browser (emails, IPs, keys) before forwarding to ChatGPT, Claude, Gemini, or Copilot.',
  '',
  '## Key Pages',
  '- [Security Playbooks Hub](https://prompts.vulnverse.in/): Filterable security prompt playbooks + live CISA KEV panel.',
  '- [Daily Prompt Templates](https://prompts.vulnverse.in/daily): Everyday communication, summarization (8-mode), writing, and decision templates with 3 examples each.',
  '- [Privacy & Local-First Statement](https://prompts.vulnverse.in/privacy): How browser-side redaction and zero-telemetry design work.',
  '',
  '## Security Playbooks',
];

if (fs.existsSync(promptsDir)) {
  const files = fs.readdirSync(promptsDir).filter((f) => f.endsWith('.md')).sort();
  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(promptsDir, file), 'utf8');
    const titleMatch = raw.match(/title:\s*"([^"]+)"/);
    const summaryMatch = raw.match(/summary:\s*"([^"]+)"/);
    const title = titleMatch ? titleMatch[1] : slug;
    const summary = summaryMatch ? summaryMatch[1] : '';
    lines.push(`- [${title}](https://prompts.vulnverse.in/prompts/${slug}): ${summary}`);
  }
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
console.log(`Generated public/llms.txt (${lines.length} lines).`);
