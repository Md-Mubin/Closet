// eslint.config.js
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import next from '@next/eslint-plugin-next';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
	recommendedConfig: js.configs.recommended,
});

export default [
	// Base recommended ESLint + Next + TypeScript
	...compat.extends('next/core-web-vitals', 'next/typescript'),

	// Add support for TS parsing and linting
	{
		files: ['**/*.{ts,tsx}'],
		languageOptions: {
			parser: tseslint.parser,
			parserOptions: {
				project: './tsconfig.json',
			},
		},
		plugins: {
			'@typescript-eslint': tseslint.plugin,
			'@next/next': next,
		},
		rules: {
			// ✅ Your custom rule overrides
			'@typescript-eslint/no-empty-object-type': 'off',
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-unused-vars': 'off',
			'@typescript-eslint/no-non-null-asserted-optional-chain': 'off',
			'@typescript-eslint/no-unused-expressions': 'off',

			// ✅ Next.js-specific warnings handled
			'@next/next/no-img-element': 'warn', // Allow <img>, just warn
			'@next/next/no-page-custom-font': 'off', // Disable font warning (safe if you use App Router)

			// ✅ React Hooks linting
			'react-hooks/exhaustive-deps': 'warn',

			// General clean-up
			'no-unused-expressions': 'off',
			'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
		},
	},

	// Optionally, ignore build artifactsss
	{
		ignores: ['node_modules/', '.next/', 'dist/', 'out/', 'build/'],
	},
];
