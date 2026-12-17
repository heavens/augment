import { test, assert } from "./unit-test.js"
import { augment } from "../src/augment.js";

test("the custom element registers", () => {

  @augment("test-element")
  class TestElement extends HTMLElement {}

  assert(customElements.get("test-element") === TestElement);
});
