import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import branchRoutes from './interfaces/routes/branch.routes'
export const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/branch", branchRoutes);

app.get("/", (req, res) => {
  res.send("🚀 Store Management Backend is running");
});
