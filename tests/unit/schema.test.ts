import { describe, expect, it } from "vitest";
import { leadSchema } from "@/lib/schema";

describe("lead schema", () => {
  it("accepts a valid lead", () => {
    expect(leadSchema.safeParse({ name: "Олена", phone: "+380 97 067 66 77" }).success).toBe(true);
  });

  it("rejects a too short name", () => {
    expect(leadSchema.safeParse({ name: "A", phone: "+380 97 067 66 77" }).success).toBe(false);
  });

  it("rejects an invalid phone", () => {
    expect(leadSchema.safeParse({ name: "Олена", phone: "abc" }).success).toBe(false);
  });

  it("rejects a filled honeypot field", () => {
    expect(leadSchema.safeParse({ name: "Олена", phone: "+380 97 067 66 77", website: "spam" }).success).toBe(false);
  });
});
