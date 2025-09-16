import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="w-screen h-screen overflow-hidden py-4 px-4 bg-[#FAFAFA]">
      <div className="flex items-center justify-between mb-4">
        <button className="p-2">
          {/* 菜单图标占位 */}
          <div className="w-6 h-6 bg-gray-300 rounded"></div>
        </button>
        <div className="text-sm text-gray-700">Welcome, Chris.</div>
        <button className="p-2 rounded-full bg-white shadow">
          {/* 购物车图标占位 */}
          <div className="w-6 h-6 bg-gray-300 rounded"></div>
        </button>
      </div>
      <div className="flex items-center space-x-2 mb-4">
        <input
          type="text"
          placeholder="Search for fruit salad combos"
          className="flex-1 p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button className="p-2 rounded-lg bg-gray-200">
          {/* 筛选图标占位 */}
          <div className="w-6 h-6 bg-gray-300 rounded"></div>
        </button>
      </div>
      <div className="flex space-x-2 overflow-x-auto mb-4">
        {/* 分类按钮占位 */}
        <button className="px-4 py-1 rounded-full border border-gray-300 whitespace-nowrap">All</button>
        <button className="px-4 py-1 rounded-full border border-gray-300 whitespace-nowrap">Salad Combo</button>
        <button className="px-4 py-1 rounded-full border border-gray-300 whitespace-nowrap">Berry Combo</button>
        <button className="px-4 py-1 rounded-full border border-gray-300 whitespace-nowrap">Mango Combo</button>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-2 border-b-2 border-orange-400 inline-block">Recommended Combo</h3>
        <div className="grid grid-flow-col auto-cols-[152px] gap-4 overflow-x-auto text-sm">
          {/* 推荐商品卡片占位 */}
          <div className="bg-white rounded-lg shadow pt-4 pb-[18px] pl-4 relative">
            <button className="absolute top-4 right-4 p-1">
              {/* Heart Icon Placeholder */}
              <div className="w-4 h-4 border border-orange-400 rounded-full"></div>
            </button>
            <div className="w-full h-20 bg-gray-200 rounded mb-2"></div>
            <p className="font-medium text-[#27214D] mb-2 leading-[18px] tracking-[-0.01em]">Honey lime combo</p>
            <div className="flex justify-between items-center">
              <span className="text-orange-500 font-bold">₦ 2,000</span>
              <button className="bg-[#FDF2E6] text-orange-400 rounded-full w-[24px] h-[24px] flex items-center justify-center text-base p-0 mr-4">
                +
              </button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow pt-4 pb-[18px] pl-4 relative">
            <button className="absolute top-4 right-4 p-1">
              {/* Heart Icon Placeholder */}
              <div className="w-4 h-4 border border-orange-400 rounded-full"></div>
            </button>
            <div className="w-full h-20 bg-gray-200 rounded mb-2"></div>
            <p className="font-medium text-[#27214D] mb-2 leading-[18px] tracking-[-0.01em]">Berry mango combo</p>
            <div className="flex justify-between items-center">
              <span className="text-orange-500 font-bold">₦ 2,000</span>
              <button className="bg-[#FDF2E6] text-orange-400 rounded-full w-[24px] h-[24px] flex items-center justify-center text-base p-0 mr-4">
                +
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-9 pt-10 pb-6">
        <span className="inline-block text-base font-medium text-[#27214D] border-b-2 border-brand-orange pb-1">
          Hottest
        </span>
        <span className="text-base font-medium text-[#9FA6B2]">
          Popular
        </span>
        <span className="text-base font-medium text-[#9FA6B2]">
          New Combo
        </span>
      </div>
      <div className="grid grid-flow-col auto-cols-[152px] gap-4 overflow-x-auto text-sm">
        {/* 推荐商品卡片占位 */}
        <div className="bg-white rounded-lg shadow pt-4 pb-[18px] pl-4 relative">
          <button className="absolute top-4 right-4 p-1">
            {/* Heart Icon Placeholder */}
            <div className="w-4 h-4 border border-orange-400 rounded-full"></div>
          </button>
          <div className="w-full h-20 bg-gray-200 rounded mb-2"></div>
          <p className="font-medium text-[#27214D] mb-2 leading-[18px] tracking-[-0.01em]">Honey lime combo</p>
          <div className="flex justify-between items-center">
            <span className="text-orange-500 font-bold">₦ 2,000</span>
            <button className="bg-[#FDF2E6] text-orange-400 rounded-full w-[24px] h-[24px] flex items-center justify-center text-base p-0 mr-4">
              +
            </button>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow pt-4 pb-[18px] pl-4 relative">
          <button className="absolute top-4 right-4 p-1">
            {/* Heart Icon Placeholder */}
            <div className="w-4 h-4 border border-orange-400 rounded-full"></div>
          </button>
          <div className="w-full h-20 bg-gray-200 rounded mb-2"></div>
          <p className="font-medium text-[#27214D] mb-2 leading-[18px] tracking-[-0.01em]">Berry mango combo</p>
          <div className="flex justify-between items-center">
            <span className="text-orange-500 font-bold">₦ 2,000</span>
            <button className="bg-[#FDF2E6] text-orange-400 rounded-full w-[24px] h-[24px] flex items-center justify-center text-base p-0 mr-4">
              +
            </button>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow pt-4 pb-[18px] pl-4 relative">
          <button className="absolute top-4 right-4 p-1">
            {/* Heart Icon Placeholder */}
            <div className="w-4 h-4 border border-orange-400 rounded-full"></div>
          </button>
          <div className="w-full h-20 bg-gray-200 rounded mb-2"></div>
          <p className="font-medium text-[#27214D] mb-2 leading-[18px] tracking-[-0.01em]">Berry mango combo</p>
          <div className="flex justify-between items-center">
            <span className="text-orange-500 font-bold">₦ 2,000</span>
            <button className="bg-[#FDF2E6] text-orange-400 rounded-full w-[24px] h-[24px] flex items-center justify-center text-base p-0 mr-4">
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
