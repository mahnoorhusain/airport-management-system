import React, { useState, useEffect } from "react";
import UserContext from "./UserContext";
import { v4 as uuid } from "uuid";

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("ams_users");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("ams_users", JSON.stringify(users));
  }, [users]);

  const addUser = (userData) => {
    const newUser = { ...userData, id: uuid(), bookings: [] };
    setUsers((prev) => [newUser, ...prev]);
    return newUser;
  };

  const updateUser = (id, updatedData) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updatedData } : u))
    );
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const linkBookingToUser = (userId, ticketId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, bookings: Array.from(new Set([...u.bookings, ticketId])) }
          : u
      )
    );
  };

  const unlinkBookingFromUser = (userId, ticketId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, bookings: u.bookings.filter((t) => t !== ticketId) }
          : u
      )
    );
  };

  return (
    <UserContext.Provider
      value={{
        users,
        addUser,
        updateUser,
        deleteUser,
        linkBookingToUser,
        unlinkBookingFromUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
