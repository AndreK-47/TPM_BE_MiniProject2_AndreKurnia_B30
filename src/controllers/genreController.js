import prisma from "../utils/prismaClient.js";
import { AppError, sendNoContent, sendSuccess } from "../utils/response.js";

// GET /api/genres  (?withAnimes=true untuk menyertakan daftar anime)
export async function getAllGenres(req, res, next) {
    try {
        const include = req.query.withAnimes === "true"
            ? { animes: true }
            : { _count: { select: { animes: true } } };

        const genres = await prisma.genre.findMany({
            include,
            orderBy: { name: "asc" }
        });

        sendSuccess(res, genres, "Daftar genre berhasil diambil.");
    } catch (error) {
        next(error);
    }
}

// GET /api/genres/:id
export async function getGenreById(req, res, next) {
    try {
        const genre = await prisma.genre.findUnique({
            where: { id: req.params.id },
            include: { animes: true }
        });

        if (!genre) {
            throw new AppError(404, `Genre dengan id ${req.params.id} tidak ditemukan.`);
        }

        sendSuccess(res, genre, "Detail genre berhasil diambil.");
    } catch (error) {
        next(error);
    }
}

// POST /api/genres
export async function createGenre(req, res, next) {
    try {
        const genre = await prisma.genre.create({ data: req.body });
        sendSuccess(res, genre, "Genre berhasil ditambahkan.", 201);
    } catch (error) {
        next(error);
    }
}

// PUT/PATCH /api/genres/:id
export async function updateGenre(req, res, next) {
    try {
        const genre = await prisma.genre.update({
            where: { id: req.params.id },
            data: req.body
        });
        sendSuccess(res, genre, "Genre berhasil diperbarui.");
    } catch (error) {
        next(error);
    }
}

// DELETE /api/genres/:id  (ditolak 409 jika masih memiliki anime)
export async function deleteGenre(req, res, next) {
    try {
        await prisma.genre.delete({ where: { id: req.params.id } });
        sendNoContent(res);
    } catch (error) {
        next(error);
    }
}