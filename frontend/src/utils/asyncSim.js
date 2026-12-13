export function simulateSave(animeData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (animeData.title) {
                resolve("Data anime berhasil disimpan!");
            } else {
                reject(new Error("Gagal menyimpan data anime."));
            }
        }, 1000);
    });
}