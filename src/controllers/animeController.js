import prisma from "../utils/prismaClient.js";
import { STATUS_ENUM_TO_LABEL, STATUS_LABEL_TO_ENUM } from "../middlewares/validator.js";
import { AppError, sendNoContent, sendSuccess } from "../utils/response.js";

// Prisma mengembalikan nama enum (PLAN_TO_WATCH); API mengirim label ("Plan to Watch")
function toResponse(anime) {
    return { ...anime, status: STATUS_ENUM_TO_LABEL[anime.status] ?? anime.status };
}

// Memastikan genre tujuan ada sebelum anime dibuat/diubah
async function assertGenreExists(genreId) {
    const genre = await prisma.genre.findUnique({ where: { id: genreId } });
    if (!genre) {
        throw new AppError(400, `Genre dengan id ${genreId} tidak ditemukan.`);
    }
}

// GET /api/animes  (filter opsional: ?genreId=&status=&search=)
export async function getAllAnimes(req, res, next) {
    try {
        const { genreId, status, search } = req.query;
        const where = {};

        if (genreId !== undefined) {
            const id = Number(genreId);
            if (!Number.isInteger(id) || id <= 0) {
                throw new AppError(400, "Query genreId harus berupa bilangan bulat positif.");
            }
            where.genreId = id;
        }

        if (status !== undefined) {
            if (!Object.hasOwn(STATUS_LABEL_TO_ENUM, status)) {
                throw new AppError(400, `Query status harus salah satu dari: ${Object.keys(STATUS_LABEL_TO_ENUM).join(", ")}.`);
            }
            where.status = STATUS_LABEL_TO_ENUM[status];
        }

        if (typeof search === "string" && search.trim() !== "") {
            where.title = { contains: search.trim() };
        }

        const animes = await prisma.anime.findMany({
            where,
            include: { genre: true },
            orderBy: { id: "asc" }
        });

        sendSuccess(res, animes.map(toResponse), "Daftar anime berhasil diambil.");
    } catch (error) {
        next(error);
    }
}

// GET /api/animes/:id
export async function getAnimeById(req, res, next) {
    try {
        const anime = await prisma.anime.findUnique({
            where: { id: req.params.id },
            include: { genre: true }
        });

        if (!anime) {
            throw new AppError(404, `Anime dengan id ${req.params.id} tidak ditemukan.`);
        }

        sendSuccess(res, toResponse(anime), "Detail anime berhasil diambil.");
    } catch (error) {
        next(error);
    }
}

// POST /api/animes
export async function createAnime(req, res, next) {
    try {
        await assertGenreExists(req.body.genreId);

        const anime = await prisma.anime.create({
            data: req.body,
            include: { genre: true }
        });

        sendSuccess(res, toResponse(anime), "Anime berhasil ditambahkan.", 201);
    } catch (error) {
        next(error);
    }
}

// PUT/PATCH /api/animes/:id
export async function updateAnime(req, res, next) {
    try {
        if (req.body.genreId !== undefined) {
            await assertGenreExists(req.body.genreId);
        }

        const anime = await prisma.anime.update({
            where: { id: req.params.id },
            data: req.body,
            include: { genre: true }
        });

        sendSuccess(res, toResponse(anime), "Anime berhasil diperbarui.");
    } catch (error) {
        next(error);
    }
}

// DELETE /api/animes/:id
export async function deleteAnime(req, res, next) {
    try {
        await prisma.anime.delete({ where: { id: req.params.id } });
        sendNoContent(res);
    } catch (error) {
        next(error);
    }
}