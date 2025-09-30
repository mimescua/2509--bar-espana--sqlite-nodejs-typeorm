import 'reflect-metadata';
import 'dotenv/config';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { AppDataSource } from './data-source';
import { Product } from './entity/Product';
import { Category } from './entity/Category';
import importRoutes from './services/importRoutes';

const app = express();
app.use(cors());
app.use(express.json());

AppDataSource.initialize()
	.then(() => {
		console.log('Data Source has been initialized!');

		app.get('/menu', async (_req: Request, _res: Response) => {
			const categoryRepo = AppDataSource.getRepository(Category);

			const categories = await categoryRepo.find({
				relations: ['products'],
				order: {
					name: 'ASC',
					products: {
						name: 'ASC',
					},
				},
			});

			const grouped: { [key: string]: Product[] } = {};
			for (const cat of categories) {
				grouped[cat.name] = cat.products;
			}

			_res.json(grouped);
		});

		app.get('/categories', async (_req: Request, _res: Response) => {
			const repo = AppDataSource.getRepository(Category);
			const categories = await repo.find();
			_res.json(categories);
		});

		app.get('/products', async (_req: Request, _res: Response) => {
			const repo = AppDataSource.getRepository(Product);
			const products = await repo.find();
			_res.json(products);
		});

		app.post('/products', async (_req: Request, _res: Response) => {
			const repo = AppDataSource.getRepository(Product);
			const product = repo.create(_req.body);
			const result = await repo.save(product);
			_res.json(result);
		});

		app.use('/api', importRoutes);

		app.listen(process.env.APP_PORT, () => {
			console.log(`Server is running on port ${process.env.APP_PORT}`);
		});
	})
	.catch((err) => {
		console.error('Error during Data Source initialization:', err);
	});
