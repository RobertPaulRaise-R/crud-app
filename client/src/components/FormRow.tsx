import type { ReactNode } from "react";

function FormRow({ children }: { children: ReactNode[] }) {
    return (
        <div className="flex items-center gap-3">
            {children}
        </div>
    );
}

export default FormRow;
