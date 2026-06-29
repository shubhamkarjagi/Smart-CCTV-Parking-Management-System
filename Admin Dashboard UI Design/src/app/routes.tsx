import { createBrowserRouter } from 'react-router';
import { DashboardLayout } from './components/layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Vehicles from './pages/Vehicles';
import Person from './pages/Person';
import LiveDetection from './pages/LiveDetection';
import UnknownAlerts from './pages/UnknownAlerts';
import Reports from './pages/Reports';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: Dashboard,
      },
      {
        path: 'users',
        Component: Users,
      },
      {
        path: 'vehicles',
        Component: Vehicles,
      },
      {
        path: 'person',
        Component: Person,
      },
      {
        path: 'live-detection',
        Component: LiveDetection,
      },
      {
        path: 'unknown-alerts',
        Component: UnknownAlerts,
      },
      {
        path: 'reports',
        Component: Reports,
      },
      {
        path: '*',
        Component: NotFound,
      },
    ],
  },
]);