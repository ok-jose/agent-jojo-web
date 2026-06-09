import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import vue from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'

export default [
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/.turbo/**']
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.{ts,vue}'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        extraFileExtensions: ['.vue']
      }
    },
    rules: {
      //强制包边界:每个 package只能 import 自己 + @agent-jojo/shared +外部依赖
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['../../../packages/*/src/*'],
              message: 'Cross-package imports must go through @agent-jojo/shared'
            }
          ]
        }
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      'vue/multi-word-component-names': 'off'
    }
  },
  {
    // shared 包放宽:允许 types/composables内部互访
    files: ['packages/shared/src/**/*.ts'],
    rules: {
      'no-restricted-imports': 'off'
    }
  }
]
