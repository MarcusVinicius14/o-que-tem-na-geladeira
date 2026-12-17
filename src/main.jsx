import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { FavoritasProvider } from './context/FavoritasContext';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritasProvider>
        <App />
      </FavoritasProvider>
    </BrowserRouter>
  </StrictMode>,
);
