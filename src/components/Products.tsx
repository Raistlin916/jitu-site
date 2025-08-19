import React from "react";
import {
  CreditAnalysisIcon,
  FinancialAdvisorIcon,
  FinanceManagementIcon,
} from "./icons/FinanceIcons";

interface ProductItem {
  id: number;
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
}

const productList: ProductItem[] = [
  {
    id: 1,
    title: "软件研发与交付",
    description: "面向业务目标的工程化研发，帮助企业稳步推进数字化升级",
    features: ["专属定制开发", "架构规划与设计", "集成与联调方案"],
    icon: <CreditAnalysisIcon className="w-12 h-12 text-violet-600" />,
  },
  {
    id: 2,
    title: "技术规划与咨询",
    description: "以专业视角评估与规划技术路径，助力中长期能力建设",
    features: ["方案与路线设计", "架构可行性分析", "风险识别与评估"],
    icon: <FinancialAdvisorIcon className="w-12 h-12 text-violet-600" />,
  },
  {
    id: 3,
    title: "运维与持续支持",
    description: "围绕稳定性与性能持续优化，保障系统长期可用",
    features: ["问题定位与修复", "性能与成本优化", "版本与安全维护"],
    icon: <FinanceManagementIcon className="w-12 h-12 text-violet-600" />,
  },
];

const Products: React.FC = () => {
  return (
    <section className="py-24" id="products">
      <div className="text-center mb-12">
        <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs font-medium text-cyan-700 ring-1 ring-inset ring-cyan-200">Services</span>
        <h2 className="mt-4 text-3xl font-extrabold text-gray-900">服务与产品</h2>
        <p className="mt-2 text-gray-500">以结果为导向，面向价值交付的工程化服务。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {productList.map((product) => (
          <article key={product.id} className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-gray-100 shadow-sm hover:shadow-md">
            <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-sky-400 to-cyan-400" />
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="rounded-xl bg-sky-50 p-3 ring-1 ring-inset ring-sky-100">
                  {product.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{product.title}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Products;
