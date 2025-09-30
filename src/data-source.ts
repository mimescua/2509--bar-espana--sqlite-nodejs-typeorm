import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Product } from './entity/Product';
import { Category } from './entity/Category';

export const AppDataSource = new DataSource({
	// type: 'sqlite',
	type: 'better-sqlite3',
	database: process.env.DB_NAME || 'db.sqlite',
	synchronize: true, // auto-create schema in dev
	logging: true,
	entities: [Product, Category],
	// entities: [__dirname + '/**/*.entity/*.{js,ts}'],
	migrations: [__dirname + '/libs/shared/src/db-migrations/*{.ts,.js}'],
});
