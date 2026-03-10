import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Auth from './components/Auth';
import DonorDashboard from './components/DonorDashboard';
import RequesterDashboard from './components/RequesterDashboard';
import OrganizationDashboard from './components/OrganizationDashboard';
import CampList from './components/CampList';
import { Droplet, LogOut, User as UserIcon } from 'lucide-react';

const NavBar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (location.pathname === '/login') return null;

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-red-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 font-black text-2xl text-red-600 italic">
          <Droplet className="fill-current" />
          <span>BloodSync</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-gray-500">
          <Link to="/" className="hover:text-red-600 transition-colors">Find Blood</Link>
          <Link to="/camps" className="hover:text-red-600 transition-colors">Donation Camps</Link>
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div className="hidden md:flex flex-col items-end leading-none">
                <span className="font-bold text-gray-800 text-sm">{user.name}</span>
                <span className="text-[10px] text-red-500 font-bold uppercase tracking-wider">{user.role}</span>
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-red-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md hover:bg-red-700 transition-all">
              Join Now
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const MainDashboard = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="container mx-auto px-4 py-8">
      {user.role === 'donor' ? (
        <DonorDashboard />
      ) : user.role === 'requester' ? (
        <RequesterDashboard />
      ) : (
        <OrganizationDashboard />
      )}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-[#FDFCFB] flex flex-col">
          <NavBar />
          <main className="flex-1">
            <Routes>
              <Route path="/login" element={<Auth />} />
              <Route path="/camps" element={<CampList />} />
              <Route path="/" element={<MainDashboard />} />
            </Routes>
          </main>
          <footer className="py-10 text-center text-gray-400 text-xs border-t border-gray-50 mt-10">
            <p>&copy; {new Date().getFullYear()} BloodSync Connector • Built to save lives.</p>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
