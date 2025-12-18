import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { obfuscator } from "rollup-obfuscator";
// https://vite.dev/config/
export default defineConfig({
    base: "./",
    plugins: [
        vue(),
        // 移除 HTML 注释的插件
        {
            name: 'remove-html-comments',
            transformIndexHtml(html) {
                // 移除所有 HTML 注释（包括多行注释）
                // 使用非贪婪匹配，确保正确处理多行注释
                return html.replace(/<!--[\s\S]*?-->/g, '');
            },
        },
    ],
    build: {
        assetsInlineLimit: 32 * 1024,
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true, // 去除所有的 console.log
                drop_debugger: true, // 去除 debugger
                pure_getters: true,
                passes: 2,  // 多次压缩优化
            },
            format: {
                comments: false, // 去除所有 JS 注释
            }
        },
        rollupOptions: {
            plugins: [
                obfuscator({
                    exclude: [
                        /node_modules\/vue/,
                        'node_modules/vue',
                        /node_modules\/socket.io-client/,
                        'node_modules/socket.io-client',//
                        /node_modules\/crypto-js/,
                        'node_modules/crypto-js',
                        'node_modules/@fingerprintjs/fingerprintjs',
                        'node_modules/@fingerprintjs/fingerprintjs',
                    ],
                    // 注意：JSON 文件在 Vite 中导入时会被转换为 JS 对象，其字符串值会被混淆

                    // Basic Configuration
                    compact: true,  // 启用压缩（删除空白字符、换行等），使代码更紧凑。
                    controlFlowFlattening: false, // 禁用控制流扁平化（改变程序控制流的顺序，使其更加难以理解）。
                    controlFlowFlatteningThreshold: 0.75, // 控制流扁平化的概率（0 到 1 之间的值），0.75 表示 75% 的代码会经历控制流扁平化。
                    deadCodeInjection: false, // 禁用死代码注入（插入无用代码以混淆代码）。
                    deadCodeInjectionThreshold: 0.4, // 死代码注入的概率（0 到 1 之间的值），0.4 表示 40% 的代码会被替换为死代码。
                    // Debugging and Console Protection
                    debugProtection: false, // 禁用调试保护（防止使用调试器）。
                    debugProtectionInterval: 0, // 调试保护触发的时间间隔。
                    disableConsoleOutput: true, // 禁用 console 输出（去除 `console.log`、`console.error` 等）。
                    // Domain Locking (防止跨域执行)
                    forceTransformStrings: [], // 强制对指定字符串进行转换。
                    identifierNamesCache: null, // 缓存标识符名称以提高性能。
                    identifierNamesGenerator: 'mangled-shuffled', // 设置标识符名称生成器（这里是使用十六进制生成）。
                    identifiersDictionary: [], // 自定义标识符词典，给标识符生成提供额外的词汇。
                    identifiersPrefix: '', // 设置标识符的前缀。
                    ignoreImports: false, // 是否忽略导入的模块，不进行混淆。

                    // Code Minimization
                    log: false, // 禁用日志输出。
                    numbersToExpressions: true, // 是否将数字转换为表达式（如 `2` 转为 `(1+1)`）。
                    optionsPreset: 'default', // 使用默认的混淆选项预设。
                    renameGlobals: false, // 是否混淆全局变量（会影响所有全局作用域中的变量）。

                    // Property Renaming (混淆对象属性名) - 关闭，保持键不变
                    renameProperties: false, // 不混淆对象属性名称（键），只混淆值。

                    // Reserved Names and Strings (保留某些名称和字符串)
                    reservedNames: [], // 保留不被混淆的名称。
                    reservedStrings: [], // 保留不被混淆的字符串。

                    // Seed for Randomization (用于随机化的种子)
                    seed: 0, // 用于混淆算法的种子（确保生成的一致性，默认为 0）。

                    // Self Defending Code (自我防护)
                    selfDefending: false, // 禁用自我防护（让代码更难反向工程化，通过添加防护代码来增加破解难度）。

                    // Simplification (简化代码)
                    simplify: true, // 启用代码简化（删除多余的代码和优化表达式）。

                    // Source Map Configuration (源映射配置)
                    sourceMap: false, // 是否生成源映射（用于调试）。
                    sourceMapBaseUrl: '', // 设置源映射的基本 URL。
                    sourceMapFileName: '', // 设置生成的源映射文件名。
                    sourceMapMode: 'separate', // 源映射模式（`separate` 会将源映射存储为独立文件）。
                    sourceMapSourcesMode: 'sources-content', // 源映射文件的源模式。

                    // String Array Transformation (字符串数组转换) - 用于混淆对象的值，包括 JSON 中的值
                    splitStrings: true, // 是否将字符串拆分成字符串数组。
                    splitStringsChunkLength: 4, // 字符串拆分的块长度（每个块的字符数）。
                    stringArray: true, // 启用字符串数组（将字符串存储在一个数组中并通过索引访问），用于混淆对象的值，包括 JSON 导入后的值。
                    stringArrayCallsTransform: true, // 是否对字符串数组的调用进行转换。
                    stringArrayCallsTransformThreshold: 1, // 字符串数组调用转换的阈值（概率，0 到 1），设为 1 确保所有字符串都被转换。
                    stringArrayEncoding: ['base64'], // 指定对字符串数组的编码方式，base64 编码可以混淆 JSON 中的字符串值。
                    stringArrayIndexesType: ['hexadecimal-number'], // 字符串数组的索引类型，支持 'hexadecimal-number' 和 'numeric'。
                    stringArrayIndexShift: true, // 启用字符串数组索引偏移（增加混淆）。
                    stringArrayRotate: true, // 启用字符串数组的旋转（改变字符串数组的顺序）。
                    stringArrayShuffle: true, // 启用字符串数组的洗牌（随机化顺序）。
                    stringArrayWrappersCount: 5, // 字符串数组包装器的数量。
                    stringArrayWrappersChainedCalls: true, // 启用字符串数组包装器的链式调用。
                    stringArrayWrappersParametersMaxCount: 2, // 每个包装器最大参数数量。
                    stringArrayWrappersType: 'variable', // 字符串数组包装器的类型，`variable` 会使用变量。
                    stringArrayThreshold: 0.5, // 字符串数组的转换阈值（0 到 1），设置为 0.5 确保更多字符串（包括 JSON 中的短字符串值）被混淆。
                    // Target Environment (目标环境)
                    target: 'browser', // 设置目标环境，可以是 `browser` 或 `node`。
                    // Object Keys Transformation (对象键转换) - 关闭，保持键不变
                    transformObjectKeys: false, // 不对对象的键进行转换，只混淆值。
                    // Unicode Escape Sequence
                    unicodeEscapeSequence: false, // 是否启用 Unicode 转义序列（例如 `\uXXXX`），可以增加混淆度。
                })
            ],
            output: {
                manualChunks:{
                    "lib":['vue',"socket.io-client","crypto-js", "@fingerprintjs/fingerprintjs"]
                },
                entryFileNames: 'static/[hash].js', // JS 文件加密
                chunkFileNames: 'static/[hash].js', // 代码分块文件加密
                assetFileNames: 'static/[hash][extname]', // 资源文件加密
            }
        }
    }

})
