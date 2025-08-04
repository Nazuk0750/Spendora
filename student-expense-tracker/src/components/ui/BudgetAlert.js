import React, { useEffect, useState } from 'react';
import { AlertTriangle, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useExpenses } from '../../contexts/ExpenseContext';
import Button from './Button';

/**
 * BudgetAlert component for showing budget-related notifications
 */
const BudgetAlert = () => {
  const { getExpenseStats, monthlyBudget } = useExpenses();
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState('info');
  
  const stats = getExpenseStats();

  useEffect(() => {
    // Determine alert type based on budget usage
    if (stats.budgetExceeded) {
      setAlertType('danger');
      setShowAlert(true);
    } else if (stats.budgetUsagePercentage > 90) {
      setAlertType('warning');
      setShowAlert(true);
    } else if (stats.budgetUsagePercentage > 80) {
      setAlertType('info');
      setShowAlert(true);
    } else {
      setShowAlert(false);
    }
  }, [stats.budgetExceeded, stats.budgetUsagePercentage]);

  if (!showAlert || monthlyBudget === 0) {
    return null;
  }

  const getAlertConfig = () => {
    switch (alertType) {
      case 'danger':
        return {
          icon: AlertCircle,
          bgColor: 'bg-danger-50 dark:bg-danger-900/20',
          borderColor: 'border-danger-200 dark:border-danger-800',
          textColor: 'text-danger-800 dark:text-danger-200',
          iconColor: 'text-danger-600',
          title: 'Budget Exceeded!',
          message: `You've spent ₹${(stats.monthlyTotal - monthlyBudget).toLocaleString()} over your monthly budget of ₹${monthlyBudget.toLocaleString()}.`,
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-warning-50 dark:bg-warning-900/20',
          borderColor: 'border-warning-200 dark:border-warning-800',
          textColor: 'text-warning-800 dark:text-warning-200',
          iconColor: 'text-warning-600',
          title: 'Budget Alert!',
          message: `You've used ${stats.budgetUsagePercentage.toFixed(1)}% of your monthly budget. Only ₹${stats.budgetRemaining.toLocaleString()} remaining.`,
        };
      default:
        return {
          icon: CheckCircle,
          bgColor: 'bg-primary-50 dark:bg-primary-900/20',
          borderColor: 'border-primary-200 dark:border-primary-800',
          textColor: 'text-primary-800 dark:text-primary-200',
          iconColor: 'text-primary-600',
          title: 'Budget Reminder',
          message: `You've used ${stats.budgetUsagePercentage.toFixed(1)}% of your monthly budget. ₹${stats.budgetRemaining.toLocaleString()} remaining.`,
        };
    }
  };

  const config = getAlertConfig();
  const Icon = config.icon;

  return (
    <div className={`${config.bgColor} ${config.borderColor} border rounded-lg p-4 mb-6 animate-slide-up`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${config.iconColor}`} />
        </div>
        <div className="ml-3 flex-1">
          <h3 className={`text-sm font-medium ${config.textColor}`}>
            {config.title}
          </h3>
          <div className={`mt-1 text-sm ${config.textColor}`}>
            <p>{config.message}</p>
          </div>
          
          {/* Budget Progress Bar */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className={config.textColor}>Monthly Budget Progress</span>
              <span className={config.textColor}>
                {Math.min(stats.budgetUsagePercentage, 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  stats.budgetExceeded ? 'bg-danger-500' : 
                  stats.budgetUsagePercentage > 90 ? 'bg-warning-500' : 
                  'bg-primary-500'
                }`}
                style={{ width: `${Math.min(stats.budgetUsagePercentage, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span className={config.textColor}>
                ₹{stats.monthlyTotal.toLocaleString()} spent
              </span>
              <span className={config.textColor}>
                ₹{monthlyBudget.toLocaleString()} budget
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          {alertType === 'danger' && (
            <div className="mt-4">
              <div className="flex space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs border-danger-300 text-danger-700 hover:bg-danger-50"
                >
                  Review Expenses
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="text-xs border-danger-300 text-danger-700 hover:bg-danger-50"
                >
                  Adjust Budget
                </Button>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex-shrink-0 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAlert(false)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BudgetAlert;