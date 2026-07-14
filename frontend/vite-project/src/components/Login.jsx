import React, { useState } from 'react';

export const Login = ({ onToggle, onLoginSuccess }) => {
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formEmail,
          password: formPassword,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        console.log("Login successful payload data:", data);
        localStorage.setItem("token", data.token);
        window.alert("Login successful!");
        if (onLoginSuccess) onLoginSuccess();
      } else {
        console.error("Login failed server side response:", data);
        setError(data.error || "Login failed");
      }
    } catch (error) {
      console.error("Network infrastructure error during login request:", error);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Login page</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleLogin}>
        <input 
          type="email" 
          placeholder="enter email" 
          value={formEmail}
          onChange={(e) => setFormEmail(e.target.value)} 
          required
        />
        <input 
          type="password" 
          placeholder="enter password" 
          value={formPassword}
          onChange={(e) => setFormPassword(e.target.value)} 
          required
        />
        
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Submit"}
        </button>
      </form>
      
      <button onClick={onToggle} style={{ marginTop: '10px' }}>
        Go to Signup
      </button>
    </div>
  );
};
