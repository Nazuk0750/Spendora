# 🎓 Student Expense Tracker

A modern, feature-rich expense tracking application built specifically for students. Track your spending, visualize patterns, and stay within budget with this beautiful and intuitive React application.

## ✨ Features

### 📊 Core Functionality
- **Add/Edit/Delete Expenses**: Complete CRUD operations with form validation
- **Smart Categorization**: Pre-defined categories (Food, Travel, Stationery, Entertainment, etc.)
- **Advanced Search**: Find expenses by description, category, or amount
- **Flexible Filtering**: Filter by week, month, or category
- **Data Persistence**: All data saved to localStorage automatically

### 📈 Analytics & Visualization
- **Interactive Charts**: Pie charts, bar charts, and trend analysis using Recharts
- **Category Breakdown**: Visual representation of spending by category
- **Weekly Trends**: Track spending patterns over time
- **Quick Stats**: Total spending, category usage, and average transaction amounts

### 🎨 User Experience
- **Dark Mode Support**: Toggle between light and dark themes
- **Mood-based Themes**: Choose from Happy, Calm, or Focus themes
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Smooth Animations**: Delightful micro-interactions and transitions

### 💰 Budget Management
- **Monthly Budget Setting**: Set and track your monthly spending limit
- **Smart Alerts**: Get warnings at 80%, 90%, and when exceeding budget
- **Budget Progress**: Visual progress bars and remaining amount display
- **Overspend Notifications**: Clear alerts when you exceed your budget

### 📅 Calendar View
- **Heatmap Visualization**: See daily spending intensity in a calendar format
- **Monthly Overview**: Quick stats for the current month
- **Daily Details**: Hover to see exact spending amounts for each day

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd student-expense-tracker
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
   Navigate to `http://localhost:3000` to see the application

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React Context API with useReducer
- **Data Persistence**: Browser localStorage

## 📱 Usage Guide

### Adding Your First Expense
1. Click the "Add Expense" button
2. Fill in the amount, description, category, and date
3. Click "Add Expense" to save

### Setting Up Your Budget
1. Click on the budget display in the header
2. Enter your monthly budget amount
3. Save to start tracking your spending progress

### Exploring Analytics
1. Navigate to the "Analytics" tab
2. Switch between different chart types
3. View category breakdowns and spending trends

### Using Filters and Search
1. Use the search bar to find specific expenses
2. Click "Filters" to access time period and category filters
3. Clear all filters to reset the view

### Customizing Your Experience
1. Click the theme buttons in the header
2. Toggle between light and dark mode
3. Choose from mood-based themes for a personalized experience

## 🎯 Key Features Explained

### Smart Budget Alerts
The app monitors your spending and provides intelligent alerts:
- **Green**: Under 80% of budget
- **Yellow**: 80-90% of budget used
- **Orange**: 90-100% of budget used
- **Red**: Budget exceeded

### Advanced Filtering
Filter your expenses by:
- **Time Period**: All time, this week, or this month
- **Category**: Any of the 9 predefined categories
- **Search Text**: Description, category, or amount matching

### Data Visualization
Three types of charts help you understand your spending:
- **Pie Chart**: Category distribution with percentages
- **Bar Chart**: Category comparison with amounts
- **Line Chart**: Weekly spending trends

### Theme System
Choose from multiple themes:
- **Light/Dark**: Standard theme options
- **Happy**: Bright, cheerful colors
- **Calm**: Soft, peaceful tones
- **Focus**: Minimal, distraction-free interface

## 🔧 Customization

### Adding New Categories
Edit `src/contexts/ExpenseContext.js` and add new categories to the `EXPENSE_CATEGORIES` object:

```javascript
export const EXPENSE_CATEGORIES = {
  // ... existing categories
  NEW_CATEGORY: 'New Category Name',
};
```

### Changing Color Scheme
Modify the color palette in `tailwind.config.js` or add new theme variants in `src/contexts/ThemeContext.js`.

### Adjusting Budget Thresholds
Update the alert thresholds in `src/components/ui/BudgetAlert.js` to customize when warnings appear.

## 📂 Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   ├── forms/           # Form components
│   ├── charts/          # Chart components
│   └── calendar/        # Calendar view components
├── contexts/            # React Context providers
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── data/                # Static data and constants
```

## 🤝 Contributing

This project is designed to be beginner-friendly! Here are some ways to contribute:

1. **Add new expense categories**
2. **Improve the mobile experience**
3. **Add export functionality (CSV, PDF)**
4. **Implement recurring expenses**
5. **Add expense photos/receipts**
6. **Create spending goals and challenges**

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Recharts** for beautiful, responsive charts
- **Lucide** for the clean, consistent icons
- **date-fns** for reliable date manipulation

---

**Made with ❤️ for students to track their expenses smartly!**

*Built with React, Tailwind CSS, and modern web technologies*
