import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opening",
  message: "We would like to talk about a role.",
};

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires every field", () => {
    for (const field of ["name", "email", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [field]: "   " }).success).toBe(false);
    }
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});
