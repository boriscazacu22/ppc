import { describe, expect, it } from "vitest";
import { getPhysicalBookFormUrl, PHYSICAL_BOOK_GOOGLE_FORM_URL } from "./google-forms";

describe("physical book Google Forms configuration", () => {
  it("keeps the CTA disabled while the centralized URL is empty", () => {
    expect(getPhysicalBookFormUrl()).toBeNull();
    expect(PHYSICAL_BOOK_GOOGLE_FORM_URL).toBe("");
  });

  it("rejects placeholder and non-Google URLs", () => {
    expect(getPhysicalBookFormUrl("YOUR_GOOGLE_FORM_URL_HERE")).toBeNull();
    expect(getPhysicalBookFormUrl("https://example.com/form")).toBeNull();
  });

  it("accepts a full Google Forms URL", () => {
    expect(getPhysicalBookFormUrl("https://docs.google.com/forms/d/e/example/viewform")).toBe(
      "https://docs.google.com/forms/d/e/example/viewform",
    );
  });

  it("accepts a Google Forms short URL", () => {
    expect(getPhysicalBookFormUrl("https://forms.gle/example")).toBe("https://forms.gle/example");
  });
});
