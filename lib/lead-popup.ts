// Service pages (components/bmx) host a popup enquiry form. Site-wide "Contact Us" buttons
// (header, footer, mobile bar) call this first: on a service page it opens the popup and returns
// true; everywhere else it returns false and the button goes to /contact as before.
export function openLeadPopup(): boolean {
  if (typeof document === "undefined" || !document.querySelector(".bmx-page")) return false;
  window.dispatchEvent(new CustomEvent("bmx:lead-open"));
  return true;
}
