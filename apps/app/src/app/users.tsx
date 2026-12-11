import type { User } from "@zapp/types";
import { formatDate } from "@zapp/utils";
import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { ListItem, Separator, Text, YStack } from "tamagui";
import { toUserListItem, type UserListItem } from "@/lib/projections";

const API_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:4992";

export default function UsersScreen() {
	const [users, setUsers] = useState<UserListItem[]>([]);

	useEffect(() => {
		fetch(`${API_URL}/users`)
			.then((res) => res.json())
			.then((rows: User[]) => setUsers(rows.map(toUserListItem)))
			.catch(console.error);
	}, []);

	return (
		<YStack flex={1}>
			<FlatList
				data={users}
				keyExtractor={(item) => String(item.id)}
				ItemSeparatorComponent={() => <Separator />}
				renderItem={({ item }) => (
					<ListItem title={item.name} subTitle={item.email}>
						<Text fontSize="$2" color="$gray10">
							{item.role} · {formatDate(item.createdAt)}
						</Text>
					</ListItem>
				)}
			/>
		</YStack>
	);
}
