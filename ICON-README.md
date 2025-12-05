# Extension Icon

The extension uses `icon-splash-cursor.svg` as the icon.

## Current Setup

The manifest.json references the SVG file directly. Chrome supports SVG icons in Manifest V3.

## For Chrome Web Store Submission

Chrome Web Store **requires PNG files** for icons, not SVG. You'll need to convert the SVG to PNG in these sizes:
- 16x16 pixels
- 48x48 pixels  
- 128x128 pixels

### How to Convert SVG to PNG

**Option 1: Online Tool**
- Use https://cloudconvert.com/svg-to-png
- Upload `icon-splash-cursor.svg`
- Set size to 128x128, 48x48, and 16x16
- Download the PNG files

**Option 2: Image Editor**
- Open `icon-splash-cursor.svg` in GIMP, Photoshop, or similar
- Export as PNG at each size
- Save as `icon16.png`, `icon48.png`, `icon128.png`

**Option 3: Command Line (if you have ImageMagick)**
```bash
convert -background none -resize 16x16 icon-splash-cursor.svg icon16.png
convert -background none -resize 48x48 icon-splash-cursor.svg icon48.png
convert -background none -resize 128x128 icon-splash-cursor.svg icon128.png
```

Then update `manifest.json`:
```json
"icons": {
  "16": "icon16.png",
  "48": "icon48.png",
  "128": "icon128.png"
}
```

## Current Icon Design

- Blue background (#0B74FF)
- White cursor arrow
- Light blue splash circles
- Rounded corners (20px radius)

