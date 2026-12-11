export const CALCULATOR_CATEGORIES = [
  {
    id: 'math-numbers',
    name: 'Math & Numbers',
    description: 'Percentage, average, and ratio tools for everyday math, school, and analytics.'
  },
  {
    id: 'date-time',
    name: 'Date & Time',
    description: 'Age, date difference, and time duration calculators for scheduling and planning.'
  },
  {
    id: 'money-business',
    name: 'Money & Business',
    description: 'Profit, salary, discount, and tip calculators supporting USD, GBP, CAD, and AUD.'
  }
];

export const CALCULATORS = [
  {
    id: 'percentage',
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    shortName: 'Percentage',
    category: 'math-numbers',
    categoryLabel: 'Math & Numbers',
    icon: 'Percent',
    popular: true,
    featured: true,
    recent: false,
    shortDescription:
      'Calculate a percentage of a number, percentage increase or decrease, percentage change, and percentage difference with step-by-step formulas.',
    seoTitle: 'Percentage Calculator — Calculate Percent, Change & Difference',
    seoDescription:
      'Free online percentage calculator to find X% of Y, percentage increase or decrease, percentage change, and percentage difference with step-by-step solutions and PDF export.',
    keywords: [
      'percentage calculator',
      'percent calculator',
      'percentage of a number calculator',
      'percentage increase calculator',
      'percentage decrease calculator',
      'percentage change calculator',
      'percentage difference calculator'
    ],
    relatedSlugs: ['discount-calculator', 'profit-calculator', 'ratio-calculator']
  },
  {
    id: 'age',
    slug: 'age-calculator',
    name: 'Age Calculator',
    shortName: 'Age',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    icon: 'CalendarHeart',
    popular: true,
    featured: false,
    recent: false,
    shortDescription:
      'Calculate your exact age from date of birth in years, months, days, weeks, and hours, or measure age between any two dates.',
    seoTitle: 'Age Calculator — Exact Age in Years, Months & Days Online',
    seoDescription:
      'Free age calculator by date of birth. Find how old you are in years, months, weeks, and days, or calculate exact age between two dates with leap-year accuracy.',
    keywords: [
      'age calculator',
      'how old am I calculator',
      'age calculator by date of birth',
      'exact age calculator',
      'age in years months and days calculator',
      'age in days calculator',
      'age in months calculator'
    ],
    relatedSlugs: ['date-difference-calculator', 'time-calculator', 'percentage-calculator']
  },
  {
    id: 'date-difference',
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    shortName: 'Date Difference',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    icon: 'CalendarRange',
    popular: false,
    featured: true,
    recent: false,
    shortDescription:
      'Count exact days, weeks, months, years, and Monday–Friday working days between two dates or until a target date.',
    seoTitle: 'Date Difference Calculator — Days & Working Days Between Dates',
    seoDescription:
      'Free date difference calculator to count days, weeks, months, years, and working days between two dates, or find how many days until a future date.',
    keywords: [
      'date difference calculator',
      'days between dates calculator',
      'date duration calculator',
      'weeks between two dates calculator',
      'working days between two dates calculator',
      'how many days until a date calculator'
    ],
    relatedSlugs: ['age-calculator', 'time-calculator', 'salary-calculator']
  },
  {
    id: 'time',
    slug: 'time-calculator',
    name: 'Time Calculator',
    shortName: 'Time',
    category: 'date-time',
    categoryLabel: 'Date & Time',
    icon: 'Clock',
    popular: false,
    featured: false,
    recent: true,
    shortDescription:
      'Add or subtract hours, minutes, and seconds, calculate elapsed time between two clock times, and convert minutes to decimal hours.',
    seoTitle: 'Time Calculator — Add, Subtract & Calculate Elapsed Time',
    seoDescription:
      'Free online time calculator to add or subtract hours and minutes, find hours between two times, calculate elapsed time, and convert minutes to hours.',
    keywords: [
      'time calculator',
      'add time calculator',
      'subtract time calculator',
      'hours and minutes calculator',
      'hours between two times calculator',
      'minutes to hours calculator'
    ],
    relatedSlugs: ['date-difference-calculator', 'salary-calculator', 'age-calculator']
  },
  {
    id: 'profit',
    slug: 'profit-calculator',
    name: 'Profit Calculator',
    shortName: 'Profit',
    category: 'money-business',
    categoryLabel: 'Money & Business',
    icon: 'TrendingUp',
    popular: true,
    featured: true,
    recent: false,
    shortDescription:
      'Calculate gross profit, net profit, profit per unit, profit margin percentage, and markup from cost price and selling price.',
    seoTitle: 'Profit Calculator — Gross Profit, Net Profit & Margin Online',
    seoDescription:
      'Free business profit calculator for gross profit, net profit, profit percentage, markup, and profit per unit from cost and selling price in USD, GBP, CAD, and AUD.',
    keywords: [
      'profit calculator',
      'gross profit calculator',
      'net profit calculator',
      'profit percentage calculator',
      'selling price calculator',
      'profit per unit calculator'
    ],
    relatedSlugs: ['discount-calculator', 'percentage-calculator', 'salary-calculator']
  },
  {
    id: 'salary',
    slug: 'salary-calculator',
    name: 'Salary Calculator',
    shortName: 'Salary',
    category: 'money-business',
    categoryLabel: 'Money & Business',
    icon: 'Briefcase',
    popular: true,
    featured: false,
    recent: false,
    shortDescription:
      'Convert hourly, daily, weekly, bi-weekly, monthly, and annual gross salary, with optional user-entered deduction estimates.',
    seoTitle: 'Salary Calculator — Hourly, Monthly & Annual Pay Converter',
    seoDescription:
      'Free online salary calculator to convert hourly, weekly, monthly, and annual gross pay in USD, GBP, CAD, or AUD, with optional custom deduction estimates.',
    keywords: [
      'salary calculator',
      'annual salary to hourly calculator',
      'hourly to annual salary calculator',
      'monthly salary calculator',
      'weekly salary to annual calculator',
      'gross salary calculator'
    ],
    relatedSlugs: ['time-calculator', 'profit-calculator', 'percentage-calculator']
  },
  {
    id: 'discount',
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    shortName: 'Discount',
    category: 'money-business',
    categoryLabel: 'Money & Business',
    icon: 'Tag',
    popular: true,
    featured: false,
    recent: false,
    shortDescription:
      'Calculate sale price, double discounts, total savings, sales tax, or reverse-calculate the original price before discount.',
    seoTitle: 'Discount Calculator — Sale Price, Double Discount & Original Price',
    seoDescription:
      'Free percentage discount calculator to find sale price, double discount savings, price after discount, or original price before discount in USD, GBP, CAD, and AUD.',
    keywords: [
      'discount calculator',
      'percentage discount calculator',
      'sale price calculator',
      'double discount calculator',
      'original price before discount calculator',
      '20 percent off calculator'
    ],
    relatedSlugs: ['percentage-calculator', 'profit-calculator', 'tip-calculator']
  },
  {
    id: 'tip',
    slug: 'tip-calculator',
    name: 'Tip Calculator',
    shortName: 'Tip',
    category: 'money-business',
    categoryLabel: 'Money & Business',
    icon: 'Receipt',
    popular: false,
    featured: false,
    recent: true,
    shortDescription:
      'Calculate restaurant tips (15%, 18%, 20%, or custom), optional sales tax, total bill, and exact per-person split.',
    seoTitle: 'Tip Calculator — Restaurant Tip, Tax & Bill Split Online',
    seoDescription:
      'Free restaurant tip calculator with optional tax and bill splitting. Instantly compute 15%, 18%, or 20% tips and tip per person in USD, GBP, CAD, and AUD.',
    keywords: [
      'tip calculator',
      'restaurant tip calculator',
      'tip calculator with tax',
      'split tip calculator',
      'tip per person calculator',
      'tip and bill split calculator'
    ],
    relatedSlugs: ['discount-calculator', 'percentage-calculator', 'average-calculator']
  },
  {
    id: 'average',
    slug: 'average-calculator',
    name: 'Average Calculator',
    shortName: 'Average',
    category: 'math-numbers',
    categoryLabel: 'Math & Numbers',
    icon: 'BarChart3',
    popular: false,
    featured: true,
    recent: false,
    shortDescription:
      'Calculate arithmetic mean, weighted average, median, mode, range, and step-by-step solutions for numbers, grades, or percentages.',
    seoTitle: 'Average Calculator — Mean, Weighted Average & Steps Online',
    seoDescription:
      'Free average calculator with steps. Compute arithmetic mean, weighted average, median, mode, range, and average grades or percentages from any list of numbers.',
    keywords: [
      'average calculator',
      'mean calculator',
      'weighted average calculator',
      'arithmetic mean calculator',
      'average grade calculator',
      'average calculator with steps'
    ],
    relatedSlugs: ['percentage-calculator', 'ratio-calculator', 'tip-calculator']
  },
  {
    id: 'ratio',
    slug: 'ratio-calculator',
    name: 'Ratio Calculator',
    shortName: 'Ratio',
    category: 'math-numbers',
    categoryLabel: 'Math & Numbers',
    icon: 'Scale',
    popular: false,
    featured: false,
    recent: true,
    shortDescription:
      'Simplify 2- or 3-number ratios, convert ratios to fractions and percentages, scale equivalent ratios, solve proportions, or divide a quantity.',
    seoTitle: 'Ratio Calculator — Simplify, Solve Proportions & Divide Ratios',
    seoDescription:
      'Free online ratio calculator and simplifier. Simplify 2- or 3-number ratios, convert ratios to fractions and percentages, solve proportions, and divide quantities.',
    keywords: [
      'ratio calculator',
      'ratio simplifier',
      'equivalent ratio calculator',
      'ratio to fraction calculator',
      'ratio to percentage calculator',
      'divide a quantity in a ratio calculator',
      'proportion calculator'
    ],
    relatedSlugs: ['percentage-calculator', 'average-calculator', 'profit-calculator']
  }
];

export function getCalculatorBySlug(slug) {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function getRelatedCalculators(slug) {
  const calc = getCalculatorBySlug(slug);
  if (!calc) return [];
  return calc.relatedSlugs.map((s) => getCalculatorBySlug(s)).filter(Boolean);
}
