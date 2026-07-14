import React, { useState } from 'react';

export const Signup = ({ onToggle, onSignupSuccess }) => {
  
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPassword, setFormPassword] = useState("");
  const [loading, setLoading] = useState(false);


  const signin = async (e) => {
    
    e.preventDefault();
    setLoading(true);

    try {
     
      const response = await fetch("http://localhost:3001/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formName,
          email: formEmail,
          password: formPassword,
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        console.log("Signup successful payload data:", data);
        localStorage.setItem("token", data.token);
        window.alert("user created successfully");
        if (onSignupSuccess) onSignupSuccess();
      } else {
        console.error("Signup failed server side response:", data);
      }
    } catch (error) {
      console.error("Network infrastructure error during signup request fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Signup page</h2>
  
      <form onSubmit={signin}>
        <input 
          type="text" 
          placeholder="enter name" 
          value={formName}
          onChange={(e) => setFormName(e.target.value)} 
          required
        />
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
          {loading ? "Signing up..." : "Submit"}
        </button>
      </form>
      <button onClick={onToggle} style={{ marginTop: '10px' }}>
        Go to Login
      </button>
    </div>
  );
};