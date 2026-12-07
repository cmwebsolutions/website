// Every Ellveren price lives here, so a price change is a one-line edit.
// Prices are what clients pay: Ellveren isn't VAT registered.

export const gbp = (amount: number) => `£${amount.toLocaleString('en-GB')}`;

export const rates = {
    hourly: 80,
    rush: 120,
    day: 550,
    halfDay: 300,
    perIncludedHour: 75,
};

export const oneOffs = {
    takeover: 195,
    assistedMove: 120,
};

export const extraSite = {
    wordpress: 65,
    static: 30,
};

export const annualDiscountPercent = 10;

export const annualPrice = (monthly: number) => Math.round(monthly * 12 * (1 - annualDiscountPercent / 100));

export interface Plan {
    name: string;
    price: number;
    priceFrom?: boolean;
    for: string;
    hours: string;
    changes: string;
    turnaround: string;
    minimumTerm: string;
    // The plan most clients pick: highlighted in the comparison table.
    featured?: boolean;
    cta: { label: string; href: string };
}

const choosePlan = { label: 'Choose', href: '/contact?interest=care' };

const quotedHourly = `Quoted at ${gbp(rates.hourly)}/hour`;
const useIncludedHours = (hours: string) => `Use your ${hours}, then ${gbp(rates.hourly)}/hour`;

export const staticPlan: Plan = {
    name: 'Static',
    price: 45,
    for: 'Static websites',
    hours: 'None',
    changes: quotedHourly,
    turnaround: '3 working days',
    minimumTerm: 'None',
    cta: choosePlan,
};

// Static plus 1 included hour, at the same £75 per included hour as Care + Support.
export const staticSupportPlan: Plan = {
    name: 'Static + Support',
    price: 120,
    for: 'Static websites with regular changes',
    hours: '1 hour',
    changes: useIncludedHours('1 hour'),
    turnaround: '2 working days',
    minimumTerm: '3 months',
    cta: choosePlan,
};

export const carePlan: Plan = {
    name: 'Care',
    price: 85,
    for: 'WordPress websites',
    hours: 'None',
    changes: quotedHourly,
    turnaround: '3 working days',
    minimumTerm: 'None',
    cta: choosePlan,
};

export const careSupportPlan: Plan = {
    name: 'Care + Support',
    price: 235,
    for: 'WordPress sites with regular changes',
    hours: '2 hours',
    changes: useIncludedHours('2 hours'),
    turnaround: '2 working days',
    minimumTerm: '3 months',
    featured: true,
    cta: choosePlan,
};

export const careGrowthPlan: Plan = {
    name: 'Care + Growth',
    price: 385,
    for: 'WordPress sites with ongoing improvements',
    hours: '4 hours',
    changes: useIncludedHours('4 hours'),
    turnaround: '2 working days',
    minimumTerm: '3 months',
    cta: choosePlan,
};

export interface RetainerTier {
    hours: number;
    price: number;
    tagline: string;
    // The usual starting point: highlighted in the retainer table.
    featured?: boolean;
}

export const retainerTiers: RetainerTier[] = [
    { hours: 6, price: 535, tagline: 'Steady monthly changes' },
    { hours: 8, price: 685, tagline: 'Changes plus a project on the go', featured: true },
    { hours: 10, price: 835, tagline: 'Larger projects alongside the day-to-day' },
];

export const retainerPlan: Plan = {
    name: 'Retainer',
    price: retainerTiers[0].price,
    priceFrom: true,
    for: 'Ongoing development and planned work',
    hours: '6+ hours',
    changes: useIncludedHours('6+ hours'),
    turnaround: 'Next working day',
    minimumTerm: '3 months',
    cta: { label: 'Book a call', href: '/contact' },
};


export const plans = [staticPlan, staticSupportPlan, carePlan, careSupportPlan, careGrowthPlan, retainerPlan];

export const planPrice = (plan: Plan) => `${plan.priceFrom ? 'from ' : ''}${gbp(plan.price)}/month`;

export const addOns = [
    {
        name: 'Privacy-friendly analytics',
        price: '£10/month per site',
        description: 'Privacy-friendly website stats, no cookie banner needed for it. Available on any plan',
    },
    {
        name: 'SEO & GEO audit',
        price: '£495 one-off',
        description: 'Technical crawl, keyword and backlink review, AI-search visibility check, and a prioritised fix list',
    },
    {
        name: 'SEO & GEO monthly',
        price: 'from £250/month',
        description: '3 hours of ongoing SEO and AI-search work each month, plus tools and a monthly report. More time in 3-hour blocks. Added to a plan',
    },
    {
        name: 'Server care',
        price: '£75/month',
        description: 'For sites on your own server: monthly operating system and control panel security updates, uptime and disk monitoring, and backup checks. You pay your hosting company directly',
    },
];

export const websiteBuilds = {
    landingFrom: 1200,
    businessFrom: 3500,
    integratedFrom: 6000,
    stagedPaymentsOver: 8000,
    // A content editor for a static site's blog, one-off. Fuller page editing is quoted to suit.
    contentEditorFrom: 250,
};

export const managedPlan = {
    setup: 499,
    monthly: 249,
    minimumMonths: 12,
};

export const managedPlanFirstYear = managedPlan.setup + managedPlan.monthly * managedPlan.minimumMonths;

// /plans compares the three Care plans. Static and Retainer have their own pages.
export const carePlans = [carePlan, careSupportPlan, careGrowthPlan];

