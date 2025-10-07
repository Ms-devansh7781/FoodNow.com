import express from "express";
import authMiddleware from './../middleware/auth.js';
import { placeOrder, userOrders, listOrders, updateStatus } from "../controllers/orderController.js";

const orderRouter = express.Router();

// Place COD order
orderRouter.post("/place", authMiddleware, placeOrder);

// Get orders of logged-in user
orderRouter.post("/userorders", authMiddleware, userOrders);

// Admin: list all orders
orderRouter.get("/list", authMiddleware, listOrders);

// Admin: update order status
orderRouter.post("/status", authMiddleware, updateStatus);

export default orderRouter;
