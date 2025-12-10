# Cache Mitaro

Cache Mitaro is a Chrome extension that displays cache-related response headers directly on the web page. This allows developers to instantly check the cache status of the main document without opening developer tools.

## Features

-   **Always-on Display**: Shows cache information in a discreet box on the bottom-right corner of the page.
-   **Real-time Updates**: The display updates automatically when you navigate to a new page.
-   **Focused Information**: Only displays headers for the main HTML document, ignoring sub-resources like images and scripts.

## Installation

To use this extension, you need to build it from the source files and load it into Chrome.

### 1. Build the Extension

First, you need to install the dependencies and compile the TypeScript files.

```bash
# Install dependencies
pnpm install

# Build the source code
pnpm run build
```

This will create a `dist` directory containing the compiled extension files.

### 2. Load the Extension in Chrome

1.  Open Google Chrome and navigate to `chrome://extensions`.
2.  Enable **Developer mode** by clicking the toggle switch at the top right of the page.
3.  Click the **Load unpacked** button that appears.
4.  In the file selection dialog, select the `dist` directory from this project folder.

The "Cache Mitaro" extension should now be installed and active. You will see a new information box appear on websites you visit.
