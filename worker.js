export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;

    return new HTMLRewriter()
      .on('a[href^="tel:"]', {
        element(element) {
          // DEMO ONLY: this reserved fictional number is not an active call line.
          element.setAttribute("href", "tel:+12025550100");
          element.setAttribute("aria-label", "Call Now — demo number only, not active");
          element.setAttribute("data-call-status", "demo-only");
        }
      })
      .on("body", {
        element(element) {
          element.append(
            '<style>.rl-demo-call{position:fixed;z-index:9999;right:22px;bottom:22px;display:flex;align-items:center;justify-content:center;gap:8px;padding:15px 22px;border-radius:12px;background:#18b8a6;color:#062c32!important;font:900 15px/1.2 Arial,sans-serif;text-decoration:none!important;box-shadow:0 8px 30px #071b2d55;border:2px solid #fff}.rl-demo-call small{display:block;font-size:10px;font-weight:700;opacity:.8}@media(max-width:760px){.rl-demo-call{left:12px;right:12px;bottom:12px;min-height:54px;padding:14px 18px;text-align:center}body{padding-bottom:78px}}@media(prefers-reduced-motion:reduce){.rl-demo-call{transition:none}}</style><a class="rl-demo-call" href="tel:+12025550100" aria-label="Call Now — demo number only, not active" data-call-status="demo-only"><span>Call Now<small>DEMO ONLY · NOT ACTIVE</small></span></a>',
            { html: true }
          );
        },
        text(text) {
          const updated = text.text
            .replaceAll("+1 (202) 555-0100", "+1 (202) 555-0100 — DEMO ONLY")
            .replaceAll("(202) 555-0100", "(202) 555-0100 — DEMO ONLY")
            .replaceAll("Call for HVAC service availability", "Call Now — demo only, not an active line");
          if (updated !== text.text) text.replace(updated);
        }
      })
      .transform(response);
  }
};
