import {Field, InputType} from "type-graphql";

@InputType()
export class CreateUserInput {
    @Field(() => String)
    name: string

    @Field(() => String)
    email: string

    @Field(() => String)
    document: string

    @Field(() => String)
    password: string
}

@InputType()
export class UpdateUserInput {
    @Field(() => String)
    name: string

    @Field(() => String)
    email: string
}

@InputType()
export class passwordChangeInput {
    @Field(() => String)
    newPassword: string
}
