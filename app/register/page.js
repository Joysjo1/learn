"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const router = useRouter();

    const handleRegister = async () => {
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        if (res.status === 201 || res.status === 200) {
            alert("Registration successful!");
            router.push("/login");
        } else {
            const data = await res.json();
            alert(data.error);
        }
    };

    return (
        <div className="auth-container">
            <h2 className="auth-title">Create Account</h2>

            <input
                className="auth-input"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
                className="auth-input"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
                type="password"
                className="auth-input"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button className="auth-btn" onClick={handleRegister}>
                Register
            </button>

            <p className="auth-text">
                Already have an account?{" "}
                <span className="auth-link" onClick={() => router.push("/login")}>
                    Login
                </span>
            </p>
        </div>
    );
}
