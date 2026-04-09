import { useState } from "react";
import axios from "axios"; 
import "./App.css";

function Security({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin ? "http://localhost:5000/api/login" : "http://localhost:5000/api/register";

    try {
      const response = await axios.post(url, { email, password });
      
      // FIX: Only alert if message exists
      if (response.data.message) {
        alert(response.data.message);
      }
      
      if (isLogin) {
        onLogin({ email: response.data.email }); 
      } else {
        setIsLogin(true); 
      }
    } catch (err) {
      alert(err.response?.data?.error || "Connection Error!");
    }
  };

  return (
    <div className="auth-full-screen">
      <div className="auth-card">
        <h1>{isLogin ? "ASHOKA LOGIN" : "ASHOKA SIGNUP"}</h1>
        <form onSubmit={handleSubmit} className="auth-form">
          <input className="auth-input" type="email" placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
          <input className="auth-input" type="password" placeholder="Password" required onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="auth-btn">{isLogin ? "Login Now" : "Create Account"}</button>
        </form>
        <p className="auth-toggle" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? SIGNUP" : "Already have an account? LOGIN"}
        </p>
      </div>
    </div>
  );
}

export default Security;