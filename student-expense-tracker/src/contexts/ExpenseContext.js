import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

// Create the expense context
const ExpenseContext = createContext();

// Expense categories
export const EXPENSE_CATEGORIES = {
  FOOD: 'Food',
  TRAVEL: 'Travel',
  STATIONERY: 'Stationery',
  ENTERTAINMENT: 'Entertainment',
  HEALTHCARE: 'Healthcare',
  SHOPPING: 'Shopping',
  EDUCATION: 'Education',
  UTILITIES: 'Utilities',
  OTHER: 'Other',
};

// Category colors for charts and UI
export const CATEGORY_COLORS = {
  [EXPENSE_CATEGORIES.FOOD]: '#ef4444',
  [EXPENSE_CATEGORIES.TRAVEL]: '#3b82f6',
  [EXPENSE_CATEGORIES.STATIONERY]: '#8b5cf6',
  [EXPENSE_CATEGORIES.ENTERTAINMENT]: '#f59e0b',
  [EXPENSE_CATEGORIES.HEALTHCARE]: '#10b981',
  [EXPENSE_CATEGORIES.SHOPPING]: '#ec4899',
  [EXPENSE_CATEGORIES.EDUCATION]: '#6366f1',
  [EXPENSE_CATEGORIES.UTILITIES]: '#84cc16',
  [EXPENSE_CATEGORIES.OTHER]: '#6b7280',
};

// Filter types
export const FILTER_TYPES = {
  ALL: 'all',
  WEEK: 'week',
  MONTH: 'month',
  CATEGORY: 'category',
};

// Action types for expense reducer
const EXPENSE_ACTIONS = {
  SET_EXPENSES: 'SET_EXPENSES',
  ADD_EXPENSE: 'ADD_EXPENSE',
  UPDATE_EXPENSE: 'UPDATE_EXPENSE',
  DELETE_EXPENSE: 'DELETE_EXPENSE',
  SET_FILTER: 'SET_FILTER',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  SET_BUDGET: 'SET_BUDGET',
};

// Initial state
const initialState = {
  expenses: [],
  filter: {
    type: FILTER_TYPES.ALL,
    category: '',
    dateRange: null,
  },
  searchQuery: '',
  monthlyBudget: 5000, // Default budget of ₹5000
  isLoading: false,
  error: null,
};

// Expense reducer
const expenseReducer = (state, action) => {
  switch (action.type) {
    case EXPENSE_ACTIONS.SET_EXPENSES:
      return {
        ...state,
        expenses: action.payload,
        isLoading: false,
        error: null,
      };

    case EXPENSE_ACTIONS.ADD_EXPENSE:
      return {
        ...state,
        expenses: [...state.expenses, action.payload],
      };

    case EXPENSE_ACTIONS.UPDATE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.map(expense =>
          expense.id === action.payload.id ? action.payload : expense
        ),
      };

    case EXPENSE_ACTIONS.DELETE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload),
      };

    case EXPENSE_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: { ...state.filter, ...action.payload },
      };

    case EXPENSE_ACTIONS.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };

    case EXPENSE_ACTIONS.SET_BUDGET:
      return {
        ...state,
        monthlyBudget: action.payload,
      };

    default:
      return state;
  }
};

// Utility functions
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

const loadFromLocalStorage = (key, defaultValue) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
};

// Custom hook to use expense context
export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};

