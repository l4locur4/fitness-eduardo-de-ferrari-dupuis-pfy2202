import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Link, useParams } from 'react-router-dom';

const GET_DETALLE_ENTRENAMIENTO = gql`
  query GetDetalleEntrenamiento($id: ID!) {
    detalleEntrenamiento(id: $id) {
      id
      titulo
      duracion
      categoria
      caloriasQuemadas
      ejercicios {
        nombre
        repeticiones
      }
    }
  }
`;

export default function DetalleEntrenamiento() {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_DETALLE_ENTRENAMIENTO, {
    variables: { id },
    skip: !id,
  });

  if (loading) {
    return <p>Cargando detalle del entrenamiento...</p>;
  }

  if (error) {
    return (
      <div>
        <p>Error al cargar el detalle: {error.message}</p>
        <Link to="/">Volver al listado</Link>
      </div>
    );
  }

  const detalle = data?.detalleEntrenamiento;

  if (!detalle) {
    return (
      <div>
        <p>No se encontró el entrenamiento solicitado.</p>
        <Link to="/">Volver al listado</Link>
      </div>
    );
  }

  return (
    <article>
      <Link to="/">← Volver al listado</Link>
      <h2>{detalle.titulo}</h2>
      <p>
        <strong>Categoría:</strong> {detalle.categoria} | <strong>Duración:</strong>{' '}
        {detalle.duracion} | <strong>Calorías quemadas:</strong> {detalle.caloriasQuemadas} kcal
      </p>

      <h3>Ejercicios</h3>
      <ul>
        {detalle.ejercicios.map((ejercicio, index) => (
          <li key={`${ejercicio.nombre}-${index}`}>
            {ejercicio.nombre} — {ejercicio.repeticiones} repeticiones
          </li>
        ))}
      </ul>
    </article>
  );
}