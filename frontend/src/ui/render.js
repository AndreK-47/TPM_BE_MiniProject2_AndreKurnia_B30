import { animeList } from "../data/state.js";

// Function untuk menampilkan daftar anime
export function renderAnimeList() {

    const container = document.querySelector("#animeList");

    container.textContent = "";

    // Jika daftar anime kosong
    if (animeList.length === 0) {

        const message = document.createElement("p");

        message.textContent = "Belum ada anime yang ditambahkan.";

        container.appendChild(message);

        return;
    }

    // Membuat card setiap anime
   const animeCards = animeList.map(({ id, title, genre, episodes, status }) => {
    const card = document.createElement("div");

    const titleElement = document.createElement("h3");
    titleElement.textContent = title;

    const genreElement = document.createElement("p");
    genreElement.textContent = `Genre: ${genre}`;

    const episodesElement = document.createElement("p");
    episodesElement.textContent = `Episode: ${episodes}`;

    const statusElement = document.createElement("p");
    statusElement.textContent = `Status: ${status}`;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.classList.add("edit-btn");
    editButton.dataset.action = "edit";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-btn");
    deleteButton.dataset.action = "delete";

    card.dataset.id = id;

    card.appendChild(titleElement);
    card.appendChild(genreElement);
    card.appendChild(episodesElement);
    card.appendChild(statusElement);
    card.appendChild(editButton);
    card.appendChild(deleteButton);

    return card;
});

    // Menampilkan semua card
    animeCards.forEach((card) => {

        container.appendChild(card);

    });
}
