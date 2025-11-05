import { Router } from 'express';
import { CategoryController } from '../controller/categoryController';

const router = Router();
const categoryController = new CategoryController();

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Category management endpoints
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Category:
 *       type: object
 *       required:
 *         - name
 *         - description
 *       properties:
 *         _id:
 *           type: string
 *           description: Unique identifier for the category
 *         name:
 *           type: string
 *           description: Name of the category
 *         description:
 *           type: string
 *           description: Description of the category
 *         events:
 *           type: array
 *           items:
 *             type: string
 *             description: Event ID associated with the category
 *         active:
 *           type: boolean
 *           description: Whether the category is active
 *       example:
 *         _id: 60f71c3a2b5a2c001e8b4567
 *         name: "Music"
 *         description: "Events related to music concerts and festivals"
 *         events: ["60f73e3b2b5a2c001e8b4599"]
 *         active: true
 */

/**
 * @swagger
 * /api/categories:
 *   post:
 *     summary: Create a new category
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       201:
 *         description: Category created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: Invalid input or category already exists
 */
router.post('/', categoryController.createCategory);

/**
 * @swagger
 * /api/categories/all:
 *   get:
 *     summary: Get all categories (paginated if applicable)
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of all categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 */
router.get('/all', categoryController.getAllCategories);

/**
 * @swagger
 * /api/categories/{id}:
 *   get:
 *     summary: Get a category by ID
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category found successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       404:
 *         description: Category not found
 */
router.get('/:id', categoryController.getCategoryById);

/**
 * @swagger
 * /api/categories/{id}:
 *   put:
 *     summary: Update a category by ID
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       200:
 *         description: Category updated successfully
 *       400:
 *         description: Invalid input data
 *       404:
 *         description: Category not found
 */
router.put('/:id', categoryController.updateCategory);

/**
 * @swagger
 * /api/categories/{id}:
 *   delete:
 *     summary: Delete a category by ID
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category deleted successfully
 *       404:
 *         description: Category not found
 */
router.delete('/:id', categoryController.deleteCategory);

/**
 * @swagger
 * /api/categories/{id}/disable:
 *   patch:
 *     summary: Disable a category
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category disabled successfully
 *       404:
 *         description: Category not found
 */
router.patch('/:id/disable', categoryController.disableCategory);

/**
 * @swagger
 * /api/categories/{id}/enable:
 *   patch:
 *     summary: Enable a category
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category enabled successfully
 *       404:
 *         description: Category not found
 */
router.patch('/:id/enable', categoryController.enableCategory);

/**
 * @swagger
 * /api/categories/{id}/events:
 *   get:
 *     summary: Get all events linked to a category
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The category ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of events linked to this category
 *       404:
 *         description: Category not found
 */
router.get('/:id/events', categoryController.getCategoryEvents);

/**
 * @swagger
 * /api/categories/{id}/events/{eventId}:
 *   post:
 *     summary: Link an event to a category
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Category ID
 *         schema:
 *           type: string
 *       - name: eventId
 *         in: path
 *         required: true
 *         description: Event ID to link
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Event linked successfully
 *       404:
 *         description: Category or event not found
 */
router.post('/:id/events/:eventId', categoryController.addEventToCategory);

export default router;
