import * as express from 'express';
import { CategoryController } from '../controllers/category.controller';
import { ProductController } from '../controllers/product.controller';

const Router = express.Router();

Router.get('/:id/products', ProductController.getProducts);
Router.get('/', CategoryController.getCategories);
Router.post('/', CategoryController.createCategory);
Router.put('/:id', CategoryController.updateCategory);
Router.delete('/:id', CategoryController.deleteCategory);

export { Router as categoryRouter };
