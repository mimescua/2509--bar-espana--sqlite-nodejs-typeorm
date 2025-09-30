import { Router, Request, Response } from 'express';
import { AppDataSource } from '../data-source';
import { Category } from '../entity/Category';
import { Product } from 'src/entity/Product';
import multer from 'multer';
import { readFileSync } from 'fs';

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.post('/import-menu', upload.single('data'), async (_req: Request, _res: Response): Promise<Response> => {
	try {
		if (!_req.file) {
			return _res.status(400).json({ error: 'No file uploaded' });
		}

		const data = JSON.parse(readFileSync(_req.file.path, 'utf8'));
		if (!data.categories) {
			return _res.status(400).json({ error: 'Invalid menu format' });
		}

		console.log(JSON.stringify(data));

		const categoryRepo = AppDataSource.getRepository(Category);
		// await categoryRepo.clear();
		await AppDataSource.dropDatabase();
		await AppDataSource.synchronize();

		for (const cat of data.categories) {
			const category = categoryRepo.create({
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
			await categoryRepo.save(category);
		}

		return _res.json({ message: 'Menu imported successfully' });
	} catch (err) {
		console.error(err);
		return _res.status(500).json({ error: 'Failed to import menu' });
	}
});

export default router;
