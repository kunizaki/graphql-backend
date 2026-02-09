import {Field, GraphQLISODateTime, ID, ObjectType} from "type-graphql";
import {UserDetailsModel} from "./userdetails.model";

@ObjectType()
export class UserModel {
    @Field(() => ID)
    id!: string

    @Field(() => String)
    name!: string

    @Field(() => String)
    email!: string

    @Field(() => String)
    document!: string

    @Field(() => String)
    password!: string

    @Field(() => GraphQLISODateTime)
    createdAt!: Date

    @Field(() => GraphQLISODateTime)
    updatedAt!: Date

    @Field(() => String, {nullable: true})
    userDetails?: UserDetailsModel
}