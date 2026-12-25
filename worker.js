export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;
    const isDisclaimerPage = new URL(request.url).pathname.startsWith("/disclaimer");

    return new HTMLRewriter()
      .on('a[href^="tel:"]', {
        element(element) {
          element.setAttribute("href", "tel:+12025550100");
          element.setAttribute("aria-label", "Call Now — demo number only, not active");
          element.setAttribute("data-call-status", "demo-only");
          element.append('<small class="rl-inline-demo-warning"> · DEMO ONLY · NOT ACTIVE</small>', { html: true });
        }
      })
      .on("main", {
        element(element) {
          element.prepend('<div class="rl-inline-callbar"><div><strong>Need HVAC service information?</strong><span>Demonstration number only — not connected to a provider.</span></div><a href="tel:+12025550100" aria-label="Call Now — demo number only, not active">Call Now · 202-555-0100 <small>DEMO ONLY · NOT ACTIVE</small></a></div>', { html: true });
        }
      })
      .on("footer", {
        element(element) {
          if (!isDisclaimerPage) element.append('<div class="rl-referral-disclosure"><strong>Important disclosure:</strong> RepairLink is an independent information and connection website, not an HVAC contractor. Providers are independent. Availability, qualifications, pricing and scheduling must be confirmed directly with the provider. RepairLink may receive compensation if a qualifying referral arrangement is active. <a href="/disclaimer/">Read our full Disclaimer</a>. <span>Call Now currently displays a demonstration placeholder only; it is not connected to an active telephone line or service provider.</span></div>', { html: true });
        }
      })
      .on("body", {
        element(element) {
          element.append('<style>.rl-demo-call{position:fixed;z-index:9999;right:22px;bottom:22px;display:flex;align-items:center;justify-content:center;padding:14px 22px;border-radius:12px;background:#18b8a6;color:#062c32!important;font:900 15px/1.2 Arial,sans-serif;text-decoration:none!important;box-shadow:0 8px 30px #071b2d55;border:2px solid #fff}.rl-demo-call small{display:block;font-size:10px;font-weight:800;opacity:.85}.rl-inline-demo-warning{display:inline-block;margin-left:5px;font-size:9px;font-weight:900;letter-spacing:.2px;color:#8a4b12}.rl-inline-callbar{width:min(1180px,92%);margin:16px auto;padding:13px 17px;border:1px solid #d9e7ec;border-radius:12px;background:#eff8f8;display:flex;align-items:center;justify-content:space-between;gap:16px;color:#17374a;font:14px/1.4 Arial,sans-serif}.rl-inline-callbar strong,.rl-inline-callbar span{display:block}.rl-inline-callbar span{font-size:11px;color:#8a4b12;margin-top:3px}.rl-inline-callbar>a{flex:none;background:#18b8a6;color:#062c32!important;padding:10px 15px;border-radius:8px;font-weight:900;text-decoration:none!important}.rl-inline-callbar>a small{display:block;font-size:9px}.rl-referral-disclosure{margin:22px auto 0;padding:16px 18px;max-width:1180px;border:1px solid #d5e1e8;border-radius:10px;background:#f2f7fa;color:#33495a;font:13px/1.6 Arial,sans-serif}.rl-referral-disclosure a{font-weight:700;color:#087f91;text-decoration:underline}.rl-referral-disclosure span{display:block;margin-top:5px;font-weight:700;color:#8a4b12}a.mobile-call{display:none!important}@media(max-width:760px){.rl-demo-call{left:12px;right:12px;bottom:12px;min-height:54px;padding:14px 18px;text-align:center}.rl-inline-callbar{align-items:stretch;flex-direction:column}.rl-inline-callbar>a{text-align:center}body{padding-bottom:78px}}@media(prefers-reduced-motion:reduce){.rl-demo-call{transition:none}}</style><a class="rl-demo-call" href="tel:+12025550100" aria-label="Call Now — demo number only, not active"><span>Call Now · 202-555-0100<small>DEMO ONLY · NOT ACTIVE</small></span></a>', { html: true });
        },
        text(text) {
          const updated = text.text.replaceAll("+1 (202) 555-0100", "202-555-0100 (DEMO ONLY — NOT ACTIVE)").replaceAll("(202) 555-0100", "202-555-0100 (DEMO ONLY — NOT ACTIVE)");
          if (updated !== text.text) text.replace(updated);
        }
      })
      .transform(response);
  }
};