import React from "react";
import { RiArrowRightUpLine } from "react-icons/ri";
import NameService from "./NameService";

const Hero: React.FC = () => {
  const { name } = NameService.useContainer();

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-50 to-cyan-50" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-200">Fintech Platform</span>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              {name} · 数智化金融技术与服务
            </h1>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              面向金融与企业级场景，提供工程化、合规化、可扩展的数智服务体系。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("contact");
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center rounded-full bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-gray-800"
              >
                立即咨询
                <RiArrowRightUpLine className="ml-1 h-5 w-5" />
              </a>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("products");
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-medium text-gray-900 ring-1 ring-inset ring-gray-200 hover:bg-gray-50"
              >
                浏览服务
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-gray-500">
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-inset ring-gray-200">合规治理</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-inset ring-gray-200">安全加固</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-inset ring-gray-200">敏捷交付</span>
              <span className="rounded-full bg-white px-3 py-1 ring-1 ring-inset ring-gray-200">持续运营</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-sky-200 via-cyan-200 to-indigo-200 opacity-60 blur-2xl rounded-3xl" />
            <div className="relative h-72 md:h-96 rounded-3xl bg-white ring-1 ring-gray-100 p-6 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 w-full h-full">
                <div className="rounded-2xl bg-sky-50 ring-1 ring-inset ring-sky-100" />
                <div className="rounded-2xl bg-cyan-50 ring-1 ring-inset ring-cyan-100" />
                <div className="rounded-2xl bg-indigo-50 ring-1 ring-inset ring-indigo-100" />
                <div className="rounded-2xl bg-white ring-1 ring-inset ring-gray-100" />
                <div className="rounded-2xl bg-white ring-1 ring-inset ring-gray-100" />
                <div className="rounded-2xl bg-white ring-1 ring-inset ring-gray-100" />
                <div className="col-span-3 rounded-2xl bg-gradient-to-r from-sky-100 to-cyan-100 ring-1 ring-inset ring-sky-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
