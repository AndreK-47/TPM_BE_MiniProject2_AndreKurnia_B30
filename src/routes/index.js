import { Router } from "express";
import animeRoutes from "./animeRoutes.js";
import genreRoutes from "./genreRoutes.js";

const router = Router();

router.get("/health", (req, res) => {
    res.json({ success: true, message: "API berjalan.", data: null });
});

router.use("/genres", genreRoutes);
router.use("/animes", animeRoutes);

export default router;