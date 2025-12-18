import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Route, Link, useNavigate } from 'react-router-dom';
import Auth from './Auth';
import App from '../App';
const Router = createBrowserRouter([
  {
    path: '/',
    element: <Auth />,
  },

  {
    path: '/App',
    element: <App />,
  },
  {
    path: '/Login',
    element: <Auth />,
  },
]);

export default Router;
