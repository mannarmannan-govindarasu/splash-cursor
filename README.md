# Splash Cursor Extension

A lightweight Chrome extension that adds a beautiful splash cursor effect to web pages.

## Installation & Testing

### Load the Extension (Development)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in the top-right corner)
3. Click "Load unpacked"
4. Select the `splash-cursor-extension` folder
5. The extension is now active on all web pages!

### Test the Extension

After loading, test it on different websites:

1. **Basic Test**: Open any website (e.g., `google.com`) and move your mouse around - you should see colorful circles following your cursor
2. **Performance Test**: Try on complex sites like:
   - YouTube
   - GitHub
   - Reddit
   - News websites
3. **Check Console**: Open DevTools (F12) and check for any errors
4. **Test Different Pages**: Navigate between pages to ensure cleanup works properly

### Expected Behavior

**How Chrome Extensions Work:**
- ✅ **New tabs**: Extension automatically loads when you open a new tab
- ✅ **New pages**: Extension automatically loads when you navigate to a new page
- ⚠️ **Existing tabs**: Tabs that were already open before loading/enabling the extension need to be **reloaded** (F5 or Ctrl+R)
  - This is **normal Chrome behavior** - content scripts only run when pages load
  - After reload, the extension will work on that tab

**Why reload is needed for existing tabs:**
Chrome extensions inject content scripts when pages load. If a tab was already open before you:
- Loaded the extension for the first time
- Enabled the extension
- Updated the extension

Then that tab needs a reload to inject the script. This is expected and applies to all Chrome extensions.

### Limitations

**Important**: Due to Chrome security restrictions, the extension **cannot** work on:
- `chrome://` pages (new tab page, extensions page, settings, etc.)
- `chrome-extension://` pages
- Chrome Web Store pages
- Edge internal pages (`edge://`)

This is **expected behavior** and cannot be bypassed - Chrome blocks all extensions from running on these pages for security reasons.

**The extension works on:**
- ✅ All regular websites (http:// and https://)
- ✅ Local files (file://)
- ✅ All web applications

### Troubleshooting

- **No effect visible**: 
  - Check browser console (F12) for errors
  - Make sure you're not on a `chrome://` page (see Limitations above)
- **Extension not loading**: Verify all files are in the `splash-cursor-extension` folder
- **Performance issues**: Reduce `maxParticles` in `splash-cursor.js` CONFIG
- **Not working on new tabs**: This is expected - Chrome's new tab page is a `chrome://` page where extensions cannot run

## Customization

Edit `splash-cursor.js` and modify the `CONFIG` object at the top of the file:

- `color`: Change the circle color (RGBA format)
- `maxParticles`: Maximum number of active particles (lower = better performance)
- `sizeRange`: Initial size range for particles
- `life`: How long particles last (in milliseconds)
- `expansionRate`: How much particles expand
- `fadeRate`: How quickly particles fade

After making changes, reload the extension:
1. Go to `chrome://extensions/`
2. Click the refresh icon on the "Splash Cursor" card

## Publishing to Chrome Web Store

### Prerequisites

1. **Chrome Web Store Developer Account**: 
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - Pay a one-time $5 registration fee
   - Complete the registration process

2. **Prepare Your Extension**:
   - Test thoroughly on multiple websites
   - Create icons (required sizes: 16x16, 48x48, 128x128 pixels)
   - Prepare screenshots (1280x800 or 640x400 pixels)
   - Write a detailed description

### Publishing Steps

1. **Create a ZIP file**:
   ```bash
   cd splash-cursor-extension
   zip -r ../splash-cursor-extension.zip . -x "*.git*" "*.DS_Store"
   ```
   Or manually zip the folder (exclude .git, .DS_Store, etc.)

2. **Upload to Chrome Web Store**:
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - Click "New Item"
   - Upload your ZIP file
   - Fill in store listing details:
     - Name: "Splash Cursor"
     - Description: Detailed description of the extension
     - Category: "Productivity" or "Fun"
     - Screenshots: Upload 1-5 screenshots
     - Icons: Upload required icon sizes
     - Privacy practices: Declare what data you collect (this extension collects none)

3. **Submit for Review**:
   - Review can take a few days to a few weeks
   - Google will check for policy compliance
   - You'll receive email notifications about status

### Store Listing Tips

- **Description**: Highlight that it's lightweight, doesn't collect data, and enhances browsing experience
- **Screenshots**: Show the effect in action on different websites
- **Privacy**: Since this extension doesn't collect any data, privacy policy is simple
- **Updates**: When you update, upload a new ZIP and increment the version in manifest.json

## Uninstall

1. Go to `chrome://extensions/`
2. Find "Splash Cursor" in the list
3. Click "Remove"

