import { Product } from "./Product.js";

export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);
    } catch (err) {
        throw new Error("Internal server error while fetching products", err);
    }
}

export const createProduct = async (req, res) => {
    try {
        console.log("API HIT");
        const { productName, description, price, oldPrice, category } = req.body;

        console.log(productName, description, price, oldPrice, category);

        if (!productName | !description) {
            return res.status(300).json({ message: "productName | description is missing"});
        }

        const product = await Product.create({
            productName,
            description,
            price,
            oldPrice,
            category
        });
        product.save();

        res.status(201).json(product);
    } catch (err) {
        throw new Error("Error while creating the product", err);
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const id = req.params.id;

        await Product.findByIdAndDelete(id);

        res.status(200).json({ message: "Product successfully deleted" });
    } catch (err) {
        throw new Error("Error while deleting the product", err);
    }
}

export const updateProduct = async (req, res) => {
    try {
        const { id, productName, description, price, oldPrice, category } = req.body;

        const updatedProduct = await Product.findOneAndUpdate({ id });

        res.status(200).json(updatedProduct);
    } catch (err) {
        throw new Error("Error while updating the product", err);
    }
}
