import React from 'react';
import { Tooltip } from 'antd';
import { BIOME_CONFIG } from '@/shared/enums/biome';
import { WorldMap } from '@/typings/biome';

interface IProps {
  /** 世界地图数据 */
  world: WorldMap;
}

const WorldGrid: React.FC<IProps> = ({ world }) => {
  return (
    <div className="w-full aspect-square max-w-3xl mx-auto bg-gradient-to-br from-amber-900 to-amber-800 p-8 rounded-2xl shadow-2xl">
      <div className="w-full h-full bg-black p-4 rounded-lg">
        <div className="grid grid-cols-10 gap-1 w-full h-full">
          {world.map((row, y) =>
            row.map((biome, x) => {
              const config = BIOME_CONFIG[biome];
              const isSelected = x === 4 && y === 5; // 示例中高亮的格子

              return (
                <Tooltip
                  key={`${x}-${y}`}
                  title={
                    <div className="text-center">
                      <div className="font-semibold">
                        区块 ({x}, {y})
                      </div>
                      <div className="text-gray-300">{config.name}</div>
                    </div>
                  }
                  placement="top"
                  color="#111827"
                  mouseEnterDelay={0.1}
                >
                  <div
                    className={`
                      relative flex items-center justify-center
                      ${config.color}
                      transition-all duration-200 ease-in-out
                      cursor-pointer
                      hover:scale-110 hover:z-10 hover:ring-4 hover:ring-yellow-400
                      ${isSelected ? 'ring-2 ring-yellow-400' : ''}
                    `}
                  >
                    <span className="text-lg md:text-2xl select-none">
                      {config.emoji}
                    </span>
                  </div>
                </Tooltip>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default WorldGrid;
