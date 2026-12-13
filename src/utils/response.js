// Format respons standar: { success, message, data }

export class AppError extends Error {
    constructor(statusCode, message, details = undefined) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
    }
}

export function sendSuccess(res, data, message = "OK", statusCode = 200) {
    return res.status(statusCode).json({ success: true, message, data });
}

export function sendNoContent(res) {
    return res.status(204).send();
}

export function sendError(res, statusCode, message, details = undefined) {
    const body = { success: false, message };
    if (details !== undefined) {
        body.errors = details;
    }
    return res.status(statusCode).json(body);
}