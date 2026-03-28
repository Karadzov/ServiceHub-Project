import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Services.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Services = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const navigate = useNavigate();

  const { user } = useAuth();
  const token = localStorage.getItem('token');

  const isAdmin = user?.role === 'admin';
  const isLoggedInUser = !!user && user?.role !== 'admin';

  const fetchServices = async () => {
    try {
      const res = await fetch(`${API_URL}/services`);
      const data = await res.json();
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openModal = (service) => {
    setSelectedService(service);
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Дали си сигурен дека сакаш да ја избришеш услугата?');
    if (!confirmed) return;

    try {
      const res = await fetch(`${API_URL}/services/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Грешка при бришење');
        return;
      }

      await fetchServices();
      closeModal();
      alert('Услугата е избришана.');
    } catch (error) {
      console.error('Delete error:', error);
      alert('Грешка при бришење');
    }
  };

  const handleEdit = (id) => {
    closeModal();
    navigate(`/edit-service/${id}`);
  };

  const handleBooking = async (serviceId) => {
    if (!token) {
      alert('Треба да се најавиш за да резервираш.');
      navigate('/login');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ service: serviceId }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Грешка при резервација');
        return;
      }

      alert('Успешно резервирано!');
      closeModal();
    } catch (error) {
      console.error('Booking error:', error);
      alert('Грешка при резервација');
    }
  };

  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Услуги</h1>
        <p>Разгледај ги сите достапни услуги на едно место.</p>
      </div>

      <div className="services-grid">
        {services.length > 0 ? (
          services.map((service) => (
            <div
              className="service-card"
              key={service._id}
            >
              <div className="service-card-top">
                <span className="service-badge">{service.category}</span>
              </div>

              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>

              <div className="service-meta">
                <span>📍 {service.location || 'Нема локација'}</span>
                <span>💶 {service.price || 0} €</span>
              </div>

              <div className="service-footer">
                <span className="service-owner">
                  {service?.user?.fullName || 'Непознат корисник'}
                </span>

                <button
                  type="button"
                  className="details-btn"
                  onClick={() => openModal(service)}
                >
                  Детали
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-services">Нема додадени услуги.</div>
        )}
      </div>

      {selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="service-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={closeModal}>
              ×
            </button>

            <span className="service-badge">{selectedService.category}</span>
            <h2>{selectedService.title}</h2>
            <p className="modal-description">{selectedService.description}</p>

            <div className="modal-meta">
              <p><strong>Локација:</strong> {selectedService.location || 'Нема локација'}</p>
              <p><strong>Цена:</strong> {selectedService.price || 0} €</p>
              <p><strong>Објавил:</strong> {selectedService?.user?.fullName || 'Непознат корисник'}</p>
              <p><strong>Email:</strong> {selectedService?.user?.email || 'Нема email'}</p>
            </div>

            {isAdmin && (
              <div className="admin-actions">
                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => handleEdit(selectedService._id)}
                >
                  Измени
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => handleDelete(selectedService._id)}
                >
                  Избриши
                </button>
              </div>
            )}

            {isLoggedInUser && (
              <button
                type="button"
                className="book-btn"
                onClick={() => handleBooking(selectedService._id)}
              >
                Резервирај
              </button>
            )}

            {!user && (
              <button
                type="button"
                className="book-btn"
                onClick={() => navigate('/login')}
              >
                Најави се за резервација
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;