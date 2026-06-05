import "reflect-metadata";
import express from "express";
import type { Request, Response } from "express";
import os from "os";
import si from "systeminformation";
import path from "path";
import dotenv from "dotenv";
import { AppDataSource } from "./data-source.js";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.resolve("frontend/dist")));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

app.get("/sys", async (_req: Request, res: Response) => {
  const battery = await si.battery();
  res.json({
    battery: `${battery.percent}%`,
    charging: battery.isCharging,
    platform: os.platform(),
    architecture: os.arch(),
    cpuCores: os.cpus().length,
    totalRAM: `${(os.totalmem() / 1024 ** 3).toFixed(2)} GB`,
    freeRAM: `${(os.freemem() / 1024 ** 3).toFixed(2)} GB`,
    hostname: os.hostname(),
  });
});

const distPath = path.resolve("frontend/dist");
app.get("*", (_req: Request, res: Response) => {
  res.sendFile(path.join(distPath, "index.html"));
});

AppDataSource.initialize()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error("Failed to connect to database:", err);
  });
