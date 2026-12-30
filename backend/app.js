import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./lib/db.js";
import { POST as auditPOST } from "./app/api/audit/route.js";
import { POST as contactPOST } from "./app/api/contact/route.js";
import {
  GET as reviewsGET,
  POST as reviewsPOST,
  GET_ONE as reviewGET,
  GET_AVATAR as reviewAvatarGET,
  SET_STATUS as reviewSetStatus,
} from "./app/api/reviews/route.js";

dotenv.config({ override: true });

const app = express();
// Vercel sits in front of the app, so the visitor's IP comes from its proxy header.
app.set("trust proxy", 1);
const DEFAULT_PORT = Number(process.env.PORT) || 5000;
const allowedOrigins = [
  "https://amjidads.vercel.app",
  "https://amjidkurmywal.vercel.app",
  "https://www.amjidkurmywal.vercel.app",
  "https://google-ads-portfolio-bknd.vercel.app",
  "http://localhost:5173",
  "http://localhost:8080",
  "http://localhost:3000",
  "http://localhost:4173",
  "http://localhost:5000",
];

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.options("*", cors());
app.use(express.json());

// Connect to Database
connectDB().catch((err) => {
  console.error("⚠️  Failed to connect to database:", err.message);
  console.log("✅ Server will still run without database connection");
});

// Routes
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "AK PPC Backend is running!"
  });
});

app.post("/api/audit", async (req, res) => {
  try {
    const result = await auditPOST({
      json: async () => req.body,
    });
    const data = await result.json();
    res.status(result.status || 200).json(data);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post("/api/contact", async (req, res) => {
  try {
    const result = await contactPOST({
      json: async () => req.body,
    });
    const data = await result.json();
    res.status(result.status || 200).json(data);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

const handleReview = (handler) => async (req, res) => {
  try {
    const result = await handler({
      json: async () => req.body,
      ip: req.ip,
      id: req.params.id,
      token: req.get("Authorization")?.replace(/^Bearer /, ""),
    });
    res.status(result.status).json(await result.json());
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

app.get("/api/reviews", handleReview(reviewsGET));
app.post("/api/reviews", handleReview(reviewsPOST));
app.get("/api/reviews/:id", handleReview(reviewGET));
app.get("/api/reviews/:id/avatar", async (req, res) => {
  const result = await reviewAvatarGET({ id: req.params.id });
  res
    .status(result.status)
    .set(Object.fromEntries(result.headers))
    .send(Buffer.from(await result.arrayBuffer()));
});
app.post("/api/reviews/:id/status", handleReview(reviewSetStatus));

// Health check route
app.get("/health", (req, res) => {
  res.json({ status: "Backend is running!" });
});

// Start Server (try next ports when current one is busy)
const startServer = (portToTry) => {
  const server = app.listen(portToTry, () => {
    console.log(`Backend server running on http://localhost:${portToTry}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      const fallbackPort = portToTry + 1;
      console.warn(
        `Port ${portToTry} is in use. Retrying on port ${fallbackPort}...`
      );
      startServer(fallbackPort);
      return;
    }

    console.error(`Failed to start backend server: ${error.message}`);
    process.exit(1);
  });
};

startServer(DEFAULT_PORT);
