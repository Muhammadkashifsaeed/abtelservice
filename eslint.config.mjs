import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';

export default [
  { ignores: ['.next/**', '.next-dev/**', 'out/**', 'node_modules/**'] },
  ...nextCoreWebVitals,
  ...nextTypeScript,
  { files: ['**/*.cjs'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
];
