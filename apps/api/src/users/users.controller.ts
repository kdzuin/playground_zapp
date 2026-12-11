import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import type { CreateUserInput } from "@zapp/types";
import { UsersService } from "./users.service";

@Controller("users")
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Get()
	findAll() {
		return this.usersService.findAll();
	}

	@Get(":id")
	findById(@Param("id") id: string) {
		return this.usersService.findById(Number(id));
	}

	@Post()
	create(@Body() body: CreateUserInput) {
		return this.usersService.create(body);
	}
}
