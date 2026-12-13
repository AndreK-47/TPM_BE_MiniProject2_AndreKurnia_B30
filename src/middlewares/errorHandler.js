import { AppError, sendError } from "../utils/response.js";

// Rute yang tidak ditemukan
export function notFoundHandler(req, res, next) {
    next(new AppError(404, `Rute ${req.method} ${req.originalUrl} tidak ditemukan.`));
}

// Middleware error global: menerjemahkan AppError, error Prisma, dan JSON invalid
export function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof AppError) {
        return sendError(res, err.statusCode, err.message, err.details);
    }

    // Body JSON rusak (dilempar oleh express.json())
    if (err.type === "entity.parse.failed") {
        return sendError(res, 400, "Format JSON pada body request tidak valid.");
    }

    // Error Prisma yang sudah dikenal
    switch (err.code) {
        case "P2002":
            return sendError(res, 409, "Data dengan nilai tersebut sudah ada (duplikat).");
        case "P2003":
            return sendError(res, 409, "Operasi ditolak karena data masih berelasi dengan data lain atau relasi tidak valid.");
        case "P2025":
            return sendError(res, 404, "Data tidak ditemukan.");
    }

    console.error(err);
    return sendError(res, 500, "Terjadi kesalahan pada server.");
}