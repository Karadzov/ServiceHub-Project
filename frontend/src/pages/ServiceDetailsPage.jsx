import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { request } from '../api/client';
import Modal from '../components/Modal';

export default function ServiceDetailsPage() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [open, setOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [note, setNote] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    request(`/services/${id}`).then(setService);
  }, [id]);

  const handleBooking = async () => {
    try {
      await request('/bookings', {
        method: 'POST',
        body: JSON.stringify({ service: id, bookingDate, note })
      });
      setMessage('Резервацијата е успешно креирана.');
      setOpen(false);
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (!service) return <p className="container">Loading...</p>;

  return (
    <section className="container section details">
      <h2>{service.title}</h2>
      <p>{service.description}</p>
      <p><strong>Категорија:</strong> {service.category?.name}</p>
      <p><strong>Град:</strong> {service.city}</p>
      <p><strong>Провајдер:</strong> {service.providerName}</p>
      <p><strong>Цена:</strong> {service.price} ден.</p>
      <button className="btn" onClick={() => setOpen(true)}>Резервирај</button>
      {message && <p className="success">{message}</p>}

      <h3>Коментари</h3>
      <div className="reviews">
        {service.reviews?.length ? service.reviews.map((review) => (
          <div key={review._id} className="review-card">
            <strong>{review.user?.fullName}</strong>
            <p>Оцена: {review.rating}/5</p>
            <p>{review.comment}</p>
          </div>
        )) : <p>Сè уште нема коментари.</p>}
      </div>

      <Modal open={open} title="Нова резервација" onClose={() => setOpen(false)}>
        <div className="modal-content">
          <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} />
          <textarea placeholder="Забелешка" value={note} onChange={(e) => setNote(e.target.value)} />
          <button className="btn" onClick={handleBooking}>Потврди</button>
        </div>
      </Modal>
    </section>
  );
}
