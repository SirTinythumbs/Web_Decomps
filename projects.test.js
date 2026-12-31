import { readdirSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'

// Explicitly discover each game's checks even on synced drives where
// recursive test discovery may skip folders marked as reparse points.
const games = new URL('./docs/games/', import.meta.url)
const checks = []
for (const slug of readdirSync(games)) {
  const tests = new URL(slug + '/_dev/tests/', games)
  if (!existsSync(tests)) continue
  for (const name of readdirSync(tests)) {
    if (name.endsWith('.checks.js')) checks.push(new URL(name, tests))
  }
}
assert.ok(checks.length, 'No game checks found')
for (const file of checks) await import(file)
