import {Field, InputType} from "type-graphql";

@InputType()
export class RegisterInput {
    @Field(() => String)
    name: string

    @Field(() => String)
    email: string

    @Field(() => String)
    document: string

    @Field(() => String)
    cellphone: string

    @Field(() => String)
    password: string
}

@InputType()
export class LoginInput {
    @Field(() => String, {nullable: true})
    email?: string

    @Field(() => String, {nullable: true})
    document?: string

    @Field(() => String)
    password: string
}