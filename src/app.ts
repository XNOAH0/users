import Express = require("express");
import { getUsers,addUsers, updateUser } from "./controllers/userControllers";
import userRoutes from "./routes/userRoutes";

const app = Express();
const port=5000

app.use(Express.json());
        // app.use("/api/users",getUsers)
        // app.use("/api/addusers",addUsers)
        // app.use("/api/updateuser",updateUser)
app.use("/api/users",userRoutes)

app.listen(port,()=> {
    console.log(`Le serveur démarre sur le port ${port}`)
})