export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) return response;

    const pathname = new URL(request.url).pathname;
    const isDisclaimerPage = pathname.startsWith("/disclaimer");
    let headerCallCtaFound = false;
    let mainCallCtaCount = 0;
    let firstMainParagraphHandled = false;
    let footerHasDisclaimerLink = false;

    return new HTMLRewriter()
      .on('a[href^="tel:"]', {
        element(element) {
          element.setAttribute("href", "tel:+12025550100");
          element.setAttribute("aria-label", "Call Now — demo number only, not active");
          element.setAttribute("data-call-status", "demo-only");
        }
      })
      .on("header a.nav-cta", {
        element(element) {
          headerCallCtaFound = true;
          element.setAttribute("class", (element.getAttribute("class") || "nav-cta") + " rl-header-call");
          element.setAttribute("href", "tel:+12025550100");
          element.setAttribute("aria-label", "Call Now — demo number only, not active");
          element.setAttribute("data-call-status", "demo-only");
          element.append('<small class="rl-inline-demo-warning">DEMO ONLY · NOT ACTIVE</small>', { html: true });
        },
        text(text) {
          if (/request service/i.test(text.text)) text.replace("Call Now");
        }
      })
      .on(".navin", {
        element(element) {
          element.onEndTag(endTag => {
            if (!headerCallCtaFound) {
              endTag.before('<a class="nav-cta rl-header-call" href="tel:+12025550100" aria-label="Call Now — demo number only, not active" data-call-status="demo-only">Call Now <small>DEMO ONLY · NOT ACTIVE</small></a>', { html: true });
              headerCallCtaFound = true;
            }
          });
        }
      })
      .on("header", {
        element(element) {
          element.onEndTag(endTag => {
            if (!headerCallCtaFound) {
              endTag.before('<a class="nav-cta rl-header-call" href="tel:+12025550100" aria-label="Call Now — demo number only, not active" data-call-status="demo-only">Call Now <small>DEMO ONLY · NOT ACTIVE</small></a>', { html: true });
              headerCallCtaFound = true;
            }
          });
        }
      })
      .on('main a[href^="tel:"]', {
        element() {
          mainCallCtaCount += 1;
        }
      })
      .on("main p", {
        element(element) {
          if (!firstMainParagraphHandled && pathname !== "/" && !pathname.startsWith("/service-areas/")) {
            firstMainParagraphHandled = true;
            if (mainCallCtaCount < 2) {
              element.onEndTag(endTag => {
                endTag.after('<div class="rl-inline-callbar"><div><strong>Need HVAC service information?</strong><span>Demonstration number only — not connected to a provider.</span></div><a href="tel:+12025550100" aria-label="Call Now — demo number only, not active" data-call-status="demo-only">Call Now · 202-555-0100 <small>DEMO ONLY · NOT ACTIVE</small></a></div>', { html: true });
              });
              mainCallCtaCount += 1;
            }
          }
        }
      })
      .on("main", {
        element(element) {
          element.onEndTag(endTag => {
            if (!pathname.startsWith("/service-areas/")) {
              const missing = Math.max(0, 2 - mainCallCtaCount);
              for (let i = 0; i < missing; i += 1) {
                endTag.before('<div class="rl-inline-callbar"><div><strong>Need HVAC service information?</strong><span>Demonstration number only — not connected to a provider.</span></div><a href="tel:+12025550100" aria-label="Call Now — demo number only, not active" data-call-status="demo-only">Call Now · 202-555-0100 <small>DEMO ONLY · NOT ACTIVE</small></a></div>', { html: true });
              }
            }
          });
        }
      })
      .on('footer a[href="/disclaimer/"]', {
        element() {
          footerHasDisclaimerLink = true;
        }
      })
      .on("footer", {
        element(element) {
          element.onEndTag(endTag => {
            if (!isDisclaimerPage) {
              const disclaimerLink = footerHasDisclaimerLink ? "" : ' <a href="/disclaimer/">Read our full Disclaimer</a>.';
              endTag.before('<div class="rl-referral-disclosure"><strong>Important disclosure:</strong> RepairLink is an independent information and connection website, not an HVAC contractor. Providers are independent. Availability, qualifications, pricing and scheduling must be confirmed directly with the provider. RepairLink may receive compensation if a qualifying referral arrangement is active.' + disclaimerLink + ' <span>To ask about HVAC service availability for your ZIP code, call an independent provider using an active number once one is published. The displayed 202-555-0100 is a demonstration placeholder only; it is not connected and cannot place a service call.</span></div>', { html: true });
            }
          });
        }
      })
      .on("body", {
        element(element) {
          element.append('<style>.rl-inline-demo-warning{display:inline-block;margin-left:5px;font-size:9px;font-weight:900;letter-spacing:.2px;color:#8a4b12}.rl-header-call small{display:block;font-size:9px;font-weight:800}.rl-inline-callbar{width:min(1180px,92%);margin:16px auto;padding:13px 17px;border:1px solid #d9e7ec;border-radius:12px;background:#eff8f8;display:flex;align-items:center;justify-content:space-between;gap:16px;color:#17374a;font:14px/1.4 Arial,sans-serif}.rl-inline-callbar strong,.rl-inline-callbar span{display:block}.rl-inline-callbar span{font-size:11px;color:#8a4b12;margin-top:3px}.rl-inline-callbar>a{flex:none;background:#18b8a6;color:#062c32!important;padding:10px 15px;border-radius:8px;font-weight:900;text-decoration:none!important}.rl-inline-callbar>a small{display:block;font-size:9px}.rl-referral-disclosure{margin:22px auto 0;padding:16px 18px;max-width:1180px;border:1px solid #d5e1e8;border-radius:10px;background:#f2f7fa;color:#33495a;font:13px/1.6 Arial,sans-serif}.rl-referral-disclosure a{font-weight:700;color:#087f91;text-decoration:underline}.rl-referral-disclosure span{display:block;margin-top:5px;font-weight:700;color:#8a4b12}a.mobile-call{display:none!important}@media(max-width:760px){.rl-header-call{display:inline-flex!important;align-self:flex-start}.rl-inline-callbar{align-items:stretch;flex-direction:column}.rl-inline-callbar>a{text-align:center}.rl-header-call small{font-size:8px}}@media(prefers-reduced-motion:reduce){.rl-inline-callbar{transition:none}}</style>', { html: true });
        },
        text(text) {
          const updated = text.text.replaceAll("+1 (202) 555-0100", "202-555-0100").replaceAll("(202) 555-0100", "202-555-0100");
          if (updated !== text.text) text.replace(updated);
        }
      })
      .transform(response);
  }
};
