/**
 * 模拟 loadFile 函数 - 加载文件
 * @param filename 文件名
 */
export const loadFile = async (filename: string): Promise<void> => {
  // 模拟不同的加载时间和失败情况
  const duration = Math.random() * 2000 + 500;

  // 让某些文件有概率失败（用于测试重试机制）
  const shouldFail = filename === 'file3.json' && Math.random() < 0.6;

  await new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`加载文件 ${filename} 失败`));
      } else {
        resolve(undefined);
      }
    }, duration);
  });
};


/**
 * 工具函数：超时控制
 * @param promise 原始 Promise
 * @param timeout 超时时间（毫秒）
 */
export const withTimeout = <T,>(promise: Promise<T>, timeout: number): Promise<T> => {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('操作超时')), timeout)
    ),
  ]);
};

/**
 * 工具函数：带 backoff 的重试机制
 * @param fn 要执行的函数
 * @param retries 重试次数
 * @param delay 初始延迟时间（毫秒）
 */
export const retryWithBackoff = async <T,>(
  fn: () => Promise<T>,
  retries: number,
  delay: number = 500
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) {
      throw error;
    }

    // 等待 delay 时间后重试，每次重试延迟时间翻倍（backoff）
    await new Promise((resolve) => setTimeout(resolve, delay));
    return retryWithBackoff(fn, retries - 1, delay * 2);
  }
};

/**
 * 工具函数：并发控制
 * @param tasks 任务数组
 * @param concurrency 最大并发数
 */
export const executeConcurrent = async <T,>(
  tasks: Array<() => Promise<T>>,
  concurrency: number
): Promise<T[]> => {
  const results: T[] = [];
  const executing: Promise<void>[] = [];

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    const promise = task().then((result) => {
      results[i] = result;
      // 从执行队列中移除已完成的任务
      const index = executing.indexOf(promise);
      if (index > -1) {
        executing.splice(index, 1);
      }
    });

    executing.push(promise);

    // 当达到并发限制时，等待至少一个任务完成
    if (executing.length >= concurrency) {
      await Promise.race(executing);
    }
  }

  // 等待所有任务完成
  await Promise.all(executing);
  return results;
};