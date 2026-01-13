'use client';

import { TaskStatus } from '@/shared/enums/task';
import React, { useState, useCallback } from 'react';
import {
  loadFile,
  retryWithBackoff,
  withTimeout,
  executeConcurrent,
} from '@/utils';
import ControlPanel from './components/ControlPanel';
import ConsolePanel, { ILogEntry } from './components/ConsolePanel';
import Header from '@/components/Header';
import { loadConfig } from '@/service/base/getConfig';

const initSystem = async (): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
};

const HomePage: React.FC = () => {
  const [logs, setLogs] = useState<ILogEntry[]>([]);
  const [status, setStatus] = useState<TaskStatus>(TaskStatus.IDLE);
  const [progress, setProgress] = useState<number>(0);
  const [totalFiles, setTotalFiles] = useState<number>(0);
  const [loadedFiles, setLoadedFiles] = useState<number>(0);

  /**
   * 添加日志
   */
  const addLog = useCallback(
    (message: string, type: ILogEntry['type'] = 'info') => {
      const timestamp = new Date().toLocaleTimeString('zh-CN', {
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        fractionalSecondDigits: 3,
      });

      setLogs((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(), // 使用时间戳+随机数生成唯一 ID
          message,
          type,
          timestamp,
        },
      ]);
    },
    []
  );

  /**
   * 加载单个文件（带超时和重试）
   */
  const loadFileWithRetry = async (filename: string): Promise<void> => {
    const TIMEOUT = 2500; // 2.5 秒超时
    const MAX_RETRIES = 3; // 最多重试 3 次

    try {
      await retryWithBackoff(async () => {
        addLog(`开始加载文件: ${filename}`, 'info');
        await withTimeout(loadFile(filename), TIMEOUT);
        addLog(`✓ 文件加载成功: ${filename}`, 'success');
      }, MAX_RETRIES);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : '未知错误';
      addLog(
        `✗ 文件加载失败（已重试 ${MAX_RETRIES} 次）: ${filename} - ${errorMsg}`,
        'error'
      );
      throw error;
    }
  };

  /**
   * 开始处理按钮点击事件
   */
  const onStartBtnClick = async () => {
    // 重置状态
    setLogs([]);
    setStatus(TaskStatus.LOADING);
    setProgress(0);
    setLoadedFiles(0);
    setTotalFiles(0);

    try {
      addLog('========== 开始异步任务处理 ==========', 'info');

      // 步骤 1: 加载配置文件
      addLog('步骤 1/3: 加载配置文件...', 'info');
      const config = await loadConfig();
      setTotalFiles(config.files.length);
      addLog(
        `✓ 配置加载成功，共 ${config.files.length} 个文件待加载`,
        'success'
      );

      // 步骤 2: 并发加载文件（最多 3 个并发）
      addLog('步骤 2/3: 开始加载文件（最大并发数: 3）...', 'info');
      const MAX_CONCURRENCY = 3;

      // 创建任务数组
      const tasks = config.files.map((filename) => async () => {
        await loadFileWithRetry(filename);
        setLoadedFiles((prev) => {
          const newLoaded = prev + 1;
          setProgress((newLoaded / config.files.length) * 100);
          return newLoaded;
        });
      });

      // 执行并发任务
      try {
        await executeConcurrent(tasks, MAX_CONCURRENCY);
        addLog(
          `✓ 所有文件加载完成（${config.files.length}/${config.files.length}）`,
          'success'
        );
      } catch (error) {
        // 即使部分文件失败，也记录已加载的文件数
        addLog(
          `⚠ 部分文件加载失败，已加载: ${loadedFiles}/${config.files.length}`,
          'warning'
        );
        throw error;
      }

      // 步骤 3: 系统初始化
      addLog('步骤 3/3: 系统初始化...', 'info');
      await initSystem();
      addLog('✓ 系统初始化完成', 'success');

      // 任务完成
      setStatus(TaskStatus.SUCCESS);
      addLog('========== 任务处理完成 ==========', 'success');
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : '未知错误';
      addLog(`✗ 任务处理失败: ${errorMsg}`, 'error');
      setStatus(TaskStatus.FAILED);
      addLog('========== 任务处理失败 ==========', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <Header
          title="异步任务处理器"
          description="支持并发控制、超时控制和智能重试的任务处理系统"
        />
        <ControlPanel
          status={status}
          totalFiles={totalFiles}
          loadedFiles={loadedFiles}
          progress={progress}
          onStartBtnClick={onStartBtnClick}
        />
        <ConsolePanel logs={logs} />
      </div>
    </div>
  );
};

export default HomePage;
