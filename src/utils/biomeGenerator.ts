import { BiomeType } from '@/shared/enums/biome';
import { ClimateParams, WorldMap } from '@/typings/biome';

/** 世界尺寸 */
const WORLD_SIZE = 10;

/** 所有生物群系类型 */
const ALL_BIOMES = Object.values(BiomeType);

/**
 * 获取随机生物群系
 */
const getRandomBiome = (): BiomeType => {
  return ALL_BIOMES[Math.floor(Math.random() * ALL_BIOMES.length)];
};

/**
 * 计算生物群系生成概率
 * @param westBiome - 西侧生物群系
 * @param northBiome - 北侧生物群系
 * @param params - 气候参数
 * @returns 生物群系概率映射
 */
const calculateBiomeProbabilities = (
  westBiome: BiomeType | null,
  northBiome: BiomeType | null,
  params: ClimateParams
): Map<BiomeType, number> => {
  const probabilities = new Map<BiomeType, number>();
  
  // 初始化所有生物群系的基础概率为 20%
  ALL_BIOMES.forEach((biome) => {
    probabilities.set(biome, 20);
  });

  // 如果西侧和北侧为相同生物群系，形成"气候稳定区"
  if (westBiome && northBiome && westBiome === northBiome) {
    const currentProb = probabilities.get(westBiome) || 0;
    probabilities.set(westBiome, currentProb + params.climate_stability);
  } else {
    if (westBiome) {
      const currentProb = probabilities.get(westBiome) || 0;
      probabilities.set(westBiome, currentProb + params.moisture_spread);
    }

    if (northBiome) {
      const currentProb = probabilities.get(northBiome) || 0;
      probabilities.set(northBiome, currentProb + params.temperature_spread);
    }
  }

  const totalProb = Array.from(probabilities.values()).reduce(
    (sum, prob) => sum + prob,
    0
  );
  
  probabilities.forEach((prob, biome) => {
    probabilities.set(biome, (prob / totalProb) * 100);
  });

  return probabilities;
};

/**
 * 根据概率分布随机选择生物群系
 * @param probabilities - 生物群系概率映射
 * @returns 选中的生物群系
 */
const selectBiomeByProbability = (
  probabilities: Map<BiomeType, number>
): BiomeType => {
  const random = Math.random() * 100;
  let accumulated = 0;

  for (const [biome, probability] of probabilities.entries()) {
    accumulated += probability;
    if (random <= accumulated) {
      return biome;
    }
  }

  return getRandomBiome();
};

/**
 * 生成生物群系世界地图
 * @param params - 气候参数
 * @param seed - 随机种子（可选）
 * @returns 10x10的生物群系地图
 */
export const generateBiomeWorld = (
  params: ClimateParams,
  seed?: number
): WorldMap => {
  // 如果提供了种子，设置随机数生成器（简单实现）
  if (seed !== undefined) {
    Math.random = (() => {
      let x = seed;
      return () => {
        x = (x * 9301 + 49297) % 233280;
        return x / 233280;
      };
    })();
  }

  // 初始化世界地图
  const world: WorldMap = Array.from({ length: WORLD_SIZE }, () =>
    Array(WORLD_SIZE).fill(BiomeType.PLAINS)
  );

  // 遍历每个区块生成生物群系
  for (let y = 0; y < WORLD_SIZE; y++) {
    for (let x = 0; x < WORLD_SIZE; x++) {
      if (x === 0 && y === 0) {
        world[y][x] = getRandomBiome();
      } else {
        const westBiome = x > 0 ? world[y][x - 1] : null;
        const northBiome = y > 0 ? world[y - 1][x] : null;

        const probabilities = calculateBiomeProbabilities(
          westBiome,
          northBiome,
          params
        );

        world[y][x] = selectBiomeByProbability(probabilities);
      }
    }
  }

  return world;
};

/**
 * 统计生物群系数量
 * @param world - 世界地图
 * @returns 生物群系统计信息
 */
export const countBiomes = (
  world: WorldMap
): Map<BiomeType, number> => {
  const counts = new Map<BiomeType, number>();

  ALL_BIOMES.forEach((biome) => {
    counts.set(biome, 0);
  });

  world.forEach((row) => {
    row.forEach((biome) => {
      counts.set(biome, (counts.get(biome) || 0) + 1);
    });
  });

  return counts;
};

