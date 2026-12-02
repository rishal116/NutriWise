import "./configs/env";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import session from "express-session";
import MongoStore from "connect-mongo";

import userRoutes from "./routes/user";
import adminRoutes from "./routes/admin";
import nutritionistRoutes from "./routes/nutritionist";
import chatRoutes from "./routes/chat";
import publicRoutes from "./routes/public";
import postRoutes from "./routes/post";
import resourceRoutes from "./routes/resource";
import sessionRoomRoutes from "./routes/session-room/session-room.routes";

import { errorMiddleware } from "./middlewares/error.middleware";
import { notificationRoutes, stripeRoutes } from "./routes/common";

const app = express();

const isProduction = process.env.NODE_ENV === "production";
const mongoUri = process.env.MONGO_URI;

if (!mongoUri) {
  throw new Error("MONGO_URI is required");
}

if (isProduction && !process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is required in production");
}

app.set("trust proxy", 1);

app.use((_req, res, next) => {
  res.setHeader(
    "Cache-Control",
    "no-store, no-cache, must-revalidate, private",
  );
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");

  next();
});

app.use("/stripe", express.raw({ type: "application/json" }), stripeRoutes);

app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: mongoUri,
      collectionName: "express_sessions",
      ttl: 60 * 60 * 24,
    }),
    cookie: {
      secure: isProduction,
      httpOnly: true,
      sameSite: isProduction ? "none" : "lax",
    },
  }),
);

app.use("/api/public", publicRoutes);
app.use("/api/session-room", sessionRoomRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/nutritionists", nutritionistRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/resources", resourceRoutes);

app.use(errorMiddleware);

export default app;
