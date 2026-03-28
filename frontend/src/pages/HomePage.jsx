import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1>Платформа за услуги и резервации</h1>
          <p>
            Академски проект со React, Node.js, MongoDB, JWT, Swagger и Docker.
          </p>
          <div className="actions">
            <Link to="/services" className="btn">Разгледај услуги</Link>
            <Link to="/register" className="btn secondary">Започни</Link>
          </div>
        </div>
        <div className="hero-card">
          <h3>Покриени барања</h3>
          <ul>
            <li>CRUD</li>
            <li>SPA</li>
            <li>Auth и roles</li>
            <li>Charts</li>
            <li>REST API</li>
            <li>Swagger docs</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
