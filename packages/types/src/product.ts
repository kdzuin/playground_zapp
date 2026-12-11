/**
 * A row of the `products` table, exactly as SQLite returns it.
 * Mirrors the schema in apps/api/src/database/database.service.ts — keep them in sync.
 */
export interface Product {
	id: number;
	name: string;
	description: string | null;
	/** Base price in minor units (cents). */
	price: number;
	sku: string;
	category: string;
	brand: string | null;
	image_url: string | null;
	thumbnail_url: string | null;
	weight: number | null;
	rating: number;
	review_count: number;
	in_stock: 0 | 1;
	stock_quantity: number;
	discount_percent: number;
	/** Raw TEXT column; not parsed. */
	tags: string | null;
	created_at: string;
	updated_at: string;
}

/** Body accepted by POST /products. */
export interface CreateProductInput {
	name: string;
	description?: string;
	price: number;
	sku: string;
	category: string;
	brand?: string;
}
