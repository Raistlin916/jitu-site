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
    title: "技术开发服务",
    description: "基于先进技术的软件开发服务，助您实现数字化转型",
    features: ["定制化开发", "技术架构设计", "系统集成方案"],
    icon: <CreditAnalysisIcon className="w-12 h-12 text-blue-600" />,
  },
  {
    id: 2,
    title: "技术咨询服务",
    description: "专业的技术咨询建议，为您制定合理的技术方案",
    features: ["技术方案设计", "系统架构分析", "技术风险评估"],
    icon: <FinancialAdvisorIcon className="w-12 h-12 text-blue-600" />,
  },
  {
    id: 3,
    title: "技术支持服务",
    description: "帮助您解决技术难题，提供持续的技术支持",
    features: ["问题诊断", "性能优化", "系统维护"],
    icon: <FinanceManagementIcon className="w-12 h-12 text-blue-600" />,
  },
];

const Products: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50" id="products">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          我们的服务
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          为您提供专业的技术服务解决方案，助力企业数字化转型
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productList.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl p-8 shadow-lg hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex justify-center mb-4">{product.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-800 text-center mb-4">
                {product.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.description}
              </p>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
