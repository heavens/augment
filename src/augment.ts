export function augment(name: string) {
  return function (
    target: CustomElementConstructor,
    context: ClassDecoratorContext<CustomElementConstructor>
  ) {
    context.addInitializer(function () {
      customElements.define(name, this);
    })
  }
}
