
class OrderController {
    async getOrders(req, res) {
        res.json({
            success: true,
            message: "order successfully fetch",
            data: orders
        })
    }

    async getOrderById(req, res) {
        const { id } = req.params

        //logic for getting order by id
        let order;
        for (let i = 0; i < orders.length; i++) {
            if (orders[i].id == id) order = orders[i]
        }

        if (!order) {
            res.status(404).json({
                success: false,
                message: "Order not found"
            })
            return
        }

        res.json({
            success: true,
            message: "order successfully fetch",
            data: order

        })
    }
}

export default new OrderController()