import {Arg, Mutation, Query, Resolver, UseMiddleware} from "type-graphql";
import {IsAuth} from "../middlewares/auth.middleware";
import {GqlUser} from "../graphql/decorators/user.decorator";
import {User} from "@prisma/client";
import {UserDetailsService} from "../services/userdetails.service";
import {CreateUserDetailsInput} from "../dtos/input/userdetails.input";
import {UserDetailsModel} from "../dtos/models/userdetails.model";

@Resolver(() => UserDetailsModel)
export class UserDetailsResolver {
    private userDetailsService = new UserDetailsService()

    @Mutation(() => UserDetailsModel)
    @UseMiddleware(IsAuth)
    async createUserDetails(
        @Arg('data', () => CreateUserDetailsInput) data: CreateUserDetailsInput,
        @GqlUser() user: User
    ): Promise<UserDetailsModel> {
        return this.userDetailsService.createUserDetails(data, user.id)
    }

    @Mutation(() => UserDetailsModel)
    @UseMiddleware(IsAuth)
    async updateUserDetails(
        @Arg('data', () => CreateUserDetailsInput) data: CreateUserDetailsInput,
        @GqlUser() user: User
    ): Promise<UserDetailsModel> {
        return this.userDetailsService.updateUserDetails(user.id, data)
    }

    @Query(() => UserDetailsModel)
    @UseMiddleware(IsAuth)
    async getUserDetails(
        @GqlUser() user: User
    ): Promise<UserDetailsModel> {
        return this.userDetailsService.findUserDetails(user.id)
    }
}