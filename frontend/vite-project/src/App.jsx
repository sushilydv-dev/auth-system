import { useState, useEffect } from 'react'
import { Signup } from './components/Signup'
import { Login } from './components/Login'
import { Dashboard } from './components/Dashboard'
import { Profile } from './components/Profile'

function App() {
  const [isLogin, setIsLogin] = useState(false)
  const [user, setUser] = useState(null)
  const [verifying, setVerifying] = useState(true)
  const [currentPage, setCurrentPage] = useState("dashboard")

  const verifyToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUser(null);
      setVerifying(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:3001/api/verify", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok && data.valid) {
        setUser(data.user);
      } else {
        localStorage.removeItem("token");
        setUser(null);
      }
    } catch (error) {
      console.error("Token verification error:", error);
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setVerifying(false);
    }
  };

  useEffect(() => {
    verifyToken();
  }, []);

  const handleAuthSuccess = () => {
    setVerifying(true);
    verifyToken();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setIsLogin(true); // Default to login screen on logout
    setCurrentPage("dashboard");
  };

  if (verifying) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Verifying credentials...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      {user ? (
        <div>
          {/* Central Navigation Bar */}
          <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
            <button 
              onClick={() => setCurrentPage("dashboard")} 
              style={{ fontWeight: currentPage === "dashboard" ? "bold" : "normal" }}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setCurrentPage("profile")} 
              style={{ fontWeight: currentPage === "profile" ? "bold" : "normal" }}
            >
              Profile
            </button>
            <button onClick={handleLogout} style={{ marginLeft: 'auto', color: 'red' }}>
              Logout
            </button>
          </nav>
          
          <div style={{ padding: '10px 0' }}>
            <p>Logged in as: <strong>{user.name}</strong> ({user.email})</p>
          </div>

          {currentPage === "profile" ? <Profile /> : <Dashboard />}
        </div>
      ) : isLogin ? (
        <Login onToggle={() => setIsLogin(false)} onLoginSuccess={handleAuthSuccess} />
      ) : (
        <Signup onToggle={() => setIsLogin(true)} onSignupSuccess={handleAuthSuccess} />
      )}
    </div>
  )
}

export default App
