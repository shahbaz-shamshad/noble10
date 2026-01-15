import React from 'react';
import ReactDOM from 'react-dom/client';
// import './index.css';
import './styles/global.css';      
import './styles/layout.css';      
import './styles/home.css';

import App from './App';

import './styles/contact.css';
import './styles/services-detail.css';  
// import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
// reportWebVitals();
