export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";

    if (!contentType.includes("text/html")) {
      return response;
    }

    return new HTMLRewriter()
      .on("body", {
        element(element) {
          element.append(
            '<a class="rl-call-float" href="tel:+12025550100" aria-label="Call the temporary RepairLink demo number">Call Now <span>+1 (202) 555-0100</span></a><style>.rl-call-float{position:fixed;z-index:100;right:22px;bottom:22px;display:inline-flex;align-items:center;gap:10px;background:#12b9b7;color:#052b3a;padding:14px 20px;border-radius:999px;font:900 14px/1.2 Inter,system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 28px #071b2d55}.rl-call-float:hover{background:#73e1dc;text-decoration:none}body:has(.nav-cta) .rl-call-float{display:none}@media(max-width:760px){.rl-call-float{left:12px;right:12px;bottom:12px;justify-content:center;border-radius:12px;min-height:52px}}</style>',
            { html: true }
          );
        }
      })
      .transform(response);
  }
};
