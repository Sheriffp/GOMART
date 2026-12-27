import { Router } from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getUserOrders, createOrder } from "../controllers/order.controller.js";

const router = Router();

router.use(protectRoute);

router.post("/", createOrder);
router.get("/", getUserOrders);

export default router;
