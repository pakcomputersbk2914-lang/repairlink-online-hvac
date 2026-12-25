export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;

    return new HTMLRewriter()
      .on('a[href^="tel:"]', {
        element(element) {
          element.setAttribute("href", "tel:+18884993316");
          element.setAttribute("aria-label", "Call RepairLink for service availability");
        }
      })
      .on("body", {
        element(element) {
          element.append(
            '<style>.rl-call-float{position:fixed;z-index:100;right:22px;bottom:22px;display:inline-flex;align-items:center;gap:10px;background:#12b9b7;color:#052b3a;padding:14px 20px;border-radius:999px;font:900 14px/1.2 Inter,system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 28px #071b2d55}.rl-call-float:hover{background:#73e1dc;text-decoration:none}body:has(.nav-cta) .rl-call-float{display:none}@media(max-width:760px){.rl-call-float{left:12px;right:12px;bottom:12px;justify-content:center;border-radius:12px;min-height:52px}}</style><a class="rl-call-float" href="tel:+18884993316" aria-label="Call RepairLink for service availability">Call for HVAC service availability <span>(888) 499-3316</span></a>',
            { html: true }
          );
        },
        text(text) {
          const updated = text.text.replaceAll("+1 (202) 555-0100", "(888) 499-3316").replaceAll("(202) 555-0100", "(888) 499-3316");
          if (updated !== text.text) text.replace(updated);
        }
      })
      .on("footer", {
        element(element) {
          element.append(
            '<p class="rl-referral-disclosure" style="font-size:.88rem;line-height:1.6;opacity:.92;margin-top:16px">RepairLink is an independent information and connection website, not a contractor. We connect visitors with independent local service providers. Where a referral or marketing arrangement is active, RepairLink may receive compensation for qualifying calls or referrals. Provider availability, qualifications, pricing and scheduling must be confirmed directly with the provider. <a href="/disclaimer/">Referral Disclaimer</a>.</p>',
            { html: true }
          );
        }
      })
      .transform(response);
  }
};