import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';

const MyAppointments = () => {
  const { userProfile, currencySymbol } = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch appointments from backend
  const fetchAppointments = async () => {
    if (!userProfile.phone) {
      setError('Please add your phone number in your profile to view appointments.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const res = await fetch(
        `http://localhost:5000/api/appointments/user/${encodeURIComponent(
          userProfile.phone
        )}`
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Failed to fetch appointments');
        return;
      }

      setAppointments(data);
    } catch (err) {
      console.error(err);
      setError('Server error while fetching appointments');
    } finally {
      setLoading(false);
    }
  };

  // Cancel (delete) an appointment
  const cancelAppointment = async (id) => {
    const confirmCancel = window.confirm('Are you sure you want to cancel this appointment?');
    if (!confirmCancel) return;

    try {
      const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: 'DELETE',
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Failed to cancel appointment');
        return;
      }

      // Remove from UI
      setAppointments((prev) => prev.filter((appt) => appt._id !== id));
      alert('Appointment cancelled successfully');
    } catch (err) {
      console.error(err);
      alert('Server error while cancelling appointment');
    }
  };

  useEffect(() => {
    fetchAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile.phone]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toDateString();
  };

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        My Appointments
      </h2>

      {/* Error / info */}
      {error && (
        <p className="mb-3 text-sm text-red-500 bg-red-50 px-3 py-2 rounded">
          {error}
        </p>
      )}

      {loading && <p className="text-gray-500 text-sm">Loading appointments...</p>}

      {!loading && !error && appointments.length === 0 && (
        <p className="text-gray-500 text-sm">
          You have no booked appointments yet.
        </p>
      )}

      {/* Appointment list */}
      <div className="flex flex-col gap-4 mt-4">
        {appointments.map((appt) => (
          <div
            key={appt._id}
            className="border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white shadow-sm"
          >
            <div>
              <p className="font-semibold text-gray-800">
                {appt.doctorName}{' '}
                <span className="text-xs text-gray-500">
                  ({appt.speciality})
                </span>
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Date:{' '}
                <span className="font-medium">
                  {formatDate(appt.appointmentDate)}
                </span>
              </p>
              <p className="text-sm text-gray-600">
                Time:{' '}
                <span className="font-medium">
                  {appt.appointmentTime}
                </span>
              </p>
              <p className="text-sm text-gray-600">
                Status:{' '}
                <span className="font-medium capitalize">
                  {appt.bookingStatus}
                </span>
              </p>
              <p className="text-sm text-gray-600">
                Fees:{' '}
                <span className="font-medium">
                  {currencySymbol}
                  {appt.appointmentFees}
                </span>
              </p>
            </div>

            <div className="flex gap-2 sm:flex-col">
              <button
                onClick={() => cancelAppointment(appt._id)}
                className="px-4 py-2 text-sm rounded-full border border-red-400 text-red-500 hover:bg-red-50 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAppointments;
