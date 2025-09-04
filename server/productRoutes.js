import { Router } from "express"
import { createProduct, deleteProduct, getProducts, updateProduct } from "./productController.js";

const router = Router();

router.get("/", getProducts);
router.put("/", createProduct);
router.delete("/:id", deleteProduct);
router.patch("/:id", updateProduct);

export default router;
