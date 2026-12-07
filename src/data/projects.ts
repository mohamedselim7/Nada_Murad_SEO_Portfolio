// Single source of truth for every case study. Edit figures, copy and screenshots here.

export type Metric = { label: string; value: string };

export type Evidence = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type QueryRow = {
  query: string;
  clicks: number;
  impressions: number;
  tag?: "branded" | "non-branded";
};

export type Comparison = {
  title: string;
  note: string;
  items: { label: string; value: string; change: string; direction: "up" | "down" }[];
  evidence?: Evidence;
};

export type Project = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  headline: string;
  summary: string;
  context: string;
  source: string;
  reportingWindow: string;
  totalClicks: number;
  metrics: { clicks: string; impressions: string; ctr: string; position: string };
  seoTitle: string;
  seoDescription: string;
  /** "My Role & SEO Work" copy, supplied by Nada for each project. */
  role: string;
  /** One-line "My Contribution" summary for the homepage card. */
  cardContribution: string;
  /** Scannable first-person bullets for the case study. */
  roleBullets: string[];
  reportNotes: string[];
  mainEvidence?: Evidence;
  queries?: { title: string; note: string; rows: QueryRow[]; evidence?: Evidence };
  comparison?: Comparison;
  supporting?: { title: string; items: Evidence[] };
};

