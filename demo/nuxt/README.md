# Nuxt cached page reproduction

This small check for [Abby #245](https://github.com/tryabby/abby/pull/245) exercises a real Nuxt production build. There are two pages sharing one app-scoped client. The offer page keeps its own activation counter. The away page reads the offer's retained computed value through a client-only probe without creating its own experiment subscription. When the variant becomes B, the hidden offer also mounts a child that calls `useAbby`.

The app starts from initial data. A local recorder replaces HTTP event submission. No Abby account is needed. The experiment uses normal cookie persistence, so start with a fresh browser profile for each comparison.

## Run

Use Node 22 and pnpm 9.9.0. From a checkout of [21d4727](https://github.com/zhaoziting733-bot/abby/tree/21d47271dc32c1da495358ba04047bff9db1e6f6) with this evidence branch in a sibling directory called `abby-evidence`, run the following commands. Keeping the demo in a separate temporary directory lets npm resolve the two locally packed libraries outside the workspace.

```sh
set -eu
stage=$(mktemp -d)
cp -R ../abby-evidence/demo/nuxt/. "$stage/"
pnpm --filter @tryabby/vue... install --frozen-lockfile --ignore-scripts
pnpm --filter @tryabby/core build
pnpm --filter @tryabby/vue build
pnpm --dir packages/core pack --pack-destination "$stage"
pnpm --dir packages/vue pack --pack-destination "$stage"
cd "$stage"
npm install --no-audit --no-fund --ignore-scripts
./node_modules/.bin/nuxt build
HOST=127.0.0.1 PORT=42862 node .output/server/index.mjs
```

Open http://127.0.0.1:42862/ and let the first page finish mounting. The visible event list is cumulative. The last column below shows just the newly added entries.

| Action | Expected display | New events |
| --- | --- | --- |
| Open the offer | Choose A, amount 27, visits 1 | PING A |
| Click Choose A and follow Away page | Hidden offer A | ACT A |
| Click Switch to B | Hidden offer B and Hidden child B | None |
| Click Invoke hidden child | Both still B | None |
| Follow Offer page | Choose B, amount 99, visits 2 | PING B |
| Click Child B and follow Away page | Hidden offer B | ACT B |
| Follow Offer page again | Choose B, amount 99, visits 3 | PING B |

For a focused comparison, start a fresh session and go directly to Away page without clicking Choose A. Click Switch to B, then Invoke hidden child. On 830c3e1 the parent retained the correct value, but the newly mounted child produced `PING B` and its hidden callback sent `ACT B`. On 21d4727 the list stayed at `PING A` until the return to Offer page. Clicking Child B there gave the final list `PING A / PING B / ACT B`. This tests cached routing, reactivity and event order. It does not exercise the hosted API.

Developed and tested with OpenAI Codex assistance.
