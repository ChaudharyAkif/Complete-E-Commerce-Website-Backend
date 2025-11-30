import express from "express";
import env from "dotenv";
import morgan from "morgan";
import connectDB from "./config/db.js";
import authrouter from "./routes/authRoutes.js";
import cors from "cors";
import categoryroute from "./routes/categoryRoutes.js";
env.config();
let { PORT } = process.env;

let app = express();
connectDB();
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Wellcome to e commerce spp");
});

app.use("/api/vi/auth", authrouter);
app.use("/api/vi/category", categoryroute);
app.listen(PORT, () => {
  console.log(`server is runing on PORT ${PORT}`);
});
