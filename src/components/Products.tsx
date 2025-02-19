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
    title: "个人信用评估",
    description: "基于多维度数据分析的个人信用评估服务，助您了解个人信用状况",
    features: ["全方位信用画像", "专业信用建议", "信用改善方案"],
    icon: <CreditAnalysisIcon className="w-12 h-12 text-blue-600" />,
  },
  {
    id: 2,
    title: "理财规划顾问",
    description: "专业的理财规划建议，为您制定个性化的财务目标",
    features: ["个性化理财方案", "投资组合分析", "风险评估报告"],
    icon: <FinancialAdvisorIcon className="w-12 h-12 text-blue-600" />,
  },
  {
    id: 3,
    title: "财务健康管理",
    description: "帮助您实现收支平衡，建立良好的财务习惯",
    features: ["支出分析", "预算管理", "储蓄计划"],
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
          为您提供专业的金融服务解决方案，助力实现财务自由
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