export const projects: Project[] = [
  {
    slug: "irok-goalkeeper",
    name: "IROK Goalkeeper",
    domain: "irokgoalkeeper.com",
    url: "https://irokgoalkeeper.com/",
    category: "E-commerce · Goalkeeper equipment",
    headline: "32.8K Google Search impressions for IROK Goalkeeper",
    summary:
      "The highest-traffic property in this portfolio: 796 clicks from 32.8K Google Search impressions at an average position of 6.2.",
    context: "E-commerce website for goalkeeper equipment.",
    source: "Google Search Console · Search type: Web",
    reportingWindow: "Custom period · Aug 31 – Oct 2026",
    totalClicks: 796,
    metrics: { clicks: "796", impressions: "32.8K", ctr: "2.4%", position: "6.2" },
    seoTitle: "IROK Goalkeeper SEO Case Study | Nada Murad",
    seoDescription:
      "IROK Goalkeeper in Google Search Console: 796 clicks, 32.8K impressions, 2.4% average CTR and 6.2 average position over a custom Aug–Oct 2026 period.",
    role:
      "I analyzed search competitors and built a keyword plan that guided on-page content and metadata improvements. I improved internal linking, worked on backlink opportunities, and handled technical fixes for broken links and problematic URLs, including redirects where applicable. I used Google Search Console to review indexing and search performance.",
    cardContribution:
      "Analyzed competitors, mapped target keywords, and optimized page content and metadata. Improved internal links, resolved broken URLs, implemented redirects, and monitored indexing in Google Search Console.",
    roleBullets: [
      "I analyzed search competitors and used the findings to build the SEO plan.",
      "I researched keywords and mapped target terms to the relevant product and category pages.",
      "I optimized page content, SEO titles, meta descriptions, and headings based on search intent.",
      "I improved internal linking and worked on backlink opportunities.",
      "I found and fixed broken links and problematic URLs, updated affected links, and implemented redirects where applicable.",
      "I reviewed indexing and search performance in Google Search Console and followed up after changes.",
    ],
    reportNotes: [
      "The chart tracks daily clicks (blue, left axis) and daily impressions (purple, right axis) across the custom period, from 31/08/2026 to mid-October 2026.",
      "Daily clicks mostly move between roughly 10 and 25, with a visible peak near 30 in mid-September.",
      "The highest visible daily impression point in the period occurs in October, close to the end of the reporting window.",
      "An average position of 6.2 means the site's pages appeared, on average, within the first page of Google results for the queries that triggered them.",
    ],
    mainEvidence: {
      src: "/evidence/irok-goalkeeper-performance.webp",
      alt: "Google Search Console performance report for irokgoalkeeper.com showing 796 total clicks, 32.8k impressions, 2.4% average CTR and 6.2 average position with a daily chart from 31/08/2026 to 12/10/2026.",
      caption:
        "Search Console performance report, Search type: Web, custom period. Daily clicks and impressions from 31/08/2026 to mid-October 2026.",
      width: 1360,
      height: 452,
    },
  },
  {
    slug: "sinai-compass",
    name: "Sinai Compass",
    domain: "sinaicompass.com",
    url: "https://sinaicompass.com/",
    category: "Travel · English-language website",
    headline: "English-language travel SEO for Sinai Compass",
    summary:
      "A travel website covering Mount Sinai, Saint Catherine and activities in South Sinai: 400 clicks and 12.8K impressions in 28 days.",
    context:
      "A travel website covering Mount Sinai, Saint Catherine, and activities in South Sinai, written for English-speaking travelers.",
    source: "Google Search Console · Search type: Web (text)",
    reportingWindow: "28-day snapshot · Nov 8 – Dec 5, 2026",
    totalClicks: 400,
    metrics: { clicks: "400", impressions: "12.8K", ctr: "3.1%", position: "11.1" },
    seoTitle: "Sinai Compass Travel SEO Case Study | Nada Murad",
    seoDescription:
      "English-language travel SEO for Sinai Compass: 400 clicks, 12.8K impressions, 3.1% CTR and 11.1 average position in a 28-day Search Console snapshot.",
    role:
      "I researched search competitors and mapped English-language keywords to travel and activity content. I optimized page copy, headings, SEO titles, meta descriptions, and internal links. I also worked on backlink opportunities, fixed broken links and URL issues, implemented redirects where applicable, and monitored indexation and search performance.",
    cardContribution:
      "Mapped English-language travel keywords to content and activity pages. Optimized page copy, metadata, and internal links, and followed up on technical fixes and indexing.",
    roleBullets: [
      "I researched search competitors in English-language Sinai travel.",
      "I mapped English-language keywords to travel guides and activity pages.",
      "I created and optimized page copy around search intent, including headings, SEO titles, and meta descriptions.",
      "I improved internal links between related travel content and worked on backlink opportunities.",
      "I fixed broken links and URL issues and implemented redirects where applicable.",
      "I inspected URLs, followed up on indexation, and monitored performance in Google Search Console.",
    ],
    reportNotes: [
      "The 28-day chart shows daily clicks (blue) and impressions (purple). Impressions rise in the second half of the window, peaking close to 900 per day around 12/1/26.",
      "Search Console reports 535 distinct queries for this period. The ten shown below are the top queries by clicks.",
      "Beyond the brand name, the site earns visibility for trip-planning searches such as “hiking in sinai”, “mount sinai tours” and “cairo to saint catherine”.",
    ],
    mainEvidence: {
      src: "/evidence/sinai-compass-performance.webp",
      alt: "Google Search Console performance report for sinaicompass.com, last 28 days: 400 total clicks, 12.8K impressions, 3.1% average CTR, 11.1 average position, daily chart from 11/8/26 to 12/5/26.",
      caption:
        "Search Console performance report, Search type: Web (text), 28 days. Daily clicks and impressions from 11/8/26.",
      width: 1504,
      height: 600,
    },
    queries: {
      title: "Selected Search Queries",
      note: "Query-level figures from the same 28-day report. These are the top 10 of 535 queries and are separate from the overall site totals above.",
      rows: [
        { query: "sinai compass", clicks: 89, impressions: 160, tag: "branded" },
        { query: "hiking in sinai", clicks: 8, impressions: 35, tag: "non-branded" },
        { query: "mount sinai tours", clicks: 2, impressions: 72, tag: "non-branded" },
        { query: "mount catherine hike", clicks: 2, impressions: 9 },
        { query: "mt sinai tours", clicks: 1, impressions: 171 },
        { query: "mount sinai tour", clicks: 1, impressions: 106 },
        { query: "sinai trekking", clicks: 1, impressions: 50 },
        { query: "cairo to saint catherine", clicks: 1, impressions: 26 },
        { query: "mount sinai hike from dahab", clicks: 1, impressions: 17 },
        { query: "st catherine mountain", clicks: 1, impressions: 16 },
      ],
      evidence: {
        src: "/evidence/sinai-compass-queries.webp",
        alt: "Search Console Queries tab for sinaicompass.com listing the top 10 queries by clicks, led by 'sinai compass' with 89 clicks and 160 impressions.",
        caption: "Queries tab from the same 28-day report, sorted by clicks (rows 1–10 of 535).",
        width: 1504,
        height: 605,
      },
    },
  },
  {
    slug: "euphoria",
    name: "Euphoria",
    domain: "euphoriaksa.com",
    url: "https://euphoriaksa.com/",
    category: "E-commerce · Saudi market",
    headline: "Euphoria’s Google Search performance",
    summary:
      "An Arabic-language e-commerce store for the Saudi market: 332 clicks at a 17.9% average CTR and an average position of 5.3.",
    context: "E-commerce website selling makeup boxes and cosmetics in Saudi Arabia.",
    source: "Google Search Console",
    reportingWindow: "Main report · 3-month filter",
    totalClicks: 332,
    metrics: { clicks: "332", impressions: "1.85K", ctr: "17.9%", position: "5.3" },
    seoTitle: "Euphoria E-commerce SEO Case Study | Nada Murad",
    seoDescription:
      "Euphoria (euphoriaksa.com) in Google Search Console: 332 clicks, 1.85K impressions, 17.9% average CTR and 5.3 average position over 3 months.",
    role:
      "I analyzed competitors and planned keywords for the store, then improved page content, titles, meta descriptions, and internal linking. I worked on backlink opportunities and addressed broken links, URL issues, and redirects. I reviewed indexing and search performance using Google Search Console.",
    cardContribution:
      "Built an SEO plan for the store covering competitor research, keyword mapping, content, metadata, internal linking, and indexing checks.",
    roleBullets: [
      "I analyzed competing stores and planned keywords for the Euphoria store.",
      "I mapped keywords to product and category pages and improved page content based on search intent.",
      "I optimized SEO titles, meta descriptions, headings, and internal linking.",
      "I worked on backlink opportunities for the store.",
      "I addressed broken links, URL issues, and redirects.",
      "I ran indexing checks and reviewed search performance in Google Search Console.",
    ],
    reportNotes: [
      "Over the 3-month main report, 17.9% of impressions turned into clicks, roughly one click for every six times the site appeared in results.",
      "The separate Search Console Insights view reports 162 clicks (up 47%) and 785 impressions (up 15%) against its own preceding period.",
      "In the Insights content list, the homepage leads with 146 clicks; a product page for a complete makeup box shows a 250% increase.",
      "Top queries are dominated by Arabic searches for the brand name combined with “makeup” (e.g. 38 clicks for “ايفوريا ميكب”).",
    ],
    comparison: {
      title: "Search Console Insights Comparison",
      note: "A separate Insights view compared with its preceding period. These figures are not the 3-month totals above.",
      items: [
        { label: "Clicks", value: "162", change: "+47%", direction: "up" },
        { label: "Impressions", value: "785", change: "+15%", direction: "up" },
      ],
      evidence: {
        src: "/evidence/euphoria-insights-pages.webp",
        alt: "Search Console Insights for euphoriaksa.com: 162 clicks up 47%, 785 impressions up 15%, and a Your content list led by the homepage with 146 clicks.",
        caption: "Separate Search Console Insights view: clicks, impressions and top pages (“Your content”).",
        width: 898,
        height: 625,
      },
    },
    supporting: {
      title: "Supporting Screenshots",
      items: [
        {
          src: "/evidence/euphoria-queries.webp",
          alt: "Search Console top queries for euphoriaksa.com, led by Arabic brand searches such as 'ايفوريا ميكب' with 38 clicks and 67 impressions.",
          caption: "Top queries by clicks (rows 1–10 of 61).",
          width: 1494,
          height: 599,
        },
      ],
    },
  },
  {
    slug: "al-musabeh-nuts",
    name: "Al Musabeh Nuts",
    domain: "musabehnuts.com",
    url: "https://musabehnuts.com/",
    category: "E-commerce · Nuts & roastery",
    headline: "Organic search visibility for Al Musabeh Nuts",
    summary:
      "An e-commerce store that earned 176 clicks from 11.8K impressions over three months, at an average position of 8.9.",
    context: "E-commerce website for nuts and roasted products.",
    source: "Google Search Console · Search type: Web",
    reportingWindow: "Main report · 3-month filter · Aug 13 – Oct 16, 2026",
    totalClicks: 176,
    metrics: { clicks: "176", impressions: "11.8K", ctr: "1.5%", position: "8.9" },
    seoTitle: "Al Musabeh Nuts SEO Case Study | Nada Murad",
    seoDescription:
      "Al Musabeh Nuts (musabehnuts.com) in Google Search Console: 176 clicks, 11.8K impressions, 1.5% CTR and 8.9 average position over 3 months.",
    role:
      "I built an SEO plan around competitor analysis, keyword mapping, and on-page improvements. I optimized content, metadata, and internal links and worked on backlink opportunities. I addressed broken links and problematic URLs, applied redirects where appropriate, and followed up on indexing and search performance.",
    cardContribution:
      "Planned keywords, optimized store content and metadata, improved internal linking, and resolved broken URLs and redirect issues.",
    roleBullets: [
      "I built an SEO plan based on competitor analysis and keyword mapping.",
      "I optimized store content, SEO titles, meta descriptions, and headings for on-page SEO.",
      "I improved internal linking and worked on backlink opportunities.",
      "I resolved broken links and problematic URLs, updated affected links, and applied redirects where appropriate.",
      "I followed up on indexing and search performance in Google Search Console and the relevant Google tools.",
    ],
    reportNotes: [
      "The 3-month chart runs from 13/08/2026 to 16/10/2026 and shows daily clicks (blue) and impressions (purple).",
      "Impressions spike sharply in late August, reaching their highest point around 29/08/2026, then settle at a lower level.",
      "From mid-September onward, daily clicks appear more frequently, with the highest visible daily click point in mid-October.",
    ],
    mainEvidence: {
      src: "/evidence/al-musabeh-nuts-performance.webp",
      alt: "Google Search Console performance report for musabehnuts.com, 3 months: 176 total clicks, 11.8k impressions, 1.5% average CTR, 8.9 average position, daily chart from 13/08/2026 to 16/10/2026.",
      caption:
        "Search Console performance report, Search type: Web, 3 months. Daily clicks and impressions from 13/08/2026 to 16/10/2026.",
      width: 1365,
      height: 445,
    },
  },
];

