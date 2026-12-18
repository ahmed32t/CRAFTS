import { describe, expect, it } from "vitest";
import { isMissingDbObject } from "./errors";

describe("isMissingDbObject", () => {
  it("matches PostgREST and Postgres missing object codes", () => {
    expect(isMissingDbObject({ code: "PGRST202" })).toBe(true);
    expect(isMissingDbObject({ code: "PGRST205" })).toBe(true);
    expect(isMissingDbObject({ code: "42P01" })).toBe(true);
    expect(isMissingDbObject({ code: "42883" })).toBe(true);
  });

  it("matches schema cache missing messages", () => {
    expect(
      isMissingDbObject({
        message: "Could not find the function public.place_order in the schema cache",
      }),
    ).toBe(true);
  });

  it("does not match generic errors", () => {
    expect(isMissingDbObject({ code: "23505", message: "duplicate key" })).toBe(false);
    expect(isMissingDbObject(null)).toBe(false);
  });
});
