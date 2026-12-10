import { afterEach, describe, expect, it, vi } from 'vitest';

import { copyToClipboard } from '../src/browser.js';

const createFakeDocument = (execResult: boolean) => {
    const textArea = {
        value: '',
        style: { position: '', top: '', left: '' },
        setAttribute: vi.fn(),
        select: vi.fn(),
        remove: vi.fn(),
    };
    const document = {
        createElement: vi.fn(() => textArea),
        body: { prepend: vi.fn() },
        execCommand: vi.fn(() => execResult),
    };
    return { document, textArea };
};

describe('browser utilities', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('copyToClipboard uses the Clipboard API in secure contexts', async () => {
        const writeText = vi.fn(() => Promise.resolve());
        vi.stubGlobal('window', { isSecureContext: true });
        vi.stubGlobal('navigator', { clipboard: { writeText } });

        await copyToClipboard('hello');
        expect(writeText).toHaveBeenCalledWith('hello');
    });

    it('copyToClipboard falls back to execCommand outside secure contexts', async () => {
        const { document, textArea } = createFakeDocument(true);
        vi.stubGlobal('window', { isSecureContext: false });
        vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn() } });
        vi.stubGlobal('document', document);

        await copyToClipboard('fallback');
        expect(textArea.value).toBe('fallback');
        expect(document.execCommand).toHaveBeenCalledWith('copy');
        expect(textArea.remove).toHaveBeenCalled();
    });

    it('copyToClipboard rejects and cleans up when the browser refuses the copy', async () => {
        const { document, textArea } = createFakeDocument(false);
        vi.stubGlobal('window', { isSecureContext: false });
        vi.stubGlobal('document', document);

        await expect(copyToClipboard('x')).rejects.toThrow(/rejected/);
        expect(textArea.remove).toHaveBeenCalled();
    });

    it('copyToClipboard rejects outside the browser', async () => {
        await expect(copyToClipboard('x')).rejects.toThrow(/browser environment/);
    });
});
