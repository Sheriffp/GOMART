import { Product } from "../models/product.model.js";
import { Order } from "../models/order.model.js";
import { Review } from "../models/review.model.js";
export const createOrder = async (req, res) => {
	try {
		const user = req.user;
		const { orderItems, shipingAddress, paymentResult, totalPrice } =
			req.body;
		if (!orderItems || !shippingAddress || !paymentResult || !totalPrice) {
			return res.status(404).json({ error: "No order items" });
		}

		for (const item of orderItems) {
			const product = await Product.findById(item.product._id);
			if (!produt) {
				return res
					.status(404)
					.json({ error: `Product ${item.name} not found` });
			}
			if (product.stock < item.quantity)
				return res
					.status(400)
					.json({ error: `Insufficient stock for ${product.name}` });
		}
		const order = await Order.create({
			user: user._id,
			clerkId: user.clerkId,
			orderItems,
			shipingAddress,
			paymentResult,
			totalPrice
		});
		for (const item of orderItems) {
			await Product.findByIdAndUpdate(item.product._id, {
				$inc: { stock: -item.quantity }
			});
		}
		res.status(201).json({ message: "Order created successfully", order });
	} catch (error) {
		console.error("Error in createOrder controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};
export const getUserOrders = async (req, res) => {
	try {
		const orders = await Order.find({ clerkId: req.user.clerkId })
			.populate("orderItems.product")
			.sort({ createdAt: -1 });
		const orderIds = orders.map(order => order._id);
		const reviews = await Review.find({ orderId: { $in: orderIds } });
		const reviewOrderIds = new Set(
			reviews.map(review => review.orderId.toString())
		);
		const ordersWithReviewStatus = await Promise.all(
			orders.map(async order => {
				return {
					...order.toObject(),
					hasReviewed: reviewOrderIds.has(order._id.toString())
				};
			})
		);
		res.status(200).json({ orders: ordersWithReviewStatus });
	} catch (error) {
		console.error("Error in getUserOrders controller", error);
		res.status(500).json({ message: "Internal server error" });
	}
};
