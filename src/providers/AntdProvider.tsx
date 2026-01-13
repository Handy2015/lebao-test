'use client';

import type { FC, PropsWithChildren } from 'react';
import '@ant-design/v5-patch-for-react-19';
import { ConfigProvider } from 'antd';
import zh_CN from 'antd/es/locale/zh_CN';

/**
 * Ant Design 主题配置
 * 自定义 Primary 颜色为 #8060ea（紫色）
 */
const AntdProvider: FC<PropsWithChildren> = ({ children }) => {
  return (
    <ConfigProvider
      locale={zh_CN}
      theme={{
        cssVar: {
          prefix: 'ant-',
          key: 'ant',
        },
        hashed: false,
        token: {
          // 主色
          colorPrimary: '#5959EB',
          // 主色悬停
          colorPrimaryHover: '#4c4ceb',
          // 主色激活
          colorPrimaryActive: '#3d3de9',
          // 主色边框
          colorPrimaryBorder: '#5959eb',
          // 主色边框悬停
          colorPrimaryBorderHover: '#4c4ceb',
          // 圆角
          borderRadius: 6,
          // 字体大小
          fontSize: 14,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default AntdProvider;
