import {Field, InputType} from "type-graphql";

@InputType()
export class CreateUserDetailsInput {
    @Field(() => String, {nullable: true})
    cellphone: string

    @Field(() => String, {nullable: true})
    birthDate: string

    @Field(() => String, {nullable: true})
    photo: string

    @Field(() => String, {nullable: true})
    city: string

    @Field(() => String, {nullable: true})
    state: string
}

@InputType()
export class UpdateUserDetailsInput {
    @Field(() => String, {nullable: true})
    cellphone: string

    @Field(() => String, {nullable: true})
    birthDate: string

    @Field(() => String, {nullable: true})
    photo: string

    @Field(() => String, {nullable: true})
    city: string

    @Field(() => String, {nullable: true})
    state: string
}
