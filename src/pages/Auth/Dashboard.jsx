import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import useUsers from "../../hooks/useUsers";
import useTickets from "../../hooks/useTickets";

const Dashboard = () => {
  const { user } = useAuth();
  const { users } = useUsers();
  const { tickets } = useTickets();

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Welcome, {user.name || user.email}!</h2>

      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Total Users</h5>
              <p className="card-text display-6">{users.length}</p>
              <Link to="/users" className="btn btn-primary">
                View Users
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Total Tickets</h5>
              <p className="card-text display-6">{tickets.length}</p>
              <Link to="/tickets" className="btn btn-primary">
                View Tickets
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card text-center">
            <div className="card-body">
              <h5 className="card-title">Bookings</h5>
              <p className="card-text display-6">-</p>
              <Link to="/bookings" className="btn btn-primary">
                View Bookings
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
