import {Arg, Mutation, Query, Resolver, UseMiddleware} from "type-graphql";
import {UserModel} from "../dtos/models/user.model";
import {UserService} from "../services/user.service";
import {IsAuth} from "../middlewares/auth.middleware";
import {CreateUserInput, passwordChangeInput} from "../dtos/input/user.input";
import {GqlUser} from "../graphql/decorators/user.decorator";
import {User} from "@prisma/client";

@Resolver(() => UserModel)
export class UserResolver {
    private userService = new UserService()

    @Mutation(() => UserModel)
    async createUser(@Arg('data', () => CreateUserInput) data: CreateUserInput): Promise<UserModel> {
        return this.userService.createUser(data)
    }

    @Mutation(() => UserModel)
    @UseMiddleware(IsAuth)
    async updateUser(
        @Arg('data', () => CreateUserInput) data: CreateUserInput,
        @GqlUser() user: User
    ): Promise<UserModel> {
        return this.userService.updateUser(user.id, data)
    }

    @Mutation(() => UserModel)
    @UseMiddleware(IsAuth)
    async changePassword(
        @Arg('data', () => passwordChangeInput) data: passwordChangeInput,
        @GqlUser() user: User
    ): Promise<UserModel> {
        return this.userService.changePassword(user.id, data.newPassword)
    }

    @Query(() => UserModel)
    @UseMiddleware(IsAuth)
    async getUser(
        @Arg('id', () => String) id: string
    ): Promise<UserModel> {
        return this.userService.findUser(id)
    }
}