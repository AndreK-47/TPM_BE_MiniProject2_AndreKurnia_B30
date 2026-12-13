import { Router } from "express";
import {
    createAnime,
    deleteAnime,
    getAllAnimes,
    getAnimeById,
    updateAnime
} from "../controllers/animeController.js";
import { validateAnime, validateId } from "../middlewares/validator.js";

const router = Router();

router.get("/", getAllAnimes);
router.get("/:id", validateId, getAnimeById);
router.post("/", validateAnime(), createAnime);
router.put("/:id", validateId, validateAnime(), updateAnime);
router.patch("/:id", validateId, validateAnime({ partial: true }), updateAnime);
router.delete("/:id", validateId, deleteAnime);

export default router;