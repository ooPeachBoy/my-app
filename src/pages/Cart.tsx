import React from 'react';

const Cart: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">购物车</h1>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                产品
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                价格
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                数量
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                小计
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                操作
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10">
                    <img className="h-10 w-10 rounded-md" src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="产品图片" />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">产品名称</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ¥99.00
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <input 
                  type="number" 
                  min="1" 
                  defaultValue="1" 
                  className="border rounded-md px-2 py-1 w-16"
                />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                ¥99.00
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button className="text-red-600 hover:text-red-900">删除</button>
              </td>
            </tr>
          </tbody>
        </table>
        <div className="px-6 py-4 bg-gray-50 flex justify-between items-center">
          <div>
            <span className="text-lg font-bold">总计: ¥99.00</span>
          </div>
          <button className="bg-primary-500 hover:bg-primary-600 text-white font-bold py-2 px-6 rounded">
            去结算
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
