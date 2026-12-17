import { test } from "node:test"

test("the import loads without a browser", async () => {
  await import("augment")
})
