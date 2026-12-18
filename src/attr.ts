export function attr<T>(
  target: ClassAccessorDecoratorTarget<HTMLElement, T>,
  context: ClassAccessorDecoratorContext<HTMLElement, T>,
): ClassAccessorDecoratorResult<HTMLElement, T> {

  const name = context.name;
  if (typeof name !== "string") {
    throw new Error("attribute name must be typeof string");
  }

  // Stores the type description which is evaluated and assigned during initialization.
  let type: string;

  return {

    init(value) {
      type = typeof value
      console.log(type);
      return value
    },

    get(): any {
      const initial = target.get.call(this);
      const value = this.getAttribute(name);
      switch (type) {
        case "number": {
          return new Number(value ?? 0);
        }

        case "boolean": {
          return new Boolean(value);
        }
        // Default to string if no other arm was matched.
        default:
          return value ?? initial

      }
    },

    set(value: T) {
      this.setAttribute(name, value as string)
    }
  }
}
