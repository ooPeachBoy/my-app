import React from 'react';

const ProductDetail: React.FC = () => {
  return (
    <div className="container mx-auto py-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="md:flex">
          <div className="md:flex-shrink-0 md:w-1/2">
            <img 
              className="h-48 w-full object-cover md:h-full md:w-full" 
              src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="产品图片"
            />
          </div>
          <div className="p-8">
            <div className="uppercase tracking-wide text-sm text-primary-600 font-bold">产品类别</div>
            <h1 className="mt-1 text-3xl font-bold text-gray-900">产品名称</h1>
            <p className="mt-2 text-gray-600">
              产品详细描述信息。这里可以介绍产品的特点、规格、使用方法等。
            </p>
            <div className="mt-4">
              <span className="text-2xl font-bold text-gray-900">¥299.00</span>
            </div>
            <div className="mt-6">
              <button className="bg-primary-500 hover:bg-primary-600 text-white font-bold py-3 px-6 rounded">
                加入购物车
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
