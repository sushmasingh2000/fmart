import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { default as LoginModal, default as LoginPage } from './components/pages/LoginPage';
import { useLoginModal } from './context/Login';
import { routes } from './routes/Routes';
import HomePage from './components/user/pages/Dashboard';
import LogIn from './components/user/Authentiaction/LogIn';
import SignIn from './components/user/Authentiaction/SignIn';


function App() {
  const admin = localStorage.getItem("token");
  const user = localStorage.getItem("user_token");
  const { showLoginModal, setShowLoginModal } = useLoginModal();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LogIn />} />
        <Route path="/sign" element={<SignIn />} />
        {admin ? (
          routes.map((route, i) => (
            <Route key={i} path={route.path} element={route.element} />
          ))
        ) : (
          <Route path="*" element={<LogIn />} />
        )}

        {routes.map((route, i) => (
          <Route key={i} path={route.path} element={route.element} />
        ))}
        <Route path="*" element={<LoginPage />} />
      </Routes>
      {showLoginModal && (
        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </BrowserRouter>

  );
}

export default App;