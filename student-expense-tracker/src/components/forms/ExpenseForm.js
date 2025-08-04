import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useExpenses } from '../../contexts/ExpenseContext';
import Button from '../ui/Button';
import Modal from '../ui/Modal';

/**
 * ExpenseForm component for adding and editing expenses
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether the form modal is open
 * @param {Function} props.onClose - Function to close the form
 * @param {Object} props.expense - Expense to edit (null for new expense)
 */
const ExpenseForm = ({ isOpen, onClose, expense = null }) => {
  const { addExpense, updateExpense, categories } = useExpenses();
  
  // Form state
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: '',
    date: format(new Date(), 'yyyy-MM-dd'),
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form data when expense prop changes
  useEffect(() => {
    if (expense) {
      setFormData({
        amount: expense.amount.toString(),
        description: expense.description,
        category: expense.category,
        date: format(new Date(expense.date), 'yyyy-MM-dd'),
      });
    } else {
      setFormData({
        amount: '',
        description: '',
        category: '',
        date: format(new Date(), 'yyyy-MM-dd'),
      });
    }
    setErrors({});
  }, [expense, isOpen]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    // Amount validation
    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    } else if (parseFloat(formData.amount) > 100000) {
      newErrors.amount = 'Amount cannot exceed ₹1,00,000';
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = 'Please enter a description';
    } else if (formData.description.trim().length < 3) {
      newErrors.description = 'Description must be at least 3 characters';
    } else if (formData.description.trim().length > 100) {
      newErrors.description = 'Description cannot exceed 100 characters';
    }

    // Category validation
    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    // Date validation
    if (!formData.date) {
      newErrors.date = 'Please select a date';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      const oneYearAgo = new Date();
      oneYearAgo.setFullYear(today.getFullYear() - 1);
      
      if (selectedDate > today) {
        newErrors.date = 'Date cannot be in the future';
      } else if (selectedDate < oneYearAgo) {
        newErrors.date = 'Date cannot be more than a year ago';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const expenseData = {
        amount: parseFloat(formData.amount),
        description: formData.description.trim(),
        category: formData.category,
        date: new Date(formData.date).toISOString(),
      };

      if (expense) {
        // Update existing expense
        updateExpense(expense.id, expenseData);
      } else {
        // Add new expense
        addExpense(expenseData);
      }

      onClose();
    } catch (error) {
      console.error('Error saving expense:', error);
      setErrors({ submit: 'Failed to save expense. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle modal close
  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={expense ? 'Edit Expense' : 'Add New Expense'}
      size="lg"
      closeOnOverlayClick={!isSubmitting}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Amount Field */}
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Amount (₹) *
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className={`input-field ${errors.amount ? 'border-danger-500 focus:ring-danger-500' : ''}`}
            placeholder="Enter amount"
            min="0"
            step="0.01"
            disabled={isSubmitting}
          />
          {errors.amount && (
            <p className="mt-1 text-sm text-danger-600">{errors.amount}</p>
          )}
        </div>

        {/* Description Field */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description *
          </label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={`input-field ${errors.description ? 'border-danger-500 focus:ring-danger-500' : ''}`}
            placeholder="What did you spend on?"
            maxLength="100"
            disabled={isSubmitting}
          />
          <div className="flex justify-between mt-1">
            {errors.description ? (
              <p className="text-sm text-danger-600">{errors.description}</p>
            ) : (
              <span></span>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {formData.description.length}/100
            </p>
          </div>
        </div>

        {/* Category Field */}
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category *
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`input-field ${errors.category ? 'border-danger-500 focus:ring-danger-500' : ''}`}
            disabled={isSubmitting}
          >
            <option value="">Select a category</option>
            {Object.values(categories).map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-sm text-danger-600">{errors.category}</p>
          )}
        </div>

        {/* Date Field */}
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Date *
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`input-field ${errors.date ? 'border-danger-500 focus:ring-danger-500' : ''}`}
            max={format(new Date(), 'yyyy-MM-dd')}
            disabled={isSubmitting}
          />
          {errors.date && (
            <p className="mt-1 text-sm text-danger-600">{errors.date}</p>
          )}
        </div>

        {/* Submit Error */}
        {errors.submit && (
          <div className="bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg p-3">
            <p className="text-sm text-danger-700 dark:text-danger-400">{errors.submit}</p>
          </div>
        )}

        {/* Form Actions */}
        <div className="flex space-x-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={isSubmitting}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            className="flex-1"
          >
            {expense ? 'Update Expense' : 'Add Expense'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ExpenseForm;