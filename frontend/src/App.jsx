import React, { useState } from "react";

import { Route, Routes } from "react-router";
import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import ProtectedRoutes from "./components/ProtectedRoutes";
import ProjectContext from "./ContextAPI";
import NewUser from "./pages/NewUser/NewUser";
import Settings from "./pages/Settings/Settings";
import UserList from "./pages/UserList/UserList";

const App = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const values = { isEditing, setIsEditing, editingUser, setEditingUser };

    return (
        <div className="app">
            <ProjectContext.Provider value={values}>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route
                        path="/app"
                        element={
                            <ProtectedRoutes>
                                <MainLayout />
                            </ProtectedRoutes>
                        }
                    >
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="newuser" element={<NewUser />} />
                        <Route path="userlist" element={<UserList />} />
                        <Route path="settings" element={<Settings />} />
                    </Route>
                </Routes>
            </ProjectContext.Provider>
        </div>
    );
};

export default App;
