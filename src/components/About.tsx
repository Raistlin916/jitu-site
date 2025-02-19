import React from "react";
import { MdVerified } from "react-icons/md";
import { BsLightningChargeFill } from "react-icons/bs";
import { RiShieldCheckFill } from "react-icons/ri";

const About: React.FC = () => {
  return (
    <section className="relative py-16" id="about">
      {/* 背景图片层 */}
      <div
        className="mb-8 bg-cover bg-center bg-no-repeat"
        style={{
          height: 400,
          backgroundImage: `url('https://cdn199.fanstudy.net/file/resource/2a5e0beeb4c0df6a352bbb707cc11bad/67b5ff32b6859.png')`,
        }}
      />

      {/* 内容层 */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
            关于我们
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            致力于为用户提供专业的金融服务解决方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-300">
              <MdVerified className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              专业服务
            </h3>
            <p className="text-gray-600 leading-relaxed">
              提供专业的金融咨询和服务支持，确保每位用户获得最佳体验。
            </p>
          </div>

          <div className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-300">
              <BsLightningChargeFill className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              快速响应
            </h3>
            <p className="text-gray-600 leading-relaxed">
              7×24小时专业团队在线，为您提供及时的解答和帮助。
            </p>
          </div>

          <div className="group p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-300">
              <RiShieldCheckFill className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              安全保障
            </h3>
            <p className="text-gray-600 leading-relaxed">
              采用先进的安全技术，保护用户数据和隐私安全。
            </p>
          </div>
        </div>

        <div className="mt-12 text-center" id="contact">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            联系我们
          </h3>
          <div className="space-y-2">
            <p className="text-gray-600">
              <span className="font-medium">客服热线：</span>
              <a
                href="tel:18167158602"
                className="text-blue-600 hover:text-blue-800"
              >
                181-6715-8602
              </a>
            </p>
            <p className="text-gray-600">
              <span className="font-medium">工作时间：</span>
              周一至周五 9:00-18:00
            </p>
          </div>
        </div>

        {/* 添加备案信息 */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Copyright © Zhishu All Rights Reserved</p>
          <a 
            href="javascript:;" 
            className="hover:text-gray-700"
          >
            浙ICP备20008266号-1
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
