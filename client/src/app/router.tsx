import type { ReactElement } from 'react';
import Home from '../pages/Home/Home';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import Schedule from '../pages/Schedule/Schedule';
import Admin from '../pages/Admin/Admin';
import Profile from '../pages/Profile/Profile';
import MyClasses from '../pages/MyClasses/MyClasses';
import Achievements from '../pages/Achievements/Achievements';
import ClassDetails from '../pages/ClassDetails/ClassDetails';
import Statistics from '../pages/Statistics/Statistics';

export type AppRoute = {
  path: string;
  element: ReactElement;
};

const routes: AppRoute[] = [
  { path: '/', element: <Home /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/schedule', element: <Schedule /> },
  { path: '/admin', element: <Admin /> },
  { path: '/profile', element: <Profile /> },
  { path: '/my-classes', element: <MyClasses /> },
  { path: '/achievements', element: <Achievements /> },
  { path: '/classes/:id', element: <ClassDetails /> },
  { path: '/stats', element: <Statistics /> },
];

export default routes;
