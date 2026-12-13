// Menyimpan seluruh data anime
export let animeList = [];

// Buat id
let nextId = 1;

// Function untuk tambah anime
export function addAnime(animeData) {

    const newAnime = {
        id: nextId++,
        ...animeData
    };

    animeList.push(newAnime);

    return newAnime;
}

// Function untuk cari anime
export function getAnime(id) {

    return animeList.find(
        (anime) => anime.id === id
    );

}

// Function untuk edit anime
export function updateAnime(id, updatedData) {

    const index = animeList.findIndex(
        (anime) => anime.id === id
    );

    if (index === -1) {
        return false;
    }

    animeList[index] = {
        ...animeList[index],
        ...updatedData
    };

    return true;
}

// Function untuk hapus anime
export function deleteAnime(id) {

    animeList = animeList.filter(
        (anime) => anime.id !== id
    );
}
