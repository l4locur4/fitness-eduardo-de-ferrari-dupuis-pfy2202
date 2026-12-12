import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ListaEntrenamientos from './components/ListaEntrenamientos';
import DetalleEntrenamiento from './components/DetalleEntrenamiento';
import './App.css';

const httpLink = new HttpLink({
  uri: '/graphql',
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default function App() {
  return (
    <ApolloProvider client={client}>
      <BrowserRouter>
        <header>
          <h1>Seguimiento de Entrenamientos</h1>
          <nav>
            <Link to="/">Inicio</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<ListaEntrenamientos />} />
            <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ApolloProvider>
  );
}