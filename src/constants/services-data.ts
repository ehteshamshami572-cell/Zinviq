export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetailItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  badge: string;
  heroHighlight: string;
  description: string;
  longDescription: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  impactMetrics: { label: string; value: string; detail: string }[];
  deliverables: ServiceDeliverable[];
  featuredTech: string[];
  conversionHighlight: string;
  faqs: ServiceFAQ[];
  whyChooseUs: { title: string; description: string }[];
}

/**
 * Service content.
 * Claims are limited to what the studio can evidence: a written scope, a
 * measured baseline and a reported release. No certification, ranking or
 * revenue guarantees are made here.
 */
export const SERVICES_DETAILED_DATA: Record<string, ServiceDetailItem> = {
  'shopify-development': {
    id: 'shopify-development',
    slug: 'shopify-development',
    code: 'SRV-01',
    title: 'Shopify Development & E-Commerce Engineering',
    shortTitle: 'Shopify Development',
    tagline:
      'Custom Shopify storefronts built for clear funnel logic, measured speed and maintainable growth.',
    badge: 'SHOPIFY & CUSTOM LIQUID',
    heroHighlight: 'Lean builds. Measured speed. Clear funnel checks.',
    metaTitle: 'Custom Shopify Development',
    metaDescription:
      'Zinviq builds custom Shopify and Shopify Plus storefronts with bespoke Liquid themes, agreed mobile speed budgets and checkout funnel reviews.',
    keywords: [
      'Shopify development agency',
      'Shopify Plus development',
      'Custom Shopify theme development',
      'Liquid code',
      'Headless Shopify development',
      'Shopify speed optimisation',
      'Shopify CRO',
    ],
    description:
      'We design and build Shopify storefronts around the buyer journey — from custom Liquid sections and private app integrations to cart and checkout improvements, scoped to your catalogue and integrations.',
    longDescription:
      'Off-the-shelf themes often carry scripts, DOM nodes and CSS your store never uses. We build custom Shopify 2.0 themes with modular Liquid, lean CSS and lightweight JavaScript. Each release is checked against a mobile speed budget agreed at the start, and checkout steps are reviewed against analytics events rather than assumed.',
    impactMetrics: [
      {
        label: 'Conversion baseline',
        value: 'Recorded',
        detail: 'Analytics captured before design and development starts',
      },
      {
        label: 'Speed budget',
        value: 'Agreed',
        detail: 'Mobile performance target set with you and checked on staging',
      },
      {
        label: 'Checkout review',
        value: 'Per release',
        detail: 'Funnel steps checked against analytics events',
      },
    ],
    deliverables: [
      {
        title: 'Custom Shopify 2.0 & Liquid themes',
        description:
          'Brand-aligned storefronts built with native sections so your team can edit content without a page builder.',
      },
      {
        title: 'Headless Shopify with Next.js or Hydrogen',
        description:
          'Decoupled storefronts for complex product discovery, with native Shopify checkout kept in place.',
      },
      {
        title: 'App, ERP and CRM integrations',
        description:
          'Private app work and integrations with tools such as Klaviyo, Gorgias or an ERP, scoped around the data that actually needs to sync.',
      },
      {
        title: 'Cart and checkout improvements',
        description:
          'Slide-out cart drawers, shipping progress, product upsells and friction checks reviewed against your funnel data.',
      },
      {
        title: 'Planned platform migrations',
        description:
          'Migrations from WooCommerce, Magento or BigCommerce with URL mapping, redirect checks and customer or order transfer where the source platform allows.',
      },
    ],
    featuredTech: [
      'Shopify Plus',
      'Liquid 2.0',
      'Hydrogen',
      'Next.js',
      'GraphQL API',
      'Klaviyo',
      'Recharge',
    ],
    conversionHighlight:
      'Custom builds measured against agreed speed, checkout and conversion baselines.',
    whyChooseUs: [
      {
        title: 'Custom code, not a template',
        description:
          'Every theme is written for your brand and catalogue. No pre-made template is installed as the foundation.',
      },
      {
        title: 'Measured speed budget',
        description:
          'We optimise assets, defer non-critical scripts and lazy-load media, then check the result against the agreed mobile budget on staging.',
      },
      {
        title: 'Platform depth',
        description:
          'We work with Shopify Scripts, Functions and Checkout Extensibility where your plan and checkout type support them.',
      },
    ],
    faqs: [
      {
        question: 'How long does a custom Shopify store build take?',
        answer:
          'A custom Shopify 2.0 theme typically takes 4 to 7 weeks from discovery and design to development, QA and launch. The milestone schedule is agreed in writing before work starts.',
      },
      {
        question: 'Will our existing customer data and SEO be preserved during a migration?',
        answer:
          'We map legacy URLs to 301 redirects, migrate customer and order data where the source platform allows, and monitor Search Console after cutover. No provider can guarantee that rankings will not fluctuate.',
      },
      {
        question: 'Do you offer ongoing Shopify maintenance?',
        answer:
          'Yes. Monthly engineering retainers cover feature work, speed monitoring and conversion checks. The scope and reporting cadence are written into the agreement.',
      },
    ],
  },

  'wordpress-development': {
    id: 'wordpress-development',
    slug: 'wordpress-development',
    code: 'SRV-02',
    title: 'WordPress & WooCommerce Development',
    shortTitle: 'WordPress Development',
    tagline:
      'Lean WordPress platforms built with minimal dependencies and performance checks at launch.',
    badge: 'CUSTOM BLOCKS & WOOCOMMERCE',
    heroHighlight: 'Lean builds. Checked Core Web Vitals. Hardened access.',
    metaTitle: 'Custom WordPress & WooCommerce Development',
    metaDescription:
      'Zinviq builds custom WordPress and WooCommerce sites with bespoke Gutenberg blocks, ACF fields, minimal plugins and measured Core Web Vitals.',
    keywords: [
      'WordPress development agency',
      'Custom WordPress themes',
      'WooCommerce development',
      'ACF Pro development',
      'Custom Gutenberg blocks',
      'WordPress speed optimisation',
      'Headless WordPress',
    ],
    description:
      'We build and maintain WordPress and WooCommerce sites with tailored Gutenberg blocks, reviewed database queries and a deliberately small plugin footprint.',
    longDescription:
      'Plugin-heavy builds can add conflicting scripts, unnecessary database work and a wider attack surface. We use Advanced Custom Fields, native Gutenberg blocks and lightweight PHP with a short dependency list. The result is a platform your team can edit, checked against an agreed performance budget at launch.',
    impactMetrics: [
      {
        label: 'Performance check',
        value: 'Per build',
        detail: 'Core Web Vitals checked on staging and after launch',
      },
      {
        label: 'Security review',
        value: 'Per release',
        detail: 'Dependencies, headers and access rules checked before deploy',
      },
      {
        label: 'Query review',
        value: 'Per sprint',
        detail: 'Slow queries identified and optimised where needed',
      },
    ],
    deliverables: [
      {
        title: 'Custom Gutenberg block suites',
        description:
          'Modular block systems tailored to your brand guidelines, so editors can compose pages without breaking the design.',
      },
      {
        title: 'WooCommerce builds',
        description:
          'Product, checkout and account flows scoped to your catalogue, tax rules and payment requirements, with caching and indexing planned around expected volume.',
      },
      {
        title: 'Headless WordPress with Next.js',
        description:
          'WPGraphQL and a Next.js frontend for teams that want static delivery and a smaller public server surface.',
      },
      {
        title: 'Query and speed work',
        description:
          'Slow SQL queries reviewed, object caching introduced where it helps, and media delivery configured for the hosting you use.',
      },
      {
        title: 'Security and backup setup',
        description:
          'Two-factor login, a reduced plugin set, documented update checks and a backup routine that matches your risk and recovery needs.',
      },
    ],
    featuredTech: ['WordPress', 'WooCommerce', 'PHP', 'ACF Pro', 'MySQL', 'Redis', 'Cloudflare'],
    conversionHighlight:
      'Lean WordPress builds with measurable speed and security checks.',
    whyChooseUs: [
      {
        title: 'Native blocks over page builders',
        description:
          'We start from Gutenberg and ACF instead of a page-builder stack, so pages render only the markup they need.',
      },
      {
        title: 'Editorial independence',
        description:
          'Your marketing team can build landing pages from documented blocks without needing a developer for everyday changes.',
      },
      {
        title: 'Hardened access',
        description:
          'We configure two-factor login, limit plugins and document update checks to reduce common WordPress attack surfaces.',
      },
    ],
    faqs: [
      {
        question: 'Why choose a custom ACF build over Elementor or Divi?',
        answer:
          'Page builders often add nested markup and render-blocking scripts. Custom ACF builds generate only the HTML a page needs and are checked against agreed Core Web Vitals budgets on staging.',
      },
      {
        question: 'Can WooCommerce handle a large catalogue and high order volumes?',
        answer:
          'It can when the build is architected with object caching, database indexing and hosting sized to your catalogue and order volume. We scope those limits with you before development.',
      },
      {
        question: 'How are ongoing WordPress security updates handled?',
        answer:
          'We test core and plugin updates on staging first, keep a documented plugin list and maintain a backup routine so changes can be rolled back if needed.',
      },
    ],
  },

  seo: {
    id: 'seo',
    slug: 'seo',
    code: 'SRV-03',
    title: 'Technical SEO & Organic Search',
    shortTitle: 'Technical SEO',
    tagline:
      'Improve visibility for commercial queries with technical fixes and buyer-intent content.',
    badge: 'TECHNICAL & E-COMMERCE SEO',
    heroHighlight: 'Technical fixes. Buyer-intent content. Transparent reporting.',
    metaTitle: 'Technical SEO Services',
    metaDescription:
      'Zinviq delivers technical SEO, e-commerce site structure, content planning and Schema.org markup with transparent monthly reporting.',
    keywords: [
      'Technical SEO agency',
      'E-commerce SEO services',
      'Search engine optimisation',
      'Core Web Vitals SEO',
      'Schema markup',
      'SEO audit',
      'Content strategy',
    ],
    description:
      'SEO is structured, measurable work. We fix technical architecture, map content to buyer intent and report progress against agreed search queries and conversions.',
    longDescription:
      'Modern search rewards crawlable pages, clear structure, useful first-party content and valid structured data. We diagnose crawl and indexation problems, fix canonical and faceted-navigation issues, plan content around commercial intent and report movement in Search Console. No provider can guarantee rankings or a specific timeline.',
    impactMetrics: [
      {
        label: 'Technical issue register',
        value: 'Tracked',
        detail: 'Crawl, index and template issues logged with before/after checks',
      },
      {
        label: 'Non-brand visibility',
        value: 'Reported monthly',
        detail: 'Keyword movement reviewed in Search Console',
      },
      {
        label: 'Organic conversions',
        value: 'Goal-based',
        detail: 'Measured against conversion goals agreed with you',
      },
    ],
    deliverables: [
      {
        title: 'Technical site audits',
        description:
          'Crawls identifying crawl-budget waste, indexation blocks, JavaScript rendering issues and canonical errors.',
      },
      {
        title: 'E-commerce SEO',
        description:
          'Collection and product page structure, duplicate-content rules for faceted filters and internal linking that supports the funnel.',
      },
      {
        title: 'Content planning',
        description:
          'A topic map tied to documented search intent and the buyer journey, with each page given a measurable purpose.',
      },
      {
        title: 'Earned links and digital PR',
        description:
          'Outreach for relevant editorial links where genuine opportunities exist. We do not buy links or promise placements.',
      },
      {
        title: 'Schema.org structured data',
        description:
          'Valid Product, FAQ and Organisation markup where eligible, checked against Google’s current rich-result guidance.',
      },
    ],
    featuredTech: [
      'Ahrefs',
      'Semrush',
      'Google Search Console',
      'Screaming Frog',
      'Schema.org',
      'Looker Studio',
    ],
    conversionHighlight:
      'Technical fixes and content planned around measurable search and conversion goals.',
    whyChooseUs: [
      {
        title: 'Engineering-first SEO',
        description:
          'We fix server-side and template bottlenecks before recommending more content, because more posts cannot solve a crawl problem.',
      },
      {
        title: 'Commercial keyword focus',
        description:
          'We target queries with active buyer intent and report against agreed conversions, not vanity traffic alone.',
      },
      {
        title: 'Search Essentials aligned',
        description:
          'Tactics follow Google Search Essentials and are documented, so changes can be reviewed if rankings move.',
      },
    ],
    faqs: [
      {
        question: 'How long does SEO take to show results?',
        answer:
          'Technical fixes and indexation corrections often produce movement within 4 to 8 weeks. Competitive commercial rankings usually take 3 to 6 months of consistent technical and content work. Timelines vary by market and competition.',
      },
      {
        question: 'How is SEO success measured?',
        answer:
          'Against the goals agreed with you: organic conversions, revenue where tracking permits, and movement in agreed non-brand search queries.',
      },
      {
        question: 'How does the work account for Google AI Overviews?',
        answer:
          'We focus on ordinary search eligibility: crawlable pages, clear structure, useful first-party content and valid structured data. Google has confirmed there is no special markup required for AI Overviews or AI Mode.',
      },
    ],
  },

  'digital-marketing': {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    code: 'SRV-04',
    title: 'Paid Acquisition & Lifecycle Marketing',
    shortTitle: 'Paid Ads & Email',
    tagline:
      'Meta, Google and TikTok campaigns with clear attribution rules and retention flows.',
    badge: 'PAID ADS & RETENTION',
    heroHighlight: 'Tested creative. Attribution setup. Clear reporting.',
    metaTitle: 'Paid Ads & Lifecycle Marketing',
    metaDescription:
      'Zinviq manages Meta, Google and TikTok campaigns, first-party conversion tracking and Klaviyo retention flows with transparent reporting.',
    keywords: [
      'Performance marketing agency',
      'Meta ads agency',
      'Google Ads management',
      'E-commerce paid advertising',
      'PPC management',
      'Klaviyo email marketing',
      'Conversion tracking',
    ],
    description:
      'We plan and manage paid acquisition across Meta, Google and TikTok, with tracking checked before spend scales and retention flows connected to the same measurement.',
    longDescription:
      'Paid ads are difficult to optimise without reliable tracking, structured creative tests and focused landing pages. We set up first-party conversion signals such as Meta CAPI where consent allows, maintain a creative testing backlog, and pair campaigns with post-click pages checked against the same agreed KPIs.',
    impactMetrics: [
      {
        label: 'Creative tests',
        value: 'Tracked',
        detail: 'Each test recorded with a hypothesis and decision rule',
      },
      {
        label: 'Spend control',
        value: 'Rule-based',
        detail: 'Budgets scaled only against agreed performance rules',
      },
      {
        label: 'Reporting cadence',
        value: 'Weekly',
        detail: 'Clear performance view with stop, learn and scale decisions',
      },
    ],
    deliverables: [
      {
        title: 'Meta campaigns',
        description:
          'Audience testing, dynamic creative and retargeting flows judged against agreed acquisition targets.',
      },
      {
        title: 'Google Search and Performance Max',
        description:
          'High-intent search coverage, tightly themed ad groups and a maintained shopping feed.',
      },
      {
        title: 'First-party tracking',
        description:
          'Meta CAPI and GA4 setup where consent allows, so cleaner conversion data reaches the platforms you use.',
      },
      {
        title: 'Klaviyo lifecycle flows',
        description:
          'Welcome, browse abandonment, abandoned cart and post-purchase flows measured against agreed retention goals.',
      },
      {
        title: 'Creative strategy',
        description:
          'Briefs and direct-response assets tested on a documented cadence, with learnings carried into the next round.',
      },
    ],
    featuredTech: [
      'Meta Ads Manager',
      'Google Ads',
      'TikTok Ads',
      'Klaviyo',
      'GA4',
      'Shopify Analytics',
    ],
    conversionHighlight:
      'Creative tests and first-party tracking judged against agreed contribution-margin goals.',
    whyChooseUs: [
      {
        title: 'Incrementality focus',
        description:
          'We optimise for contribution margin and new-customer acquisition rather than in-platform click attribution alone.',
      },
      {
        title: 'A real creative backlog',
        description:
          'Winning ads need a steady supply of tested concepts. We maintain a prioritised testing queue with clear success criteria.',
      },
      {
        title: 'Build and growth in one studio',
        description:
          'When a campaign needs a dedicated landing page, design and development are already in the same team — scoped into the same plan, not promised in hours.',
      },
    ],
    faqs: [
      {
        question: 'What monthly ad spend do you work with?',
        answer:
          'Engagements usually make sense from around $5,000 per month in managed ad spend, because smaller budgets rarely produce enough data for reliable creative testing. We confirm fit during scoping.',
      },
      {
        question: 'How is tracking handled after iOS privacy changes?',
        answer:
          'We implement server-side tracking via Meta Conversions API and GA4 where consent allows, and review attribution against your analytics rather than relying on a single platform number.',
      },
      {
        question: 'Who owns the ad accounts and creative assets?',
        answer:
          'Ad accounts, first-party data and creative assets remain yours. Ownership and handover terms are set out in the signed agreement.',
      },
    ],
  },
};

export const SERVICES_LIST = Object.values(SERVICES_DETAILED_DATA);
