export const pillars = [
  { key: 'build', title: 'Build', icon: 'layout', text: 'Websites that load in a blink and turn visitors into enquiries. Design, landing pages and e-commerce.', link: 'Explore websites', href: '/services#build' },
  { key: 'grow', title: 'Grow', icon: 'trending', text: 'Show up when local customers search. SEO, local SEO, Google and Meta ads, and content that ranks.', link: 'Explore growth', href: '/services#grow' },
  { key: 'automate', title: 'Automate', icon: 'bot', text: 'Let AI handle the repetitive work. Lead follow-up, chatbots, invoicing, reviews and more.', link: 'Explore AI automation', href: '/services#automate', featured: true },
  { key: 'support', title: 'Support', icon: 'shield', text: "Peace of mind every month. Updates, security, backups, and clear reports you'll actually read.", link: 'Explore care plans', href: '/services#support' },
];

export type Service = { id: string; title: string; body: string; listTitle?: string; bullets: string[]; note?: string };
export type Group = { id: string; label: string; heading: string; intro: string; featured?: boolean; services: Service[] };

export const groups: Group[] = [
  {
    id: 'build', label: 'Build',
    heading: 'Build: websites that work as hard as you do',
    intro: "Your website is often the first impression a customer gets. We make sure it's fast, clear and designed to turn visitors into enquiries.",
    services: [
      { id: 'websites', title: 'Website design and development', body: 'Bespoke, mobile-first websites built on modern technology that loads almost instantly. Every site is SEO-ready from day one, easy to update, and designed around one goal: getting you more enquiries.', bullets: ['Custom design that reflects your brand', '95+ Google performance scores', 'SEO foundations and local business schema built in', 'Contact forms connected to your inbox or CRM'] },
      { id: 'landing-pages', title: 'Landing pages and conversion optimisation', body: 'Running ads or a campaign? A focused landing page can double the enquiries you get from the same spend. We build high-converting pages and test headlines, offers and layouts to keep improving results.', bullets: ['Built for Google and Meta ad campaigns', 'A/B testing and conversion tracking', 'Fast turnaround, often within a week'] },
      { id: 'ecommerce', title: 'E-commerce websites', body: "Sell online with a shop that's fast, secure and simple to manage. We build on Shopify or custom platforms, with smooth checkout, stock management and integrations with your accounting and delivery tools.", bullets: ['Shopify setup and custom themes', 'Product SEO and Google Shopping feeds', 'Abandoned basket and order automations'] },
    ],
  },
  {
    id: 'grow', label: 'Grow',
    heading: 'Grow: get found by customers who are ready to buy',
    intro: 'A great website is only half the job. We make sure the right people find it.',
    services: [
      { id: 'seo', title: 'SEO and local SEO', body: 'Rank higher on Google for the searches that matter, like "plumber near me" or "accountant in Manchester". We fix technical issues, optimise your pages, build your Google Business Profile and earn local citations that boost your visibility in the map pack.', bullets: ['Keyword research and on-page optimisation', 'Google Business Profile management', 'Local citations and review strategy', 'Monthly ranking and traffic reports'] },
      { id: 'ads', title: 'Google and Meta ads', body: 'Get in front of customers today. We plan, build and manage Google Ads and Facebook/Instagram campaigns that are tightly targeted, carefully tracked and focused on cost per lead, not vanity clicks.', bullets: ['Campaign strategy and setup', 'Ad copy, creative and landing pages', 'Conversion tracking and weekly optimisation'] },
      { id: 'content', title: 'Content and social media', body: 'Helpful, search-friendly content that builds trust and drives traffic. Blog posts, service pages and social content written for your customers and checked by humans, with AI helping us work faster and keep costs down.', bullets: ['SEO blog posts and service pages', 'Social media content calendars'] },
    ],
  },
  {
    id: 'automate', label: 'Automate', featured: true,
    heading: 'Automate: put AI to work in your business',
    intro: 'Every business has jobs that are repetitive, time-consuming and easy to forget. We build automations that handle them for you, reliably, 24/7, and connected to the tools you already use.',
    services: [
      { id: 'workflow-automation', title: 'AI and workflow automation', body: 'We design and build custom workflows using n8n, a powerful automation platform, connecting your website, email, CRM, calendar, accounts and more. Add AI to read, sort and respond to messages the way you would.', listTitle: 'Popular automations:', bullets: ['New enquiry → CRM entry → instant personalised reply → team alert', 'Job completed → invoice created → payment reminders → thank-you and review request', 'Receipt or supplier bill emailed → AI reads it → filed in Xero/QuickBooks', 'Weekly report of leads, sales and reviews sent to your inbox'], note: 'Start with a free automation audit' },
      { id: 'chatbots', title: 'AI chatbots and assistants', body: 'A 24/7 assistant on your website, WhatsApp or phone that answers questions, captures leads and books appointments. Trained on your services, prices and FAQs, and handing over to a human whenever it’s needed.', bullets: ['Website chat and WhatsApp assistants', 'AI receptionist for missed calls', 'Appointment booking into your calendar', 'Trained on your own business information'] },
      { id: 'email-automation', title: 'Email automation', body: 'Nurture leads and bring customers back without lifting a finger. Welcome series, quote follow-ups, re-engagement campaigns and seasonal promotions, all running automatically.', bullets: ['Mailchimp, Klaviyo, Brevo and more', 'Segmented, personalised sequences', 'AI-assisted copy you approve'] },
    ],
  },
  {
    id: 'support', label: 'Support',
    heading: "Support: we've got your back",
    intro: 'Keep your website secure, up to date and performing, without having to think about it.',
    services: [
      { id: 'care-plans', title: 'Website care plans', body: 'Hosting, updates, security monitoring, backups and small content changes, all for one simple monthly fee.', bullets: ['Fast, secure hosting', 'Uptime monitoring and daily backups', 'Content edits each month', 'Priority support'] },
      { id: 'analytics', title: 'Analytics and reporting', body: 'Know exactly where your enquiries come from. We set up GA4, conversion tracking and Search Console, then send a clear monthly report in plain English.', bullets: ['GA4 and Google Tag Manager setup', 'Call and form conversion tracking', 'Monthly dashboard and summary'] },
    ],
  },
];
