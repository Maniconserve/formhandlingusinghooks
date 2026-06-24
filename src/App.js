import logo from './logo.svg';
import './App.css';
import { useState, useRef } from 'react';

function App() {
  const [email, setEmail] = useState("");
  const password = useRef("");
  const [errors, setErrors] = useState({
    email: "",
    password: ""
  });
  function handleSubmit() {
    if (email === "" || password.current.value === "") {
      setErrors({
        email: "Email is required",
        password: "Password is required"
      })
    }
  }
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login Form</h2>
        <div className="input-group">
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <span>{errors.email}</span>}
        </div>
        <div className="input-group">
          <input type="password" placeholder="Password" ref={password} />
          {errors.password && <span>{errors.password}</span>}
        </div>
        <button className="login-button" type="submit" onClick={() => { handleSubmit(); console.log("Email: ", email, "Password: ", password.current.value) }}>Login</button>
      </div>
    </div>
  );
}

export default App;
