import { Request, Response } from 'express';
import { AppDataSource } from '../data-source';
import { Category } from '../entity/Category';
import { Product } from '../entity/Product';
import NodeCache from 'node-cache';

const menuCache = new NodeCache();

export class CategoryController {
	static async getMenu(_req: Request, _res: Response) {
		try {
			const menu = menuCache.get('menu');
			if (menu) {
				console.log('serving from cache');
				return _res.status(200).json({
					menu,
				});
			} else {
				console.log('serving from db');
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

				menuCache.set('menu', grouped, 6000);
				return _res.status(200).json({
					menu: grouped,
				});
			}
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
	static async getCategories(_req: Request, _res: Response) {
		try {
			const userRepository = AppDataSource.getRepository(Category);
			const users = await userRepository.find();

			return _res.status(200).json({
				data: users,
			});
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
	static async createCategory(_req: Request, _res: Response) {
		try {
			const { name, description, sortorder, active } = _req.body;

			const category = new Category();
			category.name = name;
			category.description = description;
			category.sortorder = sortorder;
			category.active = active;

			const categoryRepository = AppDataSource.getRepository(Category);
			await categoryRepository.save(category);
			return _res.status(200).json({ message: 'Category created successfully', category });
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
	static async updateCategory(_req: Request, _res: Response) {
		try {
			const { id } = _req.params;
			const { name, description, active, sortorder } = _req.body;

			const categoryRepository = AppDataSource.getRepository(Category);
			const category = await categoryRepository.findOne({
				where: { id: parseInt(id) },
			});
			if (!category) {
				return _res.status(404).json({ message: 'Category not found' });
			}

			category.name = name ?? category.name;
			category.description = description ?? category.description;
			category.active = active ?? category.active;
			category.sortorder = sortorder ?? category.sortorder;

			await categoryRepository.save(category);
			return _res.status(200).json({ message: 'udpdate', category });
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}

	static async deleteCategory(_req: Request, _res: Response) {
		try {
			const { id } = _req.params;

			const categoryRepository = AppDataSource.getRepository(Category);
			const category = await categoryRepository.findOne({
				where: { id: parseInt(id) },
			});
			if (!category) {
				return _res.status(404).json({ message: 'Category not found' });
			}
			await categoryRepository.remove(category);
			return _res.status(200).json({ message: 'ok' });
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
}
