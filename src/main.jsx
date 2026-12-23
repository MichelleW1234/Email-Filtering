import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { CleanedListProvider } from "./providers/CleanedList/CleanedListProvider.jsx";

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CleanedListProvider>
      <App />
    </CleanedListProvider>
  </StrictMode>,
)
