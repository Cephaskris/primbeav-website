import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/tokens.css';
import './styles/global.css';
import './styles/crm.css';
import { ConvexClientProvider } from './lib/convexClient';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConvexClientProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ConvexClientProvider>
  </StrictMode>
);
