"use client";

import type { Product } from "@zapp/types";
import { formatCurrency } from "@zapp/utils";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ProductCard, toProductCard } from "@/lib/projections";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4992";

export function ProductList() {
	const [products, setProducts] = useState<ProductCard[]>([]);

	useEffect(() => {
		fetch(`${API_URL}/products`)
			.then((res) => res.json())
			.then((rows: Product[]) => setProducts(rows.map(toProductCard)))
			.catch(console.error);
	}, []);

	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{products.map((product) => (
				<Card key={product.id}>
					<CardHeader>
						<CardTitle>{product.name}</CardTitle>
						<CardDescription>
							{product.brand} · {product.category}
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="flex items-center justify-between">
							<span className="text-2xl font-bold">{formatCurrency(product.price)}</span>
							{product.discountPercent > 0 && (
								<span className="text-sm text-destructive">-{product.discountPercent}%</span>
							)}
						</div>
						<p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
						<div className="mt-3 flex items-center gap-2 text-sm">
							<span>{product.available ? "Available" : "Unavailable"}</span>
							<span>·</span>
							<span>SKU: {product.sku}</span>
						</div>
					</CardContent>
				</Card>
			))}
		</div>
	);
}
