# DSA Tracker Extension

A futuristic Chrome Extension to automatically sync your LeetCode and HackerRank submissions to your personal DSA Tracker dashboard.

## 🚀 Features

- **Auto-Sync**: Automatically detects successful submissions on LeetCode and HackerRank.
- **Duplicate Prevention**: Intelligently prevents syncing the same problem multiple times within 24 hours.
- **Neon UI**: A beautiful, dark-themed popup interface with glassmorphism effects.
- **Secure**: Uses your existing JWT token for authentication.

## 🛠️ Installation & Build Troubleshooting

If automated build fails, follow these manual steps:

1.  **Open Terminal** in `dsa-extension` folder:
    ```bash
    cd c:\NOVAH\DSA-tracker\dsa-extension
    ```

2.  **Clean Install Dependencies**:
    ```bash
    rmdir /s /q node_modules
    del package-lock.json
    npm install
    # If npm install fails, try running as Administrator
    ```

3.  **Ensure Correct Tailwind Version**:
    ```bash
    npm install -D tailwindcss@3.4.17 postcss autoprefixer
    ```

4.  **Build**:
    ```bash
    npm run build
    ```

5.  **Load in Chrome**:
    - Open Chrome -> `chrome://extensions/`
    - Enable **Developer mode**
    - **Load unpacked** -> Select `dsa-extension/dist` folder

## 🖥️ Usage

1.  Click the extension icon.
2.  Login with your DSA Tracker credentials.
3.  Go to LeetCode or HackerRank and solve a problem!
4.  Watch the notification confirm your sync.

## 🔧 Development

- Run `npm run dev` to watch for changes (note: you still need to reload the extension in Chrome to see changes).
