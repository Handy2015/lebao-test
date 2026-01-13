/**
 * 生物群系类型枚举
 */
export enum BiomeType {
  /** 森林 */
  FOREST = 'Forest',
  /** 沙漠 */
  DESERT = 'Desert',
  /** 海洋 */
  OCEAN = 'Ocean',
  /** 山地 */
  MOUNTAIN = 'Mountain',
  /** 平原 */
  PLAINS = 'Plains',
}

/**
 * 生物群系配置映射
 */
export const BIOME_CONFIG: Record<
  BiomeType,
  {
    name: string;
    color: string;
    emoji: string;
  }
> = {
  [BiomeType.FOREST]: {
    name: '森林',
    color: 'bg-green-600',
    emoji: '🌲',
  },
  [BiomeType.DESERT]: {
    name: '沙漠',
    color: 'bg-yellow-500',
    emoji: '🏜️',
  },
  [BiomeType.OCEAN]: {
    name: '海洋',
    color: 'bg-blue-500',
    emoji: '🌊',
  },
  [BiomeType.MOUNTAIN]: {
    name: '山地',
    color: 'bg-gray-500',
    emoji: '⛰️',
  },
  [BiomeType.PLAINS]: {
    name: '平原',
    color: 'bg-green-300',
    emoji: '🌾',
  },
};

