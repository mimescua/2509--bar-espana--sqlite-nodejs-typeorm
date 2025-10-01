import * as express from 'express';
import { ProductController } from '../controllers/product.controller';

const Router = express.Router();

Router.post('/', ProductController.createProduct);
Router.put('/:id', ProductController.updateProduct);
Router.delete('/:id', ProductController.deleteProduct);

export { Router as productRouter };
