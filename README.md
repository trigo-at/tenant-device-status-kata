# Tenant Device Status Interview Exercise

A small TypeScript backend/domain exercise for a tenant-aware building/device dashboard.

This repo is intentionally small. It uses:

- **pnpm**
- **Node 26.3.0** via `.nvmrc`
- **TypeScript strict mode**
- **Vitest**
- **Zod** for runtime validation
- **JSON file persistence** so the data is easy to inspect during the interview

## Setup

```bash
nvm use
corepack enable
pnpm install
pnpm test
pnpm typecheck
```

`pnpm test` only runs setup/smoke tests and should pass before any interview implementation.

## Useful commands

```bash
pnpm db:reset     # reset data/dev.json from data/seed.json
pnpm data:show    # print visible seed data summary
pnpm test:req1    # tests for requirement 1
pnpm test:req2    # requirement 1 + 2
pnpm test:req3    # requirement 1 + 2 + 3
pnpm test:all     # all tests, including smoke tests
```

## Project structure

```txt
src/
  domain/
    errors.ts       # Domain-specific errors
    schemas.ts      # Zod schemas and inferred TS types
    types.ts        # Service input/output types
  repositories/
    file-store.ts   # Small JSON-file-backed persistence adapter
  services/
    device-status.service.ts  # Functional service factory and main exercise implementation target
  cli/
    reset-data.ts
    show-data.ts

data/
  seed.json         # Canonical seed data
  dev.json          # Mutable local data file

tests/
  setup.test.ts
  requirement-1.test.ts
  requirement-2.test.ts
  requirement-3.test.ts
```

## Interview target

The implementation target is:

```ts
src/services/device-status.service.ts
```

You will extend `getDeviceSummaries(...)` in `src/services/device-status.service.ts` during the interview. The initial signature returns `DeviceSummary[]`; a later requirement changes this to a dashboard result object.
