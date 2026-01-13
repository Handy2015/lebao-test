import { BiomeType } from '@/shared/enums/biome';

/**
 * 气候参数配置
 */
export interface ClimateParams {
  /** 湿度传播强度 (0-100) */
  moisture_spread: number;
  /** 温度传播强度 (0-100) */
  temperature_spread: number;
  /** 气候稳定性 (0-100) */
  climate_stability: number;
}

/**
 * 区块数据结构
 */
export interface BiomeCell {
  /** X坐标 */
  x: number;
  /** Y坐标 */
  y: number;
  /** 生物群系类型 */
  biome: BiomeType;
}

/**
 * 世界地图类型 (10x10的二维数组)
 */
export type WorldMap = BiomeType[][];

