import {Field, GraphQLISODateTime, ID, ObjectType} from "type-graphql";

@ObjectType()
export class UserDetailsModel {
    @Field(() => ID)
    id!: string

    @Field(() => String, {nullable: true})
    cellphone?: string

    @Field(() => GraphQLISODateTime, {nullable: true})
    birthDate?: Date

    @Field(() => String, {nullable: true})
    photo?: string

    @Field(() => String, {nullable: true})
    city?: string

    @Field(() => String, {nullable: true})
    state?: string
}