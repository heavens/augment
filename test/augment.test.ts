import { test, assert } from "./unit-test.js"
import { component } from "../src/augment.js"
import { attr } from "../src/attr.js"

test("the custom element registers", () => {

  @component("test-element")
  class TestElement extends HTMLElement {}

  return assert(customElements.get("test-element") === TestElement)
});

test("observed attributes are tracked", () => {

  @component("test-element1")
  class TestElement extends HTMLElement {

    static observedAttributes = ["price"]

    attributeChangedCallback(
      name: string,
      oldValue: string | null,
      newValue: string | null,
    ) {
      console.log(`attribute ${name} updated from ${oldValue} => ${newValue}`)
    }
  }

  return assert(TestElement.observedAttributes.includes("price"))
});

test("static attribute array initialized after decorator runs", () => {

  @component("test-element2")
  class TestElement extends HTMLElement {

    static observedAttributes = ["price"]

    attributeChangedCallback(
      name: string,
      oldValue: string | null,
      newValue: string | null,
    ) {
      console.log(`attribute ${name} updated from ${oldValue} => ${newValue}`)
    }
  }

  const el = new TestElement();
  el.setAttribute("price", "100")
  return el.getAttribute("price") == "100"
})

test("attr support primitives", () => {
  @component("test-string-attr")
  class TestElement extends HTMLElement {
    @attr accessor sku = "UNKNOWN"

    @attr accessor sku1 = 0

    @attr accessor sku2 = false
  }

  const el = new TestElement()

  assert(el.sku === "UNKNOWN")

  el.sku = "ABC123"
  assert(el.getAttribute("sku") === "ABC123")

  el.setAttribute("sku", "XYZ789")
  assert(el.sku === "XYZ789")

  el.setAttribute("sku", "")
  assert(el.sku === "")

  el.removeAttribute("sku")
  return assert(el.sku === "UNKNOWN")
})
