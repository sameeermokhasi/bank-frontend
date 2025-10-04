import { transactions, accountInfo, emiSchedule, cardStatus, getTransactionsDaysAgo, getTransactionsByDate } from '../../data/transactions';

// Chatbot configuration and training data
export const chatbotConfig = {
  botName: "Borcelle Assistant",
  botAvatar: "🤖",
  userAvatar: "👤",
  initialMessage: "Hello! I'm your Borcelle Bank assistant. Ask me about balance, transactions (by date too), EMI schedule, card status, or type 'support' to raise a ticket.",
  
  // Training data for different types of queries
  trainingData: {
    // Balance queries
    balance: {
      patterns: [
        "balance", "account balance", "how much money", "current balance", "check balance",
        "what's my balance", "show balance", "account amount", "available balance"
      ],
      responses: [
        `Your current checking account balance is ₹${accountInfo.main.balance.toLocaleString()}.`,
        `Your savings account balance is ₹${accountInfo.savings.balance.toLocaleString()}.`,
        `Checking: ₹${accountInfo.main.balance.toLocaleString()}, Savings: ₹${accountInfo.savings.balance.toLocaleString()}`
      ]
    },

    // Transaction queries
    transactions: {
      patterns: [
        "transactions", "recent transactions", "last transactions", "transaction history",
        "show transactions", "my transactions", "payment history", "spending history",
        "show transaction", "display transactions", "display transaction", "list transactions"
      ],
      responses: [
        "I can show you your recent transactions. Here are your last 10 transactions:",
        "Here's your transaction history for the past month:",
        "Your recent transactions are displayed below:"
      ]
    },

    // Date-based transaction queries
    dateTransactions: {
      patterns: [
        "transactions made", "transaction made", "transactions on", "transaction on", "transactions from", "transaction from", "transactions for", "transaction for",
        "show me transactions", "what transactions", "transactions yesterday", "transactions today",
        "transactions last week", "transactions this month", "transactions 2 days ago", "transactions 3 days ago",
        "transactions 1 week ago", "transactions 5 days ago", "transactions 10 days ago", "display transaction", "display transactions", "show transactions on", "list transactions"
      ],
      responses: [
        "Here are the transactions for the requested date:",
        "I found these transactions for you:",
        "Here's what I found for that date:"
      ]
    },

    // EMI queries
    emi: {
      patterns: [
        "emi", "loan", "emi schedule", "loan payment", "monthly payment",
        "home loan", "car loan", "personal loan", "loan due", "payment schedule"
      ],
      responses: [
        "Here's your EMI schedule:",
        "Your loan payment details are:",
        "Current EMI schedule for your loans:"
      ]
    },

    // Card status queries
    card: {
      patterns: [
        "card status", "credit card", "debit card", "card blocked", "card active",
        "card expiry", "card limit", "available credit", "card details"
      ],
      responses: [
        "Your card status information:",
        "Here are your card details:",
        "Current card status:"
      ]
    },

    // Block card queries
    blockCard: {
      patterns: [
        "block card", "freeze card", "stop card", "disable card", "card lost",
        "stolen card", "report card", "suspend card"
      ],
      responses: [
        "I can help you block your card. Please confirm which card you want to block (debit/credit).",
        "To block your card, please specify which card and the reason.",
        "I'll help you block your card. Which card would you like to block?"
      ]
    },

    // Raise ticket queries
    raiseTicket: {
      patterns: [
        "raise ticket", "support ticket", "help ticket", "issue ticket", "complaint",
        "report issue", "customer service", "support request", "file complaint"
      ],
      responses: [
        "I can help you raise a support ticket. Please describe your issue.",
        "To raise a ticket, please provide details about your concern.",
        "I'll help you create a support ticket. What's the issue you're facing?"
      ]
    },

    // Greeting queries
    greeting: {
      patterns: [
        "hello", "hi", "hey", "good morning", "good afternoon", "good evening",
        "how are you", "what's up", "greetings"
      ],
      responses: [
        "Hello! How can I assist you with your banking needs today?",
        "Hi there! I'm here to help with your Borcelle Bank account.",
        "Greetings! What would you like to know about your account?"
      ]
    },

    // Help queries
    help: {
      patterns: [
        "help", "what can you do", "features", "capabilities", "assist",
        "support", "guide", "instructions"
      ],
      responses: [
        "I can help you with:\n• Check account balance\n• View recent transactions\n• EMI schedule information\n• Card status and management\n• Block/unblock cards\n• Raise support tickets\n• General banking queries",
        "Here's what I can do for you:\n• Account balance inquiries\n• Transaction history\n• Loan and EMI details\n• Card management\n• Customer support\n• Banking assistance"
      ]
    }
  },

  // Function to get appropriate response based on user input
  getResponse: (userInput) => {
    const input = userInput.toLowerCase();
    const mentionsTransactions = /\btransaction(s)?\b/.test(input);
    const mentionsDatePhrase = /(\d+\s*(day|days|week|weeks|month|months)\s*ago|yesterday|today|last\s*\d+\s*days|on\s+\d{4}-\d{2}-\d{2}|on\s+\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b\s*\d{1,2}|\d{1,2}\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*\d{2,4}?)/.test(input);

    const normalizeToISODate = (y, m, d) => {
      const pad = (n) => n.toString().padStart(2, '0');
      return `${y}-${pad(m)}-${pad(d)}`;
    };

    const tryParseSpecificDate = (text) => {
      // YYYY-MM-DD
      const isoMatch = text.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
      if (isoMatch) return isoMatch[0];
      // DD/MM/YYYY or DD-MM-YYYY
      const dmy = text.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/);
      if (dmy) {
        const day = parseInt(dmy[1], 10);
        const month = parseInt(dmy[2], 10);
        const year = parseInt(dmy[3].length === 2 ? `20${dmy[3]}` : dmy[3], 10);
        return normalizeToISODate(year, month, day);
      }
      // e.g., 15 Aug 2025 or Aug 15 2025 or 15 Aug
      const months = {
        jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
        jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
      };
      const wordDate = text.match(/\b(\d{1,2})\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*(\d{2,4})?\b/);
      if (wordDate) {
        const day = parseInt(wordDate[1], 10);
        const month = months[wordDate[2]];
        const year = wordDate[3] ? parseInt(wordDate[3].length === 2 ? `20${wordDate[3]}` : wordDate[3], 10) : new Date().getFullYear();
        return normalizeToISODate(year, month, day);
      }
      const wordDate2 = text.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s*(\d{1,2})\b/);
      if (wordDate2) {
        const month = months[wordDate2[1]];
        const day = parseInt(wordDate2[2], 10);
        const year = new Date().getFullYear();
        return normalizeToISODate(year, month, day);
      }
      return null;
    };
    
    // Check for balance queries
    if (chatbotConfig.trainingData.balance.patterns.some(pattern => input.includes(pattern))) {
      return {
        type: 'balance',
        message: chatbotConfig.trainingData.balance.responses[Math.floor(Math.random() * chatbotConfig.trainingData.balance.responses.length)],
        data: accountInfo
      };
    }

    // Check for date-based transaction queries
    if (chatbotConfig.trainingData.dateTransactions.patterns.some(pattern => input.includes(pattern)) || (mentionsTransactions && mentionsDatePhrase)) {
      let targetTransactions = [];
      let message = chatbotConfig.trainingData.dateTransactions.responses[Math.floor(Math.random() * chatbotConfig.trainingData.dateTransactions.responses.length)];
      
      // Extract days from input
      const daysMatch = input.match(/(\d+)\s*days?\s*ago/);
      const lastDaysMatch = input.match(/last\s*(\d+)\s*days/);
      if (daysMatch) {
        const days = parseInt(daysMatch[1]);
        targetTransactions = getTransactionsDaysAgo(days);
        message = `Here are the transactions from ${days} days ago:`;
      } else if (lastDaysMatch) {
        const n = parseInt(lastDaysMatch[1]);
        const combined = [];
        for (let i = 0; i < n; i++) {
          combined.push(...getTransactionsDaysAgo(i));
        }
        targetTransactions = combined;
        message = `Here are the transactions from the last ${n} days:`;
      } else if (input.includes('yesterday')) {
        targetTransactions = getTransactionsDaysAgo(1);
        message = "Here are the transactions from yesterday:";
      } else if (input.includes('today')) {
        const today = new Date().toISOString().split('T')[0];
        targetTransactions = getTransactionsByDate(today);
        message = "Here are the transactions from today:";
      } else if (input.includes('day before yesterday')) {
        targetTransactions = getTransactionsDaysAgo(2);
        message = 'Here are the transactions from the day before yesterday:';
      } else if (input.includes('2 days ago')) {
        targetTransactions = getTransactionsDaysAgo(2);
        message = "Here are the transactions from 2 days ago:";
      } else if (input.includes('3 days ago')) {
        targetTransactions = getTransactionsDaysAgo(3);
        message = "Here are the transactions from 3 days ago:";
      } else if (input.includes('5 days ago')) {
        targetTransactions = getTransactionsDaysAgo(5);
        message = "Here are the transactions from 5 days ago:";
      } else if (input.includes('10 days ago')) {
        targetTransactions = getTransactionsDaysAgo(10);
        message = "Here are the transactions from 10 days ago:";
      } else if (input.includes('1 week ago') || input.includes('week ago')) {
        targetTransactions = getTransactionsDaysAgo(7);
        message = "Here are the transactions from 1 week ago:";
      } else if (/(on\s+)?\d{4}-\d{2}-\d{2}|(on\s+)?\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/.test(input)) {
        const parsed = tryParseSpecificDate(input);
        if (parsed) {
          targetTransactions = getTransactionsByDate(parsed);
          message = `Here are the transactions from ${parsed}:`;
        }
      } else {
        // Default to recent transactions
        targetTransactions = transactions.slice(0, 10);
        message = "Here are your recent transactions:";
      }
      
      return {
        type: 'transactions',
        message: message,
        data: targetTransactions
      };
    }

    // Check for general transaction queries
    if (chatbotConfig.trainingData.transactions.patterns.some(pattern => input.includes(pattern))) {
      return {
        type: 'transactions',
        message: chatbotConfig.trainingData.transactions.responses[Math.floor(Math.random() * chatbotConfig.trainingData.transactions.responses.length)],
        data: transactions.slice(0, 10) // Return last 10 transactions
      };
    }

    // Check for EMI queries
    if (chatbotConfig.trainingData.emi.patterns.some(pattern => input.includes(pattern))) {
      return {
        type: 'emi',
        message: chatbotConfig.trainingData.emi.responses[Math.floor(Math.random() * chatbotConfig.trainingData.emi.responses.length)],
        data: emiSchedule
      };
    }

    // Check for card status queries
    if (chatbotConfig.trainingData.card.patterns.some(pattern => input.includes(pattern))) {
      return {
        type: 'card',
        message: chatbotConfig.trainingData.card.responses[Math.floor(Math.random() * chatbotConfig.trainingData.card.responses.length)],
        data: cardStatus
      };
    }

    // Check for block card queries
    if (chatbotConfig.trainingData.blockCard.patterns.some(pattern => input.includes(pattern))) {
      return {
        type: 'blockCard',
        message: chatbotConfig.trainingData.blockCard.responses[Math.floor(Math.random() * chatbotConfig.trainingData.blockCard.responses.length)],
        data: null
      };
    }

    // Check for raise ticket queries or support intent
    if (chatbotConfig.trainingData.raiseTicket.patterns.some(pattern => input.includes(pattern)) || /\b(support|help center|customer care|raise ticket|ticket)\b/.test(input)) {
      return {
        type: 'support',
        message: chatbotConfig.trainingData.raiseTicket.responses[Math.floor(Math.random() * chatbotConfig.trainingData.raiseTicket.responses.length)],
        data: null
      };
    }

    // Check for greeting queries
    if (chatbotConfig.trainingData.greeting.patterns.some(pattern => input.includes(pattern))) {
      return {
        type: 'greeting',
        message: chatbotConfig.trainingData.greeting.responses[Math.floor(Math.random() * chatbotConfig.trainingData.greeting.responses.length)],
        data: null
      };
    }

    // Check for help queries
    if (chatbotConfig.trainingData.help.patterns.some(pattern => input.includes(pattern))) {
      return {
        type: 'help',
        message: chatbotConfig.trainingData.help.responses[Math.floor(Math.random() * chatbotConfig.trainingData.help.responses.length)],
        data: null
      };
    }

    // Default response for unrecognized queries
    return {
      type: 'default',
      message: "I'm sorry, I didn't understand that. You can ask me about your balance, transactions, EMI schedule, card status, or type 'help' to see what I can do.",
      data: null
    };
  }
};
