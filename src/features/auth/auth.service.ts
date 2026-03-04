import api from "@/shared/api";

export type LoginRequest = {
    email: string;
    password: string;
};
export type RegisterRequest = {
    email: string;
    password: string;
};

export type AuthResponse = {
    token: string;
};

export async function loginUser(
    data: LoginRequest
): Promise<AuthResponse> {
    const res = await api.post("/auth/login", data);
    return res.data;
}
export async function registerUser(
    data: RegisterRequest
): Promise<AuthResponse> {
    const res = await api.post("/auth/register", data);
    return res.data;
}