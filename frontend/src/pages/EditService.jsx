import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const EditService = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    price: '',
    location: '',
    image: '',
  });

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch(`${API_URL}/services/${id}`);
        const data = await res.json();

        setFormData({
          title: data.title || '',
          category: data.category || '',
          description: data.description || '',
          price: data.price || '',
          location: data.location || '',
          image: data.image || '',
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchService();
  }, [id]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/services/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Грешка при измена');
        return;
      }

      alert('Услугата е успешно изменета.');
      navigate('/services');
    } catch (error) {
      console.error(error);
      alert('Грешка при измена');
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 20 }}>
      <h1>Измени услуга</h1>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
        <input
          type="text"
          name="title"
          placeholder="Наслов"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Категорија"
          value={formData.category}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Опис"
          rows="5"
          value={formData.description}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Цена"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Локација"
          value={formData.location}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
        />

        <button type="submit">Зачувај промени</button>
      </form>
    </div>
  );
};

export default EditService;