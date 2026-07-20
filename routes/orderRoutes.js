import express from "express"
import { orders } from "../database/orders.js"
import orderController from "../controllers/orderController.js"


const router = express.Router()

router.get("/", orderController.getOrders)
router.get("/:id", orderController.getOrderById)

export default router