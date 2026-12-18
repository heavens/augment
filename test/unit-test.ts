export function assert(condition: boolean, message?: string): condition is true {
  if (!condition) {
    throw new Error(message ?? "Assertion failed");
  }
  return true
}

export function test(name: string, block: () => boolean) {
  try {
    if (block()) {
      console.log(`test ${name} ran successfully.`);
    } else {
      console.log(`test ${name} failed to run`);
    }
  } catch (err: any) {
    console.error(`test ${name} encountered an error`, err);
  }
}
