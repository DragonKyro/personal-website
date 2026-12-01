// Global styles first so component styles can override them.
import './styles/global.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PhotosPage } from './pages/PhotosPage';
import { Shell } from './shell/Shell';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Shell>
      <PhotosPage />
    </Shell>
  </StrictMode>,
);
