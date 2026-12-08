import express, {Request, Response} from 'express';
import routesRoot from './routes/Index';
import cors from "cors";

const app = express()
const port=8181

app.use(express.json())
app.use(cors());
app.get("/", (req:Request, res: Response) => {
    res.send("Hello World!")
})


app.use("/api/v1", routesRoot)

app.listen(port, () => {
    console.log("Server a rodar na porta ",port)
})