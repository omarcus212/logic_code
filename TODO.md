# Refactor Plan

## Step 1 — Backend naming (PT -> English)
- [ ] Rename controller exports/methods to English
- [ ] Rename ExecutionService methods/helpers to English
- [ ] Rename JsonService/PistonService identifiers to English where applicable
- [ ] Update routes/imports accordingly

## Step 2 — Backend simplify ExecutionService
- [ ] Refactor test loop into smaller helpers
- [ ] Standardize result shape (success/message/testResults)
- [ ] Keep endpoint behavior compatible with the frontend

## Step 3 — Frontend naming (PT -> English)
- [ ] Rename ChallengeContext state/handlers to English
- [ ] Rename RunButton props/locals to English
- [ ] Keep public API paths as-is

## Step 4 — Strings to English (user-visible)
- [ ] Translate user-visible strings in frontend (alerts/messages)
- [ ] Translate backend error/console messages if needed

## Step 5 — Validation
- [ ] Run backend start/build
- [ ] Run frontend lint/build (if available)
- [ ] Quick smoke-test request flow (desafios -> executar)

