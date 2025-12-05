# Quick Testing Guide

## Immediate Next Steps

### 1. Load the Extension (2 minutes)

1. Open Chrome
2. Type `chrome://extensions/` in the address bar
3. Toggle "Developer mode" ON (top-right corner)
4. Click "Load unpacked"
5. Navigate to and select the `splash-cursor-extension` folder
6. You should see "Splash Cursor" appear in your extensions list

### 2. Test It Right Now

1. Open a new tab and go to any website (e.g., `google.com`)
2. Move your mouse around - you should see blue circles following your cursor!
3. Try different websites to ensure it works everywhere

### 3. Verify It's Working

- **Visual**: You should see expanding, fading circles on mouse movement
- **Console Check**: Press F12, go to Console tab - should be no errors
- **Performance**: Should be smooth even with many particles

### 4. Test Different Scenarios

- ✅ Simple websites (Google, Wikipedia)
- ✅ Complex sites (YouTube, GitHub)
- ✅ Single Page Apps (React/Vue sites)
- ✅ Multiple tabs (should work independently)
- ✅ Page navigation (should clean up properly)

## Common Issues

**Problem**: No effect visible
- **Solution**: Check browser console (F12) for errors
- **Check**: Make sure extension is enabled (toggle should be blue)

**Problem**: Extension won't load
- **Solution**: Verify all 5 files are in the folder:
  - manifest.json
  - content.js
  - splash-cursor.js
  - splash-cursor.css
  - README.md

**Problem**: Performance is slow
- **Solution**: Edit `splash-cursor.js`, reduce `maxParticles` from 30 to 15

## Making Changes

1. Edit files in `splash-cursor-extension/`
2. Go to `chrome://extensions/`
3. Click the refresh icon (🔄) on the "Splash Cursor" card
4. Reload any open tabs to see changes

## Ready to Publish?

See README.md for full publishing instructions to Chrome Web Store.

