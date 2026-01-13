export const loadConfig = async (): Promise<Config> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return {
    files: [
      'file1.json',
      'file2.json',
      'file3.json',
      'file4.json',
      'file5.json',
      'file6.json',
      'file7.json',
      'file8.json',
    ],
  };
};

/**
 * 配置类型
 */
export interface Config {
  files: string[];
}
