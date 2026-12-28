# Nuxt cached page reproduction

This small check for [Abby #245](https://github.com/tryabby/abby/pull/245) exercises a real Nuxt production build. There are two pages sharing one app-scoped client. The offer page keeps its own activation counter. The away page reads the offer's retained computed value through a client-only probe so a second exposure cannot be attributed to the observer.

The app starts from initial data. A local recorder replaces HTTP event submission. No Abby account is needed. The experiment uses normal cookie persistence, so start with a fresh browser profile for each comparison.

## Run

Use Node 22 and pnpm 9.9.0. From a checkout of [830c3e1](https://github.com/zhaoziting733-bot/abby/tree/830c3e1bf7cc53119770df4e7e9487fdfe9295ff) with this evidence branch in a sibling directory called `abby-evidence`, run the following commands. Keeping the demo in a separate temporary directory lets npm resolve the two locally packed libraries outside the workspace.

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
| Click Switch to B | Hidden offer B | None |
| Follow Offer page | Choose B, amount 99, visits 2 | PING B |
| Click Choose B and follow Away page | Hidden offer B | ACT B |
| Follow Offer page again | Choose B, amount 99, visits 3 | PING B |

On ebd6ce3, the switch to B triggered a premature impression. On 477d50a, the hidden page correctly stopped tracking, but the retained assignment read as pending. The run on 830c3e1 kept it current and emitted nothing on the hidden switch. This tests cached routing, reactivity and event order. It does not exercise the hosted API.

Developed and tested with OpenAI Codex assistance.
