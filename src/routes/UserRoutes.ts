import { Router, Request, Response } from "express";
import { UserController } from "../controllers/UserController";

const userRouter = Router()
const userController = new UserController()

userRouter.post("/user",  (req: Request, res: Response) =>{
    userController.create(req, res)
})
userRouter.get("/user",  (req: Request, res: Response) =>{
    userController.findAllUsers(req, res)
})
userRouter.get("/user/:id",  (req: Request, res: Response) =>{
    userController.findById(req, res)
})
userRouter.put("/user/:id",  (req: Request, res: Response) =>{
    userController.update(req, res)
})
userRouter.delete("/user/:id",  (req: Request, res: Response) =>{
    userController.delete(req, res)
})

export default userRouter
