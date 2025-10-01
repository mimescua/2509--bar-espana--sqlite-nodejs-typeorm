import { Request, Response } from 'express';
import { AppDataSource } from '../data-source';
import { Category } from '../entity/Category';
import { readFileSync } from 'fs';
import { Product } from '../entity/Product';
import NodeCache from 'node-cache';

const menuCache = new NodeCache();

export class SyncController {
	static async populateDatabase(_req: Request, _res: Response) {
		try {
			if (!_req.file) {
				return _res.status(400).json({ error: 'No file uploaded' });
			}

			const data = JSON.parse(readFileSync(_req.file.path, 'utf8'));
			if (!data.categories) {
				return _res.status(400).json({ error: 'Invalid menu format' });
			}

			const categoryRepository = AppDataSource.getRepository(Category);
			// await categoryRepository.clear();
			await AppDataSource.dropDatabase();
			await AppDataSource.synchronize();

			for (const cat of data.categories) {
				const category = categoryRepository.create({
					name: cat.name,
					description: cat.description,
					sortorder: cat.sort_order,
					active: cat.active,
					products: cat.products.map((p: Product) => ({
						name: p.name,
						description: p.description,
						price: p.price,
						active: p.active,
						image_url: p.imgurl,
					})),
				});
				await categoryRepository.save(category);
			}

			menuCache.del('menu');

			return _res.json({ message: 'Menu imported successfully' });
		} catch (err) {
			console.error(err);
			return _res.status(500).json({ error: 'Failed to import menu' });
		}
	}
}
