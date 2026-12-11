export const KEYWORD_MAP = {
  'percentage-calculator': {
    url: '/percentage-calculator',
    primaryKeyword: 'percentage calculator',
    secondaryKeywords: [
      'percent calculator',
      'calculate percentage',
      'percentage of a number calculator',
      'what is X percent of Y calculator',
      'percentage increase calculator',
      'percentage decrease calculator',
      'percentage change calculator',
      'percentage difference calculator',
      'how to calculate percentage of a number'
    ]
  },
  'age-calculator': {
    url: '/age-calculator',
    primaryKeyword: 'age calculator',
    secondaryKeywords: [
      'calculate age',
      'how old am I calculator',
      'age calculator by date of birth',
      'exact age calculator',
      'age in years months and days calculator',
      'calculate age from birthday',
      'age calculator between two dates',
      'age in days calculator',
      'age in months calculator'
    ]
  },
  'date-difference-calculator': {
    url: '/date-difference-calculator',
    primaryKeyword: 'date difference calculator',
    secondaryKeywords: [
      'days between dates calculator',
      'how many days between two dates',
      'date duration calculator',
      'calculate days between dates',
      'weeks between two dates calculator',
      'months between two dates calculator',
      'years between two dates calculator',
      'working days between two dates calculator',
      'how many days until a date calculator'
    ]
  },
  'time-calculator': {
    url: '/time-calculator',
    primaryKeyword: 'time calculator',
    secondaryKeywords: [
      'add time calculator',
      'subtract time calculator',
      'hours and minutes calculator',
      'hours between two times calculator',
      'calculate elapsed time',
      'time duration calculator',
      'add hours and minutes calculator',
      'subtract hours and minutes calculator',
      'minutes to hours calculator'
    ]
  },
  'profit-calculator': {
    url: '/profit-calculator',
    primaryKeyword: 'profit calculator',
    secondaryKeywords: [
      'calculate profit',
      'profit percentage calculator',
      'gross profit calculator',
      'net profit calculator',
      'selling price calculator',
      'cost price and selling price calculator',
      'profit per unit calculator',
      'business profit calculator',
      'how to calculate profit'
    ]
  },
  'salary-calculator': {
    url: '/salary-calculator',
    primaryKeyword: 'salary calculator',
    secondaryKeywords: [
      'take home pay calculator',
      'salary after tax calculator',
      'annual salary to hourly calculator',
      'hourly to annual salary calculator',
      'monthly salary calculator',
      'weekly salary to annual calculator',
      'salary per hour calculator',
      'gross salary calculator',
      'net salary calculator'
    ]
  },
  'discount-calculator': {
    url: '/discount-calculator',
    primaryKeyword: 'discount calculator',
    secondaryKeywords: [
      'percentage discount calculator',
      'sale price calculator',
      'price after discount calculator',
      'discount percentage calculator',
      'original price before discount calculator',
      'calculate discount amount',
      '20 percent off calculator',
      'double discount calculator',
      'how much will I save with a discount'
    ]
  },
  'tip-calculator': {
    url: '/tip-calculator',
    primaryKeyword: 'tip calculator',
    secondaryKeywords: [
      'restaurant tip calculator',
      'tip calculator with tax',
      'split tip calculator',
      'tip per person calculator',
      '15 percent tip calculator',
      '18 percent tip calculator',
      '20 percent tip calculator',
      'tip and bill split calculator',
      'how much should I tip calculator'
    ]
  },
  'average-calculator': {
    url: '/average-calculator',
    primaryKeyword: 'average calculator',
    secondaryKeywords: [
      'mean calculator',
      'calculate average',
      'average of numbers calculator',
      'weighted average calculator',
      'arithmetic mean calculator',
      'average percentage calculator',
      'average grade calculator',
      'average calculator with steps',
      'how to calculate average'
    ]
  },
  'ratio-calculator': {
    url: '/ratio-calculator',
    primaryKeyword: 'ratio calculator',
    secondaryKeywords: [
      'ratio simplifier',
      'simplify ratios calculator',
      'equivalent ratio calculator',
      'ratio to fraction calculator',
      'ratio to percentage calculator',
      'divide a quantity in a ratio calculator',
      'proportion calculator',
      'ratio calculator with three numbers',
      'how to solve ratios'
    ]
  }
};

export const ALL_MAPPED_KEYWORDS = Object.values(KEYWORD_MAP).flatMap((entry) => [
  entry.primaryKeyword,
  ...entry.secondaryKeywords
]);
