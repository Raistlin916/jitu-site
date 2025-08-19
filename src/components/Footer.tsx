import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-gray-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} — 保留所有权利</p>
          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-gray-900">关于</a>
            <a href="#security" className="hover:text-gray-900">安全</a>
            <a href="#products" className="hover:text-gray-900">服务</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


