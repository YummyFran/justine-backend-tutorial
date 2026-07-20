import express from "express"
import { user } from "./database/user.js"
import api from "./api.js"

const app = express()

app.use("/api", api)

app.listen(8000)