import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, createMemoryRouter, RouterProvider } from 'react-router-dom';
import '@fontsource/barlow/latin-900-italic.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource/barlow-condensed/latin-700-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '@fontsource/manrope/latin-800.css';
import './styles.css';
import { ChallengePage } from './routes/challenge';
import { Layout } from './components/Layout';
import { SessionShell } from './components/SessionShell';
import { BattleSelect, Daily, Home, Play } from './routes/public';
import { Brief, Decision, Final, History, News, Results, WarRoom } from './routes/session';
import { RankingsPage } from './routes/rankings';
import { PersonalPage } from './routes/personal';
import './lib/personal';
import { AffiliateDisclosure, Help, HQ, NotFound, Privacy, ProfilePage, SettingsPage, Terms } from './routes/account';
import { CampaignLibrary, CampaignPage, CampaignRunPage, Credits, ScenarioLibrary, Studio } from './routes/library';
import { applyMotionClass } from './lib/motion';
import { Navigate } from 'react-router-dom';

applyMotionClass();

/** Private preview builds run inside a sandboxed frame with no path routing, so they route in memory. */
const makeRouter = import.meta.env.VITE_PREVIEW === '1' ? createMemoryRouter : createBrowserRouter;
const router = makeRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/play', element: <Play /> },
      { path: '/battles', element: <BattleSelect /> },
      { path: '/battles/:slug/setup', element: <BattleSelect key="setup" /> },
      { path: '/daily', element: <Daily /> },
      { path: '/challenge/:code', element: <ChallengePage /> },
      { path: '/campaigns', element: <CampaignLibrary /> },
      { path: '/campaigns/:id', element: <CampaignPage /> },
      { path: '/campaigns/:id/run/:runId', element: <CampaignRunPage /> },
      { path: '/scenarios', element: <ScenarioLibrary /> },
      { path: '/credits', element: <Credits /> },
      { path: '/studio', element: <Studio /> },
      { path: '/hq', element: <HQ /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/help', element: <Help /> },
      { path: '/privacy', element: <Privacy /> },
      { path: '/terms', element: <Terms /> },
      { path: '/affiliate-disclosure', element: <AffiliateDisclosure /> },
      { path: '/rankings', element: <RankingsPage /> },
      { path: '/personal', element: <PersonalPage /> },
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
], import.meta.env.VITE_PREVIEW === '1' ? {} : { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' });

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
