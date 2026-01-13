import React from 'react';
import { Slider, InputNumber, Button } from 'antd';
import { ClimateParams } from '@/typings/biome';

interface IProps {
  /** 气候参数 */
  params: ClimateParams;
  /** 参数变化回调 */
  onParamsChange: (params: ClimateParams) => void;
  /** 重新生成回调 */
  onRegenerate: () => void;
}

const ControlPanel: React.FC<IProps> = ({
  params,
  onParamsChange,
  onRegenerate,
}) => {
  /**
   * 处理参数变化
   */
  const handleParamChange = (
    key: keyof ClimateParams,
    value: number | null
  ) => {
    onParamsChange({
      ...params,
      [key]: value ?? 0,
    });
  };

  return (
    <div className="bg-gradient-to-br from-amber-900 to-amber-800 rounded-2xl shadow-xl p-6">
      <div className="space-y-6">
        {/* 湿度传播 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-white font-semibold text-lg">
              湿度传播:
            </label>
            <InputNumber
              min={0}
              max={100}
              value={params.moisture_spread}
              onChange={(value) => handleParamChange('moisture_spread', value)}
              formatter={(value) => `${value}%`}
              parser={(value) => value?.replace('%', '') as unknown as number}
              className="w-24"
              controls
            />
          </div>
          <Slider
            min={0}
            max={100}
            value={params.moisture_spread}
            onChange={(value) => handleParamChange('moisture_spread', value)}
            tooltip={{ formatter: (value) => `${value}%` }}
            styles={{
              track: { backgroundColor: '#fbbf24' },
              rail: { backgroundColor: '#b45309' },
            }}
          />
        </div>

        {/* 温度传播 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-white font-semibold text-lg">
              温度传播:
            </label>
            <InputNumber
              min={0}
              max={100}
              value={params.temperature_spread}
              onChange={(value) =>
                handleParamChange('temperature_spread', value)
              }
              formatter={(value) => `${value}%`}
              parser={(value) => value?.replace('%', '') as unknown as number}
              className="w-24"
              controls
            />
          </div>
          <Slider
            min={0}
            max={100}
            value={params.temperature_spread}
            onChange={(value) => handleParamChange('temperature_spread', value)}
            tooltip={{ formatter: (value) => `${value}%` }}
            styles={{
              track: { backgroundColor: '#fbbf24' },
              rail: { backgroundColor: '#b45309' },
            }}
          />
        </div>

        {/* 气候稳定 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-white font-semibold text-lg">
              气候稳定:
            </label>
            <InputNumber
              min={0}
              max={100}
              value={params.climate_stability}
              onChange={(value) =>
                handleParamChange('climate_stability', value)
              }
              formatter={(value) => `${value}%`}
              parser={(value) => value?.replace('%', '') as unknown as number}
              className="w-24"
              controls
            />
          </div>
          <Slider
            min={0}
            max={100}
            value={params.climate_stability}
            onChange={(value) => handleParamChange('climate_stability', value)}
            tooltip={{ formatter: (value) => `${value}%` }}
            styles={{
              track: { backgroundColor: '#fbbf24' },
              rail: { backgroundColor: '#b45309' },
            }}
          />
        </div>

        {/* 生成按钮 */}
        <Button
          type="primary"
          size="large"
          onClick={onRegenerate}
          classNames={{
            root: 'w-full !bg-gradient-to-r !from-green-500 !to-green-600 hover:!from-green-600 hover:!to-green-700 !text-white !font-bold !py-6 !px-6 !rounded-xl shadow-lg transition-all duration-200 transform hover:!scale-105 active:!scale-95 flex items-center justify-center gap-3 cursor-pointer',
          }}
        >
          <span className="text-2xl">🌍</span>
          <span className="text-lg">生成新世界</span>
        </Button>
      </div>
    </div>
  );
};

export default ControlPanel;
