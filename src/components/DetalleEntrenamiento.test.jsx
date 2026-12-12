import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { gql } from '@apollo/client';
import { MockedProvider } from '@apollo/client/testing/react';
import DetalleEntrenamiento from './DetalleEntrenamiento';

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

const mocks = [
  {
    request: {
      query: GET_DETALLE_ENTRENAMIENTO,
      variables: { id: '1' },
    },
    result: {
      data: {
        detalleEntrenamiento: {
          id: '1',
          titulo: 'Full Body Fuerza',
          duracion: '45 min',
          categoria: 'Fuerza',
          caloriasQuemadas: 420,
          ejercicios: [
            { nombre: 'Sentadilla con barra', repeticiones: 12 },
            { nombre: 'Press banca', repeticiones: 10 },
            { nombre: 'Remo con mancuerna', repeticiones: 12 },
          ],
        },
      },
    },
  },
];

test('renderiza el detalle del entrenamiento y sus ejercicios desde GraphQL', async () => {

render(
    <MockedProvider mocks={mocks} addTypename={false}>
      <MemoryRouter initialEntries={['/entrenamientos/1']}>
        <Routes>
          <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
        </Routes>
      </MemoryRouter>
    </MockedProvider>
  );

  expect(await screen.findByText('Full Body Fuerza')).toBeInTheDocument();
  expect(screen.getByText(/420 kcal/)).toBeInTheDocument();
  expect(screen.getByText(/Sentadilla con barra — 12 repeticiones/)).toBeInTheDocument();
});