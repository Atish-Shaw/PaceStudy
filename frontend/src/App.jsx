import { Routes, Route} from 'react-router-dom';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import PublicLayout from './layout/PublicLayout';
import AuthLayout from './layout/AuthLayout';
import DashboardLayout from "./layout/DashboardLayout";
import Subjects from './pages/Subjects';
import Session from './pages/Sessions';
import Goals from './pages/Goals';
import Progress from './pages/Progress';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* Authentication pages */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path='/allsession' element={<Session />} />
        <Route path='/goals' element={<Goals />} />
        <Route path='/progress' element={<Progress />} />
      </Route>

      <Route path="*" element={<p>Page not found</p>} />
    </Routes>
  );
}
