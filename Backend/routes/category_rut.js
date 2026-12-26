import express from "express";
import { getCategories, getCategoryById} from "../controller/category_ctr.js";

const router = express.Router();

router.get('/', getCategories);
router.get('/:id', getCategoryById);

export default router;