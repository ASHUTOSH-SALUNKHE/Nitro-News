import express from "express";
import SignIn from "../routes/SignIn.js";
import dotenv from "dotenv";
import Login from "../routes/Login.js";
import getNews from "../routes/getNews.js";
import setNews from "../routes/setNews.js";
import getSavedNewsId from "../routes/getSavedNewsId.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();
const port = 3000;

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/signin", SignIn);
app.use("/api/login", Login);

app.use("/api/getnews", getNews);
app.use("/api/setnews", setNews);
app.use("/api/getsavednews", getSavedNewsId);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../../frontend/dist")));

  // Fallback for React Router
  app.get("/*splat", (req, res) => {
    res.sendFile(path.join(__dirname, "../../frontend/dist/index.html"));
  });
}

// Start server if not in test mode
if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    console.log(`Server is Listening on port http://localhost:${port}`);
  });
}
