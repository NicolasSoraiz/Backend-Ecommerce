import mongoose from "mongoose";
import { CartModel } from "../models/cart.model.js";
import { ProductModel } from "../models/product.model.js";

export const createCart = async (req, res) => {
    try {
        const cart = await CartModel.create({ products: [] });
        res.status(201).json(cart);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al crear carrito" });
    }
};

export const getCartById = async (req, res) => {
    try {
        const { cid } = req.params;

        if (!mongoose.Types.ObjectId.isValid(cid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        const cart = await CartModel
            .findById(cid)
            .populate("products.product")
            .lean();

        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        res.json(cart);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener carrito" });
    }
};

export const addProductToCart = async (req, res) => {
    try {
        const { cid, pid } = req.params;

        if (!mongoose.Types.ObjectId.isValid(cid) || !mongoose.Types.ObjectId.isValid(pid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        const cart = await CartModel.findById(cid);
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        const product = await ProductModel.findById(pid);
        if (!product) {
            return res.status(404).json({ error: "Producto no existe" });
        }

        const existingProduct = cart.products.find(
            p => p.product.toString() === pid
        );

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.products.push({ product: pid, quantity: 1 });
        }

        await cart.save();

        res.json({
            message: "Producto agregado al carrito",
            cart
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al agregar producto" });
    }
};

export const deleteProductFromCart = async (req, res) => {
    try {
        const { cid, pid } = req.params;

        if (!mongoose.Types.ObjectId.isValid(cid) || !mongoose.Types.ObjectId.isValid(pid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        const cart = await CartModel.findById(cid);
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        const exists = cart.products.some(
            p => p.product.toString() === pid
        );

        if (!exists) {
            return res.status(404).json({ error: "Producto no está en el carrito" });
        }

        cart.products = cart.products.filter(
            p => p.product.toString() !== pid
        );

        await cart.save();

        res.json({
            message: "Producto eliminado del carrito",
            cart
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al eliminar producto" });
    }
};

export const clearCart = async (req, res) => {
    try {
        const { cid } = req.params;

        if (!mongoose.Types.ObjectId.isValid(cid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        const cart = await CartModel.findById(cid);
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        cart.products = [];
        await cart.save();

        res.json({
            message: "Carrito vaciado",
            cart
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al vaciar carrito" });
    }
};

export const updateCart = async (req, res) => {
    try {
        const { cid } = req.params;
        const { products } = req.body;

        if (!mongoose.Types.ObjectId.isValid(cid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        if (!Array.isArray(products)) {
            return res.status(400).json({ error: "Formato inválido de productos" });
        }

        const cart = await CartModel.findById(cid);
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        cart.products = req.body.products;

        await cart.save();

        res.json(cart);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar carrito" });
    }
};

export const updateProductQuantity = async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const { quantity } = req.body;

        if (!mongoose.Types.ObjectId.isValid(cid) || !mongoose.Types.ObjectId.isValid(pid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        quantity = Number(quantity);

        if (!quantity || quantity < 1) {
            return res.status(400).json({ error: "Cantidad inválida" });
        }

        const cart = await CartModel.findById(cid);
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        const product = cart.products.find(
            p => p.product.toString() === pid
        );

        if (!product) {
            return res.status(404).json({ error: "Producto no está en el carrito" });
        }

        product.quantity = quantity;

        await cart.save();

        res.json(cart);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar cantidad" });
    }
};