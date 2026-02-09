import {createParameterDecorator, ResolverData} from "type-graphql";
import {GraphQLContext} from "../context";
import {User} from "@prisma/client";
import {prismaClient} from "../../../prisma/prisma";

export const GqlUser = () => {
    return createParameterDecorator(async ({ context }: ResolverData<GraphQLContext>): Promise<User | null> => {
        if (!context || !context.user) {
            return null;
        }

        try {
            const user = await prismaClient.user.findUnique({where: {id: context.user}});
            if (!user) {
                return null;
            }
            return user;
        } catch (error) {
            console.error("Erro ao instanciar o GqlUser:", error);
            return null;
        }
    })
};