import { Router } from "express";
import userRouter from "./UserRoutes";

const routesRoot = Router()

routesRoot.use(userRouter)

export default routesRoot