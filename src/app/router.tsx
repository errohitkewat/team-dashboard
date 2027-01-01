import { createBrowserRouter } from 'react-router'
import AuthLayout from '../components/layout/AuthLayout'
import DashboardLayout from '../components/layout/DashboardLayout'
import Login from '../features/auth/pages/Login'
import Dashboard from '../pages/Dashboard'
import NotFound from '../pages/NotFound'
import SignUp from '../features/auth/pages/Signup';

export const router = createBrowserRouter([
  {
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'signup',
        Component: SignUp
      },
    ],
  },
  {
    path: '/',
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: Dashboard
      },
      // projects, tasks, team, settings baad me yahan
    ],
  },
  {
    path: '*',
    Component: NotFound
  },
]);