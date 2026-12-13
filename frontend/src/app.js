import * as api from "./api/animeApi.js";
import { validateAnimeData } from "./utils/helpers.js";
import {
    hideBanner,
    renderAnimeList,
    renderError,
    renderGenreOptions,
    renderLoading,
    showBanner
} from "./ui/render.js";

// Elemen HTML
const form = document.querySelector("#animeForm");
const titleInput = document.querySelector("#title");
const genreInput = document.querySelector("#genre");
const episodesInput = document.querySelector("#episodes");
const statusInput = document.querySelector("#status");
const submitButton = document.querySelector("#submitButton");
const cancelButton = document.querySelector("#cancelButton");
const formTitle = document.querySelector("#formTitle");
const animeListContainer = document.querySelector("#animeList");

// ID anime yang sedang diedit (null = mode tambah)
let editingId = null;

// Salinan daftar anime terakhir dari server, dipakai untuk mengisi form edit
let currentAnimes = [];

function setBusy(isBusy) {
    submitButton.disabled = isBusy;
    cancelButton.disabled = isBusy;
    submitButton.textContent = isBusy
        ? "Menyimpan..."
        : editingId !== null ? "Simpan Perubahan" : "Tambah Anime";
}

function enterAddMode() {
    editingId = null;
    form.reset();
    submitButton.textContent = "Tambah Anime";
    cancelButton.hidden = true;
    formTitle.textContent = "Add Your Anime";
}

function enterEditMode(anime) {
    editingId = anime.id;
    titleInput.value = anime.title;
    genreInput.value = String(anime.genreId);
    episodesInput.value = anime.episodes;
    statusInput.value = anime.status;
    submitButton.textContent = "Simpan Perubahan";
    cancelButton.hidden = false;
    formTitle.textContent = "Edit Anime";
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    titleInput.focus();
}

// Gabungkan pesan utama dengan rincian error validasi dari server
function errorMessages(error) {
    return error.details?.length ? [error.message, ...error.details] : [error.message];
}

async function loadAnimes() {
    renderLoading();

    try {
        currentAnimes = await api.fetchAnimes();
        renderAnimeList(currentAnimes);
    } catch (error) {
        currentAnimes = [];
        renderError(error.message, loadAnimes);
    }
}

async function loadGenres() {
    try {
        renderGenreOptions(await api.fetchGenres());
    } catch (error) {
        showBanner("error", ["Gagal memuat daftar genre.", error.message]);
    }
}

// Submit form: tambah atau ubah anime
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const animeData = {
        title: titleInput.value.trim(),
        genreId: Number(genreInput.value),
        episodes: Number(episodesInput.value),
        status: statusInput.value
    };

    const problems = validateAnimeData(animeData);
    if (problems.length > 0) {
        showBanner("error", ["Mohon isi semua data dengan benar:", ...problems]);
        return;
    }

    hideBanner();
    setBusy(true);

    const wasEditing = editingId !== null;

    try {
        if (wasEditing) {
            await api.updateAnime(editingId, animeData);
        } else {
            await api.createAnime(animeData);
        }

        enterAddMode();
        showBanner(
            "success",
            wasEditing ? "Perubahan anime berhasil disimpan." : "Anime berhasil ditambahkan.",
            { autoHide: true }
        );
        await loadAnimes();
    } catch (error) {
        showBanner("error", errorMessages(error));

        // Anime yang sedang diedit sudah tidak ada di server
        if (wasEditing && error.status === 404) {
            enterAddMode();
            await loadAnimes();
        }
    } finally {
        setBusy(false);
    }
});

cancelButton.addEventListener("click", () => {
    enterAddMode();
    hideBanner();
});

// Tombol Edit / Delete pada kartu anime (event delegation)
animeListContainer.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const card = button.closest(".anime-card");
    const id = Number(card?.dataset.id);
    const action = button.dataset.action;

    if (action === "edit") {
        const anime = currentAnimes.find((item) => item.id === id);
        if (anime) enterEditMode(anime);
        return;
    }

    if (action === "delete") {
        if (!confirm("Apakah kamu yakin ingin menghapus anime ini?")) return;

        button.disabled = true;

        try {
            await api.deleteAnime(id);

            // Jika anime yang dihapus sedang diedit, keluar dari mode edit
            if (editingId === id) enterAddMode();

            showBanner("success", "Anime berhasil dihapus.", { autoHide: true });
        } catch (error) {
            showBanner("error", errorMessages(error));
        }

        await loadAnimes();
    }
});

// Saat halaman dibuka
await loadGenres();
await loadAnimes();