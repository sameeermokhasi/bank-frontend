// Generate dates from Jan 1, 2025 to Aug 19, 2025
const generateDates = () => {
  const dates = [];
  const startDate = new Date('2025-01-01');
  const endDate = new Date('2025-08-19');
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    dates.push(new Date(d).toISOString().split('T')[0]);
  }
  return dates;
};

const allDates = generateDates();

// Helper function to get random date
const getRandomDate = () => {
  return allDates[Math.floor(Math.random() * allDates.length)];
};

// Helper function to get date X days ago
const getDateDaysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
};

// Transaction categories and descriptions
const categories = {
  salary: ['Salary - TechCorp Inc', 'Salary - Borcelle Bank', 'Salary - Digital Solutions Ltd', 'Salary - Innovation Corp'],
  income: ['Freelance Payment - WebDev Project', 'Consulting Fee - Data Analytics', 'Freelance - UI/UX Design', 'Contract Work - Mobile App'],
  bonus: ['Bonus Payment - Q4 Performance', 'Performance Bonus', 'Year-end Bonus', 'Sales Commission'],
  groceries: ['Walmart - Groceries', 'Whole Foods Market', 'Target - Household Items', 'Kroger - Groceries', 'Farmers Market', 'Liquor Store - Wine', 'Bakery - Fresh Bread', 'Butcher Shop - Meat'],
  food: ['Starbucks Coffee', 'Chipotle Mexican Grill', 'Restaurant - Olive Garden', 'Restaurant - Cheesecake Factory', 'Subway - Lunch', 'Restaurant - Red Lobster', 'Coffee Shop - Local Brew', 'Restaurant - Outback Steakhouse', 'Pizza Delivery - Domino\'s', 'Fast Food - McDonald\'s', 'Sandwich Shop - Subway', 'Restaurant - Chili\'s'],
  transportation: ['Uber Ride', 'Gas Station - Shell', 'Monthly Parking Pass', 'Lyft Ride', 'Gas Station - Exxon', 'Car Wash - Premium Service', 'Oil Change - Jiffy Lube', 'Tire Rotation - Discount Tire', 'Car Wash - Basic Service', 'Parking - Downtown Garage'],
  utilities: ['Electricity Bill - ConEd', 'Internet Bill - Verizon', 'Phone Bill - AT&T', 'Water Bill'],
  rent: ['Rent Payment'],
  entertainment: ['Netflix Subscription', 'Spotify Premium', 'Movie Theater - AMC', 'Movie Tickets - Regal', 'Bowling Alley', 'Concert Tickets - Taylor Swift', 'Sports Bar - Game Night'],
  shopping: ['Amazon - Electronics', 'Nike - Running Shoes', 'Best Buy - Headphones', 'Bookstore - Barnes & Noble', 'Clothing Store - H&M', 'Shoe Store - Foot Locker', 'Jewelry Store - Pandora', 'Electronics Store - Apple Store'],
  health: ['Gym Membership - Planet Fitness', 'CVS Pharmacy', 'Doctor Visit - Copay', 'Dental Cleaning'],
  insurance: ['Car Insurance - Progressive', 'Health Insurance Premium', 'Life Insurance Premium'],
  transfer: ['Transfer to Savings Account', 'Transfer to Investment Account', 'Transfer to Credit Card'],
  interest: ['Interest Earned - Savings', 'Interest Earned - Checking', 'Dividend Payment'],
  investment: ['Investment - Vanguard ETF', 'Stock Purchase - Apple', 'Mutual Fund Investment', 'Bond Purchase'],
  fees: ['ATM Withdrawal Fee', 'Monthly Maintenance Fee', 'Overdraft Fee', 'Foreign Transaction Fee'],
  travel: ['Flight - Delta Airlines', 'Hotel - Marriott', 'Rental Car - Enterprise', 'Flight - United Airlines', 'Hotel - Hilton', 'Rental Car - Hertz'],
  business: ['Business Lunch - Client Meeting', 'Office Supplies - Staples', 'Business Travel - Conference', 'Client Dinner'],
  personal: ['Hair Salon - Cut & Color', 'Spa Treatment', 'Personal Training Session'],
  pets: ['Pet Store - Dog Food', 'Veterinarian - Checkup', 'Pet Grooming', 'Pet Insurance'],
  home: ['Home Depot - Tools', 'IKEA - Furniture', 'Home Improvement Store', 'Furniture Store']
};

