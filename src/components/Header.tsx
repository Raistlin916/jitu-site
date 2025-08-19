import React from "react";
import NameService from "./NameService";

const Header: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const { name } = NameService.useContainer();

  return (
    <header className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-transparent">
      <div className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-px bg-gradient-to-r from-transparent via-violet-300/70 to-transparent" />
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a
            href="#home"
            className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 hover:text-violet-700 transition-colors"
            onClick={(e) => handleScroll(e, "home")}
          >
            {name}
          </a>
        </div>
        <ul className="hidden md:flex items-center gap-8 text-sm">
          <li>
            <a
              href="#home"
              className="text-gray-700 hover:text-violet-700"
              onClick={(e) => handleScroll(e, "home")}
            >
              首页
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="text-gray-700 hover:text-violet-700"
              onClick={(e) => handleScroll(e, "about")}
            >
              关于
            </a>
          </li>
          <li>
            <a
              href="#security"
              className="text-gray-700 hover:text-violet-700"
              onClick={(e) => handleScroll(e, "security")}
            >
              安全
            </a>
          </li>
          <li>
            <a
              href="#products"
              className="text-gray-700 hover:text-violet-700"
              onClick={(e) => handleScroll(e, "products")}
            >
              服务与产品
            </a>
          </li>
          <li>
            <a
              href="#features"
              className="text-gray-700 hover:text-violet-700"
              onClick={(e) => handleScroll(e, "features")}
            >
              能力亮点
            </a>
          </li>
        </ul>
        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-violet-700"
            onClick={(e) => handleScroll(e, "contact")}
          >
            立即咨询
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
