// Import React library
import React from 'react';
// Import BrowserRouter to provide HTML5 history API navigation support
import { BrowserRouter } from 'react-router-dom';
// Import the centralized routing definitions
import AppRoutes from './routes';

// Application entry point component
function App() {
  return (
    // BrowserRouter maintains the history stacks and coordinates page URLs with React Router matching state
    <BrowserRouter>
      {/* Mount all routes definitions which switch layout and sub-page views */}
      <AppRoutes />
    </BrowserRouter>
  );
}

// Export App as default export
export default App;
