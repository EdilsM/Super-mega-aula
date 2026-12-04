import { PrismaClient } from "@prisma/client";
import { IUser } from "../types/user";

const prisma = new PrismaClient()

export class UserService {

    async create(data: IUser){
        const result = await prisma.user.create({data: data})
        return result
    }
    async getAll(){
        const result = await prisma.user.findMany()
        return result
    }

    async getById(id:number){
        const result = await prisma.user.findFirst({
            where:{id}
        })
        return result
    }

    async update(data:IUser, id:number){
        const result = await prisma.user.update({
            data: data, 
            where: {id}
        })
        return result
    }

    async delete(id:number){
        const result = await prisma.user.delete({
            where:(id)
        })
        return result
    }
}