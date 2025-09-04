import axios from "axios"

const BASE_URL = "http://localhost:3000/products";

export const fetchProducts = async () => {
}

export const createProduct = async (data) => {
    const res = await axios.put(BASE_URL, data, {
        headers: { "Content-Type": "application/json" }
    });

    console.log(data);

    return res.data;
}

export const updateProduct = async (data) => {
    const res = await axios.patch(BASE_URL, data, {
        headers: { "Content-Type": "application/json"}
    });

    return res.data;
}

export const deleteProduct = async (id) => {
    const res = await axios.delete(`${BASE_URL}/id`);

    return res.data;
}
