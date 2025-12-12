"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();

  const handleLogin = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.status === 200) {
      alert("Login successful!");
      router.push("/dashboard");
    } else {
      alert(data.error);
    }
  };


  const registerClick = async () => {
    router.push("/register");
  }
  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="title">Login</h2>

        <input
          className="input"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="btn" onClick={handleLogin}>
          Login
        </button>

        <p className="register-text">
          Don’t have an account? <span className="link" onClick={registerClick}>Register</span>
        </p>
      </div>
    </div>
  );
}
