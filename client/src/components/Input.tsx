function Input({ placeholder, type }: { placeholder?: string, type: "text" | "number" | "email" }) {
    return (
        <input placeholder={placeholder} type={type} className="p-2 outline-none border border-neutral-400" />
    );
}

export default Input;
