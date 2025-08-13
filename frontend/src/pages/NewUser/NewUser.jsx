import React, { useContext, useEffect, useState } from "react";

import "./NewUser.css";
import axios from "axios";
import { getToken } from "../../utils/auth";
import ProjectContext from "../../ContextAPI";

const NewUser = () => {
    const [form, setForm] = useState({
        name: "",
        fName: "",
        email: "",
        age: "",
        jobTitle: "",
    });

    const [isError, setIsError] = useState("");

    const API_URL = "http://localhost:5000/api/users";

    const { isEditing, setIsEditing, editingUser, setEditingUser } =
        useContext(ProjectContext);

    useEffect(() => {
        if ((isEditing, editingUser)) {
            setForm({
                name: editingUser.name,
                fName: editingUser.fName,
                email: editingUser.email,
                age: editingUser.age,
                jobTitle: editingUser.jobTitle,
            });
        }
    }, [isEditing, editingUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => {
            return { ...prev, [name]: value };
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isEditing && editingUser) {
            try {
                const res = await axios.put(
                    `${API_URL}/updateuser/${editingUser.id}}`,
                    form,
                    {
                        headers: { Authorization: `Bearer ${getToken()}` },
                    }
                );
                setForm({
                    name: "",
                    fName: "",
                    email: "",
                    age: "",
                    jobTitle: "",
                });
                console.log(res.data);
                setIsEditing(false);
                setEditingUser(null);
            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                const res = await axios.post(`${API_URL}/savenewuser`, form, {
                    headers: { Authorization: `Bearer ${getToken()}` },
                });
                console.log(res);
                setIsError("");

                setForm({
                    name: "",
                    fName: "",
                    email: "",
                    age: "",
                    jobTitle: "",
                });
            } catch (error) {
                console.log(error);
                setIsError(error.response.data.message);
            }
        }
    };

    return (
        <div className="newuser">
            <h1>Add New Users</h1>

            <form className="login-form" onSubmit={handleSubmit}>
                <h1>Save New User</h1>
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    value={form.name}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter User name"
                    required
                />
                <label htmlFor="fName">Father Name:</label>
                <input
                    type="text"
                    name="fName"
                    id="fName"
                    value={form.fName}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter User Father Name"
                    required
                />
                <label htmlFor="email">Email:</label>
                <input
                    type="Email"
                    name="email"
                    id="email"
                    value={form.email}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter User Email"
                    required
                />
                <label htmlFor="age">Age:</label>
                <input
                    type="number"
                    name="age"
                    id="age"
                    value={form.age}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter User Age"
                    required
                />
                <label htmlFor="jobTitle">Job Title:</label>
                <input
                    type="text"
                    name="jobTitle"
                    id="jobTitle"
                    value={form.jobTitle}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter User Job Title"
                    required
                />

                {isError && <p className="error">{isError}</p>}

                <button type="submit">Save</button>
            </form>
        </div>
    );
};

export default NewUser;
