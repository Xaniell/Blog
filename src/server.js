import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler } from "./middlewares/errorMiddleware.js";
import cookieParser from "cookie-parser";


const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// health check route
app.get("/", (req, res) => {
  res.send("Welcome to the Blog API. The API is running successfully" );
});
// Routes
app.use("/api/v1/user", userRoutes);

app.use(errorHandler);
// Database & Server Startup
const PORT = process.env.PORT || 4000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}!!!!!!!!!`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });
