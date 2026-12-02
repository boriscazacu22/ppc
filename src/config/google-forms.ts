// Paste the public Google Forms URL here. No component changes are needed afterwards.
// Example: https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform
export const PHYSICAL_BOOK_GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSflhwXsY7AXTbkU-wHjnh9YE0nNBaTNFK13rhhJjypEExweAw/viewform";

const GOOGLE_FORM_HOSTS = new Set(["docs.google.com", "forms.gle"]);

export function getChristmasInterestFormUrl(value = PHYSICAL_BOOK_GOOGLE_FORM_URL): string | null {
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || !GOOGLE_FORM_HOSTS.has(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}
