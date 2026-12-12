import { http, graphql, HttpResponse } from 'msw';

const entrenamientos = [
  {
    id: '1',
    titulo: 'Full Body Fuerza',
    duracion: '45 min',
    categoria: 'Fuerza',
    ejercicios: [
      { nombre: 'Sentadilla con barra', repeticiones: 12 },
      { nombre: 'Press banca', repeticiones: 10 },
      { nombre: 'Remo con mancuerna', repeticiones: 12 },
    ],
    caloriasQuemadas: 420,
  },
  {
    id: '2',
    titulo: 'HIIT Cardio Metabólico',
    duracion: '30 min',
    categoria: 'Cardio',
    ejercicios: [
      { nombre: 'Burpees', repeticiones: 15 },
      { nombre: 'Mountain climbers', repeticiones: 30 },
      { nombre: 'Saltos de tijera', repeticiones: 40 },
    ],
    caloriasQuemadas: 380,
  },
  {
    id: '3',
    titulo: 'Core y Movilidad',
    duracion: '25 min',
    categoria: 'Movilidad',
    ejercicios: [
      { nombre: 'Plancha frontal', repeticiones: 3 },
      { nombre: 'Bird-dog', repeticiones: 16 },
      { nombre: 'Puente de glúteo', repeticiones: 15 },
    ],
    caloriasQuemadas: 190,
  },
];

export const handlers = [
  // API REST mock: lista de entrenamientos disponibles
  http.get('/api/entrenamientos', () => {
    const lista = entrenamientos.map(({ id, titulo, duracion, categoria }) => ({
      id,
      titulo,
      duracion,
      categoria,
    }));

    return HttpResponse.json(lista, { status: 200 });
  }),

  // API GraphQL mock: detalle de un entrenamiento por ID
  graphql.query('GetDetalleEntrenamiento', ({ variables }) => {
    const entrenamiento = entrenamientos.find((item) => item.id === String(variables.id));

    if (!entrenamiento) {
      return HttpResponse.json({
        errors: [{ message: 'Entrenamiento no encontrado' }],
      });
    }

    return HttpResponse.json({
      data: {
        detalleEntrenamiento: {
          id: entrenamiento.id,
          titulo: entrenamiento.titulo,
          duracion: entrenamiento.duracion,
          categoria: entrenamiento.categoria,
          ejercicios: entrenamiento.ejercicios,
          caloriasQuemadas: entrenamiento.caloriasQuemadas,
        },
      },
    });
  }),
];