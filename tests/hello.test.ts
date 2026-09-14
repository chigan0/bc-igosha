import { test, expect } from "vitest";

const helloVitest = (): string => "Hello Vitest";

test("Hello vitest", () => {
    expect(helloVitest()).toBe("Hello Vitest");
})