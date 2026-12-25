import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
	product: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Product",
		required: true
	},
	name: { type: String, required: true },
	price: { type: Number, min: 0, required: true },
	quantity: { type: Number, min: 1, required: true },
	image: { type: String, required: true }
});

const shippingAdressSchema = new mongoose.Schema({
	fullName: { type: String, required: true },
	streetAddress: { type: String, required: true },
	city: { type: String, required: true },
	state: { type: String, required: true },
	zipCode: { type: String, required: true },
	phonNumber: { type: String, required: true }
});

const orderSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true
		},
		clerkId: { type: String, required: true },
		orderItems: [orderItemSchema],
		shippingAdress: { type: shippingAdressSchema, required: true },
		paymentResult: { id: String, status: String },
		totalPrice: { type: Number, required: true, min: 0 },
		status: {
			type: String,
			enum: ["pending", "shipped", "delivered"],
			default: "pending"
		},
		shippedAt: { type: Date },
		deliveredAt: { type: Date }
	},
	{ timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);
