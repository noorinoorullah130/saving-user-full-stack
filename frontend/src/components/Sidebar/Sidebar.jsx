import React from "react";

import "./Sidebar.css";
import { NavLink } from "react-router";

const Sidebar = () => {
    return (
        <div className="sidebar">
            <NavLink to="dashboard">Dashboard</NavLink>
            <NavLink to="newuser">New User</NavLink>
            <NavLink to="userlist">User List</NavLink>
            <NavLink to="settings">Settings</NavLink>
        </div>
    );
};

export default Sidebar;
