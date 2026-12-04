import { UserService } from "../services/UserService";
import { Request, Response} from "express"
import { IUser } from "../types/user";
export class UserController {
    private userService = new UserService()

    async create(req: Request, res: Response){
        try{
            const data: IUser = req.body
            const result = await this.userService.create(data) 
            return res.status(201).json({
                mensage: 'User criado com suceddo',
                result
            })
        }
        catch (error){
            console.log("error::::", error)
            return res.status(400).json({
                mesage: 'Erro ao criar um utilizador',
                error
            })
        }

    }

    async findAllUsers(req: Request, res: Response){
        try {
            const result = await this.userService.getAll()
            return res.status(201).json({
                mensage: 'Sucesso',
                result
            })
        }
        catch (error) {
            console.log("error::::", error)
            return res.status(400).json({
                mensage: '',
                error
            })
        }
    }

    async findById(req: Request, res: Response){
        try{
            const id = Number(req.params.id)
            const result = await this.userService.getById(id)
            return res.status(201).json({
                mensage: 'Sucesso',
                result
            })
        } 
        catch (error) {
            console.log("error::::", error)
            return res.status(400).json({
                mensage: '',
                error
            })
        }
    }

    async update(req: Request, res: Response){
        try{
            const id = Number(req.params.id)
            const data:IUser = req.body
            const result = await this.userService.update(data,id)
            return res.status(201).json({
                mensage: 'Sucesso',
                result
            })
        } 
        catch (error) {
            console.log("error::::", error)
            return res.status(400).json({
                mensage: '',
                error
            })
        }
    }  
    
    async delete(req: Request, res: Response){
        try{
            const id = Number(req.params.id)
            const result = await this.userService.delete(id)
            return res.status(201).json({
                mensage: 'Sucesso',
                result
            })
        } 
        catch (error) {
            console.log("error::::", error)
            return res.status(400).json({
                mensage: '',
                error
            })
        }
    } 
}