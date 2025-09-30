import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Category } from './Category';

@Entity({
	name: 'product',
})
export class Product {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	name: string;

	@Column()
	description: string;

	@Column()
	price: number;

	@Column()
	active: boolean;

	@Column()
	imgurl: string;

	@ManyToOne(() => Category, (category) => category.products)
	category: Category;
}
