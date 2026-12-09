import { describe, it, expect } from "vitest";
import {
  contactSchema,
  projectSchema,
  loginSchema,
} from "@/lib/validations/schemas";

describe("Validation Schemas", () => {
  it("validates a valid contact submission", () => {
    const result = contactSchema.safeParse({
      name: "Alex",
      email: "alex@example.com",
      subject: "New Web App",
      projectType: "Full-Stack Web App",
      message: "We would like to build a custom Next.js platform.",
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects contact submission with invalid email", () => {
    const result = contactSchema.safeParse({
      name: "Alex",
      email: "not-an-email",
      subject: "Hello",
      message: "This is a test message.",
    });
    expect(result.success).toBe(false);
  });

  it("validates project slug format", () => {
    const invalid = projectSchema.safeParse({
      title: "Test Project",
      slug: "Invalid Slug!",
      description: "A valid project description.",
    });
    expect(invalid.success).toBe(false);

    const valid = projectSchema.safeParse({
      title: "Test Project",
      slug: "test-project-2026",
      description: "A valid project description.",
    });
    expect(valid.success).toBe(true);
  });

  it("validates login credentials", () => {
    const result = loginSchema.safeParse({
      email: "admin@jayantpatil.dev",
      password: "securepassword",
    });
    expect(result.success).toBe(true);
  });
});
