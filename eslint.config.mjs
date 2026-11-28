import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const internalsOfModules = {
  group: [
    '@/modules/*/data',
    '@/modules/*/data/**',
    '@/modules/*/components',
    '@/modules/*/components/**',
    '@/modules/*/actions',
  ],
  message:
    'Entre módulos solo se usan services, schemas y types. Dentro del propio módulo, importar con rutas relativas.',
}

const dataOfModules = {
  group: ['@/modules/*/data', '@/modules/*/data/**'],
  message: 'app/ solo compone: las consultas se acceden a través de los services del módulo.',
}

const appFromLibraries = {
  group: ['@/app', '@/app/**'],
  message: 'modules/ y shared/ no dependen de app/.',
}

const modulesFromShared = {
  group: ['@/modules', '@/modules/**'],
  message: 'shared/ no importa de modules/.',
}

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['src/app/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [dataOfModules] }],
    },
  },
  {
    files: ['src/modules/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [internalsOfModules, appFromLibraries] }],
    },
  },
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [modulesFromShared, appFromLibraries] }],
    },
  },
  {
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'next-env.d.ts',
    'src/shared/supabase/database.types.ts',
  ]),
])

export default eslintConfig
