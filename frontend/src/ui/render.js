const container = document.querySelector("#animeList");

function showMessage(text, { error = false, spinner = false, onRetry = null } = {}) {
    container.textContent = "";

    const message = document.createElement("div");
    message.className = `list-message${error ? " error" : ""}`;

    if (spinner) {
        const spin = document.createElement("span");
        spin.className = "spinner";
        message.appendChild(spin);
    }

    message.appendChild(document.createTextNode(text));

    if (onRetry) {
        const retry = document.createElement("button");
        retry.type = "button";
        retry.className = "retry-btn";
        retry.textContent = "Coba Lagi";
        retry.addEventListener("click", onRetry);
        message.appendChild(retry);
    }

    container.appendChild(message);
}

export function renderLoading() {
    showMessage("Memuat data anime...", { spinner: true });
}

export function renderError(text, onRetry) {
    showMessage(text, { error: true, onRetry });
}

export function renderAnimeList(animes) {
    if (animes.length === 0) {
        showMessage("Belum ada anime yang ditambahkan.");
        return;
    }

    container.textContent = "";

    animes.forEach(({ id, title, genre, episodes, status }) => {
        const card = document.createElement("div");
        card.className = "anime-card";
        card.dataset.id = id;

        const titleElement = document.createElement("h3");
        titleElement.textContent = title;

        const genreElement = document.createElement("p");
        genreElement.textContent = `Genre: ${genre?.name ?? "-"}`;

        const episodesElement = document.createElement("p");
        episodesElement.textContent = `Episode: ${episodes}`;

        const statusElement = document.createElement("span");
        statusElement.className = "status-pill";
        statusElement.textContent = status;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");
        editButton.dataset.action = "edit";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");
        deleteButton.dataset.action = "delete";

        actions.append(editButton, deleteButton);
        card.append(titleElement, genreElement, episodesElement, statusElement, actions);
        container.appendChild(card);
    });
}

// Mengisi <select> genre pada form dari data API
export function renderGenreOptions(genres) {
    const select = document.querySelector("#genre");
    const placeholder = select.options[0];

    select.textContent = "";
    select.appendChild(placeholder);

    for (const { id, name } of genres) {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = name;
        select.appendChild(option);
    }
}

const banner = document.querySelector("#statusBanner");
let bannerTimer;

// type: "error" | "success"; messages: string atau array string
export function showBanner(type, messages, { autoHide = false } = {}) {
    clearTimeout(bannerTimer);
    const list = Array.isArray(messages) ? messages : [messages];

    banner.textContent = "";
    banner.className = `status-banner ${type}`;
    banner.hidden = false;

    banner.appendChild(document.createTextNode(list[0]));

    if (list.length > 1) {
        const ul = document.createElement("ul");
        for (const item of list.slice(1)) {
            const li = document.createElement("li");
            li.textContent = item;
            ul.appendChild(li);
        }
        banner.appendChild(ul);
    }

    if (autoHide) {
        bannerTimer = setTimeout(hideBanner, 4000);
    }
}

export function hideBanner() {
    clearTimeout(bannerTimer);
    banner.hidden = true;
}