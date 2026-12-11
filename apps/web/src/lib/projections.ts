import type { Product, User } from "@zapp/types";
import { isAvailable } from "@zapp/utils";

/**
 * Consumer-specific shapes for the web app. Each transformer picks only what
 * its component renders and bakes SQLite-isms (0 | 1 flags, snake_case) into
 * plain values. The source of truth stays the row types in @zapp/types.
 */

export interface UserTableRow {
	id: number;
	name: string;
	email: string;
	phone: string | null;
	role: string;
	isActive: boolean;
	createdAt: string;
}

export function toUserTableRow(user: User): UserTableRow {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		phone: user.phone,
		role: user.role,
		isActive: user.is_active === 1,
		createdAt: user.created_at,
	};
}

export interface ProductCard {
	id: number;
	name: string;
	description: string | null;
	price: number;
	sku: string;
	category: string;
	brand: string | null;
	discountPercent: number;
	available: boolean;
}

export function toProductCard(product: Product): ProductCard {
	return {
		id: product.id,
		name: product.name,
		description: product.description,
		price: product.price,
		sku: product.sku,
		category: product.category,
		brand: product.brand,
		discountPercent: product.discount_percent,
		available: isAvailable(product),
	};
}
