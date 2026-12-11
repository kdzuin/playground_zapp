import type { Product, User } from "@zapp/types";
import { isAvailable } from "@zapp/utils";

/**
 * Consumer-specific shapes for the mobile app. Each transformer picks only what
 * its screen renders and bakes SQLite-isms (0 | 1 flags, snake_case) into
 * plain values. The source of truth stays the row types in @zapp/types.
 */

export interface UserListItem {
	id: number;
	name: string;
	email: string;
	role: string;
	createdAt: string;
}

export function toUserListItem(user: User): UserListItem {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		role: user.role,
		createdAt: user.created_at,
	};
}

export interface ProductListItem {
	id: number;
	name: string;
	description: string | null;
	price: number;
	category: string;
	brand: string | null;
	available: boolean;
}

export function toProductListItem(product: Product): ProductListItem {
	return {
		id: product.id,
		name: product.name,
		description: product.description,
		price: product.price,
		category: product.category,
		brand: product.brand,
		available: isAvailable(product),
	};
}
