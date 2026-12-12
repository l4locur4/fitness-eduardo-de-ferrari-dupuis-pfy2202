import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function ListaEntrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarEntrenamientos() {
      try {
        setCargando(true);
        setError(null);

        const respuesta = await fetch('/api/entrenamientos');
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los entrenamientos');
        }

        const datos = await respuesta.json();
        if (activo) {
          setEntrenamientos(datos);
        }
      } catch (err) {
        if (activo) {
          setError(err.message);
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarEntrenamientos();

    return () => {
      activo = false;
    };
  }, []);

  if (cargando) {
    return <p>Cargando entrenamientos...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <section>
      <h2>Entrenamientos disponibles</h2>
      <ul>
        {entrenamientos.map((item) => (
          <li key={item.id}>
            <Link to={`/entrenamientos/${item.id}`}>
              <strong>{item.titulo}</strong>
            </Link>
            {' — '}
            <span>{item.categoria}</span>
            {' · '}
            <span>{item.duracion}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}