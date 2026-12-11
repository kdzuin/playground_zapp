import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import type { CreateProductInput } from "@zapp/types";
import { ProductsService } from "./products.service";

@Controller("products")
export class ProductsController {
	constructor(private readonly productsService: ProductsService) {}

	@Get()
	findAll() {
		return this.productsService.findAll();
	}

	@Get(":id")
	findById(@Param("id") id: string) {
		return this.productsService.findById(Number(id));
	}

	@Post()
	create(@Body() body: CreateProductInput) {
		return this.productsService.create(body);
	}
}
