import React, { createContext, useState, useContext, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({ token: null, role: null });

  useEffect(() => {
    // Tenta carregar o token do localStorage ao iniciar
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // Verifica se o token expirou
        if (decoded.exp * 1000 > Date.now()) {
          const role = decoded.sub.role;
          
          // --- CORREÇÃO AQUI ---
          // 1. Configure o 'api' (Axios) PRIMEIRO.
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          // 2. Avise o React (setAuth) DEPOIS.
          setAuth({ token, role });
          // --- FIM DA CORREÇÃO ---

        } else {
          // Token expirado
          localStorage.removeItem('token');
        }
      } catch (error) {
        console.error("Erro ao decodificar token:", error);
        localStorage.removeItem('token');
      }
    }
  }, []); // Roda só uma vez, o que está correto.

  const login = (token) => {
    // Sua função login já estava correta.
    try {
      const decoded = jwtDecode(token);
      const role = decoded.sub.role;
      localStorage.setItem('token', token);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setAuth({ token, role });
    } catch (error) {
      console.error("Erro ao salvar token:", error);
    }
  };

  const logout = () => {
    // Sua função logout já estava correta.
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setAuth({ token: null, role: null });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};