import React from 'react';

const Checkout: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">结算</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">收货信息</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                <input 
                  type="text" 
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="请输入收货人姓名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                <input 
                  type="text" 
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="请输入联系电话"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">收货地址</label>
                <input 
                  type="text" 
                  className="w-full border rounded-md px-3 py-2"
                  placeholder="请输入详细收货地址"
                />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">支付方式</h2>
            <div className="space-y-3">
              <div className="flex items-center">
                <input 
                  type="radio" 
                  id="alipay" 
                  name="payment" 
                  className="h-4 w-4 text-primary-600"
                  defaultChecked
                />
                <label htmlFor="alipay" className="ml-2 text-gray-700">支付宝</label>
              </div>
              <div className="flex items-center">
                <input 
                  type="radio" 
                  id="wechat" 
                  name="payment" 
                  className="h-4 w-4 text-primary-600"
                />
                <label htmlFor="wechat" className="ml-2 text-gray-700">微信支付</label>
              </div>
              <div className="flex items-center">
                <input 
                  type="radio" 
                  id="credit" 
                  name="payment" 
                  className="h-4 w-4 text-primary-600"
                />
                <label htmlFor="credit" className="ml-2 text-gray-700">信用卡</label>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">订单摘要</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>商品总价</span>
                <span>¥99.00</span>
              </div>
              <div className="flex justify-between">
                <span>运费</span>
                <span>¥0.00</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="font-bold">总计</span>
                <span className="font-bold text-primary-600">¥99.00</span>
              </div>
            </div>
            <button className="mt-6 w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-4 rounded">
              提交订单
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
