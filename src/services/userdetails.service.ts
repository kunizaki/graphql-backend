import {prismaClient} from "../../prisma/prisma";
import {CreateUserDetailsInput} from "../dtos/input/userdetails.input";

export class UserDetailsService {
    async createUserDetails(data: CreateUserDetailsInput, userId: string) {
        const existUserWithThisId = await prismaClient.userDetails.findUnique({where: {userId}})
        if (existUserWithThisId) {
            throw new Error('Usuário já possui informações cadastradas.')
        }

        return prismaClient.userDetails.create({
            data: {
                userId,
                cellphone: data?.cellphone,
                birthDate: data.birthDate,
                photo: data?.photo,
                city: data?.city,
                state: data?.state
            }
        })
    }

    async findUserDetails(id: string) {
        const userDetails = await prismaClient.userDetails.findUnique({where: {userId: id}})
        if (!userDetails) {
            throw new Error('Usuário não possui informações cadastradas.')
        }
        const userInfos = await prismaClient.user.findUnique({where: {id}})
        return {
            ...userInfos,
            cellphone: userDetails.cellphone,
            birthDate: userDetails.birthDate,
            photo: userDetails.photo,
            city: userDetails.city,
            state: userDetails.state
        }
    }

    async updateUserDetails(id: string, data: CreateUserDetailsInput) {
        return prismaClient.userDetails.update({where: {userId: id}, data})
    }
}