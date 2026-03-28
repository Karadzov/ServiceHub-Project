import { useEffect, useState } from 'react';
import { request } from '../api/client';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    request('/bookings').then(setBookings);
  }, []);

  return (
    <section className="container section">
      <h2>Мои резервации</h2>
      <div className="grid">
        {bookings.map((booking) => (
          <div className="card" key={booking._id}>
            <div className="card-body">
              <h3>{booking.service?.title}</h3>
              <p><strong>Град:</strong> {booking.service?.city}</p>
              <p><strong>Провајдер:</strong> {booking.service?.providerName}</p>
              <p><strong>Датум:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
              <p><strong>Статус:</strong> {booking.status}</p>
              <p><strong>Забелешка:</strong> {booking.note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
