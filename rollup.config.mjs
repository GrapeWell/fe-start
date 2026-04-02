import nodeResolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import terser from "@rollup/plugin-terser";
import typescript from "rollup-plugin-typescript2";
import json from "@rollup/plugin-json";
import nodeExternals from "rollup-plugin-node-externals";
import { defineConfig } from "rollup";

export default defineConfig([
  {
    input: {
      index: "src/index.ts",
    },
    output: [
      {
        dir: "dist",
        format: "cjs",
      },
    ],
    plugins: [
      nodeResolve(),
      nodeExternals(), // 将所有 dependencies 作为外部依赖，不打包进 dist
      typescript(), // ts -> js
      commonjs(), // 将cjs打包为esm
      json(), // 处理 import xx.json
      terser(), // 压缩代码体积
    ],
  },
]);
