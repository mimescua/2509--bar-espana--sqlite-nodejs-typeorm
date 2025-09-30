import 'reflect-metadata';
import 'dotenv/config';
import express, { Request, Response } from 'express';
import { AppDataSource } from './data-source';
import { Product } from './entity/Product';
import { Category } from './entity/Category';

const app = express();
app.use(express.json());

AppDataSource.initialize()
	.then(() => {
		console.log('Data Source has been initialized!');

		app.get('/categories', async (_req: Request, res: Response) => {
			const repo = AppDataSource.getRepository(Category);
			const categories = await repo.find();
			res.json(categories);
		});

		app.get('/products', async (_req: Request, res: Response) => {
			const repo = AppDataSource.getRepository(Product);
			const products = await repo.find();
			res.json(products);
		});

		app.post('/products', async (req: Request, res: Response) => {
			const repo = AppDataSource.getRepository(Product);
			const product = repo.create(req.body);
			const result = await repo.save(product);
			res.json(result);
		});

		app.listen(process.env.APP_PORT, () => {
			console.log(`Server is running on port ${process.env.APP_PORT}`);
		});
	})
	.catch((err) => {
		console.error('Error during Data Source initialization:', err);
	});
