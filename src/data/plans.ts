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

export const retainerTiers = [
    { hours: 6, price: 535 },
    { hours: 8, price: 685 },
    { hours: 10, price: 835 },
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

// "a, b or c"
const orList = (items: string[]) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} or ${items.at(-1)}` : items.join(''));

// "6, 8 or 10 hours: £535, £685 or £835"
export const retainerTierLine = `${orList(retainerTiers.map((tier) => String(tier.hours)))} hours: ${orList(retainerTiers.map((tier) => gbp(tier.price)))}`;

export const plans = [staticPlan, carePlan, careSupportPlan, careGrowthPlan, retainerPlan];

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
};

export const managedPlan = {
    setup: 499,
    monthly: 249,
    minimumMonths: 12,
};

export const managedPlanFirstYear = managedPlan.setup + managedPlan.monthly * managedPlan.minimumMonths;

export const planComparisonColumns = ['', ...plans.map((plan) => plan.name)];

export const planComparisonFeatured = plans.findIndex((plan) => plan.featured);

export const planComparisonActions = plans.map((plan) => ({ ...plan.cta, primary: Boolean(plan.featured) }));

export const planComparisonRows = [
    {
        label: 'Price',
        cells: plans.map(planPrice),
        notes: plans.map((plan) => (plan === retainerPlan ? retainerTierLine : undefined)),
        emphasis: true,
    },
    { label: 'Best for', cells: plans.map((plan) => plan.for) },
    { label: 'Included hours', cells: plans.map((plan) => plan.hours) },
    { label: 'Changes, new pages and landing pages', cells: plans.map((plan) => plan.changes) },
    { label: 'Small requests done within', cells: plans.map((plan) => plan.turnaround) },
    { label: 'Minimum term', cells: plans.map((plan) => plan.minimumTerm) },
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
