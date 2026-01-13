import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-amber-900 to-amber-800 rounded-2xl shadow-xl p-6 mb-6">
      {/* 标题 */}
      <div>
        <h1 className="text-white font-bold text-3xl mb-2">生物群系生成系统</h1>
        <p className="text-yellow-200 text-sm">
          通过气候传播算法生成 10×10 的世界地图
        </p>
      </div>
    </div>
  );
};

export default Header;
