// Content script that injects the splash cursor effect into pages
// This runs in the isolated content script context and injects splash-cursor.js into the page context

(function() {
  'use strict';

  // Check if we're on a restricted page where content scripts can't run
  const url = window.location.href;
  const isChromePage = url.startsWith('chrome://') || url.startsWith('chrome-extension://');
  const isEdgePage = url.startsWith('edge://');
  const isWebStore = url.includes('chrome.google.com/webstore');
  
  if (isChromePage || isEdgePage || isWebStore) {
    // Content scripts cannot run on these pages due to Chrome security restrictions
    return;
  }

  // Check if splash cursor is already injected to avoid duplicates
  if (document.getElementById('splash-cursor-canvas')) {
    return;
  }

  // Wait for DOM to be ready
  function injectScript() {
    if (document.body) {
      // Inject the splash cursor script into the page context
      const script = document.createElement('script');
      script.src = chrome.runtime.getURL('splash-cursor.js');
      script.onload = function() {
        this.remove();
      };
      script.onerror = function() {
        console.error('Splash Cursor: Failed to load splash-cursor.js');
        this.remove();
      };
      (document.head || document.documentElement).appendChild(script);
    } else {
      // Wait for body to exist
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectScript);
      } else {
        // Fallback: use MutationObserver
        const observer = new MutationObserver(function() {
          if (document.body) {
            observer.disconnect();
            injectScript();
          }
        });
        observer.observe(document.documentElement, { childList: true });
      }
    }
  }

  // Inject immediately
  injectScript();
})();