// Helper function to get random item from array
const getRandomItem = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

// Helper function to get random amount based on category
const getRandomAmount = (category) => {
  const ranges = {
    salary: [4000, 6000],
    income: [500, 2000],
    bonus: [1000, 3000],
    groceries: [20, 150],
    food: [15, 100],
    transportation: [20, 200],
    utilities: [50, 200],
    rent: [1000, 2000],
    entertainment: [10, 300],
    shopping: [30, 500],
    health: [20, 300],
    insurance: [50, 300],
    transfer: [100, 1000],
    interest: [5, 50],
    investment: [100, 1000],
    fees: [5, 50],
    travel: [200, 1000],
    business: [50, 300],
    personal: [50, 200],
    pets: [30, 150],
    home: [50, 500]
  };
  
  const [min, max] = ranges[category] || [10, 100];
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
};

// Generate 1000+ transactions
const generateTransactions = () => {
  const transactions = [];
  let id = 1;
  
  // Generate transactions for each date
  allDates.forEach(date => {
    // Generate 2-5 transactions per day
    const dailyTransactions = Math.floor(Math.random() * 4) + 2;
    
    for (let i = 0; i < dailyTransactions; i++) {
      const category = getRandomItem(Object.keys(categories));
      const description = getRandomItem(categories[category]);
      const amount = getRandomAmount(category);
      const type = ['salary', 'income', 'bonus', 'interest'].includes(category) ? 'credit' : 'debit';
      const account = getRandomItem(['main', 'savings', 'credit']);
      
      transactions.push({
        id: id++,
        type,
        amount,
        description,
        date,
        category,
        account
      });
    }
  });
  
  return transactions;
};

// 1000+ realistic banking transactions spanning Jan 1, 2025 to Aug 19, 2025
export const transactions = generateTransactions();

// Account information
export const accountInfo = {
  main: {
    accountNumber: '****1234',
    balance: 12547.83,
    type: 'checking'
  },
  savings: {
    accountNumber: '****5678',
    balance: 25430.50,
    type: 'savings'
  },
  credit: {
    accountNumber: '****9012',
    balance: -1250.75,
    limit: 10000,
    type: 'credit'
  }
};

// EMI Schedule
export const emiSchedule = [
  {
    id: 1,
    loanType: 'Home Loan',
    amount: 2500000,
    emi: 185000,
    dueDate: '2025-08-25',
    remaining: 8,
    status: 'active'
  },
  {
    id: 2,
    loanType: 'Car Loan',
    amount: 800000,
    emi: 65000,
    dueDate: '2025-08-20',
    remaining: 12,
    status: 'active'
  },
  {
    id: 3,
    loanType: 'Personal Loan',
    amount: 500000,
    emi: 45000,
    dueDate: '2025-08-30',
    remaining: 18,
    status: 'active'
  }
];

// Card Status
export const cardStatus = {
  debit: {
    status: 'Active',
    expiry: '12/26',
    lastUsed: '2025-08-18',
    dailyLimit: 50000
  },
  credit: {
    status: 'Active',
    expiry: '09/27',
    availableCredit: 8750,
    creditLimit: 10000,
    lastUsed: '2025-08-17'
  }
};

// Helper functions for AI assistant
export const getTransactionsByDate = (targetDate) => {
  return transactions.filter(t => t.date === targetDate);
};

export const getTransactionsDaysAgo = (days) => {
  const targetDate = getDateDaysAgo(days);
  return getTransactionsByDate(targetDate);
};

export const getTransactionsByCategory = (category) => {
  return transactions.filter(t => t.category === category);
};

export const getTransactionsByAmount = (minAmount, maxAmount) => {
  return transactions.filter(t => t.amount >= minAmount && t.amount <= maxAmount);
};
