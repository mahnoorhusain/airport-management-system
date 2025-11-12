import React, { useState } from "react";
import useUsers from "../../hooks/useUsers";
import useTickets from "../../hooks/useTickets";
import { Modal, Button, Form } from "react-bootstrap";

const Bookings = () => {
  const { users, linkBookingToUser, unlinkBookingFromUser } = useUsers();
  const { tickets, bookTicket, unbookTicket } = useTickets();

  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("");

  const [unbookInfo, setUnbookInfo] = useState(null); // {userId, ticketId} for confirmation

  const openModal = () => {
    setSelectedUser("");
    setSelectedTicket("");
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const handleBook = (e) => {
    e.preventDefault();
    if (!selectedUser || !selectedTicket) return;
    bookTicket(selectedTicket, selectedUser);
    linkBookingToUser(selectedUser, selectedTicket);
    handleClose();
  };

  const handleUnbook = (userId, ticketId) => {
    setUnbookInfo({ userId, ticketId });
  };

  const confirmUnbook = () => {
    const { userId, ticketId } = unbookInfo;
    unbookTicket(ticketId, userId);
    unlinkBookingFromUser(userId, ticketId);
    setUnbookInfo(null);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Bookings</h2>
        <button className="btn btn-primary" onClick={openModal}>
          Book Ticket
        </button>
      </div>

      {/* Bookings Table */}
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Flight Number</th>
            <th>Time</th>
            <th>Gate</th>
            <th>Status</th>
            <th>User Name</th>
            <th>User Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.flatMap((t) =>
            t.bookedBy.map((userId) => {
              const user = users.find((u) => u.id === userId);
              if (!user) return null;
              return (
                <tr key={`${t.id}-${user.id}`}>
                  <td>{t.flightNumber}</td>
                  <td>{t.time}</td>
                  <td>{t.gate}</td>
                  <td>{t.status}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleUnbook(user.id, t.id)}
                    >
                      Unbook
                    </button>
                  </td>
                </tr>
              );
            })
          )}
          {tickets.every((t) => t.bookedBy.length === 0) && (
            <tr>
              <td colSpan="7" className="text-center">
                No bookings found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Booking Modal */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Book Ticket</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleBook}>
            <Form.Group className="mb-3">
              <Form.Label>Select User</Form.Label>
              <Form.Select
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                required
              >
                <option value="">-- Select User --</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Select Ticket</Form.Label>
              <Form.Select
                value={selectedTicket}
                onChange={(e) => setSelectedTicket(e.target.value)}
                required
              >
                <option value="">-- Select Ticket --</option>
                {tickets.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.flightNumber} | {t.time} | Gate {t.gate} | {t.status}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Book
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Unbooking Confirmation Modal */}
      <Modal
        show={unbookInfo !== null}
        onHide={() => setUnbookInfo(null)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirm Unbook</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to unbook this ticket?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setUnbookInfo(null)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmUnbook}>
            Unbook
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Bookings;
