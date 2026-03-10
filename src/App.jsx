import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import store from '../redux/store';
import { setUser } from '../redux/authSlice';
import localforage from 'localforage';

// 导入页面组件
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import Home from '../pages/Home/Home';
import ProductDetail from '../pages/Product/ProductDetail';
import Chat from '../pages/Chat/Chat';
import Order from '../pages/Order/Order';
import Merchant from '../pages/Merchant/Merchant';
import Consumer from '../pages/Consumer/Consumer';

// 路由保护组件
const ProtectedRoute = ({ children }) => {
  const { user } = useSelector(state => state.auth);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// 主应用组件
const AppContent = () => {
  const dispatch = useDispatch();

  // 从本地存储加载用户信息
  useEffect(() => {
    const loadUser = async () => {
      const user = await localforage.getItem('user');
      if (user) {
        dispatch(setUser(user));
      }
    };
    loadUser();
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/product/:id" element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
        <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
        <Route path="/order" element={<ProtectedRoute><Order /></ProtectedRoute>} />
        <Route path="/merchant" element={<ProtectedRoute><Merchant /></ProtectedRoute>} />
        <Route path="/consumer" element={<ProtectedRoute><Consumer /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
};

// 根组件
const App = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
