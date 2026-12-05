#!/usr/bin/env node
// Server-side image generation. Run with: npm run images:generate [-- id ...] [--force] [--dry-run]
// The OpenAI key is read from OPENAI_API_KEY (environment or the local, uncommitted .env).
// Nothing here is bundled into the website.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import sharp from 'sharp';
import { imageConfig } from '../image-gen/config.mjs';
import { imageTasks } from '../image-gen/manifest.mjs';
import { routeTask } from '../image-gen/router.mjs';

function loadDotEnv() {
  if (!existsSync('.env')) return;
  for (const line of readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !(match[1] in process.env)) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
  }
}

async function referenceBlob(path) {
  const png = await sharp(path).png().toBuffer();
  return new Blob([png], { type: 'image/png' });
}

async function requestImage(task, route, apiKey) {
  const headers = { Authorization: `Bearer ${apiKey}` };
  const signal = AbortSignal.timeout(imageConfig.timeoutMs);
  let response;
  if (route.mode === 'edits') {
    const form = new FormData();
    form.append('model', route.model);
    form.append('prompt', task.prompt);
    form.append('size', route.size);
    form.append('quality', route.quality);
    for (const ref of task.references) form.append('image[]', await referenceBlob(ref), `${basename(ref)}.png`);
    response = await fetch(`${imageConfig.endpoint}/edits`, { method: 'POST', headers, body: form, signal });
  } else {
    response = await fetch(`${imageConfig.endpoint}/generations`, {
      method: 'POST', signal,
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: route.model, prompt: task.prompt, size: route.size, quality: route.quality, n: 1 }),
    });
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${response.status} ${body?.error?.message ?? response.statusText}`);
  const b64 = body?.data?.[0]?.b64_json;
  if (!b64) throw new Error('Response contained no image data');
  return Buffer.from(b64, 'base64');
}

async function optimise(task, raw) {
  const { dir, webpQuality, smallWidth } = imageConfig.output;
  mkdirSync(dir, { recursive: true });
  await sharp(raw).webp({ quality: webpQuality, effort: 6 }).toFile(join(dir, `${task.id}.webp`));
  await sharp(raw).resize({ width: smallWidth[task.orientation] })
    .webp({ quality: webpQuality - 4, effort: 6 }).toFile(join(dir, `${task.id}-small.webp`));
}

async function main() {
  loadDotEnv();
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const dryRun = args.includes('--dry-run');
  const only = args.filter(arg => !arg.startsWith('--'));
  const tasks = imageTasks.filter(task => !only.length || only.includes(task.id));
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey && !dryRun) throw new Error('OPENAI_API_KEY is not set. Add it to the environment or the local .env file.');
  mkdirSync(imageConfig.output.rawDir, { recursive: true });

  const results = await Promise.allSettled(tasks.map(async task => {
    const route = routeTask(task);
    const rawPath = join(imageConfig.output.rawDir, `${task.id}.png`);
    const label = `${task.id} → ${route.model} / ${route.quality} / ${route.size} (${route.mode})`;
    if (dryRun) return console.log(`[plan] ${label}`);
    if (existsSync(rawPath) && !force) {
      console.log(`[skip] ${task.id} already generated; optimising only`);
    } else {
      console.log(`[start] ${label}`);
      writeFileSync(rawPath, await requestImage(task, route, apiKey));
    }
    await optimise(task, readFileSync(rawPath));
    console.log(`[done] ${task.id}`);
  }));

  const failed = results.map((r, i) => [r, tasks[i]]).filter(([r]) => r.status === 'rejected');
  failed.forEach(([r, task]) => console.error(`[fail] ${task.id}: ${r.reason.message}`));
  if (failed.length) process.exitCode = 1;
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
