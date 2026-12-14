import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
	try {
		const conn = await mongoose.connect(ENV.DB_URL);
		console.log(`Database connected: ${conn.connection.host}`);
	} catch (error) {
		console.error("Failed to connect to MongoDB:", error);
		process.exit(1);
	}
};
