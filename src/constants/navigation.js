/**
 * Navigation and service route definitions for Prosync Global
 */
export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Who We Serve", to: "/who-we-serve" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact" },
];

export const SERVICE_VERTICALS = [
  {
    slug: "equity-research",
    title: "Equity Research & Investment Analysis",
    shortTitle: "Equity Research",
    to: "/services/equity-research",
    summary:
      "Listed-company research, fundamental and financial statement analysis, earnings analysis, sector/thematic research, financial modelling and equity valuation.",
  },
  {
    slug: "investment-committee-reports",
    title: "Investment Committee Reports & Deal Memos",
    shortTitle: "IC Reports & Deal Memos",
    to: "/services/investment-committee-reports",
    summary:
      "Investment notes, deal evaluation, investment thesis, risk-return assessment, valuation analysis and sensitivity assessment.",
  },
  {
    slug: "financial-commercial-due-diligence",
    title: "Financial & Commercial Due Diligence",
    shortTitle: "Due Diligence",
    to: "/services/financial-commercial-due-diligence",
    summary:
      "Financial, business and commercial due diligence; listed and unlisted company research; management/promoter research; transaction evaluation support.",
  },
  {
    slug: "private-markets-research",
    title: "Private Markets Research",
    shortTitle: "Private Markets",
    to: "/services/private-markets-research",
    summary:
      "PE/VC deal research, unlisted-company analysis, startup and growth-business evaluation, and private-market opportunity assessment.",
  },
  {
    slug: "financial-modelling-valuation",
    title: "Financial Modelling & Valuation",
    shortTitle: "Modelling & Valuation",
    to: "/services/financial-modelling-valuation",
    summary:
      "DCF, comparable-company and precedent-transaction analysis, integrated financial models, forecasting, scenarios and sensitivity analysis.",
  },
  {
    slug: "portfolio-monitoring-reporting",
    title: "Portfolio Monitoring & Investor Reporting",
    shortTitle: "Portfolio Monitoring",
    to: "/services/portfolio-monitoring-reporting",
    summary:
      "Portfolio performance tracking, periodic investment updates, valuation support, risk exposure monitoring and investor reporting.",
  },
];

export const CLIENT_SEGMENTS = [
  "Family Offices",
  "Alternative Investment Funds (AIFs)",
  "Private Equity & Venture Capital",
  "Asset Managers & Fund Houses",
  "Hedge Funds",
  "Fund Managers & Investment Advisors",
];
