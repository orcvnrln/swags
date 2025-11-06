import React, { useState } from 'react';
import { Keyboard, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const KeyboardShortcutsHelp = () => {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { key: '⌘/Ctrl + K', action: 'Quick Search' },
    { key: '⌘/Ctrl + N', action: 'New Position' },
    { key: '⌘/Ctrl + E', action: 'Export Report' },
    { key: '⌘/Ctrl + R', action: 'Refresh Data' },
    { key: '⌘/Ctrl + G', action: 'Set Goals' },
    { key: '⌘/Ctrl + B', action: 'Auto-Rebalance' },
    { key: '⌘/Ctrl + /', action: 'Show Shortcuts' },
    { key: 'Esc', action: 'Close Modal/Sidebar' },
    { key: '1-4', action: 'Switch Tabs' },
    { key: '?', action: 'Toggle Help' }
  ];

  return (
    <>
      {/* Help Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-xl transition-all hover:scale-110 z-20"
        title="Keyboard Shortcuts (⌘/Ctrl + /)"
      >
        <Keyboard className="w-5 h-5" />
      </button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-card-bg border border-border-color rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border-color">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <Keyboard className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary">
                    Keyboard Shortcuts
                  </h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-text-secondary" />
                </button>
              </div>

              {/* Shortcuts List */}
              <div className="p-6 space-y-2 max-h-96 overflow-y-auto">
                {shortcuts.map((shortcut, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="flex items-center justify-between p-3 bg-primary-bg rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-sm text-text-primary">
                      {shortcut.action}
                    </span>
                    <kbd className="px-3 py-1.5 bg-card-bg border border-border-color rounded-md text-xs font-mono font-bold text-text-primary">
                      {shortcut.key}
                    </kbd>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="p-4 bg-primary-bg border-t border-border-color text-center">
                <p className="text-xs text-text-secondary">
                  Press <kbd className="px-2 py-1 bg-card-bg border border-border-color rounded text-xs">Esc</kbd> to close
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default KeyboardShortcutsHelp;

