declare const describe: (name: string, fn: () => void) => void;
declare const it: (name: string, fn: () => void) => void;
declare const expect: (actual: unknown) => {
  toEqual: (expected: unknown) => void;
  toBe: (expected: unknown) => void;
  not: {
    toBe: (expected: unknown) => void;
  };
};
