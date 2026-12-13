import { Router } from "express";
import {
    createGenre,
    deleteGenre,
    getAllGenres,
    getGenreById,
    updateGenre
} from "../controllers/genreController.js";
import { validateGenre, validateId } from "../middlewares/validator.js";

const router = Router();

router.get("/", getAllGenres);
router.get("/:id", validateId, getGenreById);
router.post("/", validateGenre(), createGenre);
router.put("/:id", validateId, validateGenre(), updateGenre);
router.patch("/:id", validateId, validateGenre({ partial: true }), updateGenre);
router.delete("/:id", validateId, deleteGenre);

export default router;