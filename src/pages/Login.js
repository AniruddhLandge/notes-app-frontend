// frontend/src/pages/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../authService.js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/notes");
    } catch (err) {
      console.error(err);
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={handle}>
        <div>
          <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <input placeholder="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit">Login</button>
      </form>
      <div style={{ marginTop: 12 }}>
        <b>Test accounts:</b>
        <div>admin@acme.test / password</div>
        <div>user@acme.test / password</div>
        <div>admin@globex.test / password</div>
        <div>user@globex.test / password</div>
      </div>
    </div>
  );
}
