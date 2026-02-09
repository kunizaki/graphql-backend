import {LoginInput, RegisterInput} from "../dtos/input/auth.input";
import {prismaClient} from "../../prisma/prisma";
import {comparePassword, hashPassword} from "../utils/hash";
import {signJWT} from "../utils/jwt";
import {User} from "@prisma/client";

export class AuthService {
    async register(data: RegisterInput) {
        const existUser = await prismaClient.user.findUnique({where: {email: data.email}})

        if (existUser) {
            throw new Error('E-mail já cadastrado.')
        }

        const passwordHashed = await hashPassword(data.password)

        const user = await prismaClient.user.create({
            data: {
                name: data.name,
                document: data.document,
                email: data.email,
                password: passwordHashed
            }
        })

        return this.generateTokens(user)
    }

    async login(data: LoginInput) {
        const requestProps = data?.document ? {document: data.document} : {email: data.email}
        const userInfos = await prismaClient.user.findUnique({where: requestProps})

        if (!userInfos) {
            throw new Error('Credenciais inválidas.')
        }

        const isValidPassword = await comparePassword(data.password, userInfos.password)

        if (!isValidPassword) {
            throw new Error('Credenciais inválidas.')
        }

        return this.generateTokens(userInfos)
    }

    generateTokens(user: User) {
        const token = signJWT({id: user.id, email: user.email}, '1d')
        const refreshToken = signJWT({id: user.id, email: user.email}, '7d')
        return {token, refreshToken, user}
    }
}