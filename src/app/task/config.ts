import { TaskStatus } from "@/shared/enums/task";

/**
 * 获取状态颜色类名
 */
export const getStatusColorClass = (status: TaskStatus) => {
  switch (status) {
    case TaskStatus.IDLE:
      return 'text-gray-600 bg-gray-100';
    case TaskStatus.LOADING:
      return 'text-blue-600 bg-blue-100';
    case TaskStatus.SUCCESS:
      return 'text-green-600 bg-green-100';
    case TaskStatus.FAILED:
      return 'text-red-600 bg-red-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
};

/**
 * 获取状态显示文本
 */
export const getStatusText = (status: TaskStatus) => {
  switch (status) {
    case TaskStatus.IDLE:
      return '待开始';
    case TaskStatus.LOADING:
      return '进行中';
    case TaskStatus.SUCCESS:
      return '已完成';
    case TaskStatus.FAILED:
      return '失败';
    default:
      return '未知';
  }
};