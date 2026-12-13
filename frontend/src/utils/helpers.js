// Validasi sisi klien (server tetap melakukan validasi sendiri)
export function validateAnimeData({ title, genreId, episodes, status }) {
    const errors = [];

    if (!title) errors.push("Judul anime wajib diisi.");
    if (!genreId) errors.push("Genre wajib dipilih.");
    if (!status) errors.push("Status tontonan wajib dipilih.");
    if (!Number.isInteger(episodes) || episodes <= 0) {
        errors.push("Jumlah episode harus berupa bilangan bulat lebih dari 0.");
    }

    return errors;
}