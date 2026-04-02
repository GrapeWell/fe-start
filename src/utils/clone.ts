import simpleGit, { SimpleGit, SimpleGitOptions } from "simple-git";
import { log } from "./log";
import chalk from "chalk";
import createLogger from "progress-estimator";
import figlet from "figlet";

// 进度条
const logger = createLogger({
  spinner: {
    interval: 300,
    frames: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"].map((item) =>
      chalk.blue(item)
    ),
  },
});

const printer = () => {
  figlet("Scaffold", function (err: any, data: any) {
    if (err) {
      console.log("Something went wrong...");
      console.dir(err);
      return;
    }
    console.log(data);
  });
};

const gitOptions: Partial<SimpleGitOptions> = {
  baseDir: process.cwd(), // 根目录
  binary: "git",
  maxConcurrentProcesses: 6, // 最大并发进程数
};

export const clone = async (
  url: string,
  pName: string,
  options: string[]
): Promise<any> => {
  const git: SimpleGit = simpleGit(gitOptions);

  try {
    printer();

    await logger(git.clone(url, pName, options), "代码下载中：");

    log.success(`项目创建成功 ${chalk.blueBright(pName)}`);
    log.success(`执行以下命令启动项目：`);
    log.info(` cd ${chalk.blueBright(pName)}`);
    log.info(` ${chalk.yellow("pnpm")} install`);
    log.info(` ${chalk.yellow("pnpm")} run start`);
  } catch (error: any) {
    log.error("下载失败");
    log.error(String(error));
  }
};
