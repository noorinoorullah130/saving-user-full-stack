import React from "react";

import { Navigate } from "react-router";
import { isAuthenticated } from "../utils/auth";

const ProtectedRoutes = ({ children }) => {
    return isAuthenticated() ? children : <Navigate to="/" />;
};

export default ProtectedRoutes;
