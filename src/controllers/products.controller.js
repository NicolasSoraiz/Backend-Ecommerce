import mongoose from "mongoose";
import { ProductModel } from "../models/product.model.js";

export const getProducts = async (req, res) => {
    try {
        const { limit = 10, page = 1, query, sort } = req.query;

        let filter = {};

        if (query) {
            if (query === "true" || query === "false") {
                filter.status = query === "true";
            } else {
                filter.category = query;
            }
        }

        let sortOption = {};
        if (sort === "asc") sortOption.price = 1;
        if (sort === "desc") sortOption.price = -1;

        const result = await ProductModel.paginate(filter, {
            limit: parseInt(limit, 10),
            page: parseInt(page, 10),
            sort: sortOption,
            lean: true
        });

        const buildLink = (pageNumber) => {
            let link = `/api/products?page=${pageNumber}&limit=${limit}`;
            if (query) link += `&query=${query}`;
            if (sort) link += `&sort=${sort}`;
            return link;
        };

        res.json({
            status: "success",
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? buildLink(result.prevPage) : null,
            nextLink: result.hasNextPage ? buildLink(result.nextPage) : null
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener productos" });
    }
};

export const getProductById = async (req, res) => {
    try {
        const { pid } = req.params;

        if (!mongoose.Types.ObjectId.isValid(pid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        const product = await ProductModel.findById(pid).lean();

        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.json(product);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al obtener producto" });
    }
};

export const createProduct = async (req, res) => {
    try {
        const { title, description, code, price, stock, category } = req.body;

        if (!title || !description || !code || !price || !stock || !category) {
            return res.status(400).json({ error: "Faltan campos obligatorios" });
        }

        if (isNaN(price) || isNaN(stock)) {
            return res.status(400).json({ error: "Precio o stock inválido" });
        }

        const product = await ProductModel.create(req.body);

        res.status(201).json(product);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ error: "El código del producto ya existe" });
        }
        console.log(error);
        res.status(500).json({ error: "Error al crear producto" });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { pid } = req.params;

        if (!mongoose.Types.ObjectId.isValid(pid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        delete req.body._id;

        const updated = await ProductModel.findByIdAndUpdate(
            pid,
            req.body,
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.json(updated);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al actualizar producto" });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { pid } = req.params;

        if (!mongoose.Types.ObjectId.isValid(pid)) {
            return res.status(400).json({ error: "ID inválido" });
        }

        const deleted = await ProductModel.findByIdAndDelete(pid);

        if (!deleted) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }

        res.json({ message: "Producto eliminado" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Error al eliminar producto" });
    }
};