import React, { useContext, useEffect, useState } from "react";

import "./UserList.css";
import axios from "axios";
import { getToken } from "../../utils/auth.js";
import { useNavigate } from "react-router";
import ProjectContext from "../../ContextAPI.js";

const UserList = () => {
    const [allUsers, setAllUsers] = useState([]);

    const API_URL = "http://localhost:5000/api/users";

    const navigate = useNavigate();

    const { setIsEditing, setEditingUser } = useContext(ProjectContext);

    const getAllUsers = async () => {
        try {
            const res = await axios.get(`${API_URL}/getallusers`, {
                headers: { Authorization: `bearer ${getToken()}` },
            });
            setAllUsers(res.data.results);
            console.log(res.data.results);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            const res = await axios.delete(`${API_URL}/deleteuser/${id}`, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            getAllUsers();
            console.log(res);
        } catch (error) {
            console.log(error);
        }
    };

    const handleEdit = async (id) => {
        try {
            console.log(id);

            const res = await axios.get(`${API_URL}/getsingleuser/${id}`, {
                headers: { Authorization: `Bearer ${getToken()}` },
            });
            console.log(res.data);
            setIsEditing(true);
            setEditingUser(res.data);
            navigate("/app/newuser");
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getAllUsers();
    }, []);

    return (
        <div className="userlist">
            <h1>All Users List</h1>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>F / Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Job Title</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allUsers.length === 0 ? (
                            <tr>
                                <td colSpan={7}>No data!</td>
                            </tr>
                        ) : (
                            allUsers.map((user, i) => (
                                <tr key={user.id}>
                                    <td>{i + 1}</td>
                                    <td>{user.name}</td>
                                    <td>{user.fName}</td>
                                    <td>{user.email}</td>
                                    <td>{user.age}</td>
                                    <td>{user.jobTitle}</td>
                                    <td className="action-btns">
                                        <button
                                            onClick={() => handleEdit(user.id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDelete(user.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserList;
