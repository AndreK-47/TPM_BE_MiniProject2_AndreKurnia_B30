import { AppError } from "../utils/response.js";

// Status tontonan yang diterima API (label sama dengan dropdown frontend)
export const STATUS_LABEL_TO_ENUM = {
    "Plan to Watch": "PLAN_TO_WATCH",
    "Watching": "WATCHING",
    "Completed": "COMPLETED",
    "Dropped": "DROPPED"
};

export const STATUS_ENUM_TO_LABEL = Object.fromEntries(
    Object.entries(STATUS_LABEL_TO_ENUM).map(([label, value]) => [value, label])
);

function toPositiveInt(value) {
    const number = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
    return Number.isInteger(number) && number > 0 ? number : null;
}

// Memastikan parameter :id adalah bilangan bulat positif
export function validateId(req, res, next) {
    const id = toPositiveInt(req.params.id);
    if (id === null) {
        return next(new AppError(400, "ID harus berupa bilangan bulat positif."));
    }
    req.params.id = id;
    next();
}

function requireBody(req, errors) {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        errors.push("Body request harus berupa JSON object.");
        return false;
    }
    return true;
}

// Validasi body genre. partial = true untuk PATCH (field boleh tidak ada)
export function validateGenre({ partial = false } = {}) {
    return (req, res, next) => {
        const errors = [];
        if (requireBody(req, errors)) {
            const { name } = req.body;
            if (name === undefined) {
                if (!partial) errors.push("name wajib diisi.");
            } else if (typeof name !== "string" || name.trim() === "") {
                errors.push("name harus berupa teks dan tidak boleh kosong.");
            } else if (name.trim().length > 100) {
                errors.push("name maksimal 100 karakter.");
            }
            if (partial && req.body.name === undefined) {
                errors.push("Minimal satu field harus dikirim: name.");
            }
        }
        if (errors.length) return next(new AppError(400, "Data tidak valid.", errors));

        req.body = { name: req.body.name.trim() };
        next();
    };
}

// Validasi body anime. partial = true untuk PATCH (field boleh tidak ada)
export function validateAnime({ partial = false } = {}) {
    return (req, res, next) => {
        const errors = [];
        const clean = {};

        if (requireBody(req, errors)) {
            const { title, episodes, status, genreId } = req.body;

            if (title === undefined) {
                if (!partial) errors.push("title wajib diisi.");
            } else if (typeof title !== "string" || title.trim() === "") {
                errors.push("title harus berupa teks dan tidak boleh kosong.");
            } else if (title.trim().length > 255) {
                errors.push("title maksimal 255 karakter.");
            } else {
                clean.title = title.trim();
            }

            if (episodes === undefined) {
                if (!partial) errors.push("episodes wajib diisi.");
            } else if (toPositiveInt(episodes) === null) {
                errors.push("episodes harus berupa bilangan bulat lebih dari 0.");
            } else {
                clean.episodes = toPositiveInt(episodes);
            }

            if (genreId === undefined) {
                if (!partial) errors.push("genreId wajib diisi.");
            } else if (toPositiveInt(genreId) === null) {
                errors.push("genreId harus berupa bilangan bulat positif.");
            } else {
                clean.genreId = toPositiveInt(genreId);
            }

            if (status === undefined) {
                if (!partial) errors.push("status wajib diisi.");
            } else if (!Object.hasOwn(STATUS_LABEL_TO_ENUM, status)) {
                errors.push(`status harus salah satu dari: ${Object.keys(STATUS_LABEL_TO_ENUM).join(", ")}.`);
            } else {
                clean.status = STATUS_LABEL_TO_ENUM[status];
            }

            if (partial && Object.keys(req.body).length === 0) {
                errors.push("Minimal satu field harus dikirim.");
            }
        }

        if (errors.length) return next(new AppError(400, "Data tidak valid.", errors));

        req.body = clean;
        next();
    };
}