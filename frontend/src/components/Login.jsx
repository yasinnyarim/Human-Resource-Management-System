import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Login() {
  const [tcNo, setTcNo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { loginAction } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');

    try {
        const response = await axios.post('http://localhost:8080/api/auth/login', {
            username: tcNo,
            password: password
        });
        
        const token = response.data.jwt;

        localStorage.setItem('token', token);

        console.log('Giriş başarılı, token kaydedildi!');
        
        // Bu kısmı daha sonra token'dan okuyacak şekilde güncelleyeceğiz
        if (tcNo === '33333333333') {
            loginAction({ tcNo: tcNo, role: 'DAIRE_BASKANI' });
        } else if (tcNo === '22222222222') {
            loginAction({ tcNo: tcNo, role: 'IK_SORUMLUSU' });
        } else {
            loginAction({ tcNo: tcNo, role: 'PERSONEL' });
        }
        
        navigate('/personel');

    } catch (err) {
        console.error('Giriş hatası:', err);
        setError('TC Kimlik No veya şifre hatalı!');
    }
  };

  return (
    <div>
      <h2>Giriş Yap</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>TC Kimlik No: </label>
          <input 
            type="text" 
            value={tcNo} 
            onChange={(e) => setTcNo(e.target.value)} 
          />
        </div>
        <div>
          <label>Şifre: </label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>} 
        <button type="submit">Giriş</button>
      </form>
    </div>
  );
}

export default Login;