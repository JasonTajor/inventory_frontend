import type { ReactNode } from "react";
import { AuthProvider } from "@/shared/auth-context";

type Props = {
    children: ReactNode;
};

export default function Providers({ children }: Props) {
    return (
        <AuthProvider>
            {children}
        </AuthProvider>
    );
}