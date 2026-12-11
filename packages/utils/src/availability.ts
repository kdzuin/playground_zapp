/**
 * Available: a Product with Stock Quantity greater than zero.
 * Derived, never set by hand (see GLOSSARY.md).
 */
export function isAvailable(product: { stock_quantity: number }): boolean {
	return product.stock_quantity > 0;
}