// Expense provider component
export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedExpenses = loadFromLocalStorage('expense-tracker-expenses', []);
    const savedBudget = loadFromLocalStorage('expense-tracker-budget', 5000);
    
    dispatch({ type: EXPENSE_ACTIONS.SET_EXPENSES, payload: savedExpenses });
    dispatch({ type: EXPENSE_ACTIONS.SET_BUDGET, payload: savedBudget });
  }, []);

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    if (state.expenses.length > 0 || localStorage.getItem('expense-tracker-expenses')) {
      saveToLocalStorage('expense-tracker-expenses', state.expenses);
    }
  }, [state.expenses]);

  // Save budget to localStorage whenever it changes
  useEffect(() => {
    saveToLocalStorage('expense-tracker-budget', state.monthlyBudget);
  }, [state.monthlyBudget]);

  // CRUD operations
  const addExpense = (expenseData) => {
    const newExpense = {
      id: generateId(),
      ...expenseData,
      date: expenseData.date || new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: EXPENSE_ACTIONS.ADD_EXPENSE, payload: newExpense });
    return newExpense;
  };

  const updateExpense = (id, expenseData) => {
    const updatedExpense = {
      ...expenseData,
      id,
      updatedAt: new Date().toISOString(),
    };
    dispatch({ type: EXPENSE_ACTIONS.UPDATE_EXPENSE, payload: updatedExpense });
    return updatedExpense;
  };

  const deleteExpense = (id) => {
    dispatch({ type: EXPENSE_ACTIONS.DELETE_EXPENSE, payload: id });
  };

  // Filter and search functions
  const setFilter = (filterOptions) => {
    dispatch({ type: EXPENSE_ACTIONS.SET_FILTER, payload: filterOptions });
  };

  const setSearchQuery = (query) => {
    dispatch({ type: EXPENSE_ACTIONS.SET_SEARCH_QUERY, payload: query });
  };

  const setBudget = (budget) => {
    dispatch({ type: EXPENSE_ACTIONS.SET_BUDGET, payload: budget });
  };

  // Get filtered expenses
  const getFilteredExpenses = () => {
    let filtered = [...state.expenses];

    // Apply search filter
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(expense =>
        expense.description.toLowerCase().includes(query) ||
        expense.category.toLowerCase().includes(query) ||
        expense.amount.toString().includes(query)
      );
    }

    // Apply category filter
    if (state.filter.category) {
      filtered = filtered.filter(expense => expense.category === state.filter.category);
    }

    // Apply date filter
    const now = new Date();
    switch (state.filter.type) {
      case FILTER_TYPES.WEEK:
        const weekStart = startOfWeek(now);
        const weekEnd = endOfWeek(now);
        filtered = filtered.filter(expense =>
          isWithinInterval(new Date(expense.date), { start: weekStart, end: weekEnd })
        );
        break;

      case FILTER_TYPES.MONTH:
        const monthStart = startOfMonth(now);
        const monthEnd = endOfMonth(now);
        filtered = filtered.filter(expense =>
          isWithinInterval(new Date(expense.date), { start: monthStart, end: monthEnd })
        );
        break;

      default:
        break;
    }

    // Sort by date (newest first)
    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  // Get expense statistics
  const getExpenseStats = () => {
    const expenses = getFilteredExpenses();
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    // Category breakdown
    const categoryBreakdown = Object.keys(EXPENSE_CATEGORIES).reduce((acc, key) => {
      const category = EXPENSE_CATEGORIES[key];
      const categoryExpenses = expenses.filter(expense => expense.category === category);
      const categoryTotal = categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0);
      
      if (categoryTotal > 0) {
        acc[category] = {
          total: categoryTotal,
          count: categoryExpenses.length,
          percentage: total > 0 ? (categoryTotal / total) * 100 : 0,
        };
      }
      
      return acc;
    }, {});

    // Monthly total for budget comparison
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);
    const monthlyExpenses = state.expenses.filter(expense =>
      isWithinInterval(new Date(expense.date), { start: monthStart, end: monthEnd })
    );
    const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

    return {
      total,
      count: expenses.length,
      categoryBreakdown,
      monthlyTotal,
      budgetRemaining: state.monthlyBudget - monthlyTotal,
      budgetExceeded: monthlyTotal > state.monthlyBudget,
      budgetUsagePercentage: (monthlyTotal / state.monthlyBudget) * 100,
    };
  };

  const value = {
    ...state,
    // CRUD operations
    addExpense,
    updateExpense,
    deleteExpense,
    // Filter and search
    setFilter,
    setSearchQuery,
    setBudget,
    getFilteredExpenses,
    getExpenseStats,
    // Constants
    categories: EXPENSE_CATEGORIES,
    categoryColors: CATEGORY_COLORS,
    filterTypes: FILTER_TYPES,
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
};