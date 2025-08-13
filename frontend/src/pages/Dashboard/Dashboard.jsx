import React, { useEffect, useState } from "react";

import axios from "axios";
import { getToken } from "../../utils/auth";
import "./Dashboard.css";

const Dashboard = () => {
    const [message, setMessage] = useState("");

    const API_URL = "http://localhost:5000/api/auth";

    useEffect(() => {
        const fetchDashboard = async () => {
            await axios
                .get(`${API_URL}/dashboard`, {
                    headers: { Authorization: `Bearer ${getToken()}` },
                })
                .then((res) => setMessage(res.data.message));
        };
        fetchDashboard();
    }, []);

    return (
        <div className="dashboard">
            <h1>Dashboard Overview</h1>

            <div className="summaries">
                <div className="summary">
                    <h3>Total Users:</h3>
                    <h2>50</h2>
                </div>

                <div className="summary">
                    <h3>Percentage of Total Users:</h3>
                    <h2>43%</h2>
                </div>

                <div className="summary">
                    <h3>New User:</h3>
                    <h2>Abdulrahamn</h2>
                </div>

                <div className="summary">
                    <h3>Last User:</h3>
                    <h2>Noorullah</h2>
                </div>
            </div>

            <div className="overview">
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad
                    quod maxime neque animi harum architecto expedita
                    necessitatibus aliquam! Earum quo sunt quaerat obcaecati
                    atque voluptas qui assumenda adipisci nam eum? Lorem ipsum
                    dolor sit amet consectetur adipisicing elit. Ad quod maxime
                    neque animi harum architecto expedita necessitatibus
                    aliquam! Earum quo sunt quaerat obcaecati atque voluptas qui
                    assumenda adipisci nam eum? Lorem ipsum dolor sit amet
                    consectetur adipisicing elit. Ad quod maxime neque animi
                    harum architecto expedita necessitatibus aliquam! Earum quo
                    sunt quaerat obcaecati atque voluptas qui assumenda adipisci
                    nam eum?
                </p>
            </div>
        </div>
    );
};

export default Dashboard;
