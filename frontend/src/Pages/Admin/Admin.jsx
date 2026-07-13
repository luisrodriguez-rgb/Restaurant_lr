import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { HiOutlineArrowNarrowLeft } from "react-icons/hi";
import "./Admin.css";

const Admin = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4000/api/v1/reservation/getall",
        { withCredentials: true }
      );
      setReservations(data.reservations);
      setLoading(false);
    } catch (error) {
      toast.error("Failed to load reservations!");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this reservation?");
    if (!confirmDelete) return;

    try {
      const { data } = await axios.delete(
        `http://localhost:4000/api/v1/reservation/delete/${id}`,
        { withCredentials: true }
      );
      toast.success(data.message);
      // Remove deleted item from state
      setReservations(reservations.filter((res) => res._id !== id));
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete reservation!");
    }
  };

  return (
    <section className="admin-dashboard">
      <div className="admin-container">
        <div className="admin-header">
          <Link to="/" className="back-btn">
            <HiOutlineArrowNarrowLeft /> Back to Home
          </Link>
          <h1>Admin Dashboard</h1>
          <p>Manage restaurant reservations and bookings in real-time.</p>
        </div>

        {loading ? (
          <div className="loading-state">
            <p>Loading reservations...</p>
          </div>
        ) : reservations.length === 0 ? (
          <div className="empty-state">
            <p>No reservations found.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client Name</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((res) => (
                  <tr key={res._id}>
                    <td>{res.firstName} {res.lastName}</td>
                    <td>{res.email}</td>
                    <td>{res.phone}</td>
                    <td>{res.date}</td>
                    <td>{res.time}</td>
                    <td>
                      <button
                        onClick={() => handleDelete(res._id)}
                        className="delete-btn"
                      >
                        Cancel Booking
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default Admin;
