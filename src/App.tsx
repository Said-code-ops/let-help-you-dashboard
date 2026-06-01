import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useApp } from './contexts/AppContext';
import Auth from './pages/Auth';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import CaretakerDashboard from './pages/CaretakerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { Button } from './components/ui/button';
import { LogOut, Globe, Bell } from 'lucide-react';

function Navbar() {
  const { user, setUser, language, setLanguage, t } = useApp();

  if (!user) return null;

  return (
    <nav className="bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/attachments/37e09601-0899-42de-93e4-b701ad9196f6/1780344159405_1735727567959.jpg" 
            alt="Logo" 
            className="w-10 h-10 rounded-full"
          />
          <span className="font-bold text-slate-900 hidden md:block">{t('appName')}</span>
        </div>
        
        <div className="flex items-center gap-2 md:gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
            className="flex items-center gap-1"
          >
            <Globe className="w-4 h-4" />
            <span className="text-xs uppercase font-medium">{language}</span>
          </Button>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>

          <div className="h-6 w-px bg-slate-200 mx-1"></div>

          <div className="flex items-center gap-2">
             <div className="hidden sm:flex flex-col items-end mr-2">
                <span className="text-sm font-semibold leading-none">{user.name}</span>
                <span className="text-xs text-slate-500">{t(user.role.toLowerCase())}</span>
             </div>
             <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setUser(null)}
                className="text-red-600 border-red-100 hover:bg-red-50"
             >
               <LogOut className="w-4 h-4" />
             </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  const { user } = useApp();

  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" />} />
            <Route 
              path="/" 
              element={
                user ? (
                  user.role === 'Patient' ? <PatientDashboard /> :
                  user.role === 'Doctor' ? <DoctorDashboard /> :
                  user.role === 'Caretaker' ? <CaretakerDashboard /> :
                  <AdminDashboard />
                ) : <Navigate to="/auth" />
              } 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;