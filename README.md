 # My App

A mobile app built with Ionic, React, and Capacitor.

## Features

- User registration with form validation
- Profile page with user information
- Data persistence using Capacitor Preferences
- Responsive design for mobile devices

## Tech Stack

- **Framework:** Ionic 7 + React
- **Mobile Bridge:** Capacitor
- **Language:** TypeScript
- **Platforms:** iOS, Android, Web

## Prerequisites

- Node.js (v18+)
- npm (v10+)
- Ionic CLI
- Xcode (for iOS development)
- Android Studio (for Android development)

## Installation

```bash
# Clone or download this project
cd myApp

# Install dependencies
npm install
```

## Development Commands

### Run in Browser

```bash
# Start development server
ionic serve

# Opens at http://localhost:8100
```

### Build Commands

```bash
# Build web assets
ionic build

# Build for production
ionic build --prod
```

### Capacitor Commands

```bash
# Add platforms (first time only)
ionic cap add ios
ionic cap add android

# Sync changes to native projects
ionic cap sync

# Sync to specific platform
ionic cap sync ios
ionic cap sync android

# Copy web assets only
ionic cap copy

# Open in native IDE
ionic cap open ios
ionic cap open android

# Update Capacitor
npm install @capacitor/core@latest @capacitor/cli@latest
npx cap sync
```

### Plugin Management

```bash
# Install a plugin (example: Camera)
npm install @capacitor/camera

# After installing any plugin, sync
ionic cap sync

# List installed Capacitor plugins
npx cap ls
```

## Complete Workflow

### When Making Code Changes

```bash
# 1. Edit files in src/
# 2. Build
ionic build

# 3. Sync to native projects
ionic cap sync

# 4. Open in Xcode/Android Studio and run
ionic cap open ios
```

### Quick Command (All in One)

```bash
# Build and sync in one command
ionic build && ionic cap sync

# For iOS specifically
ionic build && ionic cap sync ios && ionic cap open ios
```

## iOS Development

### First Time Setup

```bash
# Add iOS platform
ionic cap add ios

# Open in Xcode
ionic cap open ios
```

### In Xcode

1. Select your Team (Apple ID) under Signing & Capabilities
2. Change Bundle Identifier to something unique (e.g., `com.yourname.myapp`)
3. Connect iPhone or select Simulator
4. Click Run ▶️

### Update iOS After Code Changes

```bash
ionic build
ionic cap sync ios
# Then click Run in Xcode
```

## Android Development

### First Time Setup

```bash
# Add Android platform
ionic cap add android

# Open in Android Studio
ionic cap open android
```

### Update Android After Code Changes

```bash
ionic build
ionic cap sync android
# Then click Run in Android Studio
```

## Project Structure

```
myApp/
├── src/                    # Source code (edit here)
│   ├── pages/             # App pages/screens
│   │   ├── Tab1.tsx      # Sign up page
│   │   ├── Tab2.tsx      # Profile page
│   │   └── Tab3.tsx      # Additional page
│   ├── App.tsx           # Main app component
│   ├── index.tsx         # App entry point
│   └── theme/            # Styling and colors
├── public/               # Static assets
├── ios/                  # iOS native project
├── android/              # Android native project
├── capacitor.config.ts   # Capacitor configuration
├── package.json          # Dependencies
└── README.md            # This file
```

## Installed Capacitor Plugins

- `@capacitor/preferences` - Local data storage

## Common Issues & Solutions

### Changes Not Showing

```bash
# Clear cache and rebuild
ionic build --prod
ionic cap sync
```

### iOS Build Failed

1. Check Bundle Identifier is unique
2. Verify Apple ID is selected in Xcode
3. Clean build folder: Xcode → Product → Clean Build Folder

### Plugin Not Working

```bash
# Reinstall and sync
npm install @capacitor/[plugin-name]
ionic cap sync
```

## Useful Links

- [Ionic Documentation](https://ionicframework.com/docs)
- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Ionic React Guide](https://ionicframework.com/docs/react)
- [Capacitor Plugins](https://capacitorjs.com/docs/apis)

## Development Tips

- Always run `ionic build` before `ionic cap sync`
- Test in browser first with `ionic serve` (faster)
- Use `ionic cap sync` after installing new plugins
- Check browser console (F12) for debugging
- Use Xcode/Android Studio console for native debugging

## Scripts Reference

```bash
# Check versions
node --version
npm --version
ionic --version

# Update Ionic CLI
npm install -g @ionic/cli@latest

# Clean install (if issues)
rm -rf node_modules package-lock.json
npm install

# Check Capacitor status
npx cap doctor
```

## Notes

- Data is saved locally using Capacitor Preferences
- All form validation happens on the client side
- Profile data persists across app restarts

## Future Enhancements

- [ ] Add camera for profile pictures
- [ ] Add edit profile functionality
- [ ] Implement user authentication
- [ ] Add settings page
- [ ] Deploy to App Store / Play Store

## Author

Xinjuan

## License
