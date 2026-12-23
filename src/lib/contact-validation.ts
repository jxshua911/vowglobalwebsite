export interface ContactEnquiryInput {
  name: string;
  email: string;
  enquiryType: string;
  message: string;
}

export type ContactEnquiryFieldError = "name" | "email" | "enquiryType" | "message";

export function validateContactEnquiry(
  input: ContactEnquiryInput,
): ContactEnquiryFieldError | null {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const enquiryType = input.enquiryType.trim();
  const message = input.message.trim();

  if (name.length < 1 || name.length > 100) return "name";
  if (email.length < 1 || email.length > 240 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "email";
  }
  if (enquiryType.length < 1 || enquiryType.length > 80) return "enquiryType";
  if (message.length < 10 || message.length > 4000) return "message";

  return null;
}
