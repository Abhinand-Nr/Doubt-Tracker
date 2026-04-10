import { useState } from 'react';
import { SocketProvider } from './context/SocketContext';
import LandingPage from './pages/LandingPage';
import JoinPage from './pages/JoinPage';
import StudentDashboard from './pages/StudentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';

function App() {
  const [page, setPage] = useState('landing');
  const [role, setRole] = useState(null);

  const handleSelectRole = (selectedRole) => {
    setRole(selectedRole);
    setPage('join');
  };

  const handleJoinSuccess = () => {
    setPage(role === 'faculty' ? 'faculty-dashboard' : 'student-dashboard');
  };

  const handleBack = () => {
    if (page === 'join') {
      setPage('landing');
      setRole(null);
    }
  };

  return (
    <SocketProvider>
      <div className="min-h-screen bg-base font-sans">
        {page === 'landing' && <LandingPage onSelectRole={handleSelectRole} />}
        {page === 'join' && (
          <JoinPage role={role} onJoinSuccess={handleJoinSuccess} onBack={handleBack} />
        )}
        {page === 'student-dashboard' && <StudentDashboard />}
        {page === 'faculty-dashboard' && <FacultyDashboard />}
      </div>
    </SocketProvider>
  );
}

export default App;
