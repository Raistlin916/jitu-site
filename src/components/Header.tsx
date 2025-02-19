import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="fixed w-full bg-white shadow-md z-50">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="logo">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            金融投资
          </Link>
        </div>
        
        <ul className="flex space-x-6">
          <li><Link to="/" className="hover:text-blue-600">首页</Link></li>
          <li><Link to="/products" className="hover:text-blue-600">产品服务</Link></li>
          <li><Link to="/about" className="hover:text-blue-600">关于我们</Link></li>
          <li><Link to="/contact" className="hover:text-blue-600">联系我们</Link></li>
        </ul>
        
        <div className="auth-buttons">
          <button className="px-4 py-2 text-blue-600 hover:text-blue-800">登录</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            注册
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header; 