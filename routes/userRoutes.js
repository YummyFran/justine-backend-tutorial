import express from "express"
import { user } from "../database/user.js"

const router = express.Router()

router.get("/", (req, res) =>{
    res.json({
        success: true,
        message: "goods",
        data: user
    })
})

export default router