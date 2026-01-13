import React from 'react';

/**
 * 日志条目类型
 */
export interface ILogEntry {
  id: number;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
  timestamp: string;
}

interface IProps {
  logs: ILogEntry[];
}

const ConsolePanel: React.FC<IProps> = ({ logs = [] }) => {
  /**
   * 获取日志类型对应的颜色类名
   */
  const getLogColorClass = (type: ILogEntry['type']) => {
    switch (type) {
      case 'info':
        return 'text-gray-700';
      case 'success':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      case 'warning':
        return 'text-yellow-600';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden">
      <div className="bg-gray-800 px-6 py-3 border-b border-gray-700">
        <h2 className="text-base font-semibold text-white flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          控制台日志
        </h2>
      </div>

      <div className="p-6 h-[460px] overflow-y-auto font-mono text-sm">
        {logs.length === 0 ? (
          <div className="text-gray-500 text-center py-20">
            点击&ldquo;开始处理&rdquo;按钮以查看日志输出
          </div>
        ) : (
          <div className="space-y-1">
            {logs.map((log) => (
              <div
                key={log.id}
                className={`${getLogColorClass(log.type)} leading-relaxed`}
              >
                <span className="text-gray-500">[{log.timestamp}]</span>{' '}
                {log.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsolePanel;
