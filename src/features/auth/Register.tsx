import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "./auth.service";

export default function Register() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {
            setLoading(true);

            const data = await registerUser({ email, password });

            // Save JWT token
            localStorage.setItem("token", data.token);

            alert("Registration successful!");

            navigate("/"); // redirect to dashboard
        } catch (error: any) {
            console.error(error);
            alert(
                error?.response?.data?.message || "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
            <h2 className="text-2xl font-bold">Create Account</h2>

            <input
                type="email"
                placeholder="Email"
                className="border p-2 w-64"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                className="border p-2 w-64"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={handleRegister}
                disabled={loading}
                className="bg-black text-white px-4 py-2 w-64"
            >
                {loading ? "Creating account..." : "Register"}
            </button>

            <p className="text-sm">
                Already have an account?{" "}
                <span
                    onClick={() => navigate("/login")}
                    className="underline cursor-pointer"
                >
                    Login
                </span>
            </p>
        </div>
    );
}