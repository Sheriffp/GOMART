import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

// app.use((req, res, next) => {
// 	console.log("REQUEST RECEIVED:", req.method, req.originalUrl);
// 	next();
// });

app.get("/api/health", (req, res) => {
	res.status(200).json({ message: "Success" });
});

app.listen(3000, () => console.log("Server is running"));
