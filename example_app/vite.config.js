import { defineConfig } from 'vite'
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import copy from 'rollup-plugin-copy';

export default defineConfig({
    build: {
        manifest: true,
        minify: true,
        sourcemap: true,
        cssMinify: true,
        assetsDir: "",
        rollupOptions: {
            input: "./Private/JavaScripts/app.js",
            output: {
                dir: "./Public/assets/build",
                format: "esm",
                name: "app",
                plugins: [
                    resolve(),
                    commonjs(),
                    terser(),
                ],
                entryFileNames: '[name].js',
                assetFileNames: '[name].css'
            }
        }
    }
})