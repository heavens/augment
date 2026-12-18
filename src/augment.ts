/**
 * Creates a new Web Component whose name corresponds to the passed-in string. A custom element is then registered and may be keyed by the
 * specified name to lookup the element if needed.
 *
 * @param name The name registered to the custom element.
 */
export function component(name: string) {
  return function (
    _target: CustomElementConstructor,
    context: ClassDecoratorContext<CustomElementConstructor>
  ) {
    context.addInitializer(function () {
      customElements.define(name, this);
    })
  }
}
