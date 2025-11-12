import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Splash from "../pages/Auth/Splash";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Auth/Dashboard";
import UsersList from "../pages/Users/UsersList";
import TicketsList from "../pages/Tickets/TicketsList";
import Bookings from "../pages/Bookings/Bookings";
import useAuth from "../hooks/useAuth";

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {user ? (
        <>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<UsersList />} />
          <Route path="/tickets" element={<TicketsList />} />
          <Route path="/bookings" element={<Bookings />} />
        </>
      ) : (
        <Route path="*" element={<Navigate to="/login" />} />
      )}
    </Routes>
  );
};

export default AppRoutes;
