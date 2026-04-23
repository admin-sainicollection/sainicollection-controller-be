import express from "express";
import cors from "cors";
import helmet from "helmet";  

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

app.use(cors());
app.use(express.json());

// ✅ fix: add req
app.get("/", (req, res) => {
  res.send("Hey, I am ready to serve a SC Dashboard");
});

export default app;