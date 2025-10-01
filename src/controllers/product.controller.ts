import { Request, Response } from 'express';
import { AppDataSource } from '../data-source';
import { Product } from '../entity/Product';
import { Category } from '../entity/Category';

export class ProductController {
	static async getProducts(_req: Request, _res: Response) {
		try {
			const { id } = _req.params;

			const categoryRepository = AppDataSource.getRepository(Category);
			const categoryExits = await categoryRepository.exists({
				where: { id: parseInt(id) },
			});
			if (!categoryExits) {
				return _res.status(404).json({ message: 'Category not found' });
			}

			const productRepository = AppDataSource.getRepository(Product);
			const products = await productRepository.find({
				where: { category: { id: parseInt(id) } },
			});
			if (!products) {
				return _res.status(404).json({ message: `Product by category ${id} not found` });
			}

			return _res.status(200).json({
				data: products,
			});
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
	static async createProduct(_req: Request, _res: Response) {
		try {
			const { name, description, price, active, imgurl, categoryId } = _req.body;
			const productRepository = AppDataSource.getRepository(Product);

			const categoryRepository = AppDataSource.getRepository(Category);
			const categoryExits = await categoryRepository.exists({
				where: { id: parseInt(categoryId) },
			});
			if (!categoryExits) {
				return _res.status(404).json({ message: 'Category not found' });
			}

			const product = productRepository.create({
				name,
				description,
				price,
				active,
				imgurl,
				category: categoryId,
			});

			await productRepository.save(product);
			return _res.status(201).json({ data: product });
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
	static async updateProduct(_req: Request, _res: Response) {
		try {
			const { id } = _req.params;
			const { name, description, price, active, imgurl } = _req.body;

			const productRepository = AppDataSource.getRepository(Product);
			const product = await productRepository.findOne({
				where: { id: parseInt(id) },
			});
			if (!product) {
				return _res.status(404).json({ message: 'Product not found' });
			}

			product.name = name ?? product.name;
			product.description = description ?? product.description;
			product.price = price ?? product.price;
			product.active = active ?? product.active;
			product.imgurl = imgurl ?? product.imgurl;

			await productRepository.save(product);
			return _res.status(200).json({ message: 'udpdate', product });
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
	static async deleteProduct(_req: Request, _res: Response) {
		try {
			const { id } = _req.params;

			const productRepository = AppDataSource.getRepository(Product);
			const product = await productRepository.findOne({
				where: { id: parseInt(id) },
			});
			if (!product) {
				return _res.status(404).json({ message: 'Product not found' });
			}
			await productRepository.remove(product);
			return _res.status(200).json({ message: 'ok' });
		} catch (error) {
			console.error(error);
			return _res.status(500).json({ message: 'Internal server error' });
		}
	}
}
