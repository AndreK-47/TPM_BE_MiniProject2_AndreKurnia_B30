import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const genres = ["Action", "Adventure", "Comedy", "Fantasy", "Romance"];

// [judul, jumlah episode, status, genre]
const animes = [
    ["Attack on Titan", 87, "COMPLETED", "Action"],
    ["Demon Slayer", 55, "WATCHING", "Action"],
    ["Jujutsu Kaisen", 47, "WATCHING", "Action"],
    ["Chainsaw Man", 12, "COMPLETED", "Action"],
    ["Bleach", 366, "PLAN_TO_WATCH", "Action"],
    ["One Piece", 1100, "WATCHING", "Adventure"],
    ["Hunter x Hunter", 148, "COMPLETED", "Adventure"],
    ["Made in Abyss", 25, "PLAN_TO_WATCH", "Adventure"],
    ["Dr. Stone", 57, "COMPLETED", "Adventure"],
    ["Fullmetal Alchemist: Brotherhood", 64, "COMPLETED", "Adventure"],
    ["Gintama", 367, "PLAN_TO_WATCH", "Comedy"],
    ["Konosuba", 20, "COMPLETED", "Comedy"],
    ["Kaguya-sama: Love Is War", 37, "COMPLETED", "Comedy"],
    ["Nichijou", 26, "DROPPED", "Comedy"],
    ["The Disastrous Life of Saiki K.", 120, "PLAN_TO_WATCH", "Comedy"],
    ["Frieren: Beyond Journey's End", 28, "WATCHING", "Fantasy"],
    ["Mushoku Tensei", 36, "WATCHING", "Fantasy"],
    ["Re:Zero", 66, "COMPLETED", "Fantasy"],
    ["Fate/Zero", 25, "DROPPED", "Fantasy"],
    ["Mushishi", 46, "PLAN_TO_WATCH", "Fantasy"],
    ["Your Name", 1, "COMPLETED", "Romance"],
    ["Toradora!", 25, "COMPLETED", "Romance"],
    ["Horimiya", 13, "COMPLETED", "Romance"],
    ["My Dress-Up Darling", 12, "WATCHING", "Romance"],
    ["Clannad", 49, "DROPPED", "Romance"]
];

async function main() {
    // Bersihkan data lama (anime dulu karena memiliki foreign key ke genre)
    await prisma.anime.deleteMany();
    await prisma.genre.deleteMany();

    const genreIdByName = {};
    for (const name of genres) {
        const genre = await prisma.genre.create({ data: { name } });
        genreIdByName[name] = genre.id;
    }

    await prisma.anime.createMany({
        data: animes.map(([title, episodes, status, genreName]) => ({
            title,
            episodes,
            status,
            genreId: genreIdByName[genreName]
        }))
    });

    console.log(`Seeding selesai: ${genres.length} genre dan ${animes.length} anime.`);
}

main()
    .catch((error) => {
        console.error("Seeding gagal:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });