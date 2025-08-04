import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format, startOfWeek, endOfWeek, eachDayOfInterval, subWeeks } from 'date-fns';
import { PieChart as PieChartIcon, BarChart3, TrendingUp, Calendar } from 'lucide-react';
import { useExpenses } from '../../contexts/ExpenseContext';
import Button from '../ui/Button';

/**
 * ExpenseCharts component for visualizing expense data
 */
const ExpenseCharts = () => {
  const { expenses, categoryColors, getExpenseStats } = useExpenses();
  const [activeChart, setActiveChart] = useState('pie');
  
  const stats = getExpenseStats();

  // Prepare data for pie chart (category breakdown)
  const pieData = Object.entries(stats.categoryBreakdown).map(([category, data]) => ({
    name: category,
    value: data.total,
    percentage: data.percentage,
    count: data.count,
    color: categoryColors[category] || '#6b7280',
  }));

  // Prepare data for bar chart (monthly spending by category)
  const barData = Object.entries(stats.categoryBreakdown).map(([category, data]) => ({
    category: category.length > 10 ? category.substring(0, 10) + '...' : category,
    amount: data.total,
    count: data.count,
    fill: categoryColors[category] || '#6b7280',
  }));

  // Prepare data for line chart (weekly trend)
  const getWeeklyTrendData = () => {
    const weeks = [];
    for (let i = 6; i >= 0; i--) {
      const weekStart = startOfWeek(subWeeks(new Date(), i));
      const weekEnd = endOfWeek(weekStart);
      
      const weekExpenses = expenses.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= weekStart && expenseDate <= weekEnd;
      });
      
      const weekTotal = weekExpenses.reduce((sum, expense) => sum + expense.amount, 0);
      
      weeks.push({
        week: format(weekStart, 'MMM dd'),
        amount: weekTotal,
        count: weekExpenses.length,
      });
    }
    return weeks;
  };

  const trendData = getWeeklyTrendData();

  // Custom tooltip for pie chart
  const PieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-gray-100">{data.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Amount: ₹{data.value.toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Percentage: {data.percentage.toFixed(1)}%
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Transactions: {data.count}
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for bar and line charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-gray-100">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm text-gray-600 dark:text-gray-400">
              Amount: ₹{entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const chartButtons = [
    { id: 'pie', label: 'Category Breakdown', icon: PieChartIcon },
    { id: 'bar', label: 'Category Comparison', icon: BarChart3 },
    { id: 'trend', label: 'Weekly Trend', icon: TrendingUp },
  ];

  if (expenses.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="text-gray-400 dark:text-gray-500 mb-4">
          <PieChartIcon className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            No data to visualize
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Add some expenses to see beautiful charts and insights
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Analytics
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Visualize your spending patterns
          </p>
        </div>
      </div>

      {/* Chart Type Selector */}
      <div className="card">
        <div className="flex flex-wrap gap-2">
          {chartButtons.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              variant={activeChart === id ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setActiveChart(id)}
              icon={<Icon className="w-4 h-4" />}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Chart Display */}
      <div className="card">
        <div className="h-96">
          {activeChart === 'pie' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Spending by Category
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} (${percentage.toFixed(1)}%)`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<PieTooltip />} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {activeChart === 'bar' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Category Comparison
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="category" 
                    tick={{ fontSize: 12 }}
                    className="text-gray-600 dark:text-gray-400"
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    className="text-gray-600 dark:text-gray-400"
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="amount" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {activeChart === 'trend' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Weekly Spending Trend
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="week" 
                    tick={{ fontSize: 12 }}
                    className="text-gray-600 dark:text-gray-400"
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    className="text-gray-600 dark:text-gray-400"
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#0ea5e9" 
                    strokeWidth={3}
                    dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#0ea5e9', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary-600 mb-2">
            ₹{stats.total.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Total Spending
          </div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-success-600 mb-2">
            {Object.keys(stats.categoryBreakdown).length}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Categories Used
          </div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-warning-600 mb-2">
            ₹{stats.total > 0 ? Math.round(stats.total / stats.count) : 0}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Average per Transaction
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseCharts;