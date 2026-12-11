export const ARTICLES = [
  {
    slug: 'how-to-calculate-percentages-easily',
    title: 'How to Calculate Percentages, Increases, and Ratios Easily',
    metaDescription:
      'Learn the three core percentage formulas—X% of Y, part-to-whole percentage, and percentage change—with clear worked examples.',
    category: 'Math & Numbers',
    readTime: '5 min read',
    publishedAt: '2026-11-15',
    relatedCalculatorSlug: 'percentage-calculator',
    intro:
      'Percentages appear everywhere: retail discounts, tax rates, salary raises, and analytics dashboards. Mastering three simple formulas lets you solve virtually any percentage problem in seconds.',
    sections: [
      {
        heading: '1. Finding X% of a Number',
        paragraphs: [
          'To find a percentage of any base amount, divide the percentage by 100 and multiply by the base number. Moving the decimal point two places to the left converts any percentage into its decimal equivalent.'
        ],
        formula: 'Result = (Percentage ÷ 100) × Base Value',
        bullets: [
          '15% of 200 = 0.15 × 200 = 30',
          '8.5% of 1,000 = 0.085 × 1,000 = 85',
          'Tip: To find 10% mentally, simply move the decimal one place to the left.'
        ]
      },
      {
        heading: '2. Finding What Percent One Number Is of Another',
        paragraphs: [
          'When comparing a part to a whole—such as 42 correct answers out of 50 questions—divide the part by the whole and multiply by 100.'
        ],
        formula: 'Percentage = (Part ÷ Whole) × 100',
        bullets: ['42 ÷ 50 = 0.84', '0.84 × 100 = 84%']
      },
      {
        heading: '3. Measuring Percentage Change Over Time',
        paragraphs: [
          'Percentage change measures how much a value grew or shrank relative to its starting point. Always divide by the initial value, never the final value.'
        ],
        formula: '% Change = ((Final − Initial) ÷ |Initial|) × 100'
      }
    ],
    faqs: [
      {
        question: 'Is a 20% increase followed by a 20% decrease back to the original number?',
        answer:
          'No. Increasing 100 by 20% gives 120. Decreasing 120 by 20% subtracts 24, leaving 96—a net 4% drop.'
      }
    ]
  },
  {
    slug: 'how-chronological-age-is-calculated',
    title: 'How Chronological Age Is Calculated Across Leap Years and Months',
    metaDescription:
      'Understand how exact age in years, months, and days is computed, including February 29 leap-year birthdays and varying month lengths.',
    category: 'Date & Time',
    readTime: '4 min read',
    publishedAt: '2026-11-16',
    relatedCalculatorSlug: 'age-calculator',
    intro:
      'Calculating someone’s age in years is straightforward, but finding the exact breakdown in years, months, and days requires careful handling of 28-, 30-, and 31-day months as well as leap years.',
    sections: [
      {
        heading: 'Borrowing Days From the Previous Month',
        paragraphs: [
          'When the current day of the month is smaller than the birth day, you cannot simply subtract them directly. Instead, you borrow one month and add the exact number of days in the preceding calendar month.'
        ],
        bullets: [
          'January, March, May, July, August, October, December: 31 days',
          'April, June, September, November: 30 days',
          'February: 28 days (29 days in leap years)'
        ]
      },
      {
        heading: 'Leap Year Birthdays (February 29)',
        paragraphs: [
          'A leap year occurs every 4 years, except years divisible by 100 unless also divisible by 400 (such as the year 2000). People born on February 29 typically celebrate on February 28 or March 1 in non-leap years.'
        ]
      }
    ],
    faqs: [
      {
        question: 'Why do total days matter for legal or medical forms?',
        answer:
          'Many pediatric, insurance, and pension milestones are defined in exact days or completed months rather than rounded years.'
      }
    ]
  },
  {
    slug: 'counting-days-and-business-days-between-dates',
    title: 'Counting Calendar Days vs. Business Days Between Dates',
    metaDescription:
      'Learn when to use inclusive vs. exclusive day counts and how to separate calendar days from Monday–Friday business days.',
    category: 'Date & Time',
    readTime: '4 min read',
    publishedAt: '2026-11-17',
    relatedCalculatorSlug: 'date-difference-calculator',
    intro:
      'Project managers, HR teams, and travelers often run into off-by-one confusion when counting days between dates. Knowing the difference between exclusive spans, inclusive counts, and business days prevents costly scheduling errors.',
    sections: [
      {
        heading: 'Inclusive vs. Exclusive Date Counting',
        paragraphs: [
          'An exclusive count measures the nights or intervals between two dates—Monday to Tuesday is 1 day. An inclusive count includes both the start and end dates—Monday through Tuesday is 2 working days.'
        ],
        bullets: [
          'Hotel stays and interest accrual: usually exclusive (count nights).',
          'Event duration, leave requests, and sprints: often inclusive (+1 day).'
        ]
      },
      {
        heading: 'Business Days vs. Calendar Days',
        paragraphs: [
          'Shipping estimates and contract deadlines frequently specify business days (Monday through Friday). A 10-business-day turnaround is always at least 14 calendar days once weekends are included.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'how-to-convert-time-to-decimal-hours',
    title: 'How to Add Time and Convert Hours & Minutes to Decimal Hours',
    metaDescription:
      'A practical guide to adding hours, minutes, and seconds without base-60 errors and converting timesheets into decimal hours.',
    category: 'Date & Time',
    readTime: '4 min read',
    publishedAt: '2026-11-18',
    relatedCalculatorSlug: 'time-calculator',
    intro:
      'Because time uses base-60 (60 seconds per minute, 60 minutes per hour) rather than base-10, entering 1.30 into a standard calculator for 1 hour 30 minutes leads to payroll mistakes.',
    sections: [
      {
        heading: 'Converting Minutes to Decimal Hours',
        paragraphs: [
          'Divide the number of minutes by 60. For example, 15 minutes is 0.25 hours, 30 minutes is 0.50 hours, and 45 minutes is 0.75 hours.'
        ],
        formula: 'Decimal Hours = Hours + (Minutes ÷ 60) + (Seconds ÷ 3600)'
      },
      {
        heading: 'Handling Overnight Shifts',
        paragraphs: [
          'When a shift starts at 22:00 (10:00 PM) and ends at 06:30 (6:30 AM), add 24 hours to the end time before subtracting: (24 + 6.5) − 22 = 8.5 hours.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'profit-margin-vs-markup-explained',
    title: 'Profit Margin vs. Markup: Formulas, Examples, and Pricing Mistakes',
    metaDescription:
      'Avoid underpricing your products by understanding the exact mathematical difference between profit margin and markup percentage.',
    category: 'Money & Business',
    readTime: '5 min read',
    publishedAt: '2026-11-19',
    relatedCalculatorSlug: 'profit-calculator',
    intro:
      'One of the fastest ways for a small business or e-commerce seller to lose money is confusing markup with profit margin. While both use gross profit in the numerator, they use different denominators.',
    sections: [
      {
        heading: 'The Core Difference',
        paragraphs: [
          'Profit margin divides gross profit by selling revenue. Markup divides gross profit by total cost. Because selling price is higher than cost (when profitable), margin is always lower than markup.'
        ],
        formula:
          'Profit Margin = (Profit ÷ Revenue) × 100\nMarkup = (Profit ÷ Cost) × 100',
        bullets: [
          'Cost $50, Sell $100 → Profit $50 → Margin = 50%, Markup = 100%',
          'Cost $80, Sell $100 → Profit $20 → Margin = 20%, Markup = 25%'
        ]
      },
      {
        heading: 'Don’t Forget Additional Costs',
        paragraphs: [
          'Payment processing fees, shipping, packaging, and marketplace commissions directly reduce gross profit. Always include them in additional costs for a realistic margin.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'hourly-to-annual-salary-conversion-guide',
    title: 'Hourly to Annual Salary Conversion Guide (US, UK, Canada & Australia)',
    metaDescription:
      'Convert hourly wages to annual salaries and compare bi-weekly vs. semi-monthly pay schedules accurately.',
    category: 'Money & Business',
    readTime: '5 min read',
    publishedAt: '2026-11-20',
    relatedCalculatorSlug: 'salary-calculator',
    intro:
      'Whether you are negotiating a job offer in New York, London, Toronto, or Sydney, converting between hourly rates and annual salaries helps you compare compensation packages accurately.',
    sections: [
      {
        heading: 'The 2,080-Hour Rule',
        paragraphs: [
          'A standard full-time schedule of 40 hours per week across 52 weeks equals 2,080 working hours per year. Multiply an hourly wage by 2,080 to estimate gross annual pay—or divide an annual salary by 2,080 to find the hourly equivalent.'
        ],
        formula: 'Annual Salary = Hourly Rate × Hours/Week × Weeks/Year'
      },
      {
        heading: 'Adjusting for Unpaid Time Off',
        paragraphs: [
          'Freelancers and hourly contractors typically do not get paid for holidays or vacation days. If you work 48 weeks per year instead of 52, use 48 in the Weeks per Year field for a realistic annual figure.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'how-stacked-discounts-and-sales-tax-work',
    title: 'How Stacked Discounts and Sales Tax / VAT Actually Work',
    metaDescription:
      'Learn why "20% off + extra 10% off" equals 28% off instead of 30%, and how sales tax or VAT is applied at checkout.',
    category: 'Money & Business',
    readTime: '4 min read',
    publishedAt: '2026-11-21',
    relatedCalculatorSlug: 'discount-calculator',
    intro:
      'Retail promotions often stack multiple discounts—such as "25% off storewide plus an extra 15% with code". Understanding sequential multiplication helps you verify checkout totals instantly.',
    sections: [
      {
        heading: 'Why Stacked Discounts Don’t Simply Add Up',
        paragraphs: [
          'The second discount is calculated on the already-reduced price, not the original sticker price. Because the base is smaller, the second discount saves fewer dollars than it would on the full price.'
        ],
        formula: 'Effective Discount % = (1 − (1 − d₁)(1 − d₂)) × 100'
      },
      {
        heading: 'Tax-Exclusive vs. Tax-Inclusive Pricing',
        paragraphs: [
          'In the United States and Canada, sales tax is added on top of the discounted price at the register. In the UK, Australia, and New Zealand, VAT or GST is normally built into the displayed price.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'tipping-etiquette-and-bill-splitting-guide',
    title: 'Tipping Etiquette & Bill Splitting Guide (US, UK, Canada & Australia)',
    metaDescription:
      'A quick reference for standard tipping percentages across English-speaking countries and fair ways to split group restaurant bills.',
    category: 'Money & Business',
    readTime: '4 min read',
    publishedAt: '2026-11-22',
    relatedCalculatorSlug: 'tip-calculator',
    intro:
      'Tipping customs vary widely across English-speaking countries. Knowing local norms ensures you tip appropriately without overpaying or under-tipping.',
    sections: [
      {
        heading: 'Regional Tipping Norms',
        paragraphs: [
          'Service expectations differ significantly depending on where you are dining:'
        ],
        bullets: [
          'United States & Canada: 15%–20% for standard table service; 20%+ for exceptional service.',
          'United Kingdom: 10%–12.5% when a discretionary service charge is not already on the bill.',
          'Australia & New Zealand: Tipping is optional; 10% is appreciated for standout service.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'mean-median-and-mode-when-to-use-each',
    title: 'Mean, Median, and Mode: Which Average Should You Use?',
    metaDescription:
      'Understand the strengths and weaknesses of arithmetic mean, median, and mode with real-world examples in finance and grades.',
    category: 'Math & Numbers',
    readTime: '5 min read',
    publishedAt: '2026-11-23',
    relatedCalculatorSlug: 'average-calculator',
    intro:
      'In everyday conversation, "average" usually means the arithmetic mean. In statistics, economics, and reporting, choosing between mean, median, and mode can completely change the story your data tells.',
    sections: [
      {
        heading: 'When Mean Works Best—and When It Fails',
        paragraphs: [
          'The mean works well for symmetric data like test scores or daily temperatures. However, a single extreme outlier—like one billionaire in a room of ten people—pulls the mean dramatically upward.'
        ]
      },
      {
        heading: 'Why Median Is Preferred for Salaries and Home Prices',
        paragraphs: [
          'The median is the exact middle value when numbers are sorted from lowest to highest. Because it ignores extreme tails, national statistics agencies report median household income and median home prices.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'understanding-ratios-and-proportions',
    title: 'Understanding Ratios, Proportions, and Aspect Ratios',
    metaDescription:
      'Learn how to simplify ratios using Greatest Common Divisor, scale recipes or mixes, and solve A:B = C:D proportions.',
    category: 'Math & Numbers',
    readTime: '4 min read',
    publishedAt: '2026-11-24',
    relatedCalculatorSlug: 'ratio-calculator',
    intro:
      'A ratio compares two quantities by division. From 16:9 video screens to baking ingredients and financial debt-to-equity ratios, simplifying and scaling ratios is a daily necessity.',
    sections: [
      {
        heading: 'Simplifying Ratios to Lowest Terms',
        paragraphs: [
          'Divide both parts of the ratio by their Greatest Common Divisor (GCD). For example, 1920:1080 divides cleanly by 120 to become 16:9.'
        ],
        formula: 'Simplified Ratio = (A ÷ GCD(A, B)) : (B ÷ GCD(A, B))'
      },
      {
        heading: 'Solving Proportions by Cross-Multiplication',
        paragraphs: [
          'When two ratios are equal (A:B = C:D), their cross-products are equal: A × D = B × C. If any three numbers are known, you can solve for the fourth immediately.'
        ]
      }
    ],
    faqs: []
  },
  // 4 Broader Educational Guides
  {
    slug: 'international-units-and-currency-conventions',
    title: 'International Units, Dates, and Currency Conventions Explained',
    metaDescription:
      'Navigate differences in date formats (MM/DD vs DD/MM), currencies (USD, GBP, CAD, AUD), and metric vs. imperial units across English-speaking regions.',
    category: 'Guides',
    readTime: '5 min read',
    publishedAt: '2026-11-25',
    relatedCalculatorSlug: 'date-difference-calculator',
    intro:
      'Working across the United States, United Kingdom, Canada, Australia, and New Zealand means encountering subtle differences in how dates, numbers, and currencies are written.',
    sections: [
      {
        heading: 'Date Formats Around the World',
        paragraphs: [
          'The US uses MM/DD/YYYY, while the UK, Australia, and New Zealand use DD/MM/YYYY. Canada officially supports ISO 8601 (YYYY-MM-DD), which is also the unambiguous standard used inside CalcVora date pickers.'
        ]
      },
      {
        heading: 'Currency Symbols vs. Currency Codes',
        paragraphs: [
          'Because USD, CAD, and AUD all use the "$" symbol, specifying the 3-letter ISO code (USD, GBP, CAD, AUD) avoids confusion on international invoices and financial reports.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'avoiding-rounding-errors-in-everyday-math',
    title: 'How to Avoid Rounding Errors in Financial and Everyday Calculations',
    metaDescription:
      'Learn why rounding intermediate steps causes drift in totals and how to keep full precision until the final output.',
    category: 'Guides',
    readTime: '4 min read',
    publishedAt: '2026-11-26',
    relatedCalculatorSlug: 'profit-calculator',
    intro:
      'Rounding too early in a multi-step calculation—such as rounding unit costs or tax percentages before multiplying by quantity—can create noticeable discrepancies on invoices and spreadsheets.',
    sections: [
      {
        heading: 'Keep Full Precision Until the Final Step',
        paragraphs: [
          'Always carry full floating-point precision through intermediate steps and round only when displaying final currency values to two decimal places.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'freelancer-pricing-and-time-math-essentials',
    title: 'Freelancer Pricing & Time Math Essentials',
    metaDescription:
      'Combine hourly-to-annual salary conversions, profit margins, and decimal-hour timesheets to price freelance work profitably.',
    category: 'Guides',
    readTime: '5 min read',
    publishedAt: '2026-11-27',
    relatedCalculatorSlug: 'salary-calculator',
    intro:
      'Transitioning from a salaried role to freelance or consulting work requires translating your target annual income into an hourly rate that accounts for non-billable hours and business expenses.',
    sections: [
      {
        heading: 'Account for Billable Utilization',
        paragraphs: [
          'Full-time employees have 2,080 paid hours per year, but freelancers spend time on marketing, admin, and invoicing. Divide your target annual revenue by your realistic billable hours (often 1,200 to 1,500 hours) rather than 2,080.'
        ]
      }
    ],
    faqs: []
  },
  {
    slug: 'everyday-mental-math-shortcuts',
    title: '5 Everyday Mental Math Shortcuts You Can Check Instantly',
    metaDescription:
      'Quick mental shortcuts for 10% and 15% tips, 25% discounts, and rough hourly-to-annual salary estimates.',
    category: 'Guides',
    readTime: '4 min read',
    publishedAt: '2026-11-28',
    relatedCalculatorSlug: 'tip-calculator',
    intro:
      'Even when you have an online calculator handy, knowing a few mental math benchmarks helps you spot typos and sanity-check results immediately.',
    sections: [
      {
        heading: 'Quick Benchmarks',
        paragraphs: ['Use these fast rules of thumb to double-check any calculation:'],
        bullets: [
          '15% Tip: Find 10% (move decimal left), add half of that 10% value.',
          'Hourly to Annual: Double the hourly rate and multiply by 1,000 ($30/hr ≈ $60,000/yr).',
          'Rule of 72: Divide 72 by an annual growth rate to estimate doubling time.'
        ]
      }
    ],
    faqs: []
  }
];

export function getArticleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}
