import assert from "node:assert/strict"
import { test } from "node:test"
import { apply, isCompletion } from "./index.mjs"

test("isCompletion accepts only a completed turn end", () => {
  assert.equal(isCompletion({ type: "turn/end", reason: { kind: "completed" } }), true)
  assert.equal(isCompletion({ type: "turn/end", reason: { kind: "aborted" } }), false)
  assert.equal(isCompletion({ type: "step/end" }), false)
})

test("apply subscribes to session events", () => {
  const subscribed = []
  apply({ on: (name, listener) => subscribed.push([name, listener]) })
  assert.equal(subscribed[0][0], "session/event")
})
