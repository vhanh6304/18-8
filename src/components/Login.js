import React, { useState } from 'react';
import { useApp } from './AppContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useApp();

  const handleSubmit = () => {
    if (email === 'user@gmail.com' && password === 'password123') {
      login({ email, name: 'User' });
      setError('');
    } else {
      setError('Email hoặc mật khẩu không đúng');
    }
  };

  return (
    <div>
      <h2>Đăng nhập</h2>
      <div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {error && <p>{error}</p>}
      <button onClick={handleSubmit}>Đăng nhập</button>
      {/* <p>Demo: user@gmail.com / password123</p> */}
    </div>
  );
};

export default Login;
