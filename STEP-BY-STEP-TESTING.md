# Step-by-Step Local Testing Guide

Follow these exact steps to test your Splash Cursor extension:

## Step 1: Open Chrome Extensions Page

1. Open Google Chrome browser
2. In the address bar, type: `chrome://extensions/`
3. Press Enter

## Step 2: Enable Developer Mode

1. Look at the top-right corner of the `chrome://extensions/` page
2. Find the toggle switch labeled "Developer mode"
3. Click it to turn it ON (it should turn blue/highlighted)
4. You should now see additional buttons appear: "Load unpacked", "Pack extension", etc.

## Step 3: Locate Your Extension Folder

1. Open a file manager (Files app on Linux, Finder on Mac, File Explorer on Windows)
2. Navigate to: `/home/mannar/PersonalProjects/splash-cursor/splash-cursor-extension`
3. Verify you can see these files inside:
   - `manifest.json`
   - `content.js`
   - `splash-cursor.js`
   - `splash-cursor.css`
   - `README.md`

## Step 4: Load the Extension

1. Go back to Chrome (the `chrome://extensions/` page should still be open)
2. Click the "Load unpacked" button (appears after enabling Developer mode)
3. A file picker dialog will open
4. Navigate to and select the `splash-cursor-extension` folder
5. Click "Select Folder" (or "Open" on some systems)

## Step 5: Verify Extension Loaded

1. You should now see "Splash Cursor" appear in your extensions list
2. Check that:
   - The extension is enabled (toggle switch is blue/ON)
   - There are no error messages in red
   - The version shows "1.0.0"
   - ID is shown (a long string of letters)

## Step 6: Test the Extension

1. Open a new tab in Chrome (Ctrl+T or Cmd+T)
2. Go to any website, for example:
   - `google.com`
   - `wikipedia.org`
   - `github.com`
3. Move your mouse around the page
4. **You should see**: Blue circles appearing and expanding where your cursor moves!

## Step 7: Test on Multiple Sites

Try the extension on different types of websites:

1. **Simple site**: `google.com` - Move mouse, see circles
2. **Content-heavy**: `reddit.com` - Check performance
3. **Video site**: `youtube.com` - Ensure it doesn't interfere
4. **Developer site**: `github.com` - Test on complex layouts

## Step 8: Check for Errors (Optional but Recommended)

1. On any website where the extension is active, press **F12** (or right-click → "Inspect")
2. Click the "Console" tab
3. Look for any red error messages
4. If you see errors, note them down (you may need to fix them)

## Step 9: Test Page Navigation

1. On any website, click a link to navigate to another page
2. The splash effect should continue working on the new page
3. Move your mouse - circles should still appear

## Step 10: Reload Extension (After Making Changes)

If you edit any files and want to see changes:

1. Go back to `chrome://extensions/`
2. Find "Splash Cursor" in the list
3. Click the refresh/reload icon (🔄) on the extension card
4. Reload any open tabs (F5) to see the changes

## Troubleshooting

### Problem: "Load unpacked" button doesn't appear
- **Solution**: Make sure Developer mode is enabled (toggle should be ON/blue)

### Problem: "Manifest file is missing or unreadable"
- **Solution**: Make sure you selected the `splash-cursor-extension` folder (not the parent folder)
- Verify `manifest.json` exists inside the folder

### Problem: No splash effect visible
- **Solution**: 
  1. Check extension is enabled (toggle is ON)
  2. Press F12, check Console for errors
  3. Try reloading the page (F5)
  4. Try a different website

### Problem: Extension shows errors
- **Solution**: 
  1. Click "Errors" button on the extension card
  2. Read the error message
  3. Check that all files are present in the folder
  4. Verify file names match exactly (case-sensitive)

## Success Indicators

✅ Extension appears in `chrome://extensions/` with no errors  
✅ Extension toggle is ON/enabled  
✅ Moving mouse on any website shows expanding blue circles  
✅ No errors in browser console (F12)  
✅ Effect works on multiple different websites  

## Next Steps After Testing

Once testing is successful:
- Customize colors/effects in `splash-cursor.js` CONFIG section
- Test performance on slower devices
- Consider publishing to Chrome Web Store (see README.md)

