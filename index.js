import express from "express";
import uploadRoutes from "./routes/upload.route.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
dotenv.config();

const Port = process.env.PORT || 4000;
const app = express();
app.use(express.json()); //middleware
app.use(express.urlencoded()); // this is for working with x-www-form-urlencoded
app.use(cookieParser());

app.use(uploadRoutes);

app.get("/health", async (req, res) => {
  res.send({ message: "Health Ok!" });
});

app.listen(Port, () => {
  console.log(`App is listening on port: ${Port}`);
});
