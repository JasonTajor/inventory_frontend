import { useState } from "react";
import { loginUser } from "./auth.service";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const data = await loginUser({ email, password });

            localStorage.setItem("token", data.token);

            navigate("/"); // go to dashboard
        } catch (error) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
            <h2 className="text-2xl font-bold">Login</h2>

            <input
                placeholder="Email"
                className="border p-2"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="border p-2"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={handleLogin}
                className="bg-black text-white px-4 py-2"
            >
                Login
            </button>
        </div>
    );
}