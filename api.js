import express from "express"
const router = express.Router()

import orderRoutes from "./routes/orderRoutes.js"
import userRoutes from "./routes/userRoutes.js"

router.use('/orders', orderRoutes)
router.use('/user', userRoutes)

export default router