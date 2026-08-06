// ─── HELPERS ──────────────────────────────────────────────────────────────────
const MIN = (content) => `
<div style="background:#f1f5f9;padding:32px 20px;font-family:Arial,sans-serif;">
  <div style="background:#ffffff;border:1px solid #e2e8f0;max-width:560px;margin:0 auto;overflow:hidden;">
    ${content}
    <div style="background:#f8fafc;padding:16px 32px;border-top:1px solid #e2e8f0;">
      <p style="margin:0;font-size:11px;color:#94a3b8;">You're receiving this because you showed interest. &nbsp;|&nbsp; <a href="#" style="color:#94a3b8;">Unsubscribe</a></p>
    </div>
  </div>
</div>`;

const DRK = (content) => `
<div style="background:#09090b;padding:32px 20px;font-family:Arial,sans-serif;">
  <div style="background:#111113;border:1px solid #27272a;max-width:560px;margin:0 auto;overflow:hidden;">
    ${content}
    <div style="background:#0d0d0f;padding:16px 32px;border-top:1px solid #27272a;">
      <p style="margin:0;font-size:11px;color:#52525b;">You're receiving this because you showed interest. &nbsp;|&nbsp; <a href="#" style="color:#52525b;">Unsubscribe</a></p>
    </div>
  </div>
</div>`;

const LUX = (content) => `
<div style="background:#050505;padding:32px 20px;font-family:Georgia,serif;">
  <div style="background:#0a0a0a;border:1px solid #c9a84c;max-width:560px;margin:0 auto;overflow:hidden;">
    ${content}
    <div style="background:#050505;padding:16px 32px;border-top:1px solid #2a2300;text-align:center;">
      <p style="margin:0;font-size:11px;color:#5c4d2a;font-family:Georgia,serif;">You're receiving this because you showed interest. &nbsp;|&nbsp; <a href="#" style="color:#5c4d2a;">Unsubscribe</a></p>
    </div>
  </div>
</div>`;

