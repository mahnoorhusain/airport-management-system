import React, { useState, useEffect } from "react";
import TicketContext from "./TicketContext";
import { v4 as uuid } from "uuid";

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem("ams_tickets");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("ams_tickets", JSON.stringify(tickets));
  }, [tickets]);

  const addTicket = (ticketData) => {
    const newTicket = {
      ...ticketData,
      id: uuid(),
      bookedBy: [],
      status: ticketData.status || "on-time",
    };
    setTickets((prev) => [newTicket, ...prev]);
    return newTicket;
  };

  const updateTicket = (id, updatedData) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  };

  const bookTicket = (ticketId, userId) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? { ...t, bookedBy: Array.from(new Set([...t.bookedBy, userId])) }
          : t
      )
    );
  };

  const unbookTicket = (ticketId, userId) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? { ...t, bookedBy: t.bookedBy.filter((u) => u !== userId) }
          : t
      )
    );
  };

  return (
    <TicketContext.Provider
      value={{
        tickets,
        addTicket,
        updateTicket,
        deleteTicket,
        bookTicket,
        unbookTicket,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};
