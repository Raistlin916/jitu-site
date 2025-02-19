import React from "react";

const Header: React.FC = () => {
  return (
    <header className="fixed w-full bg-white shadow-md z-50 top-0">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="logo">
          <a href="/" className="text-2xl font-bold text-blue-600">
            好借宝金融
          </a>
        </div>

        <ul className="flex space-x-6">
          <li>
            <a href="/" className="hover:text-blue-600">
              首页
            </a>
          </li>
          <li>
            <a href="/products" className="hover:text-blue-600">
              产品服务
            </a>
          </li>
          <li>
            <a href="/about" className="hover:text-blue-600">
              关于我们
            </a>
          </li>
          <li>
            <a href="/contact" className="hover:text-blue-600">
              联系我们
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
