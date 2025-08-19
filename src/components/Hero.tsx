import React from "react";
import { RiArrowRightUpLine } from "react-icons/ri";
import NameService from "./NameService";
import {
  CreditAnalysisIcon,
  FinanceManagementIcon,
  FinancialAdvisorIcon,
} from "./svg";

const Hero: React.FC = () => {
  const { name } = NameService.useContainer();

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-50 to-cyan-50" />
      <div className="relative z-10 container-app py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="badge-sky">Fintech Platform</span>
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
                className="btn-dark"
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
                className="btn-outline"
              >
                浏览服务
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-gray-500">
              <span className="chip-white">合规治理</span>
              <span className="chip-white">安全加固</span>
              <span className="chip-white">敏捷交付</span>
              <span className="chip-white">持续运营</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-gradient-to-tr from-sky-200 via-cyan-200 to-indigo-200 opacity-60 blur-2xl rounded-3xl" />
            <div className="relative h-72 md:h-96 rounded-3xl bg-white ring-1 ring-gray-100 p-6 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-4 w-full h-full">
                <div className="rounded-2xl bg-sky-50 ring-1 ring-inset ring-sky-100 flex flex-col items-center justify-center text-center p-4">
                  <FinanceManagementIcon className="w-12 h-12 text-sky-600" />
                  <div className="mt-2 text-sm font-semibold text-gray-800">
                    资金管理
                  </div>
                  <div className="mt-1 text-xs text-gray-600">
                    现金流、预算与报表一体化
                  </div>
                </div>
                <div className="rounded-2xl bg-cyan-50 ring-1 ring-inset ring-cyan-100 flex flex-col items-center justify-center text-center p-4">
                  <CreditAnalysisIcon className="w-12 h-12 text-cyan-600" />
                  <div className="mt-2 text-sm font-semibold text-gray-800">
                    信用分析
                  </div>
                  <div className="mt-1 text-xs text-gray-600">
                    多维数据画像与风险评估
                  </div>
                </div>
                <div className="rounded-2xl bg-indigo-50 ring-1 ring-inset ring-indigo-100 flex flex-col items-center justify-center text-center p-4">
                  <FinancialAdvisorIcon className="w-12 h-12 text-indigo-600" />
                  <div className="mt-2 text-sm font-semibold text-gray-800">
                    智能顾问
                  </div>
                  <div className="mt-1 text-xs text-gray-600">
                    个性化策略与投研洞察
                  </div>
                </div>
                <div className="rounded-2xl bg-white ring-1 ring-inset ring-gray-100 p-4 flex flex-col items-center justify-center text-center">
                  <div className="text-sm font-semibold text-gray-800">
                    合规风控
                  </div>
                  <div className="mt-1 text-xs text-gray-600">
                    全流程审计与策略引擎
                  </div>
                </div>
                <div className="rounded-2xl bg-white ring-1 ring-inset ring-gray-100 p-4 flex flex-col items-center justify-center text-center">
                  <div className="text-sm font-semibold text-gray-800">
                    数据安全
                  </div>
                  <div className="mt-1 text-xs text-gray-600">
                    加密存储与最小权限
                  </div>
                </div>
                <div className="rounded-2xl bg-white ring-1 ring-inset ring-gray-100 p-4 flex flex-col items-center justify-center text-center">
                  <div className="text-sm font-semibold text-gray-800">
                    高可用架构
                  </div>
                  <div className="mt-1 text-xs text-gray-600">
                    多云容灾与弹性伸缩
                  </div>
                </div>
                <div className="col-span-3 rounded-2xl bg-gradient-to-r from-sky-100 to-cyan-100 ring-1 ring-inset ring-sky-200 p-6 pb-4 flex flex-col items-center justify-center text-center">
                  <div className="text-lg font-bold text-gray-800 mb-2">
                    一站式金融科技解决方案
                  </div>
                  <div className="text-sm text-gray-600 max-w-md">
                    从技术架构到业务落地，为企业提供全链路数字化金融服务
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
