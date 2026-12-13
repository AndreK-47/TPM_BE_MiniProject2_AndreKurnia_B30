import cors from "cors";
import express from "express";
import { config } from "./src/config/app.config.js";
import { errorHandler, notFoundHandler } from "./src/middlewares/errorHandler.js";
import routes from "./src/routes/index.js";

const app = express();

// CORS: izinkan frontend (origin berbeda) memanggil API
app.use(cors({ origin: config.corsOrigins }));
app.use(express.json());

app.use("/api", routes);

// Harus paling akhir, setelah semua rute
app.use(notFoundHandler);
app.use(errorHandler);

export default app;