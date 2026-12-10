/**
 * Browser-only helpers. Import them from `@igen/shared/browser`; the root entrypoint stays safe for Node.
 * The package compiles without DOM typings, so the few browser APIs used here are typed locally.
 */
/**
 * Copies text to the clipboard. Uses the async Clipboard API in secure contexts (https, localhost)
 * and falls back to a hidden textarea with `document.execCommand('copy')` elsewhere.
 * @throws Error (rejected promise) when there is no DOM or the browser refuses the copy.
 */
export declare const copyToClipboard: (text: string) => Promise<void>;
//# sourceMappingURL=browser.d.ts.map