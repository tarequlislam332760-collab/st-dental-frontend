import './utils/pickerOpen';
import React from 'react'
import ReactDOM from 'react-dom/client'
import './utils/authAxios' // admin token স্বয়ংক্রিয়ভাবে API কলে যুক্ত করে
import App from './App.jsx'
import './index.css'
import './i18n'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)