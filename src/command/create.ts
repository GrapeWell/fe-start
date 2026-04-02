import fs from "fs-extra";
import path from "path";
import { select, input } from "@inquirer/prompts";

import { log } from "../utils/log";
import { clone } from "../utils/clone";

export interface Template {
  name: string;
  downloadUrl: string;
  description: string;
  branch: string;
}

export const templates: Map<string, Template> = new Map([
  [
    "koa-prisma-template",
    {
      name: "koa-prisma-template",
      downloadUrl: "https://github.com/GrapeWell/koa-prisma-template",
      description: "一个基于 Koa + TypeScript + Prisma 的后端开发模板，开箱即用，适合快速搭建 Node.js 后端项目。",
      branch: "main",
    },
  ],
  [
    "chrome-extension-template",
    {
      name: "chrome-extension-template",
      downloadUrl: "https://github.com/GrapeWell/chrome-extension-template",
      description: "一个基于 TypeScript 的 Chrome 扩展开发模板，提供了基本的项目结构和配置，适合快速开发 Chrome 扩展。",
      branch: "main",
    }, 
  ]
]);

export const isOverWrite = async (fileName: string) => {
  log.warning(`${fileName} 文件已存在 !`);
  return select({
    message: "是否覆盖原文件: ",
    choices: [
      { name: "覆盖", value: true },
      { name: "取消", value: false },
    ],
  });
};

export default async function create(pName?: string) {
  // 未传入名称需要输入名称
  if (!pName) {
    pName = await input({ message: "请输入项目名称：" });
  }

  const filePath = path.resolve(process.cwd(), pName);
  if (fs.existsSync(filePath)) {
    const run = await isOverWrite(String(pName));
    if (run) {
      await fs.remove(filePath);
    } else return;
  }

  const templateList = [...templates.entries()].map(
    (item: [string, Template]) => {
      const [name, info] = item;
      return {
        name,
        value: name,
        description: info.description,
      };
    }
  );

  const templateChoice = await select({
    message: "请选择需要初始化的模板:",
    choices: templateList,
  });

  const gitRepo = templates.get(templateChoice);

  if (gitRepo) {
    await clone(gitRepo.downloadUrl, pName as string, [
      "-b",
      `${gitRepo.branch}`,
    ]);
  } else {
    log.error(`${templateChoice} 模板不存在`);
  }
}
