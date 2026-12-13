import { validateAnimeData } from "./utils/helpers.js";

import { simulateSave } from "./utils/asyncSim.js";

import {
    addAnime,
    updateAnime,
    deleteAnime,
    getAnime
} from "./data/state.js";

import { renderAnimeList } from "./ui/render.js";


// Mengambil elemen HTML
const form = document.querySelector("#animeForm");

const titleInput = document.querySelector("#title");

const genreInput = document.querySelector("#genre");

const episodesInput = document.querySelector("#episodes");

const statusInput = document.querySelector("#status");

const animeListContainer = document.querySelector("#animeList");


// Menyimpan ID anime yang sedang diedit
let editingId = null;


// EVENT SUBMIT FORM
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const title = titleInput.value.trim();

    const genre = genreInput.value;

    const episodes = Number(episodesInput.value);

    const status = statusInput.value;


    // Validasi
    const animeData = { title, genre, episodes, status };

    if (!validateAnimeData(animeData)) {
    alert("Mohon isi semua data dengan benar!");
    return;
    }


    try {
    await simulateSave(animeData);

    if (editingId !== null) {
        updateAnime(editingId, animeData);
        editingId = null;
    } else {
        addAnime(animeData);
    }

    renderAnimeList();
    form.reset();

    form.querySelector("button[type='submit']").textContent = "Tambah Anime";

    alert("Data anime berhasil disimpan!");

} catch (error) {
    alert(error.message);
}

    // Memperbarui tampilan
    renderAnimeList();

    // Mengosongkan form
    form.reset();

}
);


// EVENT CLICK PADA DAFTAR ANIME
animeListContainer.addEventListener("click", (event) => {

    const button = event.target;

    const action = button.dataset.action;

    // Memastikan yang diklik adalah tombol
    if (!action) {
        return;
    }


    // Mengambil ID dari card
    const card = button.parentElement;

    const id = Number(card.dataset.id);


    // Jika tombol Edit diklik
    if (action === "edit") {

        const anime = getAnime(id);

        if (!anime) {
            return;
        }

        // Memasukkan data lama ke form
        titleInput.value = anime.title;

        genreInput.value = anime.genre;

        episodesInput.value = anime.episodes;

        statusInput.value = anime.status;


        // Menyimpan ID yang sedang diedit
        editingId = id;

        // Mengubah tulisan tombol form
        form.querySelector("button[type='submit']").textContent =
            "Simpan Perubahan";

    }


    // Jika tombol Delete diklik
    if (action === "delete") {

        const confirmation = confirm(
            "Apakah kamu yakin ingin menghapus anime ini?"
        );

        if (!confirmation) {
            return;
        }

        deleteAnime(id);

        renderAnimeList();

        alert("Anime berhasil dihapus!");

    }

});


// Menampilkan daftar anime saat halaman dibuka
renderAnimeList();
