import React, { useContext } from "react";

import "./Header.css";
import { useNavigate } from "react-router";
import { getUsername, removeToken, removeUsername } from "../../utils/auth";

const Header = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        removeToken();
        navigate("/");
        removeUsername();
    };

    return (
        <div className="header">
            <h1>User Saving System</h1>
            <h2>
                Welcome,&nbsp;
                {getUsername().charAt(0).toUpperCase() +
                    getUsername().slice(1).toLowerCase()}
                !
            </h2>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Header;
