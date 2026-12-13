export function validateAnimeData({ title, genre, episodes, status }) {
    if (!title || !genre || !status) {
        return false;
    }

    if (!Number.isInteger(episodes) || episodes <= 0) {
        return false;
    }

    return true;
}