// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Announcement from "./models/Announcement.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const router = express.Router();

app.use("/", router);

router.get("/api/announcements", async (req, res) => {
  try {
    const announcements = await Announcement.find();
    res.status(200).send(announcements);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).send({ error: "Route not found" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
