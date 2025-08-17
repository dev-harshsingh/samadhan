import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
const app = express();
dotenv.config();

connectDb();

app.use(express.json());
app.use("/api/users", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/admin", adminRoutes);


app.get("/", (req, res) => {
  res.send("Jai Sri Ram");
});

app.listen(process.env.PORT || 6000, () =>
  console.log(`ServerStarted at: http://localhost:${process.env.PORT || 6000}`)
);
