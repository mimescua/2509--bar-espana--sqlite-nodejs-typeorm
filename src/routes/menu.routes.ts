import * as express from 'express';
import multer from 'multer';
import { CategoryController } from '../controllers/category.controller';
import { SyncController } from '../controllers/sync.controller';

const Router = express.Router();
const upload = multer({ dest: 'uploads/' });

/**
 * @swagger
 * /menu/import-menu:
 *   post:
 *     summary: Import menu data from a file
 *     tags: [Menu]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               data:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Menu data imported successfully
 */
Router.post('/import-menu', upload.single('data'), SyncController.populateDatabase);

/**
 * @swagger
 * /menu:
 *   get:
 *     summary: Get the full menu with categories and products
 *     tags: [Menu]
 *     responses:
 *       200:
 *         description: The full menu
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 */
Router.get('/', CategoryController.getMenu);

export { Router as menuRouter };
