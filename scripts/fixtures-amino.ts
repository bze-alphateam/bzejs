// Refreshes the amino conformance fixtures from a local checkout of the chain repo
// (bze-alphateam/bze), which writes them in app/testdata/amino-json/.
//
//   npm run fixtures:amino -- <chain-ref> [path to the chain checkout, default ../bze]
//
// The files are read from the given ref with `git show`, so the checkout's working tree is not
// touched and need not be on that ref; fetch the ref first if it is a remote branch.
import { execFileSync } from 'child_process';
import { writeFileSync } from 'fs';
import { join, resolve } from 'path';

const FIXTURE_DIR = 'app/testdata/amino-json';
const FILES = ['sign_docs.json', 'README.md'];
const outDir = join(__dirname, '../test/fixtures/amino');

const [ref, chainDir = join(__dirname, '../../bze')] = process.argv.slice(2);
if (!ref) {
  console.error('usage: npm run fixtures:amino -- <chain-ref> [chain checkout]');
  process.exit(1);
}

const git = (...args: string[]) =>
  execFileSync('git', ['-C', resolve(chainDir), ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

const commit = git('rev-parse', '--verify', `${ref}^{commit}`).trim();
for (const file of FILES) {
  writeFileSync(join(outDir, file), git('show', `${commit}:${FIXTURE_DIR}/${file}`), 'utf8');
}
const committedAt = git('show', '-s', '--format=%cI', commit).trim();
const { cases } = JSON.parse(git('show', `${commit}:${FIXTURE_DIR}/sign_docs.json`));
if (!Array.isArray(cases) || cases.length === 0) throw new Error(`no cases in ${FIXTURE_DIR}/sign_docs.json at ${commit}`);
const source = {
  repository: 'https://github.com/bze-alphateam/bze',
  ref,
  commit,
  committed_at: committedAt,
  path: FIXTURE_DIR,
  // the test checks this, so a truncated or hand-edited sign_docs.json fails
  cases: cases.length,
};
writeFileSync(join(outDir, 'source.json'), `${JSON.stringify(source, null, 2)}\n`, 'utf8');
console.log(`amino fixtures updated from ${source.repository} @ ${commit} (${ref})`);
