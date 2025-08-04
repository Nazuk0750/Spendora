import React, { useState } from 'react';
import { Moon, Sun, Palette, Settings, TrendingUp } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useExpenses } from '../../contexts/ExpenseContext';
import Button from './Button';
import Modal from './Modal';

/**
 * Header component with app branding, theme controls, and budget info
 */
const Header = () => {
  const { theme, toggleDarkMode, changeTheme, themeConfigs, getCurrentThemeConfig } = useTheme();
  const { monthlyBudget, setBudget, getExpenseStats } = useExpenses();
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [newBudget, setNewBudget] = useState(monthlyBudget);

  const stats = getExpenseStats();
  const currentTheme = getCurrentThemeConfig();

  const handleBudgetSave = () => {
    setBudget(Number(newBudget));
    setShowBudgetModal(false);
  };

  const getBudgetColor = () => {
    if (stats.budgetExceeded) return 'text-danger-600';
    if (stats.budgetUsagePercentage > 80) return 'text-warning-600';
    return 'text-success-600';
  };

  return (
    <>
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-2 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Student Expense Tracker
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Track your spending smartly
                </p>
              </div>
            </div>

            {/* Budget Info & Controls */}
            <div className="flex items-center space-x-4">
              {/* Budget Display */}
              <div 
                className="cursor-pointer p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                onClick={() => setShowBudgetModal(true)}
              >
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Monthly Budget</p>
                  <p className={`font-semibold ${getBudgetColor()}`}>
                    ₹{stats.monthlyTotal.toLocaleString()} / ₹{monthlyBudget.toLocaleString()}
                  </p>
                  <div className="w-20 bg-gray-200 dark:bg-gray-600 rounded-full h-1.5 mt-1">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        stats.budgetExceeded ? 'bg-danger-500' : 
                        stats.budgetUsagePercentage > 80 ? 'bg-warning-500' : 'bg-success-500'
                      }`}
                      style={{ width: `${Math.min(stats.budgetUsagePercentage, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Theme Controls */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleDarkMode}
                  icon={theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  className="p-2"
                />
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowThemeModal(true)}
                  icon={<Palette className="w-4 h-4" />}
                  className="p-2"
                >
                  {currentTheme.icon}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Theme Selection Modal */}
      <Modal
        isOpen={showThemeModal}
        onClose={() => setShowThemeModal(false)}
        title="Choose Theme"
        size="sm"
      >
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(themeConfigs).map(([themeKey, config]) => (
            <button
              key={themeKey}
              onClick={() => {
                changeTheme(themeKey);
                setShowThemeModal(false);
              }}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-center hover:scale-105 ${
                theme === themeKey
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-600 hover:border-primary-300'
              }`}
            >
              <div className="text-2xl mb-2">{config.icon}</div>
              <div className="font-medium text-gray-900 dark:text-gray-100">
                {config.name}
              </div>
            </button>
          ))}
        </div>
      </Modal>

      {/* Budget Settings Modal */}
      <Modal
        isOpen={showBudgetModal}
        onClose={() => {
          setShowBudgetModal(false);
          setNewBudget(monthlyBudget);
        }}
        title="Set Monthly Budget"
        size="sm"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Monthly Budget (₹)
            </label>
            <input
              type="number"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              className="input-field"
              placeholder="Enter your monthly budget"
              min="0"
              step="100"
            />
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              <div className="flex justify-between">
                <span>Current Month Spent:</span>
                <span className="font-medium">₹{stats.monthlyTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Budget Remaining:</span>
                <span className={`font-medium ${stats.budgetExceeded ? 'text-danger-600' : 'text-success-600'}`}>
                  ₹{(Number(newBudget) - stats.monthlyTotal).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <Button
              variant="secondary"
              onClick={() => {
                setShowBudgetModal(false);
                setNewBudget(monthlyBudget);
              }}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleBudgetSave}
              className="flex-1"
            >
              Save Budget
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Header;