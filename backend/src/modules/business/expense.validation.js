import { z } from 'zod'

export const createExpenseSchema = z
  .object({
    expenseId: z
      .string()
      .min(1, 'Expense ID cannot be empty')
      .max(50, 'Expense ID cannot exceed 50 characters')
      .trim()
      .optional(),
    category: z
      .string({ required_error: 'Expense category is required' })
      .min(1, 'Category cannot be empty')
      .max(100, 'Category cannot exceed 100 characters')
      .trim(),
    amount: z
      .number({ required_error: 'Amount is required' })
      .positive('Expense amount must be greater than 0'),
    date: z.coerce.date().optional(),
    description: z
      .string()
      .min(1, 'Description cannot be empty')
      .max(255, 'Description cannot exceed 255 characters')
      .trim()
      .optional(),
    title: z
      .string()
      .min(1, 'Title cannot be empty')
      .max(255, 'Title cannot exceed 255 characters')
      .trim()
      .optional(),
    paymentMethod: z
      .string()
      .max(50, 'Payment method cannot exceed 50 characters')
      .trim()
      .optional()
      .default('Direct Debit'),
    vendor: z.string().max(100, 'Vendor cannot exceed 100 characters').trim().optional(),
    notes: z.string().max(500, 'Notes cannot exceed 500 characters').trim().optional(),
    source: z
      .enum(['synthetic', 'uci_retail', 'user_created'])
      .optional()
      .default('user_created'),
  })
  .refine((data) => Boolean(data.description || data.title), {
    message: 'Either description or title is required',
    path: ['description'],
  })

export const updateExpenseSchema = z.object({
  category: z
    .string()
    .min(1, 'Category cannot be empty')
    .max(100, 'Category cannot exceed 100 characters')
    .trim()
    .optional(),
  amount: z
    .number()
    .positive('Expense amount must be greater than 0')
    .optional(),
  date: z.coerce.date().optional(),
  description: z
    .string()
    .min(1, 'Description cannot be empty')
    .max(255, 'Description cannot exceed 255 characters')
    .trim()
    .optional(),
  title: z
    .string()
    .min(1, 'Title cannot be empty')
    .max(255, 'Title cannot exceed 255 characters')
    .trim()
    .optional(),
  paymentMethod: z
    .string()
    .max(50, 'Payment method cannot exceed 50 characters')
    .trim()
    .optional(),
  vendor: z.string().max(100, 'Vendor cannot exceed 100 characters').trim().optional(),
  notes: z.string().max(500, 'Notes cannot exceed 500 characters').trim().optional(),
})

export const queryExpenseSchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(20),
  search: z.string().trim().optional(),
  category: z.string().trim().optional(),
  paymentMethod: z.string().trim().optional(),
  startDate: z.string().trim().optional(),
  endDate: z.string().trim().optional(),
  sortBy: z
    .enum(['date', 'amount', 'category', 'createdAt'])
    .optional()
    .default('date'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
})
