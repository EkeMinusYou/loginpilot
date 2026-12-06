export function removeExtensionListeners(...removeListeners: (() => void)[]): void {
  for (const removeListener of removeListeners) {
    try {
      removeListener();
    } catch {
      // Extension APIs may already be unavailable during invalidation.
    }
  }
}