export const careComparison = {
    columns: ['', ...carePlans.map((plan) => plan.name)],
    equalColumns: true,
    featuredIndex: carePlans.findIndex((plan) => plan.featured),
    actions: carePlans.map((plan) => ({ ...plan.cta, primary: Boolean(plan.featured) })),
    rows: [
        { label: 'Price', cells: carePlans.map(planPrice), emphasis: true },
        { label: 'Best for', cells: carePlans.map((plan) => plan.for) },
        { label: 'Included hours', cells: carePlans.map((plan) => plan.hours) },
        { label: 'Changes, new pages and landing pages', cells: carePlans.map((plan) => plan.changes) },
        { label: 'Small requests done within', cells: carePlans.map((plan) => plan.turnaround) },
        { label: 'Minimum term', cells: carePlans.map((plan) => plan.minimumTerm) },
    ],
};

// Each retainer is the Care plan plus its hours at the included-hour rate.
for (const tier of retainerTiers) {
    if (carePlan.price + tier.hours * rates.perIncludedHour !== tier.price) {
        throw new Error(`Retainer ${tier.hours} hours: ${gbp(tier.price)} isn't Care plus ${tier.hours} × ${gbp(rates.perIncludedHour)}`);
    }
}

const retainerCells = (cell: string) => retainerTiers.map(() => cell);

export const retainerComparison = {
    columns: ['', ...retainerTiers.map((tier) => `${tier.hours} hours`)],
    equalColumns: true,
    subtitles: retainerTiers.map((tier) => tier.tagline),
    featuredIndex: retainerTiers.findIndex((tier) => tier.featured),
    actions: retainerTiers.map((tier) => ({ label: `Choose ${tier.hours} hours`, href: '/contact?interest=care', primary: Boolean(tier.featured) })),
    rows: [
        { label: 'Price', cells: retainerTiers.map((tier) => `${gbp(tier.price)}/month`), emphasis: true },
        { label: 'Included hours each month', cells: retainerTiers.map((tier) => `${tier.hours} hours`) },
        { label: 'Small requests done within', cells: retainerCells(retainerPlan.turnaround) },
        { label: 'Planned work', cells: retainerCells('Scheduled with you each month') },
        { label: 'Extra time', cells: retainerCells(`${gbp(rates.hourly)}/hour`) },
        { label: 'WordPress care', cells: retainerCells('All included') },
        { label: 'Minimum term', cells: retainerCells(retainerPlan.minimumTerm) },
    ],
};

// Cross-links between the three plan pages.
export const planPages = {
    care: { href: '/plans', title: 'Care plans' },
    static: { href: '/plans/static', title: 'Static', summary: `For static websites, from ${gbp(staticPlan.price)}/month` },
    retainer: {
        href: '/plans/retainer',
        title: 'Retainer',
        summary: `Ongoing development, ${retainerTiers[0].hours} to ${retainerTiers.at(-1)!.hours} hours, ${planPrice(retainerPlan)}`,
    },
};

// What every Care plan (and every retainer) includes on a WordPress site.
export const careIncludes = [
    {
        heading: 'Updates and security',
        items: [
            'Weekly updates to WordPress, your theme and plugins, with a visual check of your site after each update',
            'Critical security patches applied the same day',
            "Malware clean-up included on sites we host, unless it's caused on your side (for example a leaked password, a plugin you've added, or access you've given someone else)",
        ],
    },
    {
        heading: 'Fixes included',
        items: [
            'If something on your site that was working stops working, and the cause is within our care (WordPress, the plugins and theme we manage, or the hosting), we fix it at no extra cost',
            'That includes anything an update breaks',
        ],
    },
    {
        heading: 'Monitoring',
        items: ['Uptime checked every 5 minutes', 'If your site goes down, we start on it within 4 working hours'],
    },
    {
        heading: 'Backups',
        items: [
            'Daily backups kept for 30 days, stored with a separate provider from your hosting, so a problem with one never takes out both',
            'Sites we host also get hourly backups from the hosting platform',
        ],
    },
    {
        heading: 'Hosting (if we host your site)',
        items: ['Managed servers, with SSL included'],
    },
    {
        heading: 'Cookie consent and policies',
        items: ['A cookie consent banner, privacy policy, cookie policy and terms set up for your site and kept up to date'],
    },
    {
        heading: "Premium tools, included while you're on the plan",
        items: [
            'A premium theme, speed optimisation, spam protection for your forms and comments, and a premium form builder, where your site uses them',
            "Reliable delivery of your website's emails, such as form notifications: through our email delivery service, or we'll connect your own email provider",
        ],
    },
    {
        heading: 'Help and reporting',
        items: [
            'Quick how-to help: questions about using your site answered by email with clear written steps, so you can make changes yourself',
            'A monthly email report covering updates, uptime, backups and anything we fixed',
        ],
    },
];

export const websiteComparisonColumns = ['', 'Business website', 'Integrated website', 'Web apps'];

export const websiteComparisonRows = [
    { label: 'From', cells: [gbp(websiteBuilds.businessFrom), gbp(websiteBuilds.integratedFrom), 'Quoted after scoping'] },
    {
        label: 'For',
        cells: [
            'Firms that need a professional, fast website that brings in enquiries',
            'Firms whose website needs to work with their other systems',
            'Client areas, booking or management tools, custom applications',
        ],
    },
    {
        label: 'Includes',
        cells: [
            '5–10 pages, custom design, mobile-friendly, built for search, contact forms',
            'Everything in Business, plus connections to other platforms',
            'A paid scoping phase, then a fixed price for the build',
        ],
    },
];
