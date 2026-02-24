import { Router } from "express";
import postsRoutes from "./posts.routes.js";
import usersRoutes from "./users.routes.js";

const router = Router();

router.use("/posts", postsRoutes);
router.use("/users", usersRoutes);

export default router;