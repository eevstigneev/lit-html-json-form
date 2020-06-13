import commonJs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import typeScript from 'rollup-plugin-typescript2';
import html from '@rollup/plugin-html';
import {terser} from 'rollup-plugin-terser';
import {sizeSnapshot} from "rollup-plugin-size-snapshot";

const htmlConfig = {
  title: 'Lit HTML JSON Playgroup',
  // filename: './public/index.html'
};

export default [{
  input: 'src/index.ts',
  output: [{ file: 'dist/index.r.min.js', format: 'iife' }],
  plugins: [
    nodeResolve(), // подключение модулей node
    commonJs(), // подключение модулей commonjs
    html(), // подключение html файлов
    typeScript({tsconfig: "tsconfig.json"}), // подключение typescript
    sizeSnapshot(), // напишет в консоль размер бандла
    terser(), // минификатор совместимый с ES2015+
  ]
}]
