import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import './styles.css';
import { Layout } from './components/Layout';
import { SessionShell } from './components/SessionShell';
import { Battles, Home, Play, Setup } from './routes/public';
import { Brief, Decision, Final, History, News, Results, WarRoom } from './routes/session';
import { Help, HQ, NotFound, Privacy, ProfilePage, SettingsPage, Terms } from './routes/account';
import { applyMotionClass } from './lib/motion';
import { Navigate } from 'react-router-dom';

applyMotionClass();

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/play', element: <Play /> },
      { path: '/battles', element: <Battles /> },
      { path: '/battles/:slug/setup', element: <Setup /> },
      { path: '/hq', element: <HQ /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/help', element: <Help /> },
      { path: '/privacy', element: <Privacy /> },
      { path: '/terms', element: <Terms /> },
      {
        path: '/session/:id',
        element: <SessionShell />,
        children: [
          { index: true, element: <Navigate to="brief" replace /> },
          { path: 'brief', element: <Brief /> },
          { path: 'war-room', element: <WarRoom /> },
          { path: 'decision', element: <Decision /> },
          { path: 'results', element: <Results /> },
          { path: 'news', element: <News /> },
          { path: 'final', element: <Final /> },
          { path: 'history', element: <History /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
