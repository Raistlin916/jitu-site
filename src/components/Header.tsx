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
    <header className="fixed w-full bg-white shadow-md z-50 top-0">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="logo">
          <a
            href="#home"
            className="text-2xl font-bold text-blue-600"
            onClick={(e) => handleScroll(e, "home")}
          >
            {name}金融
          </a>
        </div>

        <ul className="flex space-x-6">
          <li>
            <a
              href="#home"
              className="hover:text-blue-600"
              onClick={(e) => handleScroll(e, "home")}
            >
              首页
            </a>
          </li>
          <li>
            <a
              href="#products"
              className="hover:text-blue-600"
              onClick={(e) => handleScroll(e, "products")}
            >
              产品服务
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-blue-600"
              onClick={(e) => handleScroll(e, "about")}
            >
              关于我们
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-blue-600"
              onClick={(e) => handleScroll(e, "contact")}
            >
              联系我们
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
