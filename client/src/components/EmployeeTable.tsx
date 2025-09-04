import { useEffect, useState } from "react";
import type { ProductI } from "../types";
import TableColumn from "./TableColumn";
import FormRow from "./FormRow";
import axios from "axios";
import { createProduct } from "../api/productsApi";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

const categoryList: string[] = [
    "Vegetables",
    "Fruits & Nuts",
    "Dairy & creams",
    "Packages Food",
    "Staples"
];

function EmployeeTable() {
    const { register, handleSubmit } = useForm();
    const [category, setCategory] = useState(categoryList[0]);

    const [showProductForm, setShowProductForm] = useState(false);
    const [products, setProducts] = useState<ProductI[]>([]);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios("http://localhost:3000/products");
                setProducts(res.data);
            } catch (err: any) {
                throw new Error("Error while fetching products", err);
            }
        }

        fetchProducts();
    }, []);

    const createProductMutation = useMutation({
        mutationFn: createProduct,
    });

    const onSubmit = (data) => {
        createProductMutation.mutate({ ...data, category });
    }


    return (
        <div className="flex flex-col">
            <div className="flex items-center justify-between">
                <h1>Products</h1>
                <button onClick={() => setShowProductForm(true)} className="px-4 py-2 bg-neutral-900 rounded-md mr-4">Add Product</button>
            </div>
            <div className="flex flex-col gap-2 mt-4">
                {
                    products && products.length > 0 &&
                    products.map((product) => (
                        <TableColumn product={product} />
                    ))
                }
            </div>

            {showProductForm &&
                <div className="absolute w-svw h-svh top-0 left-0 flex flex-col items-center justify-center bg-neutral-800">
                    <div className="flex flex-col gap-4">
                        <button onClick={() => setShowProductForm(false)} className="self-end py-2 px-4 bg-blue-600">X</button>
                        <form onSubmit={() => handleSubmit(onSubmit)} className="flex flex-col gap-3">
                            <FormRow>
                                <label>Product Name:</label>
                                <input type="text" placeholder="Enter product name" {...register("productName")}/>
                            </FormRow>

                            <FormRow>
                                <label>Price:</label>
                                <input type="number" placeholder="Enter price" {...register("price")}/>
                            </FormRow>

                            <FormRow>
                                <label>Old Price:</label>
                                <input type="number" placeholder="Enter old price" {...register("oldPrice")}/>
                            </FormRow>

                            <FormRow>
                                <label>Category:</label>
                                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                    {categoryList.map((c) => (
                                        <option value={c} className="text-neutral-900">{c}</option>
                                    ))}
                                </select>
                            </FormRow>


                            <FormRow>
                                <label>Description:</label>
                                <textarea {...register("description")} className="outline-none border border-neutral-400" />
                            </FormRow>

                            <button type="submit" className="bg-blue-600 py-2">Add Product</button>
                        </form>
                    </div>
                </div>}
        </div>
    );
}

export default EmployeeTable;
