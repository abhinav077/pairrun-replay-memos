// pairrun's app.seed for memos: the same account and the same 400 memos on
// both sides, written through the side's own REST API (it is stable across the
// replayed commits; memos keeps its data in SQLite, which pairrun doesn't reset,
// so the flows only read).
//
// Nothing here is random: content comes from the memo's number, IDs are fixed
// (seed-0001 ... seed-0400) and so are the times (create_time is set after
// creation), so both sides hold identical data.
//
// app.start writes the side's port to .pairrun-port (the seed doesn't get $PORT).
import { readFileSync } from 'node:fs';

export const USERNAME = 'demo';
export const PASSWORD = 'pairrun-replay-only';
const COUNT = 400;
// The newest memo's time; each older one is 9 hours and a few minutes earlier.
const NEWEST = Date.parse('2026-12-01T09:00:00Z');

const port = readFileSync('.pairrun-port', 'utf8').trim();
const base = `http://127.0.0.1:${port}`;

async function call(method, path, body, token) {
  const response = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${method} ${path}: ${response.status} ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

const topics = [
  { tag: 'work', title: 'Standup notes', words: 'sprint review deploy backlog' },
  { tag: 'recipes', title: 'Dinner idea', words: 'lentils garlic lemon rice' },
  { tag: 'travel', title: 'Trip planning', words: 'train hostel museum map' },
  { tag: 'reading', title: 'Book notes', words: 'chapter author quote library' },
  { tag: 'garden', title: 'Garden log', words: 'tomatoes compost seedlings water' },
  { tag: 'ideas', title: 'Idea', words: 'prototype sketch feedback launch' },
  { tag: 'work/meetings', title: 'Meeting', words: 'agenda decisions owners follow-up' },
  { tag: 'health', title: 'Run', words: 'kilometres pace stretch sleep' },
];

const pad = (n) => String(n).padStart(4, '0');

export function memoContent(i) {
  const topic = topics[i % topics.length];
  const second = topics[(i * 3 + 1) % topics.length];
  const lines = [`N-${pad(i)} · ${topic.title} #${topic.tag}`, ''];
  const words = topic.words.split(' ');
  lines.push(
    `Day ${i}: thinking about ${words[i % 4]} and ${words[(i + 1) % 4]}. ` +
      `Also related to ${second.title.toLowerCase()} #${second.tag}.`,
  );
  if (i % 3 === 0) {
    lines.push('', '- [x] ' + words[0], '- [ ] ' + words[1], '- [ ] ' + words[2] + ' with ' + words[3]);
  }
  if (i % 5 === 0 && i > 1) {
    lines.push('', `See also [N-${pad(i - 1)}](/memos/seed-${pad(i - 1)}).`);
  }
  if (i % 7 === 0) {
    lines.push('', '```js', `const total${i} = [${i}, ${i * 2}, ${i * 3}].reduce((a, b) => a + b, 0);`, '```');
  }
  if (i % 11 === 0) {
    lines.push('', `> A longer thought on ${words.join(', ')}.`, '', `1. first ${words[0]}`, `2. then ${words[1]}`);
  }
  return lines.join('\n');
}

async function main() {
  await call('POST', '/api/users', { username: USERNAME, password: PASSWORD, displayName: 'Demo' });
  const signIn = await call('POST', '/api/auth/signin', {
    passwordCredentials: { username: USERNAME, password: PASSWORD },
  });
  const token = signIn.accessToken ?? signIn.access_token;
  if (!token) throw new Error('sign-in returned no access token');
  for (let i = 1; i <= COUNT; i++) {
    const id = `seed-${pad(i)}`;
    const memo = await call(
      'POST',
      `/api/memos?memoId=${id}`,
      { content: memoContent(i), visibility: 'PRIVATE' },
      token,
    );
    if (memo.name !== `memos/${id}`) throw new Error(`memo ${i} was created as ${memo.name}`);
    const time = new Date(NEWEST - (COUNT - i) * (9 * 3600_000) - (i % 13) * 60_000).toISOString();
    await call(
      'PATCH',
      `/api/memos/${id}?updateMask=create_time,update_time`,
      { name: memo.name, createTime: time, updateTime: time },
      token,
    );
  }
  const check = await call('GET', '/api/memos?pageSize=1', undefined, token);
  const newest = check.memos?.[0]?.name;
  if (newest !== `memos/seed-${pad(COUNT)}`) throw new Error(`newest memo is ${newest}, expected seed-${pad(COUNT)}`);
  console.log(`seed: ${COUNT} memos for ${USERNAME}`);
}

await main();
