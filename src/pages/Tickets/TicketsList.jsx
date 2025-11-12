import React, { useState } from "react";
import useTickets from "../../hooks/useTickets";
import { Modal, Button } from "react-bootstrap";

const TicketsList = () => {
  const { tickets, addTicket, updateTicket, deleteTicket } = useTickets();

  const [showModal, setShowModal] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [formData, setFormData] = useState({
    flightNumber: "",
    time: "",
    gate: "",
    status: "on-time",
  });

  const [deleteTicketId, setDeleteTicketId] = useState(null);

  const openModal = (ticket = null) => {
    setEditingTicket(ticket);
    setFormData(
      ticket || { flightNumber: "", time: "", gate: "", status: "on-time" }
    );
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTicket) {
      updateTicket(editingTicket.id, formData);
    } else {
      addTicket(formData);
    }
    handleClose();
  };

  const handleDelete = (id) => setDeleteTicketId(id);
  const confirmDelete = () => {
    deleteTicket(deleteTicketId);
    setDeleteTicketId(null);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Tickets</h2>
        <button className="btn btn-primary" onClick={() => openModal()}>
          Add Ticket
        </button>
      </div>

      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Flight Number</th>
            <th>Time</th>
            <th>Gate</th>
            <th>Status</th>
            <th>Booked By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((t) => (
            <tr key={t.id}>
              <td>{t.flightNumber}</td>
              <td>{t.time}</td>
              <td>{t.gate}</td>
              <td>{t.status}</td>
              <td>{t.bookedBy.length}</td>
              <td>
                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => openModal(t)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(t.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {tickets.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center">
                No tickets available
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editingTicket ? "Edit Ticket" : "Add Ticket"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Flight Number</label>
              <input
                type="text"
                className="form-control"
                value={formData.flightNumber}
                onChange={(e) =>
                  setFormData({ ...formData, flightNumber: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Time</label>
              <input
                type="time"
                className="form-control"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Gate</label>
              <input
                type="text"
                className="form-control"
                value={formData.gate}
                onChange={(e) =>
                  setFormData({ ...formData, gate: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label>Status</label>
              <select
                className="form-select"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="on-time">On Time</option>
                <option value="delayed">Delayed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <Button variant="primary" type="submit" className="w-100">
              {editingTicket ? "Update Ticket" : "Add Ticket"}
            </Button>
          </form>
        </Modal.Body>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={deleteTicketId !== null} onHide={() => setDeleteTicketId(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this ticket?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setDeleteTicketId(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TicketsList;
