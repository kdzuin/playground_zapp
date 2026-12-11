/**
 * A row of the `users` table, exactly as SQLite returns it.
 * Mirrors the schema in apps/api/src/database/database.service.ts — keep them in sync.
 *
 * SQLite has no boolean or date types: flags are 0 | 1, timestamps are
 * `YYYY-MM-DD HH:MM:SS` strings. Consumers that want friendlier shapes
 * should bake them with a transformer instead of changing this type.
 */
export interface User {
	id: number;
	name: string;
	email: string;
	phone: string | null;
	avatar_url: string | null;
	/** No CHECK constraint in the DB; seeded values are "admin" and "customer". */
	role: string;
	is_active: 0 | 1;
	created_at: string;
	updated_at: string;
}

/** Body accepted by POST /users. */
export interface CreateUserInput {
	name: string;
	email: string;
	phone?: string;
}
