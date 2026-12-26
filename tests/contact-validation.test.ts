import { describe, expect, test } from "bun:test";
import { validateContactEnquiry } from "../src/lib/contact-validation";

const validEnquiry = {
  name: "Alex",
  email: "alex@example.com",
  enquiryType: "General question",
  message: "I would like to learn more about VOW.",
};

describe("validateContactEnquiry", () => {
  test("accepts a complete and valid enquiry", () => {
    expect(validateContactEnquiry(validEnquiry)).toBeNull();
  });

  test("rejects an empty or overlong name", () => {
    expect(validateContactEnquiry({ ...validEnquiry, name: " " })).toBe("name");
    expect(validateContactEnquiry({ ...validEnquiry, name: "A".repeat(101) })).toBe("name");
  });

  test("rejects malformed or overlong email addresses", () => {
    expect(validateContactEnquiry({ ...validEnquiry, email: "not-an-email" })).toBe("email");
    expect(validateContactEnquiry({ ...validEnquiry, email: "a".repeat(230) + "@example.com" })).toBe("email");
  });

  test("rejects missing or overlong enquiry types", () => {
    expect(validateContactEnquiry({ ...validEnquiry, enquiryType: "" })).toBe("enquiryType");
    expect(validateContactEnquiry({ ...validEnquiry, enquiryType: "x".repeat(81) })).toBe("enquiryType");
  });

  test("rejects messages outside the allowed length", () => {
    expect(validateContactEnquiry({ ...validEnquiry, message: "Too short" })).toBe("message");
    expect(validateContactEnquiry({ ...validEnquiry, message: "x".repeat(4001) })).toBe("message");
  });

  test("trims surrounding whitespace before validating", () => {
    expect(
      validateContactEnquiry({
        ...validEnquiry,
        name: "  Alex  ",
        email: "  ALEX@example.com  ",
        enquiryType: "  General question  ",
        message: "  I would like to learn more about VOW.  ",
      }),
    ).toBeNull();
  });
});
