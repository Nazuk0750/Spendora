import React, { useMemo } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, getDay } from 'date-fns';
import { useExpenses } from '../../contexts/ExpenseContext';

/**
 * CalendarView component for visualizing daily spending in a calendar format
 */
const CalendarView = () => {
  const { expenses } = useExpenses();
  
  const currentDate = new Date();
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Calculate daily spending amounts
  const dailySpending = useMemo(() => {
    const spending = {};
    
    expenses.forEach(expense => {
      const expenseDate = new Date(expense.date);
      const dateKey = format(expenseDate, 'yyyy-MM-dd');
      
      if (!spending[dateKey]) {
        spending[dateKey] = 0;
      }
      spending[dateKey] += expense.amount;
    });
    
    return spending;
  }, [expenses]);

  // Get max spending amount for color scaling
  const maxSpending = Math.max(...Object.values(dailySpending), 1);

  // Get intensity level for color coding
  const getIntensity = (amount) => {
    if (amount === 0) return 0;
    const ratio = amount / maxSpending;
    if (ratio <= 0.25) return 1;
    if (ratio <= 0.5) return 2;
    if (ratio <= 0.75) return 3;
    return 4;
  };

  // Get color class based on intensity
  const getColorClass = (intensity) => {
    switch (intensity) {
      case 0: return 'bg-gray-100 dark:bg-gray-800';
      case 1: return 'bg-green-100 dark:bg-green-900';
      case 2: return 'bg-green-300 dark:bg-green-700';
      case 3: return 'bg-green-500 dark:bg-green-600';
      case 4: return 'bg-green-700 dark:bg-green-500';
      default: return 'bg-gray-100 dark:bg-gray-800';
    }
  };

  // Create calendar grid with proper week alignment
  const createCalendarGrid = () => {
    const grid = [];
    const firstDayOfWeek = getDay(monthStart); // 0 = Sunday, 1 = Monday, etc.
    
    // Add empty cells for days before the month starts
    for (let i = 0; i < firstDayOfWeek; i++) {
      grid.push(null);
    }
    
    // Add all days of the month
    daysInMonth.forEach(day => {
      grid.push(day);
    });
    
    return grid;
  };

  const calendarGrid = createCalendarGrid();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Calendar View
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {format(currentDate, 'MMMM yyyy')} spending heatmap
          </p>
        </div>
      </div>

      {/* Calendar */}
      <div className="card">
        {/* Week day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarGrid.map((day, index) => {
            if (!day) {
              return <div key={index} className="aspect-square" />;
            }

            const dateKey = format(day, 'yyyy-MM-dd');
            const amount = dailySpending[dateKey] || 0;
            const intensity = getIntensity(amount);
            const colorClass = getColorClass(intensity);
            const isToday = isSameDay(day, currentDate);

            return (
              <div
                key={dateKey}
                className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200 hover:scale-110 cursor-pointer ${colorClass} ${
                  isToday ? 'ring-2 ring-primary-500' : ''
                }`}
                title={`${format(day, 'MMM dd')}: ₹${amount.toLocaleString()}`}
              >
                <span className={`${intensity > 2 ? 'text-white' : 'text-gray-900 dark:text-gray-100'}`}>
                  {format(day, 'd')}
                </span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Less</span>
          <div className="flex items-center space-x-1">
            {[0, 1, 2, 3, 4].map(intensity => (
              <div
                key={intensity}
                className={`w-3 h-3 rounded-sm ${getColorClass(intensity)}`}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-2xl font-bold text-primary-600 mb-2">
            {Object.keys(dailySpending).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Active Days
          </div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-success-600 mb-2">
            ₹{Object.values(dailySpending).reduce((sum, amount) => sum + amount, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Total This Month
          </div>
        </div>
        
        <div className="card text-center">
          <div className="text-2xl font-bold text-warning-600 mb-2">
            ₹{maxSpending.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Highest Single Day
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;