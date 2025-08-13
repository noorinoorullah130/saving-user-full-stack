import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";

const Signup = () => {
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
            await axios
                .post(`${API_URL}/register`, form)
                .then((res) => alert(res.data.message));

            navigate("/");
            setIsError("");
        } catch (error) {
            setIsError(error.response.data.message);
            console.log(error);
        }
    };

    return (
        <div className="login">
            <h1>User Saving Management</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <h1>Signup</h1>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    name="username"
                    value={form.username}
                    id="name"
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
                <button type="submit">Save</button>

                {isError && <p className="error">{isError}</p>}

                <p>
                    Already have an account?{" "}
                    <span onClick={() => navigate("/")}>Login Here!</span>
                </p>
            </form>
        </div>
    );
};

export default Signup;
