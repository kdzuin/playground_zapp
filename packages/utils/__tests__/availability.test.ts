import { describe, expect, it } from "vitest";
import { isAvailable } from "../src/availability";

describe("isAvailable", () => {
	it("is available when stock quantity is positive", () => {
		expect(isAvailable({ stock_quantity: 1 })).toBe(true);
	});

	it("is not available when stock quantity is zero", () => {
		expect(isAvailable({ stock_quantity: 0 })).toBe(false);
	});

	it("is not available when stock quantity is negative", () => {
		expect(isAvailable({ stock_quantity: -1 })).toBe(false);
	});
});
