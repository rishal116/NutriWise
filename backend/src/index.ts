import "dotenv/config";

import http, { type Server as HTTPServer } from "node:http";
import app from "./app";
import connectDB from "./configs/db";
import { initializeSocket } from "./infrastructures/socket/socket.server";
import morgan from "morgan";
import { loggerStream } from "./utils/logger";
import { startCrons } from "./crons";

const PORT = Number(process.env.PORT) || 5000;

app.use(
  morgan("combined", {
    stream: loggerStream,
  }),
);

async function startServer(): Promise<void> {
  await connectDB();

  startCrons();

  const server: HTTPServer = http.createServer(app);

  initializeSocket(server);

  server.listen(PORT, () => {
    console.log(`HTTP server running at http://localhost:${PORT}`);
  });
}

void startServer();
