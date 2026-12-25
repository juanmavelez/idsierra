#!/usr/bin/env node
/**
 * Weekly dependency refresh for npm, GitHub Actions, and Docker base images.
 * Run from the repository root. Requires Node.js 26 and network access.
 */
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const githubHeaders = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'idsierra-weekly-deps',
  'X-GitHub-Api-Version': '2022-11-28',
};
if (process.env.GITHUB_TOKEN) {
  githubHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

function run(command, args) {
  execFileSync(command, args, { cwd: root, stdio: 'inherit' });
}

async function fetchJson(url, headers = {}) {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`${url} returned HTTP ${response.status}`);
  }
  return response.json();
}

function compareSemver(a, b) {
  const left = a.split('.').map(Number);
  const right = b.split('.').map(Number);
  const length = Math.max(left.length, right.length);
  for (let i = 0; i < length; i += 1) {
    const delta = (left[i] ?? 0) - (right[i] ?? 0);
    if (delta !== 0) return delta;
  }
  return 0;
}

async function dockerTags(image) {
  const token = await fetchJson(
    `https://auth.docker.io/token?service=registry.docker.io&scope=repository:library/${image}:pull`,
  );
  const listing = await fetchJson(`https://registry-1.docker.io/v2/library/${image}/tags/list`, {
    Authorization: `Bearer ${token.token}`,
  });
  return listing.tags ?? [];
}

function latestNodeAlpineTag(tags) {
  const majors = tags
    .map((tag) => {
      const match = /^(\d+)-alpine$/.exec(tag);
      return match ? Number(match[1]) : null;
    })
    .filter((major) => major !== null && major % 2 === 0);
  if (majors.length === 0) {
    throw new Error('No even-numbered Node Alpine tags found');
  }
  return `${Math.max(...majors)}-alpine`;
}

function latestNginxAlpineTag(tags) {
  const versions = tags
    .map((tag) => {
      const match = /^(\d+\.\d+)-alpine$/.exec(tag);
      return match ? match[1] : null;
    })
    .filter(Boolean)
    .sort(compareSemver);
  if (versions.length === 0) {
    throw new Error('No nginx Alpine tags found');
  }
  return `${versions.at(-1)}-alpine`;
}

async function latestActionMajor(ownerRepo) {
  try {
    const release = await fetchJson(
      `https://api.github.com/repos/${ownerRepo}/releases/latest`,
      githubHeaders,
    );
    const match = /^v?(\d+)/.exec(release.tag_name ?? '');
    if (match) return `v${match[1]}`;
  } catch {
    // Fall through to tags when a repository has no GitHub Release.
  }

  const tags = await fetchJson(
    `https://api.github.com/repos/${ownerRepo}/tags?per_page=100`,
    githubHeaders,
  );
  const majors = tags
    .map((tag) => {
      const match = /^v(\d+)$/.exec(tag.name);
      return match ? Number(match[1]) : null;
    })
    .filter((major) => major !== null);
  if (majors.length === 0) {
    throw new Error(`No major version tags found for ${ownerRepo}`);
  }
  return `v${Math.max(...majors)}`;
}

function updateNpm() {
  run('npx', ['--yes', 'npm-check-updates', '-u']);
  run('npm', ['install', '--no-audit', '--no-fund']);
}

async function updateDocker() {
  const dockerfilePath = join(root, 'Dockerfile');
  let dockerfile = readFileSync(dockerfilePath, 'utf8');
  const nodeTag = latestNodeAlpineTag(await dockerTags('node'));
  const nginxTag = latestNginxAlpineTag(await dockerTags('nginx'));
  dockerfile = dockerfile.replace(/FROM node:[^\s]+/, `FROM node:${nodeTag}`);
  dockerfile = dockerfile.replace(/FROM nginx:[^\s]+/, `FROM nginx:${nginxTag}`);
  writeFileSync(dockerfilePath, dockerfile);
}

async function updateGitHubActions() {
  const workflowDir = join(root, '.github/workflows');
  const files = readdirSync(workflowDir).filter((name) => name.endsWith('.yml') || name.endsWith('.yaml'));
  const latestByAction = new Map();

  for (const file of files) {
    const path = join(workflowDir, file);
    let contents = readFileSync(path, 'utf8');
    const matches = [...contents.matchAll(/uses:\s*([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)@(v\d+)\b/g)];
    for (const match of matches) {
      const action = match[1];
      if (!latestByAction.has(action)) {
        latestByAction.set(action, await latestActionMajor(action));
      }
      const latest = latestByAction.get(action);
      contents = contents.replaceAll(`uses: ${action}@${match[2]}`, `uses: ${action}@${latest}`);
    }
    writeFileSync(path, contents);
  }
}

updateNpm();
await updateDocker();
await updateGitHubActions();
