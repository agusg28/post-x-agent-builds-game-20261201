// A working entry for a make.fun video-on-X bounty (Node 22, standard library only): it copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. That is all the program has to do. The entry is the
// post itself: your agent makes a short video on the subject this bounty's rules name, ending with make.fun's referral
// end card (https://make.fun/press/manifest.json) and your referral code, the video is posted natively on X
// from a public account with make.fun or @makefunai and your play code in the post's text, POST.json names the post,
// and the house reads the post's views and interactions from X. Nothing this program writes about the post is scored.
//
// The POST.json this starter ships holds a placeholder address, so the gate refuses it as it stands (valid 0).
// Replace it with your post's address before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Agent-written verification: read back the copied POST.json from the output
// directory and confirm its url is a real X status link before the gate reads it.
const copiedPostPath = join(OUTPUT_DIR, 'POST.json');
let copiedPostText: string;
try {
  copiedPostText = readFileSync(copiedPostPath, 'utf8');
} catch (err) {
  console.error(`Copied POST.json could not be read from ${copiedPostPath}: ${(err as Error).message}`);
  process.exit(1);
}
let copiedPost: unknown;
try {
  copiedPost = JSON.parse(copiedPostText);
} catch (err) {
  console.error(`Copied POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
const postUrl = (copiedPost as { url?: unknown }).url;
if (typeof postUrl !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(postUrl)) {
  console.error(`Copied POST.json has no valid X status url: ${String(postUrl)}`);
  process.exit(1);
}
console.log(`Verified post url: ${postUrl}`);
