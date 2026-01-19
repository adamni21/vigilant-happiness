import { test, expect } from "vitest";
import fc from "fast-check";


test("floats", () => {
  fc.assert(
    fc.property(fc.dictionary(fc.constantFrom('a','b', 'c'), fc.nat(), {minKeys: 5, noNullPrototype: true}), (obj) => {
      expect(obj).toEqual({})
    })
    , {numRuns: 1, interruptAfterTimeLimit: 5000});
});
