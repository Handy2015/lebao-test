'use client';

import React, { useState, useEffect } from 'react';
import { ClimateParams, WorldMap } from '@/typings/biome';
import { generateBiomeWorld } from '@/utils/biomeGenerator';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import WorldGrid from './components/WorldGrid';
import BiomeLegend from './components/BiomeLegend';

/**
 * 生物群系生成页面
 * 实现10x10世界地图的气候传播生成算法
 */
const BiomePage: React.FC = () => {
  // 气候参数状态
  const [params, setParams] = useState<ClimateParams>({
    moisture_spread: 15,
    temperature_spread: 15,
    climate_stability: 25,
  });

  // 世界地图状态
  const [world, setWorld] = useState<WorldMap>([]);

  /**
   * 生成新世界
   */
  const generateWorld = () => {
    const newWorld = generateBiomeWorld(params);
    setWorld(newWorld);
  };

  /**
   * 初始化世界
   */
  useEffect(() => {
    generateWorld();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * 处理参数变化
   */
  const handleParamsChange = (newParams: ClimateParams) => {
    setParams(newParams);
    // 参数变化后立即生成新世界
    const newWorld = generateBiomeWorld(newParams);
    setWorld(newWorld);
  };

  /**
   * 手动重新生成世界
   */
  const handleRegenerate = () => {
    generateWorld();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-950 via-amber-900 to-stone-900 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <Header />

        {/* 主要内容区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {world.length > 0 && <WorldGrid world={world} />}
          </div>
          <div>
            <ControlPanel
              params={params}
              onParamsChange={handleParamsChange}
              onRegenerate={handleRegenerate}
            />
          </div>
        </div>

        {/* 底部：图例 */}
        {world.length > 0 && <BiomeLegend world={world} />}
      </div>
    </div>
  );
};

export default BiomePage;
