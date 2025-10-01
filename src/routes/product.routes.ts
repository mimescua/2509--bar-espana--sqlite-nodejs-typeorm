import * as express from 'express';
import { ProductController } from '../controllers/product.controller';

const Router = express.Router();

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               active:
 *                 type: boolean
 *               categoryId:
 *                 type: integer
 *               description:
 *                 type: string
 *               imgurl:
 *                 type: string
 *     responses:
 *       200:
 *         description: Product created successfully
 */
Router.post('/', ProductController.createProduct);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update a product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *            type: object
 *            properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               active:
 *                 type: boolean
 *               description:
 *                 type: string
 *               imgurl:
 *                 type: string
 *     responses:
 *       200:
 *         description: Product updated successfully
 */
Router.put('/:id', ProductController.updateProduct);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted successfully
 */
Router.delete('/:id', ProductController.deleteProduct);

export { Router as productRouter };
