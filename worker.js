export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;

    return new HTMLRewriter()
      .on('a[href^="tel:"]', {
        element(element) {
          // No phone number is published until a dedicated RepairLink.online
          // HVAC tracking number has been issued and verified.
          element.setAttribute("href", "/contact/");
          element.setAttribute("aria-label", "Contact RepairLink");
        }
      })
      .on("body", {
        text(text) {
          const updated = text.text
            .replaceAll("+1 (202) 555-0100", "")
            .replaceAll("(202) 555-0100", "")
            .replaceAll("Call Now", "Contact Us")
            .replaceAll("Call for HVAC service availability", "Contact RepairLink");
          if (updated !== text.text) text.replace(updated);
        }
      })
      .transform(response);
  }
};