# Borcelle Bank - AI-Powered Banking Chatbot

A modern, production-style banking application with an intelligent chatbot that answers customer queries, executes actions, and provides comprehensive banking services.

## Features

### 🔐 Secure Authentication
- Username/password login system
- Session management
- Protected routes

### 🤖 AI-Powered Chatbot
- **Balance Inquiries**: Check account balances across multiple accounts
- **Transaction History**: View recent transactions with detailed information
- **EMI Schedule**: Access loan payment schedules and details
- **Card Management**: Check card status, limits, and manage cards
- **Action Execution**: Block/unblock cards, raise support tickets
- **Intelligent Escalation**: Smart routing for complex queries

### 💳 Banking Features
- **Account Overview**: Multiple account types (Checking, Savings, Credit)
- **Transaction Management**: 100+ realistic transactions with search and filtering
- **Loan Management**: EMI schedules and payment tracking
- **Card Services**: Status monitoring and management
- **Real-time Data**: Live account information and transaction history

### 🎨 Modern UI/UX
- Dark theme with neon green accents
- Responsive design for all devices
- Smooth animations and transitions
- Professional banking interface

## Demo Credentials

Use these credentials to test the application:

```
Username: john.doe
Password: password123

Username: jane.smith
Password: password123

Username: admin
Password: admin123
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Clone or navigate to the project directory**
   ```bash
   cd bank-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Deploy to the Web (get a public link)

You can host this SPA on any static host. The app uses Hash Router so deep links work without server rewrites.

### Netlify (recommended)
1. Push the `bank-app` folder to a GitHub repo.
2. In Netlify → New site from Git → select your repo.
3. Build settings:
   - Base directory: `bank-app`
   - Build command: `npm run build`
   - Publish directory: `build`
4. Create `public/_redirects` with:
   ```
   /*  /index.html  200
   ```
5. Deploy. Netlify provides an HTTPS URL you can share and open on mobile/tablet/laptop.

### GitHub Pages
1. Run `npm run build` in `bank-app`.
2. Deploy the `build/` folder to GitHub Pages. Because we use `HashRouter`, no extra configuration is needed.

### Vercel
Framework preset: Create React App. Output directory: `build`.

## Project Structure

```
bank-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   └── Login.css
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.js
│   │   │   ├── Dashboard.css
│   │   │   ├── AccountCard.js
│   │   │   ├── AccountCard.css
│   │   │   ├── TransactionList.js
│   │   │   ├── TransactionList.css
│   │   │   ├── EMISchedule.js
│   │   │   ├── EMISchedule.css
│   │   │   ├── CardStatus.js
│   │   │   └── CardStatus.css
│   │   └── Chatbot/
│   │       ├── Chatbot.js
│   │       ├── Chatbot.css
│   │       └── config.js
│   ├── data/
│   │   └── transactions.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Chatbot Training Data

The chatbot is trained with comprehensive banking data including:

- **100 Realistic Transactions**: Covering various categories like groceries, entertainment, utilities, etc.
- **Account Information**: Multiple account types with real balances
- **EMI Schedules**: Home, car, and personal loan details
- **Card Status**: Debit and credit card information
- **Response Patterns**: Natural language processing for user queries

### Chatbot Capabilities

The AI assistant can handle queries like:
- "What's my balance?"
- "Show me recent transactions"
- "What's my EMI schedule?"
- "Check my card status"
- "Block my card"
- "Raise a support ticket"
- "Help" or "What can you do?"

## Technologies Used

- **React 18**: Modern React with hooks and functional components
- **React Router**: Client-side routing
- **CSS3**: Custom styling with CSS variables and animations
- **React Icons**: Icon library for UI elements
- **JavaScript ES6+**: Modern JavaScript features

## Key Features Explained

### 1. Authentication System
- Secure login with demo credentials
- Protected routes and session management
- User-specific data and preferences

### 2. Transaction Management
- 100 realistic transactions across multiple categories
- Advanced search and filtering capabilities
- Pagination for better performance
- Export functionality
- Real-time statistics

### 3. AI Chatbot
- Natural language processing
- Context-aware responses
- Rich data visualization
- Action execution capabilities
- Intelligent escalation

### 4. Responsive Design
- Mobile-first approach
- Cross-browser compatibility
- Smooth animations
- Accessibility features

## Customization

### Adding New Transactions
Edit `src/data/transactions.js` to add more transactions or modify existing ones.

### Chatbot Training
Modify `src/components/Chatbot/config.js` to:
- Add new response patterns
- Update training data
- Customize bot responses
- Add new capabilities

### Styling
The application uses CSS variables for easy theming. Modify `src/index.css` to change:
- Color scheme
- Typography
- Spacing
- Animations

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

- Optimized React components
- Efficient data filtering and pagination
- Minimal bundle size
- Fast loading times

## Security Features

- Input validation
- XSS protection
- Secure authentication flow
- Protected API endpoints (simulated)

## Future Enhancements

- Real-time notifications
- Advanced analytics dashboard
- Mobile app development
- Integration with real banking APIs
- Enhanced AI capabilities
- Multi-language support

## Support

For questions or issues, please refer to the code comments or create an issue in the repository.

## License

This project is for educational and demonstration purposes.

---

**Note**: This is a demo application with simulated banking data. In a production environment, proper security measures, real APIs, and compliance with banking regulations would be required.

