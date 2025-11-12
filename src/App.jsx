import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthProvider";
import { UserProvider } from "./context/UserProvider";
import { TicketProvider } from "./context/TicketProvider";
import Navbar from "./components/Navbar";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <TicketProvider>
          <Router>
            {/* Navbar will appear on all pages */}
            <Navbar />
            <AppRoutes />
          </Router>
        </TicketProvider>
      </UserProvider>
    </AuthProvider>
  );
}

export default App;
