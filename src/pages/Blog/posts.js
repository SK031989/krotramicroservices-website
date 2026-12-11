import planningImage from '../../assets/home/business-owner-online.webp';
import businessImage from '../../assets/home/women-loan-banner.webp';
import ruralImage from '../../assets/home/service-rural.webp';

export const posts = [
  {
    slug: 'plan-your-loan-repayments',
    category: 'Financial Literacy',
    title: 'How to plan your loan repayments',
    excerpt: 'Use a simple budget to understand what a repayment would mean for your household.',
    image: planningImage,
    sections: [
      {
        heading: 'Start with your regular expenses',
        text: 'Write down the income your household can usually count on, then list regular expenses such as rent, groceries, travel and school fees. Include any existing repayments. If your income changes from month to month, try the same exercise using a quieter month.',
      },
      {
        heading: 'Compare repayment amounts and total cost',
        text: 'Loan offers can use different repayment schedules. Put weekly and monthly amounts on the same time basis before comparing them. Then check the total repayment and ask which fees are included in the estimate.',
      },
      {
        heading: 'Keep the dates somewhere visible',
        text: 'Mark the due dates on a calendar. If a due date comes before the day you usually receive income, plan how that payment will be covered. Keep a copy of the schedule and contact details with your other loan documents.',
      },
    ],
    action: { label: 'Try the EMI calculator', to: '/emi-calculator' },
  },
  {
    slug: 'prepare-your-small-business-plan',
    category: 'Women Entrepreneurship',
    title: 'A simple plan for growing a small business',
    excerpt: 'Turn an idea for your shop, service or home business into a clear plan you can review.',
    image: businessImage,
    imagePosition: 'right center',
    sections: [
      {
        heading: 'Describe what you want to change',
        text: 'Choose one goal you can explain in a sentence, such as adding a sewing machine, taking on more orders or carrying a wider range of stock. Think about which customers would use the service and how you would reach them.',
      },
      {
        heading: 'List the costs before you decide',
        text: 'Separate one-time purchases from recurring costs. For example, a machine might have an upfront price and also need materials, electricity and maintenance. Use estimates or supplier quotes to give each item a realistic cost.',
      },
      {
        heading: 'Keep a short record of sales and orders',
        text: 'A notebook or spreadsheet is enough to start. Record what you sold, what you spent and whether customers paid at the time of purchase. Reviewing these notes regularly can help you see what is working and where costs are rising.',
      },
    ],
    action: { label: 'Explore Women Empowerment Loan', to: '/women-loan' },
  },
  {
    slug: 'budget-for-a-farming-season',
    category: 'Rural Growth',
    title: 'How to budget for a farming season',
    excerpt: 'Map the timing of farm expenses and expected income before the season starts.',
    image: ruralImage,
    sections: [
      {
        heading: 'Write out the season in order',
        text: 'List the main activities from field preparation and planting through harvest and sale. Add expected costs for inputs, labour, equipment and transport beside the activity that creates them.',
      },
      {
        heading: 'Consider when income is likely to arrive',
        text: 'Expenses often come before the harvest. Record the likely sale date and think through what happens if it moves later. A simple timeline can help you spot the weeks when you may have several costs and little income.',
      },
      {
        heading: 'Update the plan as costs change',
        text: 'Keep receipts and note any changes to supplier prices or transport costs. Comparing your notes with the original plan helps you prepare for the next season and discuss your needs with a lender or adviser.',
      },
    ],
    action: { label: 'Explore Agriculture Loan', to: '/agriculture-loan' },
  },
];
