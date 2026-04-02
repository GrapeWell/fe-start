import { Command } from "commander";
import { version } from "../package.json";
import create from "./command/create";

const program = new Command("fe-start");
program.version(version, "-v, --version");

program
  .command("create")
  .description("create a new project")
  .argument("[name]", "项目名称")
  .action(async (name?: string) => {
    await create(name);
  });

program.command("update");

program.parse();
