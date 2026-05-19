import express from "express";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/cart.router.js";
import { connectDB } from "./config/db.js";
import { engine } from "express-handlebars";
import path from "path";
import { fileURLToPath } from "url";
import { ProductModel } from "./models/product.model.js";
import { CartModel } from "./models/cart.model.js";
import http from "http";
import { Server } from "socket.io";

const app = express();
const PORT = 8080;

const httpServer = http.createServer(app);
const io = new Server(httpServer);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

connectDB();

app.get("/", (req, res) => {
    res.redirect("/products");
});

app.get("/products", async (req, res) => {
    try {
        const { page = 1, limit = 10, query, sort } = req.query;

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
            page: parseInt(page),
            limit: parseInt(limit),
            sort: sortOption,
            lean: true
        });

        res.render("home", {
            products: result.docs,
            page: result.page,
            totalPages: result.totalPages,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            query,
            sort
        });

    } catch (error) {
        console.log(error);
        res.status(500).send("Error al cargar productos");
    }
});

app.get("/products/:pid", async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.pid).lean();

        if (!product) {
            return res.status(404).send("Producto no encontrado");
        }

        res.render("productDetail", { product });

    } catch (error) {
        console.log(error);
        res.status(500).send("Error al cargar producto");
    }
});

app.get("/carts/:cid", async (req, res) => {
    try {
        const { cid } = req.params;

        const cart = await CartModel
            .findById(cid)
            .populate("products.product")
            .lean();

        if (!cart) {
            return res.status(404).send("Carrito no encontrado");
        }

        const total = cart.products.reduce((acc, item) => {
            return acc + (item.product?.price || 0) * item.quantity;
        }, 0);

        res.render("cart", { cart, total });

    } catch (error) {
        console.log(error);
        res.status(500).send("Error al cargar carrito");
    }
});

app.get("/realtimeproducts", (req, res) => {
    res.render("realTimeProducts");
});

io.on("connection", async (socket) => {
    console.log("Cliente conectado");

    const products = await ProductModel.find().lean();
    socket.emit("products", products);

    socket.on("addProduct", async (data) => {
        await ProductModel.create(data);
        const products = await ProductModel.find().lean();
        io.emit("products", products);
    });

    socket.on("deleteProduct", async (id) => {
        await ProductModel.findByIdAndDelete(id);
        const products = await ProductModel.find().lean();
        io.emit("products", products);
    });
});

httpServer.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});