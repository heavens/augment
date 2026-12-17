export function assert(condition: unknown, message?: string): asserts condition {
  if (!condition) {
    throw new Error(message ?? "Assertion failed");
  }
}

export function test(name: string, block: () => void) {
  try {
    block();
    console.log(`test ${name} ran successfully.`);
  } catch (err: any) {
    console.error(`test ${name} encountered an error`, err);
  }
}
