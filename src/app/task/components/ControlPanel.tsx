import { TaskStatus } from '@/shared/enums/task';
import React from 'react';
import { getStatusColorClass, getStatusText } from '../config';
import { Button, Progress } from 'antd';

interface IProps {
  status: TaskStatus;
  totalFiles: number;
  loadedFiles: number;
  progress: number;
  onStartBtnClick: () => void;
}

const ControlPanel: React.FC<IProps> = (props) => {
  const { status, totalFiles, loadedFiles, progress, onStartBtnClick } = props;
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <Button
          type="primary"
          onClick={onStartBtnClick}
          disabled={status === TaskStatus.LOADING}
          className={`px-6 py-3 rounded-lg font-semibold text-white transition-all duration-200 ${
            status === TaskStatus.LOADING
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-md hover:shadow-lg'
          }`}
        >
          {status === TaskStatus.LOADING ? '处理中...' : '开始处理'}
        </Button>

        {/* 状态显示 */}
        <div className="flex items-center gap-3">
          <span className="text-gray-600 font-medium">任务状态:</span>
          <span
            className={`px-4 py-2 rounded-full font-semibold ${getStatusColorClass(
              status
            )}`}
          >
            {getStatusText(status)}
          </span>
        </div>
      </div>

      {/* 进度条 */}
      {status === TaskStatus.LOADING && totalFiles > 0 && (
        <div className="space-y-2">
          <div className="flex justify-start gap-2 text-sm text-gray-600">
            <span>加载进度:</span>
            <span>
              {loadedFiles}/{totalFiles} 文件 ({Math.round(progress)}%)
            </span>
          </div>
          <Progress percent={progress} />
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
