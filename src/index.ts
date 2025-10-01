import 'reflect-metadata';
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { AppDataSource } from './data-source';
import { menuRouter } from './routes/menu.routes';
import { categoryRouter } from './routes/category.routes';
import { productRouter } from './routes/product.routes';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { swaggerOptions } from './utils';

const swaggerDocs = swaggerJSDoc(swaggerOptions);

const app = express();
app.use(cors());
app.use(express.json());

AppDataSource.initialize()
	.then(() => {
		console.log('Data Source has been initialized!');

		app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

		app.use('/menu', menuRouter);
		app.use('/categories', categoryRouter);
		app.use('/products', productRouter);

		app.listen(process.env.APP_PORT, () => {
			console.log(`Server is running on port ${process.env.APP_PORT}`);
		});
	})
	.catch((err) => {
		console.error('Error during Data Source initialization:', err);
	});
