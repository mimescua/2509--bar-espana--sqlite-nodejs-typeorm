import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from './Product';

@Entity({
	name: 'category',
})
export class Category {
	@PrimaryGeneratedColumn()
	id: number;

	@Column()
	name: string;

	@Column({ nullable: true })
	description?: string;

	@Column()
	sortorder: number;

	@Column()
	active: boolean;

	@OneToMany(() => Product, (product) => product.category, { cascade: true })
	products: Product[];
}
