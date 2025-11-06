import { useEffect } from 'react';

/**
 * Custom hook for keyboard shortcuts
 * Usage: useKeyboardShortcuts(shortcuts)
 * 
 * Example:
 * useKeyboardShortcuts({
 *   'cmd+k': () => openSearch(),
 *   'cmd+n': () => newPosition()
 * })
 */
export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modifierKey = isMac ? event.metaKey : event.ctrlKey;

      Object.entries(shortcuts).forEach(([combo, callback]) => {
        const [modifier, key] = combo.split('+');
        
        if (modifier === 'cmd' || modifier === 'ctrl') {
          if (modifierKey && event.key.toLowerCase() === key.toLowerCase()) {
            event.preventDefault();
            callback();
          }
        } else if (modifier === 'shift') {
          if (event.shiftKey && event.key.toLowerCase() === key.toLowerCase()) {
            event.preventDefault();
            callback();
          }
        } else if (event.key.toLowerCase() === combo.toLowerCase() && !event.metaKey && !event.ctrlKey) {
          // Single key shortcuts (when no input is focused)
          if (document.activeElement.tagName !== 'INPUT' && 
              document.activeElement.tagName !== 'TEXTAREA') {
            event.preventDefault();
            callback();
          }
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
};

export default useKeyboardShortcuts;

