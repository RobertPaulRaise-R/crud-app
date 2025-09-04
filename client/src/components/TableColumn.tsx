import { FaEdit } from "react-icons/fa";
import type { ProductI } from "../types";
import { MdDelete } from "react-icons/md";

function TableColumn({ product }: { product: ProductI }) {
    return (
        <div className="grid grid-cols-7 w-full bg-neutral-600 p-2 rounded-md">
            <input type="checkbox" />
            <span>{product.productName}</span>
            <span>{product.price}</span>
            <span>{product.oldPrice}</span>
            <span>{product.category}</span>
            <span>{product.description}</span>
            <div className="flex items-center gap-2">
                <FaEdit size={20}/>
                <MdDelete size={20}/>
            </div>
        </div>
    );
}

export default TableColumn;
