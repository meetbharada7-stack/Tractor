import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import tractorRouter from "./routers/tractorRouter.js";

const app = express();
const port = process.env.PORT || 2020;

// Middleware runs before routes so React can call this API.
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Tractor Portal API is running." });
});

app.get("/about", (req, res) => {
  res.json({ project: "Tractor Portal", purpose: "Browse and manage tractors for sale." });
});

app.get("/api", (req, res) => {
  res.json({ endpoints: ["/api/tractors", "/api/tractors/:id"] });
});

app.use("/api/tractors", tractorRouter);

// The API starts only after MongoDB connects successfully.
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tractor_portal")
  .then(() => {
    console.log("Connected to MongoDB.");
    app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  });

