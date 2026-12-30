import js from '@eslint/js'
import svelte from 'eslint-plugin-svelte'
import { defineConfig, includeIgnoreFile } from 'eslint/config'
import ts from 'typescript-eslint'

export default defineConfig(
  includeIgnoreFile(`${import.meta.dirname}/.gitignore`),
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,

  {
    files: ['**/*.svelte', '**/*.svelte.ts'],
    languageOptions: { parserOptions: { parser: ts.parser } },
  },

  {
    rules: {
      'no-undef': 'off',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'svelte/no-navigation-without-resolve': 'off',
      curly: 'error',
      eqeqeq: 'error',
      'no-nested-ternary': 'error',
      'func-style': ['error', 'declaration', { allowTypeAnnotation: true }],
      'id-length': ['error', { exceptions: ['x', 'y', 't', '_'], properties: 'never' }],
      'no-restricted-syntax': [
        'error',
        { selector: 'ForStatement', message: 'Use for...of.' },
        { selector: "CallExpression[callee.property.name='forEach']", message: 'Use for...of.' },
        { selector: 'TSEnumDeclaration', message: 'Use an as const object.' },
        {
          selector: "CallExpression[callee.name='$state']:not([typeArguments])",
          message: 'Write the type: $state<number>(0).',
        },
      ],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
    },
  },
)
