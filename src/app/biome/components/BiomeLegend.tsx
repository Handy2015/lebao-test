import React from 'react';
import { BiomeType, BIOME_CONFIG } from '@/shared/enums/biome';
import { WorldMap } from '@/typings/biome';
import { countBiomes } from '@/utils/biomeGenerator';

interface IProps {
  /** 世界地图数据 */
  world: WorldMap;
}

const BiomeLegend: React.FC<IProps> = ({ world }) => {
  const biomeCounts = countBiomes(world);
  const allBiomes = Object.values(BiomeType);

  return (
    <div className="bg-gradient-to-br from-amber-900 to-amber-800 rounded-2xl shadow-xl p-6">
      <h3 className="text-white font-bold text-xl mb-4">生物群系图例</h3>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {allBiomes.map((biome) => {
          const config = BIOME_CONFIG[biome];
          const count = biomeCounts.get(biome) || 0;
          const percentage = ((count / 100) * 100).toFixed(1);

          return (
            <div
              key={biome}
              className="bg-amber-800 rounded-lg p-3 flex items-center gap-3 hover:bg-amber-700 transition-colors"
            >
              {/* 颜色方块 */}
              <div
                className={`w-12 h-12 ${config.color} rounded-lg flex items-center justify-center text-2xl shadow-md`}
              >
                {config.emoji}
              </div>

              {/* 信息 */}
              <div className="flex-1">
                <div className="text-white font-semibold text-sm">
                  {config.name}
                </div>
                <div className="text-yellow-300 text-xs font-medium">
                  {count} 个 ({percentage}%)
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BiomeLegend;
