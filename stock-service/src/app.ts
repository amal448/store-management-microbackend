import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import stockRequestRoutes from './interfaces/routes/stockRequest.routes'

export const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/stock", stockRequestRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Store Management Backend is running");
});
