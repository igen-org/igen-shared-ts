import { describe, expect, it } from 'vitest';

import {
    base64Decode,
    base64Encode,
    camelCase,
    capitalize,
    countOccurrences,
    isBlank,
    isNotBlank,
    kebabCase,
    keepOnly,
    stripPrefix,
    stripSuffix,
    snakeCase,
    tabularString,
    trim,
    truncate,
} from '../src/utils/string.js';

describe('string utilities', () => {
    it('capitalize only affects the first character', () => {
        expect(capitalize('hello')).toBe('Hello');
        expect(capitalize('hELLO')).toBe('HELLO');
        expect(capitalize('')).toBe('');
    });

    it('capitalize lowercases the rest when lowerRest is set', () => {
        expect(capitalize('hELLO wORLD', { lowerRest: true })).toBe('Hello world');
    });

    it('tabularString joins cells with tabs and rows with newlines', () => {
        expect(
            tabularString([
                ['a', 'b'],
                ['c', 'd'],
            ]),
        ).toBe('a\tb\nc\td');
        expect(tabularString([])).toBe('');
    });

    it('keepOnly removes characters outside the character class', () => {
        expect(keepOnly('0038MR-310124', '0-9')).toBe('0038310124');
        expect(keepOnly('ab-12_C', /a-z0-9/i)).toBe('ab12C');
        expect(keepOnly('a.b-c', '.\\-')).toBe('.-');
    });

    it('case converters transform phrases into conventional formats', () => {
        expect(snakeCase('Hello World')).toBe('hello_world');
        expect(kebabCase('Hello World')).toBe('hello-world');
        expect(camelCase('hello world example')).toBe('helloWorldExample');
    });

    it('base64 helpers round trip UTF-8 strings', () => {
        const encoded = base64Encode('Olá mundo');
        expect(base64Decode(encoded)).toBe('Olá mundo');
    });

    it('truncate shortens text and appends suffix', () => {
        expect(truncate('hello world', 5)).toBe('he...');
        expect(truncate('short', 10)).toBe('short');
        expect(() => truncate('text', -1)).toThrow(/maxLength/);
    });

    it('stripPrefix and stripSuffix remove matches only when present', () => {
        expect(stripPrefix('foobar', 'foo')).toBe('bar');
        expect(stripPrefix('bar', 'foo')).toBe('bar');
        expect(stripSuffix('README.md', '.md')).toBe('README');
        expect(stripSuffix('README', '.md')).toBe('README');
    });

    it('countOccurrences counts non-overlapping matches', () => {
        expect(countOccurrences('banana', 'an')).toBe(2);
        expect(countOccurrences('aaaa', 'aa')).toBe(2);
        expect(() => countOccurrences('text', '')).toThrow(/empty/);
    });

    it('trim safely handles undefined and whitespace-only strings', () => {
        expect(trim('  spaced  ')).toBe('spaced');
        expect(trim(undefined)).toBe('');
    });

    it('blank helpers inspect whitespace content', () => {
        expect(isBlank('   ')).toBe(true);
        expect(isBlank('value')).toBe(false);
        expect(isNotBlank('value')).toBe(true);
        expect(isNotBlank('   ')).toBe(false);
    });
});
