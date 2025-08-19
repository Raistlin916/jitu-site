import React from "react";
import { MdVerified } from "react-icons/md";
import { BsLightningChargeFill } from "react-icons/bs";
import { RiShieldCheckFill } from "react-icons/ri";
import NameService from "./NameService";

const About: React.FC = () => {
  const { mobile } = NameService.useContainer();
  return (
    <section className="relative py-24 bg-white" id="about">
      <div className="absolute inset-x-0 -top-20 h-40 bg-gradient-to-b from-sky-50 to-transparent" />
      <div className="relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-200">About</span>
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900">我们是谁</h2>
          <p className="mt-2 text-gray-600 max-w-2xl mx-auto">专注于数智化金融技术服务，以工程实践驱动长期业务价值。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-8 ring-1 ring-inset ring-gray-100">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">价值主张</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start"><MdVerified className="mt-1 mr-2 text-sky-600" /><span>专业工程与合规治理并重，保证稳定交付与合规可控。</span></li>
              <li className="flex items-start"><BsLightningChargeFill className="mt-1 mr-2 text-sky-600" /><span>敏捷协作与标准化流程，缩短交付周期，提高反馈效率。</span></li>
              <li className="flex items-start"><RiShieldCheckFill className="mt-1 mr-2 text-sky-600" /><span>全链路安全保障，覆盖数据、网络、应用与运维。</span></li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-8 ring-1 ring-inset ring-gray-100 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">联系我们</h3>
            <div id="contact" className="space-y-2 text-gray-700">
              {mobile && (
                <p>
                  <span className="font-medium">客服热线：</span>
                  <a href={`tel:${mobile}`} className="text-sky-700 hover:text-sky-800">{mobile}</a>
                </p>
              )}
              <p><span className="font-medium">服务时间：</span>周一至周五 9:00-18:00</p>
              <p className="text-sm text-gray-500">本网站展示技术与咨询服务信息，不提供直接放贷。我们重视隐私与数据安全。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