// Homepage and project navigation always follow total clicks, highest first.
export const projectsByClicks = [...projects].sort((a, b) => b.totalClicks - a.totalClicks);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const profile = {
  fullName: "Nada Murad Hamdi Fawzy",
  displayName: "Nada Murad",
  role: "SEO Specialist",
  focus: "On-Page SEO, Technical SEO, and Local SEO",
  email: "nadamurad61@gmail.com",
  linkedin: "https://www.linkedin.com/in/nada-murad-389044279",
  cv: "/Nada_Murad_SEO_Specialist_CV.pdf",
};

export type ClientResult = { client: string; domain: string; evidence: Evidence };

const PERIOD = "Last 3 months (29/06/2026 – 28/09/2026)";

/** Client screenshots shown under Experience → Selected Client Results. Not featured case studies. */
export const clientResults: ClientResult[] = [
  {
    client: "Goalera",
    domain: "goalera-sa.com",
    evidence: {
      src: "/evidence/goalera-performance.png",
      alt: "Google Search Console performance report for goalera-sa.com: 324 clicks, 13.4K impressions, 2.4% CTR, average position 22",
      caption: `Search Console performance · ${PERIOD}`,
      width: 1600,
      height: 613,
    },
  },
  {
    client: "Sheikh of Honey",
    domain: "sheikhofhoney",
    evidence: {
      src: "/evidence/sheikh-of-honey-performance.png",
      alt: "Google Search Console performance report for Sheikh of Honey: 492 clicks, 57.5K impressions, 0.9% CTR, average position 8.2",
      caption: `Search Console performance · ${PERIOD}`,
      width: 1600,
      height: 535,
    },
  },
  {
    client: "Meryaf",
    domain: "meryaf.com",
    evidence: {
      src: "/evidence/meryaf-performance.png",
      alt: "Google Search Console performance report for meryaf.com: 550 clicks, 31.9K impressions, 1.7% CTR, average position 7.7",
      caption: `Search Console performance · ${PERIOD}`,
      width: 1600,
      height: 548,
    },
  },
  {
    client: "Royal Sweet",
    domain: "royalsweetksa.com",
    evidence: {
      src: "/evidence/royal-sweet-queries.png",
      alt: "Google Search Console top queries for royalsweetksa.com over the last 3 months, led by the brand name in Arabic and English",
      caption: "Search Console top queries · Last 3 months (exact dates not shown in the report)",
      width: 1600,
      height: 712,
    },
  },
];
