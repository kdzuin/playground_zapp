import type { Product } from "@zapp/types";
import { formatCurrency } from "@zapp/utils";
import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { Card, H4, Paragraph, Separator, Text, XStack, YStack } from "tamagui";
import { type ProductListItem, toProductListItem } from "@/lib/projections";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:4992";

export default function ProductsScreen() {
	const [products, setProducts] = useState<ProductListItem[]>([]);

	useEffect(() => {
		fetch(`${API_URL}/products`)
			.then((res) => res.json())
			.then((rows: Product[]) => setProducts(rows.map(toProductListItem)))
			.catch(console.error);
	}, []);

	return (
		<YStack flex={1} padding="$2">
			<FlatList
				data={products}
				keyExtractor={(item) => String(item.id)}
				ItemSeparatorComponent={() => <Separator marginVertical="$2" />}
				renderItem={({ item }) => (
					<Card padding="$4">
						<H4>{item.name}</H4>
						<XStack gap="$2" alignItems="center">
							<Text fontSize="$6" fontWeight="bold">
								{formatCurrency(item.price)}
							</Text>
							<Text fontSize="$2" color="$gray10">
								{item.brand} · {item.category}
							</Text>
						</XStack>
						{item.description && (
							<Paragraph size="$2" color="$gray11" marginTop="$1">
								{item.description}
							</Paragraph>
						)}
						<Text fontSize="$2" marginTop="$2" color={item.available ? "$green10" : "$red10"}>
							{item.available ? "Available" : "Unavailable"}
						</Text>
					</Card>
				)}
			/>
		</YStack>
	);
}
