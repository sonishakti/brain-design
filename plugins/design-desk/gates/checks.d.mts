// Types for checks.mjs, so the desk's tests import the gates' pure checks.
export declare const ONE_LINE: number
export declare const NON_TEXT_MIN: number
export declare const BOUNDARY_TOKENS: string[]
export declare const SURFACE_TOKENS: string[]
export type Reason = { level: 'hard' | 'soft'; reason: string }
export declare const copyReasons: (text: string, kind: string, role: 'confirm' | 'tooltip' | undefined, smallWords: Set<string>) => Reason[]
export declare const roleOfTag: (tag: string) => 'confirm' | 'tooltip' | undefined
export declare const parseColor: (input: string) => [number, number, number, number] | undefined
export declare const contrast: (fg: string, bg: string, base?: string) => number | undefined
export declare const themeTokens: (css: string) => { light: Record<string, string>; dark: Record<string, string> }
export type ContrastRow = { theme: 'light' | 'dark'; edge: string; surface: string; ratio: number; pass: boolean }
export declare const tokenContrast: (css: string) => ContrastRow[]
