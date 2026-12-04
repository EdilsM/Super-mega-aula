import express, {Request, Response} from 'express';
import routesRoot from './routes/Index';

const app = express()
const port=8181

app.get("/", (req:Request, res: Response) => {
    res.send("Hello World!")
})

app.use(express.json())
app.use("/api/v1", routesRoot)

app.listen(port, () => {
    console.log("Server a rodar na porta ",port)
})