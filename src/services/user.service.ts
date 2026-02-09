import {prismaClient} from "../../prisma/prisma";
import {CreateUserInput} from "../dtos/input/user.input";
import {hashPassword} from "../utils/hash";

export class UserService {
    async createUser(data: CreateUserInput) {
        const existUserWithThisEmail = await prismaClient.user.findUnique({where: {email: data.email}})
        const existUserWithThisDocument = await prismaClient.user.findUnique({where: {document: data.document}})
        if (existUserWithThisEmail || existUserWithThisDocument) {
            throw new Error('Usuário já existe')
        }

        const passwordHashed = await hashPassword(data.password)

        return prismaClient.user.create({
            data: {
                name: data.name,
                email: data.email,
                document: data.document,
                password: passwordHashed,
            }
        })
    }

    async findUser(id: string) {
        const user = await prismaClient.user.findUnique({where: {id}})
        if (!user) {
            throw new Error('Usuário não existe')
        }
        return user
    }

    async updateUser(id: string, data: CreateUserInput) {
        const actualUserInfos = await this.findUser(id)
        if (actualUserInfos.email !== data.email) {
            const existUserWithThisEmail = await prismaClient.user.findUnique({where: {email: data.email}})
            if (existUserWithThisEmail) {
                throw new Error('Já existe um usuário com esse email')
            }
        }
        if (actualUserInfos.document !== data.document) {
            const existUserWithThisDocument = await prismaClient.user.findUnique({where: {document: data.document}})
            if (existUserWithThisDocument) {
                throw new Error('Já existe um usuário com esse documento')
            }
        }

        return prismaClient.user.update({where: {id}, data})
    }

    async changePassword(id: string, newPassword: string) {
        const passwordHashed = await hashPassword(newPassword)
        return prismaClient.user.update({where: {id}, data: {password: passwordHashed}})
    }
}