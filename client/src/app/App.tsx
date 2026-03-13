import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/Layout/Layout';

import Home from '../pages/Home/Home';
import Schedule from '../pages/Schedule/Schedule';
import Statistics from '../pages/Statistics/Statistics';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';
import Profile from '../pages/Profile/Profile';
import ClassDetails from '../pages/ClassDetails/ClassDetails';
import MyClasses from '../pages/MyClasses/MyClasses';
import Admin from '../pages/Admin/Admin';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/statistics" element={<Statistics />} />
        <Route path="/bookings" element={<MyClasses />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/classes/:id" element={<ClassDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Layout>
  );
}