// ─── TEMPLATES ────────────────────────────────────────────────────────────────
export const emailTemplates = {
  SaaS: [
    {
      id: "saas-product-launch",
      name: "Product Launch",
      category: "SaaS",
      tone: "professional",
      style: "minimal",
      preview:
        "Announce your new product with a clean, conversion-focused layout.",
      aiPrompt:
        "Create a professional product launch email. Focus on the core value proposition, key benefits in a structured list, and a strong CTA. Tone should be confident and exciting but not hypey. Include a compelling subject line.",
      previewHtml: MIN(`
        <div style="padding:36px 32px 8px;">
          <p style="margin:0 0 10px;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6366f1;">Product Launch</p>
          <h1 style="margin:0 0 4px;font-size:26px;font-weight:700;line-height:1.25;color:#0f172a;">Introducing the feature you've been waiting for</h1>
          <div style="width:36px;height:3px;background:#6366f1;margin:16px 0 20px;"></div>
          <p style="margin:0 0 14px;font-size:14px;color:#475569;line-height:1.7;">We rebuilt the core experience from scratch. Faster, smarter, and designed around the way you actually work.</p>
        </div>
        <div style="padding:0 32px 16px;">
          <div style="border-left:3px solid #e2e8f0;padding-left:16px;margin-bottom:10px;"><p style="margin:0;font-size:13px;font-weight:600;color:#0f172a;">Instant setup</p><p style="margin:2px 0 0;font-size:12px;color:#94a3b8;">Live in minutes, not weeks</p></div>
          <div style="border-left:3px solid #e2e8f0;padding-left:16px;margin-bottom:10px;"><p style="margin:0;font-size:13px;font-weight:600;color:#0f172a;">Built-in analytics</p><p style="margin:2px 0 0;font-size:12px;color:#94a3b8;">Know what's working at a glance</p></div>
          <div style="border-left:3px solid #e2e8f0;padding-left:16px;"><p style="margin:0;font-size:13px;font-weight:600;color:#0f172a;">Enterprise-ready security</p><p style="margin:2px 0 0;font-size:12px;color:#94a3b8;">SOC2 Type II certified</p></div>
        </div>
        <div style="padding:16px 32px 32px;">
          <a href="#" style="display:inline-block;background:#6366f1;color:#fff;font-size:13px;font-weight:700;padding:12px 24px;text-decoration:none;">See what's new</a>
        </div>`),
      context: {
        subject: "Introducing the feature you've been waiting for",
        body: "We've rebuilt the core experience from scratch. Here's what's new and why it matters.",
        cta: "See what's new",
        brand_name: "Your Company",
      },
    },
    {
      id: "saas-feature-update",
      name: "Feature Update",
      category: "SaaS",
      tone: "professional",
      style: "dark",
      preview:
        "Changelog-style update email to keep users engaged with what shipped.",
      aiPrompt:
        "Write a feature update email in changelog style. List 2-3 specific improvements with short descriptions. Keep it concise, direct and developer-friendly. Avoid marketing fluff.",
      previewHtml: DRK(`
        <div style="padding:36px 32px 24px;border-bottom:1px solid #27272a;">
          <p style="margin:0 0 6px;font-size:10px;color:#52525b;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;">June 2025 — Changelog</p>
          <h1 style="margin:0 0 8px;font-size:24px;font-weight:700;color:#fafafa;">What shipped this month</h1>
          <p style="margin:0;font-size:13px;color:#71717a;">Three updates worth knowing about.</p>
        </div>
        <div style="padding:24px 32px;">
          <div style="border:1px solid #27272a;overflow:hidden;">
            <div style="padding:16px 20px;border-bottom:1px solid #27272a;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:#10b981;text-transform:uppercase;letter-spacing:0.1em;">New</p>
              <p style="margin:0 0 3px;font-size:13px;font-weight:600;color:#fafafa;">AI-powered subject lines</p>
              <p style="margin:0;font-size:12px;color:#71717a;">Generate 5 variants instantly and pick the best one.</p>
            </div>
            <div style="padding:16px 20px;border-bottom:1px solid #27272a;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:#2DD4BF;text-transform:uppercase;letter-spacing:0.1em;">Improved</p>
              <p style="margin:0 0 3px;font-size:13px;font-weight:600;color:#fafafa;">Send speed 3× faster</p>
              <p style="margin:0;font-size:12px;color:#71717a;">Bulk sends process in seconds across any list size.</p>
            </div>
            <div style="padding:16px 20px;">
              <p style="margin:0 0 4px;font-size:10px;font-weight:700;color:#f59e0b;text-transform:uppercase;letter-spacing:0.1em;">Fixed</p>
              <p style="margin:0 0 3px;font-size:13px;font-weight:600;color:#fafafa;">Mobile preview rendering</p>
              <p style="margin:0;font-size:12px;color:#71717a;">Renders correctly across all major email clients.</p>
            </div>
          </div>
          <div style="margin-top:20px;">
            <a href="#" style="display:inline-block;background:#10b981;color:#fff;font-size:13px;font-weight:700;padding:12px 24px;text-decoration:none;">Read full changelog</a>
          </div>
        </div>`),
      context: {
        subject: "June update — 3 things we shipped",
        body: "Three updates you'll want to know about.",
        cta: "Read full changelog",
        brand_name: "Your Company",
      },
    },
    {
      id: "saas-onboarding",
      name: "Welcome / Onboarding",
      category: "SaaS",
      tone: "friendly",
      style: "minimal",
      preview:
        "Warm onboarding email that guides new users to their first win.",
      aiPrompt:
        "Write a warm, friendly onboarding email for a new user. Guide them to complete one specific action (their first win). Use a personal, conversational tone. Include 3 clear steps. Subject line should feel human, not automated.",
      previewHtml: MIN(`
        <div style="padding:36px 32px 24px;">
          <p style="margin:0 0 10px;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6366f1;">Welcome</p>
          <h1 style="margin:0 0 16px;font-size:26px;font-weight:700;line-height:1.25;color:#0f172a;">Let's get you to your first win.</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#475569;line-height:1.7;">Most people are up and running in under 5 minutes. Here's the fastest path.</p>
          <div style="margin-bottom:14px;display:flex;align-items:flex-start;gap:14px;">
            <div style="width:26px;height:26px;background:#6366f1;border-radius:50%;flex-shrink:0;text-align:center;line-height:26px;font-size:11px;font-weight:700;color:#fff;">1</div>
            <div><p style="margin:0 0 2px;font-size:13px;font-weight:600;color:#0f172a;">Connect your account</p><p style="margin:0;font-size:12px;color:#94a3b8;">60 seconds. No credit card needed.</p></div>
          </div>
          <div style="margin-bottom:14px;display:flex;align-items:flex-start;gap:14px;">
            <div style="width:26px;height:26px;background:#818cf8;border-radius:50%;flex-shrink:0;text-align:center;line-height:26px;font-size:11px;font-weight:700;color:#fff;">2</div>
            <div><p style="margin:0 0 2px;font-size:13px;font-weight:600;color:#0f172a;">Paste any URL</p><p style="margin:0;font-size:12px;color:#94a3b8;">We scrape the content and generate your email.</p></div>
          </div>
          <div style="margin-bottom:24px;display:flex;align-items:flex-start;gap:14px;">
            <div style="width:26px;height:26px;background:#a5b4fc;border-radius:50%;flex-shrink:0;text-align:center;line-height:26px;font-size:11px;font-weight:700;color:#fff;">3</div>
            <div><p style="margin:0 0 2px;font-size:13px;font-weight:600;color:#0f172a;">Send your campaign</p><p style="margin:0;font-size:12px;color:#94a3b8;">Review, edit, and send in one click.</p></div>
          </div>
          <a href="#" style="display:inline-block;background:#6366f1;color:#fff;font-size:13px;font-weight:700;padding:12px 24px;text-decoration:none;">Get started now</a>
        </div>`),
      context: {
        subject: "Let's get you your first win",
        body: "Welcome! Most users are up and running in under 5 minutes. Here's the fastest path.",
        cta: "Get started now",
        brand_name: "Your Company",
      },
    },
    {
      id: "saas-case-study",
      name: "Case Study",
      category: "SaaS",
      tone: "professional",
      style: "minimal",
      preview: "Proof-driven email showcasing a real customer result.",
      aiPrompt:
        "Write a case study email focused on a real customer result. Lead with the specific metric. Tell the story briefly: the problem, the solution, the result. End with a CTA to read the full story or book a demo.",
      previewHtml: MIN(`
        <div style="padding:36px 32px 20px;border-bottom:1px solid #f1f5f9;">
          <p style="margin:0 0 10px;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6366f1;">Customer story</p>
          <div style="font-size:48px;font-weight:800;color:#6366f1;line-height:1;margin-bottom:4px;">+43%</div>
          <p style="margin:0 0 16px;font-size:13px;color:#94a3b8;">email open rate in 30 days</p>
          <h1 style="margin:0 0 12px;font-size:22px;font-weight:700;line-height:1.3;color:#0f172a;">How Acme cut their email production time in half</h1>
          <p style="margin:0;font-size:13px;color:#475569;line-height:1.65;">Acme's team was spending 6 hours per campaign. After switching, they're down to 45 minutes — and results have never been better.</p>
        </div>
        <div style="padding:20px 32px;border-bottom:1px solid #f1f5f9;display:flex;gap:24px;">
          <div><p style="margin:0;font-size:20px;font-weight:700;color:#0f172a;">6h → 45m</p><p style="margin:2px 0 0;font-size:11px;color:#94a3b8;">Per campaign</p></div>
          <div style="width:1px;background:#e2e8f0;"></div>
          <div><p style="margin:0;font-size:20px;font-weight:700;color:#0f172a;">3.2×</p><p style="margin:2px 0 0;font-size:11px;color:#94a3b8;">More campaigns/month</p></div>
          <div style="width:1px;background:#e2e8f0;"></div>
          <div><p style="margin:0;font-size:20px;font-weight:700;color:#0f172a;">$48k</p><p style="margin:2px 0 0;font-size:11px;color:#94a3b8;">Saved annually</p></div>
        </div>
        <div style="padding:20px 32px 32px;">
          <a href="#" style="display:inline-block;background:#6366f1;color:#fff;font-size:13px;font-weight:700;padding:12px 24px;text-decoration:none;">Read the full story</a>
        </div>`),
      context: {
        subject: "How Acme went from 6 hours to 45 minutes per campaign",
        body: "Real results. See how Acme transformed their email marketing.",
        cta: "Read the full story",
        brand_name: "Your Company",
      },
    },
    {
      id: "saas-trial-expiry",
      name: "Trial Expiry / Upgrade",
      category: "SaaS",
      tone: "friendly",
      style: "dark",
      preview:
        "Urgent but friendly nudge to convert trial users before they churn.",
      aiPrompt:
        "Write a trial expiry email that converts. Be direct about the deadline but warm in tone. Highlight what they'll lose if they don't upgrade. Offer one clear next step. Don't be pushy — be helpful.",
      previewHtml: DRK(`
        <div style="padding:36px 32px 28px;">
          <div style="display:inline-block;background:#451a03;border:1px solid #92400e;color:#fbbf24;font-size:10px;font-weight:700;padding:4px 10px;margin-bottom:18px;letter-spacing:0.06em;">3 DAYS LEFT ON YOUR TRIAL</div>
          <h1 style="margin:0 0 12px;font-size:24px;font-weight:700;color:#fafafa;line-height:1.3;">Don't lose what you've built</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#a1a1aa;line-height:1.7;">You've created 4 campaigns and built a workflow that works. After your trial ends, you'll lose access to your templates, history, and send queue.</p>
          <a href="#" style="display:inline-block;background:#10b981;color:#fff;font-size:13px;font-weight:700;padding:13px 24px;text-decoration:none;">Upgrade now — starts at $29/mo</a>
        </div>
        <div style="padding:0 32px 28px;">
          <div style="border:1px solid #27272a;padding:18px 20px;">
            <p style="margin:0 0 10px;font-size:12px;font-weight:600;color:#fafafa;">What you keep on the paid plan</p>
            <p style="margin:0;font-size:12px;color:#71717a;line-height:1.8;">All your templates and history &nbsp;·&nbsp; Unlimited sends &nbsp;·&nbsp; Priority support &nbsp;·&nbsp; Custom domain sending</p>
          </div>
        </div>`),
      context: {
        subject: "Your trial ends in 3 days — here's what happens next",
        body: "You've done great work. Here's how to keep everything you've built.",
        cta: "Upgrade now",
        brand_name: "Your Company",
      },
    },
  ],

  "E-commerce": [
    {
      id: "ecom-flash-sale",
      name: "Flash Sale",
      category: "E-commerce",
      tone: "aggressive",
      style: "dark",
      preview: "High-urgency sale email built for maximum conversions.",
      aiPrompt:
        "Write a flash sale email with high urgency. Lead with the discount and deadline. Keep it short and punchy. Use short sentences. End with a strong CTA. The tone should be direct and exciting without sounding desperate.",
      previewHtml: DRK(`
        <div style="background:#10b981;padding:32px 32px;text-align:center;">
          <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#d1fae5;letter-spacing:0.14em;text-transform:uppercase;">48 hours only</p>
          <div style="font-size:60px;font-weight:800;color:#fff;line-height:1;margin-bottom:6px;">40% off</div>
          <p style="margin:0;font-size:15px;color:#d1fae5;">Everything in the store. No code needed.</p>
        </div>
        <div style="padding:28px 32px 24px;border-bottom:1px solid #27272a;">
          <p style="margin:0 0 20px;font-size:14px;color:#a1a1aa;line-height:1.7;">We do this once a year. Prices this low won't come back until next June — and last time, we sold out in 19 hours.</p>
          <a href="#" style="display:block;background:#10b981;color:#fff;font-size:14px;font-weight:700;padding:15px 24px;text-decoration:none;text-align:center;">Shop the sale</a>
          <p style="margin:10px 0 0;text-align:center;font-size:11px;color:#52525b;">Sale ends Sunday at midnight</p>
        </div>`),
      context: {
        subject: "40% off. 48 hours. Everything.",
        body: "We do this once a year. Here's how to make the most of it.",
        cta: "Shop the sale",
        brand_name: "Your Store",
      },
    },
    {
      id: "ecom-new-arrival",
      name: "New Arrival",
      category: "E-commerce",
      tone: "casual",
      style: "dark",
      preview: "Editorial-style new product drop email.",
      aiPrompt:
        "Write a new product arrival email with an editorial, lifestyle feel. Don't just list features — paint a picture of the experience. Keep the copy short and aspirational. Single product focus with one clear CTA.",
      previewHtml: DRK(`
        <div style="padding:36px 32px 0;">
          <p style="margin:0 0 18px;font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#10b981;">Just dropped</p>
        </div>
        <div style="padding:0 32px 28px;border-bottom:1px solid #27272a;">
          <div style="background:#18181b;border:1px solid #27272a;padding:28px;text-align:center;margin-bottom:24px;">
            <div style="width:48px;height:48px;background:#10b981;border-radius:50%;margin:0 auto 12px;"></div>
            <p style="margin:0;font-size:10px;color:#52525b;text-transform:uppercase;letter-spacing:0.1em;">New arrival</p>
          </div>
          <h1 style="margin:0 0 12px;font-size:24px;font-weight:700;color:#fafafa;line-height:1.3;">The thing everyone's been asking about</h1>
          <p style="margin:0 0 22px;font-size:14px;color:#a1a1aa;line-height:1.7;">We've been working on this for months. It's here now, exactly what you've been waiting for. Limited first batch available.</p>
          <a href="#" style="display:inline-block;background:#10b981;color:#fff;font-size:13px;font-weight:700;padding:12px 24px;text-decoration:none;">See it now</a>
        </div>`),
      context: {
        subject: "It's here. Finally.",
        body: "We've been working on this for months. Limited first batch — don't miss it.",
        cta: "See it now",
        brand_name: "Your Store",
      },
    },
    {
      id: "ecom-cart-recovery",
      name: "Cart Recovery",
      category: "E-commerce",
      tone: "friendly",
      style: "minimal",
      preview:
        "Gentle, personal cart abandonment email that doesn't feel automated.",
      aiPrompt:
        "Write a cart abandonment email that feels personal, not robotic. Don't mention 'cart' in the subject. Make it feel like a friend reminding them. Optionally offer a small incentive. Keep it very short — 3-4 sentences max in the body.",
      previewHtml: MIN(`
        <div style="padding:40px 32px 28px;border-bottom:1px solid #f1f5f9;">
          <h1 style="margin:0 0 14px;font-size:24px;font-weight:700;color:#0f172a;line-height:1.35;">Hey — you left something behind.</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#475569;line-height:1.7;">You were so close. The item you had your eye on is still available, but we can't promise for how long. Want us to hold it?</p>
          <a href="#" style="display:inline-block;background:#6366f1;color:#fff;font-size:13px;font-weight:700;padding:12px 24px;text-decoration:none;">Pick up where you left off</a>
        </div>
        <div style="padding:20px 32px;border-bottom:1px solid #f1f5f9;">
          <p style="margin:0 0 2px;font-size:11px;color:#94a3b8;">Your discount</p>
          <p style="margin:0;font-size:15px;font-weight:700;color:#6366f1;">Use code COMEBACK10 for 10% off</p>
        </div>`),
      context: {
        subject: "Did something come up?",
        body: "You were so close. The item you had your eye on is still available — want us to hold it?",
        cta: "Pick up where you left off",
        brand_name: "Your Store",
      },
    },
    {
      id: "ecom-loyalty",
      name: "VIP / Loyalty",
      category: "E-commerce",
      tone: "luxury",
      style: "luxury",
      preview: "Exclusive, premium email for loyal customers and VIP members.",
      aiPrompt:
        "Write an exclusive VIP loyalty email. Make the recipient feel special and valued. Highlight an exclusive offer or early access only for them. Use a warm but premium tone. Short, elegant copy.",
      previewHtml: LUX(`
        <div style="padding:40px 48px 28px;text-align:center;border-bottom:1px solid #2a2300;">
          <p style="margin:0 0 16px;font-size:9px;letter-spacing:0.25em;text-transform:uppercase;color:#c9a84c;font-family:Georgia,serif;">Exclusive Access</p>
          <div style="width:80px;height:1px;background:#c9a84c;margin:0 auto 20px;"></div>
          <div style="display:inline-block;border:1px solid #c9a84c;color:#c9a84c;font-size:9px;letter-spacing:0.2em;padding:4px 12px;text-transform:uppercase;margin-bottom:20px;">VIP ACCESS</div>
          <h1 style="margin:0 0 16px;font-size:28px;font-weight:400;color:#f5e6c8;line-height:1.3;font-family:Georgia,serif;">You're first in line.<br>Always.</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#b8a07a;line-height:1.8;font-family:Georgia,serif;">As one of our top customers, you get access 48 hours before anyone else. No rush, no crowd — just you, first.</p>
          <a href="#" style="display:inline-block;background:transparent;border:1px solid #c9a84c;color:#c9a84c;font-size:10px;padding:12px 32px;text-decoration:none;letter-spacing:0.15em;text-transform:uppercase;font-family:Georgia,serif;">Access your exclusive offer</a>
        </div>
        <div style="padding:20px 48px;display:flex;justify-content:space-between;align-items:center;">
          <div><p style="margin:0 0 2px;font-size:10px;color:#5c4d2a;font-family:Georgia,serif;">Your reward</p><p style="margin:0;font-size:16px;font-weight:400;color:#f5e6c8;font-family:Georgia,serif;">20% off + free shipping</p></div>
          <div style="text-align:right;"><p style="margin:0 0 2px;font-size:10px;color:#5c4d2a;font-family:Georgia,serif;">Expires in</p><p style="margin:0;font-size:13px;font-weight:400;color:#c9a84c;font-family:Georgia,serif;">72 hours</p></div>
        </div>`),
      context: {
        subject: "Your early access is live — 48 hours before anyone else",
        body: "As one of our VIP customers, you get first access. Here's your exclusive offer.",
        cta: "Access your exclusive offer",
        brand_name: "Your Store",
      },
    },
  ],

  Newsletter: [
    {
      id: "news-weekly-digest",
      name: "Weekly Digest",
      category: "Newsletter",
      tone: "casual",
      style: "minimal",
      preview: "Curated weekly roundup with a clean, readable layout.",
      aiPrompt:
        "Write a weekly digest newsletter email. Curate 3 interesting topics related to the scraped content. Each item should have a short headline and 1-2 sentences. Add a brief personal note at the top from the editor. Conversational and readable.",
      previewHtml: MIN(`
        <div style="padding:36px 32px 24px;border-bottom:1px solid #f1f5f9;">
          <p style="margin:0 0 6px;font-size:10px;font-weight:500;color:#94a3b8;letter-spacing:0.08em;text-transform:uppercase;">Week of June 23</p>
          <h1 style="margin:0 0 10px;font-size:24px;font-weight:700;color:#0f172a;">The Weekly Read</h1>
          <p style="margin:0;font-size:13px;color:#475569;line-height:1.6;">Five things worth your attention — curated, not crowdsourced.</p>
        </div>
        <div style="padding:24px 32px;">
          <div style="margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid #f1f5f9;">
            <p style="margin:0 0 5px;font-size:10px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:0.1em;">01 — Industry</p>
            <p style="margin:0 0 4px;font-size:14px;font-weight:600;color:#0f172a;">The quiet shift in how people discover products</p>
            <p style="margin:0;font-size:12px;color:#94a3b8;line-height:1.6;">Search is declining. Communities are rising. What this means for your next campaign.</p>
          </div>
          <div style="margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid #f1f5f9;">
            <p style="margin:0 0 5px;font-size:10px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:0.1em;">02 — Tool</p>
            <p style="margin:0 0 4px;font-size:14px;font-weight:600;color:#0f172a;">The email setup getting 60%+ open rates</p>
            <p style="margin:0;font-size:12px;color:#94a3b8;line-height:1.6;">Three things this team changed — and the data behind each decision.</p>
          </div>
          <div>
            <p style="margin:0 0 5px;font-size:10px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:0.1em;">03 — Perspective</p>
            <p style="margin:0 0 4px;font-size:14px;font-weight:600;color:#0f172a;">Why shorter emails outperform long ones</p>
            <p style="margin:0;font-size:12px;color:#94a3b8;line-height:1.6;">Attention spans aren't shrinking. Patience for irrelevant content is.</p>
          </div>
        </div>`),
      context: {
        subject: "5 things worth your attention this week",
        body: "Your curated weekly roundup.",
        cta: "Read more",
        brand_name: "Your Newsletter",
      },
    },
    {
      id: "news-announcement",
      name: "Big Announcement",
      category: "Newsletter",
      tone: "professional",
      style: "dark",
      preview: "High-impact announcement email for major news or milestones.",
      aiPrompt:
        "Write a major announcement newsletter email. Lead with the news immediately — no preamble. Explain why it matters to the reader. Keep paragraphs short. End with a specific action for the reader to take.",
      previewHtml: DRK(`
        <div style="padding:40px 32px 32px;border-bottom:1px solid #27272a;">
          <p style="margin:0 0 14px;font-size:10px;font-weight:700;color:#10b981;text-transform:uppercase;letter-spacing:0.12em;">Announcement</p>
          <h1 style="margin:0 0 14px;font-size:28px;font-weight:800;color:#fafafa;line-height:1.2;">We just crossed<br>1 million emails sent.</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#a1a1aa;line-height:1.7;">We didn't plan a big celebration. We just kept building. But this number means something to us — and it's because of you.</p>
          <div style="background:#18181b;border:1px solid #27272a;padding:20px;margin-bottom:24px;">
            <p style="margin:0;font-size:13px;color:#71717a;line-height:1.7;">"We went from 4 hours on a single email to 3 campaigns in a morning."<br><br><span style="font-weight:600;color:#fafafa;">— Sarah K., Marketing Lead</span></p>
          </div>
          <a href="#" style="display:inline-block;background:#10b981;color:#fff;font-size:13px;font-weight:700;padding:13px 24px;text-decoration:none;">See what we're building next</a>
        </div>`),
      context: {
        subject: "We just hit a milestone. Here's what's next.",
        body: "We crossed a milestone we didn't expect so soon. Here's what it means.",
        cta: "See what's next",
        brand_name: "Your Newsletter",
      },
    },
  ],

  Startup: [
    {
      id: "startup-investor-update",
      name: "Investor Update",
      category: "Startup",
      tone: "professional",
      style: "minimal",
      preview: "Structured monthly update for investors and stakeholders.",
      aiPrompt:
        "Write a startup investor update email. Structure it with: key metrics (MRR, growth %), highlights (wins), challenges (honest), and asks (what you need). Keep it factual, transparent and under 250 words. Professional but human tone.",
      previewHtml: MIN(`
        <div style="padding:36px 32px 24px;border-bottom:1px solid #f1f5f9;">
          <p style="margin:0 0 6px;font-size:10px;font-weight:500;color:#94a3b8;letter-spacing:0.08em;text-transform:uppercase;">June 2025 · Investor Update</p>
          <h1 style="margin:0;font-size:22px;font-weight:700;color:#0f172a;">Monthly Update</h1>
        </div>
        <div style="padding:24px 32px;border-bottom:1px solid #f1f5f9;">
          <div style="display:flex;gap:12px;margin-bottom:24px;">
            <div style="flex:1;background:#f8fafc;border:1px solid #e2e8f0;padding:14px;">
              <p style="margin:0;font-size:20px;font-weight:700;color:#0f172a;">$42k</p>
              <p style="margin:2px 0 0;font-size:10px;color:#94a3b8;">MRR</p>
              <p style="margin:4px 0 0;font-size:10px;color:#10b981;font-weight:600;">+18% MoM</p>
            </div>
            <div style="flex:1;background:#f8fafc;border:1px solid #e2e8f0;padding:14px;">
              <p style="margin:0;font-size:20px;font-weight:700;color:#0f172a;">340</p>
              <p style="margin:2px 0 0;font-size:10px;color:#94a3b8;">Customers</p>
              <p style="margin:4px 0 0;font-size:10px;color:#10b981;font-weight:600;">+52 this month</p>
            </div>
            <div style="flex:1;background:#f8fafc;border:1px solid #e2e8f0;padding:14px;">
              <p style="margin:0;font-size:20px;font-weight:700;color:#0f172a;">94%</p>
              <p style="margin:2px 0 0;font-size:10px;color:#94a3b8;">Retention</p>
              <p style="margin:4px 0 0;font-size:10px;color:#6366f1;font-weight:600;">All-time high</p>
            </div>
          </div>
          <div style="margin-bottom:14px;">
            <p style="margin:0 0 6px;font-size:10px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:0.08em;">Wins</p>
            <p style="margin:0;font-size:12px;color:#475569;line-height:1.65;">Closed first enterprise deal. Shipped AI subject line generator. TechCrunch coverage.</p>
          </div>
          <div>
            <p style="margin:0 0 6px;font-size:10px;font-weight:700;color:#f59e0b;text-transform:uppercase;letter-spacing:0.08em;">Challenges</p>
            <p style="margin:0;font-size:12px;color:#475569;line-height:1.65;">SMB churn higher than expected. Working on new onboarding flow to address activation gaps.</p>
          </div>
        </div>
        <div style="padding:16px 32px 24px;">
          <p style="margin:0;font-size:12px;color:#94a3b8;">Reply with questions — always happy to jump on a call.</p>
        </div>`),
      context: {
        subject: "June 2025 Investor Update",
        body: "Monthly update with key metrics, wins, challenges, and what we need.",
        cta: "Reply with questions",
        brand_name: "Your Startup",
      },
    },
    {
      id: "startup-launch-waitlist",
      name: "Waitlist Launch",
      category: "Startup",
      tone: "friendly",
      style: "dark",
      preview: "Build excitement and scarcity for a product launch or beta.",
      aiPrompt:
        "Write a waitlist launch email to drive signups. Create excitement without overpromising. Explain what the product does in one clear sentence. Use scarcity (limited spots). Personal, founder-style voice. Include social proof if available.",
      previewHtml: DRK(`
        <div style="padding:40px 32px 32px;border-bottom:1px solid #27272a;">
          <div style="display:inline-block;background:#172554;border:1px solid #1e40af;color:#93c5fd;font-size:10px;font-weight:700;padding:4px 12px;margin-bottom:18px;letter-spacing:0.06em;">NOW ACCEPTING BETA USERS</div>
          <h1 style="margin:0 0 12px;font-size:26px;font-weight:700;color:#fafafa;line-height:1.3;">We're opening the doors.<br>But only a little.</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#a1a1aa;line-height:1.7;">We built something we use every day. After 3 months in private beta, we're letting in 200 people from the waitlist. You're one of them.</p>
          <a href="#" style="display:inline-block;background:#10b981;color:#fff;font-size:14px;font-weight:700;padding:13px 28px;text-decoration:none;">Claim your spot</a>
          <p style="margin:10px 0 0;font-size:11px;color:#52525b;">147 of 200 spots remaining</p>
        </div>
        <div style="padding:20px 32px;">
          <p style="margin:0;font-size:13px;color:#71717a;line-height:1.65;">Questions? Reply to this email. I read every response personally.<br><br><span style="color:#fafafa;font-weight:500;">— Founder</span></p>
        </div>`),
      context: {
        subject: "Your beta access is ready — claim it before it's gone",
        body: "After 3 months in private beta, we're opening 200 spots.",
        cta: "Claim your spot",
        brand_name: "Your Startup",
      },
    },
  ],

  "Re-engagement": [
    {
      id: "reeng-winback",
      name: "Win-back",
      category: "Re-engagement",
      tone: "friendly",
      style: "minimal",
      preview: "Bring back inactive subscribers with a direct, honest email.",
      aiPrompt:
        "Write a win-back email for inactive subscribers. Be honest — acknowledge they haven't heard from you. Show what's changed or what's new. Offer a simple way to re-engage. If they don't want to hear from you, make it easy to unsubscribe. Short, direct, human.",
      previewHtml: MIN(`
        <div style="padding:40px 32px 32px;border-bottom:1px solid #f1f5f9;">
          <h1 style="margin:0 0 14px;font-size:24px;font-weight:700;color:#0f172a;line-height:1.35;">Still interested?<br>No pressure either way.</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#475569;line-height:1.7;">You haven't opened our emails in a while. We get it — inboxes are full. But we've changed a lot recently, and we think you might want to see what's new.</p>
          <div style="display:flex;gap:10px;">
            <a href="#" style="display:inline-block;background:#6366f1;color:#fff;font-size:13px;font-weight:700;padding:11px 20px;text-decoration:none;">Keep me subscribed</a>
            <a href="#" style="display:inline-block;background:transparent;border:1px solid #e2e8f0;color:#94a3b8;font-size:13px;padding:11px 20px;text-decoration:none;">Unsubscribe</a>
          </div>
        </div>
        <div style="padding:18px 32px 24px;">
          <p style="margin:0;font-size:12px;color:#94a3b8;line-height:1.65;">Here's what's changed: AI-generated campaigns, new templates, and list management that actually works.</p>
        </div>`),
      context: {
        subject: "Still want to hear from us?",
        body: "We noticed you haven't opened our emails in a while. Here's what's changed.",
        cta: "Keep me subscribed",
        brand_name: "Your Company",
      },
    },
    {
      id: "reeng-survey",
      name: "Feedback Request",
      category: "Re-engagement",
      tone: "friendly",
      style: "minimal",
      preview: "Short, personal survey email that gets high response rates.",
      aiPrompt:
        "Write a feedback request email. Ask one specific question — not a survey with 10 items. Make it feel personal and low-effort. Explain why the answer matters. Thank them in advance. Short — 4-5 sentences max.",
      previewHtml: MIN(`
        <div style="padding:40px 32px 28px;border-bottom:1px solid #f1f5f9;">
          <p style="margin:0 0 10px;font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#6366f1;">Quick question</p>
          <h1 style="margin:0 0 14px;font-size:24px;font-weight:700;color:#0f172a;line-height:1.35;">One question.<br>Seriously, just one.</h1>
          <p style="margin:0 0 20px;font-size:14px;color:#475569;line-height:1.7;">We're making a decision that will affect a lot of people, and we want your input before we ship it. Takes 20 seconds.</p>
          <div style="border:1px solid #e2e8f0;padding:20px;margin-bottom:0;">
            <p style="margin:0 0 14px;font-size:14px;font-weight:600;color:#0f172a;">What's the #1 reason you chose us?</p>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <a href="#" style="display:block;background:#f8fafc;border:1px solid #e2e8f0;color:#475569;font-size:12px;padding:9px 14px;text-decoration:none;">The ease of use</a>
              <a href="#" style="display:block;background:#f8fafc;border:1px solid #e2e8f0;color:#475569;font-size:12px;padding:9px 14px;text-decoration:none;">The price</a>
              <a href="#" style="display:block;background:#f8fafc;border:1px solid #e2e8f0;color:#475569;font-size:12px;padding:9px 14px;text-decoration:none;">A recommendation from someone I trust</a>
            </div>
          </div>
        </div>
        <div style="padding:16px 32px 24px;">
          <p style="margin:0;font-size:12px;color:#94a3b8;">Your answer goes directly to our product team. No sales follow-up, promise.</p>
        </div>`),
      context: {
        subject: "One question (takes 20 seconds)",
        body: "Before we make this decision, we want your input. One question, nothing more.",
        cta: "Answer the question",
        brand_name: "Your Company",
      },
    },
  ],
};

export function getAllCategories() {
  return Object.keys(emailTemplates);
}

export function getTemplateById(id) {
  const all = Object.values(emailTemplates).flat();
  return all.find((t) => t.id === id) || null;
}

export function getTemplatePrompt(templateId) {
  const template = getTemplateById(templateId);
  return template?.aiPrompt || null;
}
