import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ListaEntrenamientos from './ListaEntrenamientos';

afterEach(() => {
  jest.restoreAllMocks();
});

test('renderiza los entrenamientos con sus enlaces de detalle', async () => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve([
          { id: '1', titulo: 'Full Body Fuerza', duracion: '45 min', categoria: 'Fuerza' },
          { id: '2', titulo: 'HIIT Cardio Metabólico', duracion: '30 min', categoria: 'Cardio' },
        ]),
    })
  );

  render(
    <MemoryRouter>
      <ListaEntrenamientos />
    </MemoryRouter>
  );

  const enlace = await screen.findByText('Full Body Fuerza');
  expect(enlace).toBeInTheDocument();
  expect(enlace.closest('a')).toHaveAttribute('href', '/entrenamientos/1');
});