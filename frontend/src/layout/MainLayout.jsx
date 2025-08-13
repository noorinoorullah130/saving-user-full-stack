import React from "react";
import Header from "../components/Header/Header";
import Sidebar from "../components/Sidebar/Sidebar";
import { Outlet } from "react-router";

const MainLayout = () => {
    return (
        <>
            <Header />
            <div className="layout">
                <Sidebar />
                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </>
    );
};

export default MainLayout;
