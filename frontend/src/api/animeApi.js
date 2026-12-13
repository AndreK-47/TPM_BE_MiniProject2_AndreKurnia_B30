// Lapisan akses REST API. Ubah API_BASE_URL jika backend berjalan di alamat lain.
export const API_BASE_URL = "http://localhost:3000/api";

export class ApiError extends Error {
    constructor(message, status = 0, details = []) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

async function request(path, options = {}) {
    let response;

    try {
        response = await fetch(`${API_BASE_URL}${path}`, {
            headers: { "Content-Type": "application/json" },
            ...options
        });
    } catch {
        throw new ApiError("Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.");
    }

    // 204 No Content (DELETE) tidak memiliki body
    if (response.status === 204) {
        return null;
    }

    let payload = null;
    try {
        payload = await response.json();
    } catch {
        // body bukan JSON, ditangani di bawah
    }

    if (!response.ok) {
        throw new ApiError(
            payload?.message || `Permintaan gagal (HTTP ${response.status}).`,
            response.status,
            payload?.errors || []
        );
    }

    return payload?.data ?? null;
}

export function fetchGenres() {
    return request("/genres");
}

export function fetchAnimes() {
    return request("/animes");
}

export function createAnime(data) {
    return request("/animes", { method: "POST", body: JSON.stringify(data) });
}

export function updateAnime(id, data) {
    return request(`/animes/${id}`, { method: "PUT", body: JSON.stringify(data) });
}

export function deleteAnime(id) {
    return request(`/animes/${id}`, { method: "DELETE" });
}