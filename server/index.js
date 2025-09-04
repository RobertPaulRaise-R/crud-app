import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productRoutes from "./productRoutes.js";

const connectDb = () => {
  mongoose
    .connect("mongodb://localhost:27017/crud-app")
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("MongoDB connection error", err));
};
connectDb();

const PORT = 3000;

const app = express();

app.use(cors());

app.use("/products", productRoutes);

app.listen(PORT, () => {
    console.log("App is running on port 3000");
});
