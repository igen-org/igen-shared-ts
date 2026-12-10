"use strict";
/**
 * Browser-only helpers. Import them from `@igen/shared/browser`; the root entrypoint stays safe for Node.
 * The package compiles without DOM typings, so the few browser APIs used here are typed locally.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.copyToClipboard = void 0;
const copyWithTextArea = (doc, text) => {
    const textArea = doc.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    // Keep the textarea out of the viewport so it never shows up.
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.left = '-9999px';
    doc.body.prepend(textArea);
    try {
        textArea.select();
        // execCommand is deprecated but is the only option outside a secure context (plain http).
        if (!doc.execCommand('copy')) {
            throw new Error('Copy command was rejected by the browser');
        }
    }
    finally {
        textArea.remove();
    }
};
/**
 * Copies text to the clipboard. Uses the async Clipboard API in secure contexts (https, localhost)
 * and falls back to a hidden textarea with `document.execCommand('copy')` elsewhere.
 * @throws Error (rejected promise) when there is no DOM or the browser refuses the copy.
 */
const copyToClipboard = async (text) => {
    const { window: win, navigator: nav, document: doc } = globalThis;
    const writeText = nav?.clipboard?.writeText;
    if (win?.isSecureContext === true && typeof writeText === 'function') {
        await writeText.call(nav?.clipboard, text);
        return;
    }
    if (doc === undefined) {
        throw new Error('copyToClipboard requires a browser environment');
    }
    copyWithTextArea(doc, text);
};
exports.copyToClipboard = copyToClipboard;
//# sourceMappingURL=browser.js.map