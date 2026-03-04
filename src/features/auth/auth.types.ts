export type RegisterRequest = {
    email: string;
    password: string;
};

export type AuthResponse = {
    token: string;
};