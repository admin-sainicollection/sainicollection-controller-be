import express from "express";
import cors from "cors";
import helmet from "helmet";  
import messageRoutes from "./modules/message/message.route.js"

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/sainicollection/v1/api", messageRoutes);

// ✅ fix: add req
app.get("/", (req, res) => {
  res.send("Hey, I am ready to serve a SC Dashboard");
});

export default app;