import React, { useState } from 'react';
import { BarChart3, List, Calendar, Settings } from 'lucide-react';
import { ThemeProvider } from './contexts/ThemeContext';
import { ExpenseProvider } from './contexts/ExpenseContext';
import Header from './components/ui/Header';
import BudgetAlert from './components/ui/BudgetAlert';
import ExpenseList from './components/ui/ExpenseList';
import ExpenseCharts from './components/charts/ExpenseCharts';
import CalendarView from './components/calendar/CalendarView';
import Button from './components/ui/Button';

/**
 * Main App component - Student Expense Tracker
 */
function App() {
  const [activeTab, setActiveTab] = useState('expenses');

  const tabs = [
    { id: 'expenses', label: 'Expenses', icon: List },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
  ];

  return (
    <ThemeProvider>
      <ExpenseProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          {/* Header */}
          <Header />

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Budget Alert */}
            <BudgetAlert />

            {/* Navigation Tabs */}
            <div className="mb-8">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-8">
                  {tabs.map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => setActiveTab(id)}
                      className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                        activeTab === id
                          ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            <div className="animate-fade-in">
              {activeTab === 'expenses' && <ExpenseList />}
              {activeTab === 'analytics' && <ExpenseCharts />}
              {activeTab === 'calendar' && <CalendarView />}
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="text-center text-sm text-gray-500 dark:text-gray-400">
                <p>
                  Made with ❤️ for students to track their expenses smartly.
                </p>
                <p className="mt-1">
                  Built with React, Tailwind CSS, and Recharts
                </p>
              </div>
            </div>
          </footer>
        </div>
      </ExpenseProvider>
    </ThemeProvider>
  );
}

export default App;
