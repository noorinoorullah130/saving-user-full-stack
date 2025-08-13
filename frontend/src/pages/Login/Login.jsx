import React, { useContext, useState } from "react";

import "./Login.css";
import { useNavigate } from "react-router";
import axios from "axios";
import { setToken, setUsername } from "../../utils/auth";

const Login = () => {
    const [form, setForm] = useState({
        username: "",
        password: "",
    });

    const [isError, setIsError] = useState("");

    const API_URL = "http://localhost:5000/api/auth";

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => {
            return { ...prev, [name]: value };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(`${API_URL}/login`, form);

            setToken(res.data.token);
            setUsername(res.data.username);
            navigate("/app/dashboard");
            setIsError("");
        } catch (error) {
            setIsError(error.response.data.message);
            console.log(error.response.data.message);
        }
    };

    return (
        <div className="login">
            <h1>User Saving Management</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <h1>Login</h1>
                <label htmlFor="username">Username:</label>
                <input
                    type="text"
                    name="username"
                    value={form.username}
                    id="username"
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter your name"
                    required
                />
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    id="password"
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter your Password"
                    required
                />
                <button type="submit">Login</button>

                {isError && <p className="error">{isError}!</p>}

                <p>
                    Already have an account?{" "}
                    <span onClick={() => navigate("/signup")}>Sigup Here!</span>
                </p>
            </form>
        </div>
    );
};

export default Login;
