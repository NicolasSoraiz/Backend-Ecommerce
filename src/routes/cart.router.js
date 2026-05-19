import { Router } from "express";
import {
    createCart,
    getCartById,
    addProductToCart,
    deleteProductFromCart,
    clearCart,
    updateCart,
    updateProductQuantity
} from "../controllers/cart.controller.js";

const router = Router();

router.post("/", createCart);
router.get("/:cid", getCartById);

router.post("/:cid/products/:pid", addProductToCart);
router.put("/:cid/products/:pid", updateProductQuantity);
router.delete("/:cid/products/:pid", deleteProductFromCart);

router.put("/:cid", updateCart);
router.delete("/:cid", clearCart);


export default router;