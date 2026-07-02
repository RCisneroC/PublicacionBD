import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import jsconfigPaths from 'vite-jsconfig-paths';
import javascriptObfuscator from 'vite-plugin-javascript-obfuscator';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
    // depending on your application, base can also be "/"
    const env = loadEnv(mode, process.cwd(), '');
    const API_URL = `${env.VITE_APP_BASE_NAME}`;
    const PORT = 3000;
    const isProd = mode === 'production' || mode === 'homologation';

    return {
        server: {
            // this ensures that the browser opens upon server start
            open: true,
            // this sets a default port to 3000
            port: PORT,
            host: true
        },
        build: {
            chunkSizeWarningLimit: 1600,
            sourcemap: false
        },
        preview: {
            open: true,
            host: true
        },
        define: {
            global: 'window'
        },
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './src'),
                'assets': path.resolve(__dirname, './src/assets'),
                'components': path.resolve(__dirname, './src/components'),
                'themes': path.resolve(__dirname, './src/themes'),
                'layout': path.resolve(__dirname, './src/layout'),
                'utils': path.resolve(__dirname, './src/utils'),
                'ui-component': path.resolve(__dirname, './src/ui-component'),
                'store': path.resolve(__dirname, './src/store'),
                'api': path.resolve(__dirname, './src/api'),
                'hooks': path.resolve(__dirname, './src/hooks'),                
                'contexts': path.resolve(__dirname, './src/contexts'),                
                'config': path.resolve(__dirname, './src/config'),
                'routes': path.resolve(__dirname, './src/routes'),
                'views': path.resolve(__dirname, './src/views'),
                'menu-items': path.resolve(__dirname, './src/menu-items'),
                
                // { find: '', replacement: path.resolve(__dirname, 'src') },
                // {
                //   find: /^~(.+)/,
                //   replacement: path.join(process.cwd(), 'node_modules/$1')
                // },
                // {
                //   find: /^src(.+)/,
                //   replacement: path.join(process.cwd(), 'src/$1')
                // }
                // {
                //   find: 'assets',
                //   replacement: path.join(process.cwd(), 'src/assets')
                // },
                '@tabler/icons-react': '@tabler/icons-react/dist/esm/icons/index.mjs'
            }
        },
        css: {
            preprocessorOptions: {
                scss: {
                    includePaths: ['src/assets/scss'],
                    // ✅ Dart Sass moderno (soporta @use)
                    api: 'modern-compiler',

                    // ✅ Importaciones globales (opcional)
                    // Permite usar vars.$ sin @use en cada archivo
                    //additionalData: `@use "src/assets/scss/themes-vars.module" as vars;\n`,

                    // ✅ Configuración institucional BCRA
                    silenceDeprecations: ['legacy-js-api'] // Temporal, migrar eventualmente
                }
            },

            // ✅ CSS Modules institucional
            modules: {
                localsConvention: 'camelCase',
                generateScopedName: '[name]__[local]___[hash:base64:5]'
            }
        },

        base: API_URL,
        optimizeDeps: {
            esbuildOptions: {
                // Permite JSX en archivos .js durante el pre-bundling
                loader: {
                    '.js': 'jsx'
                }
            }
        },
        esbuild: isProd
            ? {
                drop: ['console', 'debugger']
            }
            : undefined,
        plugins: [
            react(),
            jsconfigPaths(),
            isProd &&
            javascriptObfuscator({
                // apply only in build phase
                apply: 'build',
                // options for javascript-obfuscator
                options: {
                    compact: true,
                    controlFlowFlattening: false,
                    deadCodeInjection: false,
                    identifierNamesGenerator: 'hexadecimal',
                    numbersToExpressions: true,
                    simplify: true,
                    stringArray: true,
                    rotateStringArray: true,
                    stringArrayThreshold: 0.5,
                    sourceMap: false
                }
            })
        ].filter(Boolean)
    };
});
