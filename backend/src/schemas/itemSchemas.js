const { z } = require('zod');

const createItemSchema = z.object({
  name: z
    .string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres')
    .trim(),

  description: z
    .string()
    .min(10, 'Descrição deve ter pelo menos 10 caracteres')
    .max(500, 'Descrição deve ter no máximo 500 caracteres')
    .trim(),

  price: z
    .number()
    .positive('Preço deve ser um número positivo')
    .max(999999.99, 'Preço deve ser menor que 1.000.000'),

  category: z
    .string()
    .min(2, 'Categoria deve ter pelo menos 2 caracteres')
    .max(50, 'Categoria deve ter no máximo 50 caracteres')
    .trim()
    .optional()
});

const updateItemSchema = z.object({
  name: z
    .string()
    .min(3, 'Nome deve ter pelo menos 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres')
    .trim()
    .optional(),

  description: z
    .string()
    .min(10, 'Descrição deve ter pelo menos 10 caracteres')
    .max(500, 'Descrição deve ter no máximo 500 caracteres')
    .trim()
    .optional(),

  price: z
    .number()
    .positive('Preço deve ser um número positivo')
    .max(999999.99, 'Preço deve ser menor que 1.000.000')
    .optional(),

  category: z
    .string()
    .min(2, 'Categoria deve ter pelo menos 2 caracteres')
    .max(50, 'Categoria deve ter no máximo 50 caracteres')
    .trim()
    .optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  { message: 'Pelo menos um campo deve ser fornecido para atualização' }
);

const getItemsQuerySchema = z.object({
  limit: z
    .string()
    .regex(/^\d+$/, 'Limit deve ser um número')
    .transform(Number)
    .refine(val => val > 0 && val <= 100, 'Limit deve estar entre 1 e 100')
    .optional(),

  q: z
    .string()
    .min(1, 'Query de busca deve ter pelo menos 1 caractere')
    .max(100, 'Query de busca deve ter no máximo 100 caracteres')
    .trim()
    .optional()
});

const itemIdParamSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/, 'ID deve ser um número')
    .transform(Number)
    .refine(val => val > 0, 'ID deve ser um número positivo')
});

const itemSchema = createItemSchema.extend({
  id: z.number().positive('ID deve ser um número positivo')
});

module.exports = {
  createItemSchema,
  updateItemSchema,
  getItemsQuerySchema,
  itemIdParamSchema,
  itemSchema
};
