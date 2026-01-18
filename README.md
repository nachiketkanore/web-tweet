# Tweet This Page - Tampermonkey Script

A simple Tampermonkey userscript that adds a "Tweet This" button to the top-left corner of any website. Click it to share the current page on Twitter/X with the page title and URL.

## Features

- 🎯 **Universal**: Works on any website
- 🎨 **Beautiful Design**: Modern, Twitter-branded button with smooth animations
- 🚀 **One-Click Sharing**: Instantly opens Twitter with pre-filled tweet text
- 📱 **Responsive**: Hover effects and smooth transitions

## Installation

### Step 1: Install Tampermonkey

First, install the Tampermonkey browser extension:

- **Chrome**: [Tampermonkey on Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox**: [Tampermonkey on Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/)
- **Edge**: [Tampermonkey on Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
- **Safari**: [Tampermonkey on App Store](https://apps.apple.com/us/app/tampermonkey/id1482490089)
- **Opera**: [Tampermonkey on Opera Add-ons](https://addons.opera.com/en/extensions/details/tampermonkey-beta/)

### Step 2: Install the Script

1. Open `tweet-button.user.js` in a text editor
2. Copy all the contents
3. Click on the Tampermonkey icon in your browser
4. Select **"Create a new script..."**
5. Delete any existing code in the editor
6. Paste the copied script
7. Click **File → Save** (or press `Ctrl+S` / `Cmd+S`)

**Alternative**: You can also click on the Tampermonkey icon → **Dashboard** → **Utilities** tab → **Import from URL** (if you host this file somewhere).

## Usage

1. Navigate to any website or blog
2. You'll see a blue "Tweet This" button in the top-left corner
3. Click the button
4. A Twitter compose window will open with:
   - The page title
   - The page URL
5. Edit the tweet if needed and post!

## Customization

You can customize the button appearance by editing the script:

### Change Position
```javascript
// In the script, find these lines:
top: '20px',     // Distance from top
left: '20px',    // Distance from left

// Change to bottom-right:
bottom: '20px',
right: '20px',
```

### Change Button Color
```javascript
// Find this line:
backgroundColor: '#1DA1F2',  // Twitter blue

// Change to any color you like:
backgroundColor: '#FF6B6B',  // Red
backgroundColor: '#4ECDC4',  // Teal
backgroundColor: '#1A1A2E',  // Dark
```

### Change Button Text
```javascript
// Find this line:
tweetButton.innerHTML = `...Tweet This`;

// Change to:
tweetButton.innerHTML = `...Share on X`;
```

## How It Works

The script:
1. Injects a floating button when any page loads
2. Extracts the page title using `document.title`
3. Gets the current URL using `window.location.href`
4. Formats the tweet text as: `[Title]\n[URL]`
5. Opens Twitter's intent URL with pre-filled content
6. Uses a popup window (550x420) for better UX

## Troubleshooting

**Button not appearing?**
- Check if Tampermonkey is enabled
- Verify the script is enabled in Tampermonkey dashboard
- Try refreshing the page
- Check browser console for errors (F12 → Console)

**Button appearing behind other elements?**
- The script uses `z-index: 999999`, but some sites might have higher values
- Edit the script and increase the `zIndex` value

**Tweet window blocked?**
- Your browser might be blocking popups
- Allow popups for the site or disable popup blocker

## License

Free to use and modify as needed!

## Author

Created with ❤️ for easy social sharing
