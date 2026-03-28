import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { request } from '../api/client';

export default function CreateServicePage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    providerName: '',
    category: '',
    imageUrl: ''
  });

  useEffect(() => {
    request('/categories').then(setCategories);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await request('/services', { method: 'POST', body: JSON.stringify({ ...form, price: Number(form.price) }) });
      setMessage('Услугата е успешно додадена.');
      setTimeout(() => navigate('/services'), 700);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="container form-page">
      <form className="form-card" onSubmit={submit}>
        <h2>Додај услуга</h2>
        {message && <p className="success">{message}</p>}
        <input placeholder="Наслов" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea placeholder="Опис" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input placeholder="Цена" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Град" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
        <input placeholder="Име на провајдер" value={form.providerName} onChange={(e) => setForm({ ...form, providerName: e.target.value })} />
        <input placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="">Избери категорија</option>
          {categories.map((cat) => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
        </select>
        <button className="btn">Зачувај</button>
      </form>
    </div>
  );
}
