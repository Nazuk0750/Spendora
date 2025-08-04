import React, { useState } from 'react';
import { format } from 'date-fns';
import { Edit, Trash2, Filter, Calendar, Tag, Plus } from 'lucide-react';
import { useExpenses } from '../../contexts/ExpenseContext';
import Button from './Button';
import SearchBar from './SearchBar';
import ExpenseForm from '../forms/ExpenseForm';

/**
 * ExpenseList component for displaying and managing expenses
 */
const ExpenseList = () => {
  const {
    getFilteredExpenses,
    deleteExpense,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    categories,
    categoryColors,
    filterTypes,
  } = useExpenses();

  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const expenses = getFilteredExpenses();

  // Handle expense editing
  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  // Handle expense deletion
  const handleDelete = (expense) => {
    if (window.confirm(`Are you sure you want to delete "${expense.description}"?`)) {
      deleteExpense(expense.id);
    }
  };

  // Handle form close
  const handleFormClose = () => {
    setShowForm(false);
    setEditingExpense(null);
  };

  // Handle filter changes
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  // Get category color
  const getCategoryColor = (category) => {
    return categoryColors[category] || '#6b7280';
  };

  // Format date for display
  const formatDate = (dateString) => {
    return format(new Date(dateString), 'MMM dd, yyyy');
  };

  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Expenses
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {expenses.length} expense{expenses.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          icon={<Plus className="w-4 h-4" />}
          className="animate-bounce-in"
        >
          Add Expense
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="card space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search by description, category, or amount..."
            />
          </div>
          
          {/* Filter Toggle */}
          <Button
            variant="secondary"
            onClick={() => setShowFilters(!showFilters)}
            icon={<Filter className="w-4 h-4" />}
            className={showFilters ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300' : ''}
          >
            Filters
          </Button>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="border-t border-gray-200 dark:border-gray-600 pt-4 animate-slide-up">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Date Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Time Period
                </label>
                <select
                  value={filter.type}
                  onChange={(e) => handleFilterChange({ type: e.target.value })}
                  className="input-field"
                >
                  <option value={filterTypes.ALL}>All Time</option>
                  <option value={filterTypes.WEEK}>This Week</option>
                  <option value={filterTypes.MONTH}>This Month</option>
                </select>
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={filter.category}
                  onChange={(e) => handleFilterChange({ category: e.target.value })}
                  className="input-field"
                >
                  <option value="">All Categories</option>
                  {Object.values(categories).map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Clear Filters */}
              <div className="flex items-end">
                <Button
                  variant="ghost"
                  onClick={() => {
                    handleFilterChange({ type: filterTypes.ALL, category: '' });
                    setSearchQuery('');
                  }}
                  className="w-full"
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Expense List */}
      <div className="space-y-3">
        {expenses.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 mb-4">
              <Calendar className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                No expenses found
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {searchQuery || filter.category || filter.type !== filterTypes.ALL
                  ? 'Try adjusting your search or filters'
                  : 'Start by adding your first expense'
                }
              </p>
            </div>
            {!searchQuery && !filter.category && filter.type === filterTypes.ALL && (
              <Button
                onClick={() => setShowForm(true)}
                icon={<Plus className="w-4 h-4" />}
              >
                Add Your First Expense
              </Button>
            )}
          </div>
        ) : (
          expenses.map((expense) => (
            <div
              key={expense.id}
              className="card hover:shadow-md transition-shadow duration-200 animate-fade-in"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  {/* Category Indicator */}
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: getCategoryColor(expense.category) }}
                  />
                  
                  {/* Expense Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 truncate">
                        {expense.description}
                      </h3>
                      <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                        ₹{expense.amount.toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Tag className="w-3 h-3" />
                        <span>{expense.category}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(expense.date)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(expense)}
                    icon={<Edit className="w-4 h-4" />}
                    className="text-primary-600 hover:text-primary-700 hover:bg-primary-50 dark:hover:bg-primary-900/20"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(expense)}
                    icon={<Trash2 className="w-4 h-4" />}
                    className="text-danger-600 hover:text-danger-700 hover:bg-danger-50 dark:hover:bg-danger-900/20"
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Expense Form Modal */}
      <ExpenseForm
        isOpen={showForm}
        onClose={handleFormClose}
        expense={editingExpense}
      />
    </div>
  );
};

export default ExpenseList;