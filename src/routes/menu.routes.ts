import * as express from 'express';
import multer from 'multer';
import { CategoryController } from '../controllers/category.controller';
import { SyncController } from '../controllers/sync.controller';

const Router = express.Router();
const upload = multer({ dest: 'uploads/' });

Router.post('/import-menu', upload.single('data'), SyncController.populateDatabase);
Router.get('/', CategoryController.getMenu);

export { Router as menuRouter };
