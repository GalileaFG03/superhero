import { createContext, useContext, useState } from 'react';
import {
  getAuthUser,
  saveAuthUser,
  clearAuthUser,
  getUsers,
  saveUsers,
} from '../utils/localStorage';
import { hashPassword } from '../utils/helpers';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getAuthUser());

  const register = ({ username, email, password }) => {
    const users = getUsers();
    const exists = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) throw new Error('An account with this email already exists.');

    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);

    const sessionUser = { id: newUser.id, username, email };
    setUser(sessionUser);
    saveAuthUser(sessionUser);
    return sessionUser;
  };

  const login = ({ email, password }) => {
    const users = getUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (!found) throw new Error('No account found with this email.');
    if (found.passwordHash !== hashPassword(password))
      throw new Error('Incorrect password.');

    const sessionUser = { id: found.id, username: found.username, email: found.email };
    setUser(sessionUser);
    saveAuthUser(sessionUser);
    return sessionUser;
  };

  const logout = () => {
    setUser(null);
    clearAuthUser();
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
