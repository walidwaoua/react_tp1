import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import { StrictMode } from 'react';
import App from './App';
import { createRoot } from 'react-dom/client';
createRoot(document.getElementById('root')!).render(
 <StrictMode>
 <BrowserRouter>
 <AuthProvider>
 <App />
 </AuthProvider>
 </BrowserRouter>
 </StrictMode>
)