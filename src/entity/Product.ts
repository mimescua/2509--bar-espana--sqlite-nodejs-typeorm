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

	@Column({ nullable: true })
	description?: string;

	@Column('decimal', { precision: 10, scale: 2 })
	price: number;

	@Column()
	active: boolean;

	@Column({ nullable: true })
	imgurl?: string;

	@ManyToOne(() => Category, (category) => category.products)
	category: Category;
}
