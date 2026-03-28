import { Link } from 'react-router-dom';

export default function ServiceCard({ service }) {
  return (
    <article className="card">
      <div className="card-body">
        <h3>{service.title}</h3>
        <p>{service.description.slice(0, 120)}...</p>
        <p><strong>Град:</strong> {service.city}</p>
        <p><strong>Провајдер:</strong> {service.providerName}</p>
        <p><strong>Цена:</strong> {service.price} ден.</p>
        <Link className="btn" to={`/services/${service._id}`}>Детали</Link>
      </div>
    </article>
  );
}
