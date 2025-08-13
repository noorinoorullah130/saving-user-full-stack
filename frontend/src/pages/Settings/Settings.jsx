import React, { useState } from "react";

import "./Settings.css";
import axios from "axios";
import { getToken } from "../../utils/auth";

const Settings = () => {
    const [form, setForm] = useState({
        oldPassword: "",
        newPassword: "",
    });
    const [isError, setIsError] = useState("");

    const API_URL = "http://localhost:5000/api/settings";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => {
            return { ...prev, [name]: value };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.put(`${API_URL}/updateuserpassword`, form, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            console.log(res.data);
            setForm({
                oldPassword: "",
                newPassword: "",
            });
            setIsError("");
        } catch (error) {
            console.log(error);
            setIsError(error.response.data.message);
        }
    };

    return (
        <div className="settings">
            <h1>User Settings</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <h1>Change Your Password</h1>
                <label htmlFor="oldPassword">Old Password:</label>
                <input
                    type="password"
                    name="oldPassword"
                    id="oldPassword"
                    value={form.oldPassword}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter your Old Password"
                    required
                />
                <label htmlFor="newPassword">New Password:</label>
                <input
                    type="password"
                    name="newPassword"
                    id="newPassword"
                    value={form.newPassword}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter your New Password"
                    required
                />

                {isError && <p className="error">{isError}</p>}

                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default Settings;
