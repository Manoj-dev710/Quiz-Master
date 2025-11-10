# Quiz Master - Setup Guide

This guide will help you set up the Quiz Master project on your local machine and get it running.

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v18 or higher)

   - Download from: https://nodejs.org/
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

2. **Git**

   - Download from: https://git-scm.com/
   - Verify installation:
     ```bash
     git --version
     ```

3. **Expo CLI** (optional, but recommended)
   - Install globally:
     ```bash
     npm install -g expo-cli
     ```

### Platform-Specific Requirements

#### For Android Development:

- **Android Studio** - Download from: https://developer.android.com/studio
- **Android SDK** - Installed via Android Studio
- **Android Emulator** - Set up through Android Studio

---

## Installation Steps

### Step 1: Clone the Repository

```bash
# Clone the repository
git clone <repository-url>
cd quiz-master
```

Or if you already have the project:

```bash
cd quiz-master
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install all dependencies listed in `package.json`, including:

- React Native
- Expo
- TypeScript
- All other required libraries

**Expected time:** 2-5 minutes depending on your internet connection

### Step 3: Verify Installation

Check that all dependencies are installed correctly:

```bash
npm list --depth=0
```

You should see all packages listed without errors.

---

## Running the Application

### Development Server

Start the Expo development server:

```bash
npm start
```

Or using Expo CLI directly:

```bash
expo start
```

This will:

1. Start the Metro bundler
2. Display a QR code in the terminal
3. Open Expo DevTools in your browser

### Running on Android

#### Option 1: Using Expo Go App (Easiest)

1. **Install Expo Go** on your Android device:

   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Scan the QR Code:**

   - Android: Use Expo Go app to scan QR code

3. The app will load on your device

#### Option 2: Android Emulator

1. **Start Android Emulator:**

   - Open Android Studio
   - Start an emulator from AVD Manager

2. **Run the app:**
   ```bash
     npm run android
   ```
   Or press `a` in the Expo CLI terminal

---

## Project Configuration

### Environment Setup

The project uses Expo's default configuration. Key files:

- **`app.json`** - Expo app configuration
- **`package.json`** - Dependencies and scripts
- **`tsconfig.json`** - TypeScript configuration

### Available Scripts

```bash
# Start development server
npm start

# Run on Android
npm run android

# Lint code
npm run lint

# Reset project (moves starter code to app-example)
npm run reset-project
```

---

## Development Workflow

### 1. Making Changes

1. Edit files in your code editor
2. Save the file
3. The app will automatically reload (Fast Refresh)

### 2. Hot Reloading

Expo supports Fast Refresh:

- Component changes reload instantly
- State is preserved when possible
- Errors are displayed in the app

### 3. Debugging

#### Using Expo DevTools

- Open automatically when you run `npm start`
- Access at: http://localhost:19002
- Features:
  - Logs
  - Performance monitoring
  - Device information

#### Using React Native Debugger

1. Install React Native Debugger
2. Enable "Debug JS Remotely" in Expo Go
3. Connect to debugger

#### Console Logs

```typescript
console.log("Your message");
console.error("Error message");
```

### 4. Testing Changes

1. **Test on Android devices:**

   - Physical Android device (recommended)
   - Android Emulator

2. **Test different scenarios:**
   - Complete quiz
   - Skip questions
   - Let timer expire
   - Check high score functionality

---

## Common Issues and Solutions

### Issue 1: Metro Bundler Won't Start

**Solution:**

```bash
# Clear cache and restart
npm start -- --clear
```

### Issue 2: Dependencies Installation Fails

**Solution:**

```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Issue 3: Android Build Fails

**Solution:**

1. Check Android SDK is installed
2. Verify ANDROID_HOME environment variable
3. Check Gradle version compatibility

### Issue 4: Expo Go Connection Issues

**Solution:**

1. Ensure device and computer are on same Wi-Fi network
2. Try using tunnel mode:
   ```bash
   expo start --tunnel
   ```
3. Check firewall settings

### Issue 5: TypeScript Errors

**Solution:**

```bash
# Check TypeScript version
npm list typescript

# Reinstall TypeScript
npm install typescript@latest --save-dev
```

### Issue 6: Port Already in Use

**Solution:**

```bash
# Kill process on port 8081 (default Metro port)
# Windows:
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:8081 | xargs kill -9
```

---

## Building for Production

### Android Build

1. **Install EAS CLI:**

   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo:**

   ```bash
   eas login
   ```

3. **Configure build:**

   ```bash
   eas build:configure
   ```

4. **Build APK/AAB:**
   ```bash
   eas build --platform android
   ```

---

## Project Structure Overview

```
quiz-master/
├── app/              # Main screens (routing)
├── components/       # Reusable components
├── contexts/         # React Context providers
├── Data/            # Quiz data
├── assets/          # Images and static files
├── android/         # Android native code
└── package.json     # Dependencies
```

---

## Development Tips

### 1. Code Organization

- Keep components in `components/` directory
- Use TypeScript for type safety
- Follow existing code patterns

### 2. Adding New Features

- Create components in appropriate directories
- Update context if global state needed
- Test on Android devices

### 3. Styling

- Use theme colors from `components/Theme/color.ts`
- Use global styles from `components/Theme/Style.ts`
- Maintain consistency

### 4. Data Management

- Quiz data in `Data/data.js`
- High scores in AsyncStorage
- Use Context for global state

---

## Testing Checklist

Before committing code, test:

- [ ] App starts without errors
- [ ] Quiz navigation works
- [ ] Timer functions correctly
- [ ] Answer selection works
- [ ] Results display correctly
- [ ] High score saves and loads
- [ ] High score reset works
- [ ] Animations work smoothly
- [ ] Works on Android device
- [ ] Works on Android emulator

---

## Getting Help

### Resources

1. **Expo Documentation:**

   - https://docs.expo.dev

2. **React Native Documentation:**

   - https://reactnative.dev

3. **TypeScript Documentation:**

   - https://www.typescriptlang.org/docs

4. **Expo Community:**
   - Discord: https://chat.expo.dev
   - Forums: https://forums.expo.dev

### Debugging Commands

```bash
# Check Expo version
expo --version

# Check Node version
node --version

# Check npm version
npm --version

# List installed packages
npm list --depth=0

# Check for outdated packages
npm outdated
```

---

## Next Steps

After setup:

1. ✅ Run the app successfully
2. ✅ Understand the project structure
3. ✅ Make your first code change
4. ✅ Test on a device
5. ✅ Read the documentation (DOCUMENTATION.md)

---

## Additional Notes

### IDE Setup

Recommended editors:

- **VS Code** - With React Native and Expo extensions
- **WebStorm** - Full-featured IDE

### VS Code Extensions (Recommended)

- ESLint
- Prettier
- React Native Tools
- Expo Tools

### Git Configuration

```bash
# Set up git (if not already done)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## Troubleshooting

If you encounter issues not covered here:

1. Check Expo status: https://status.expo.dev
2. Search Expo forums
3. Check GitHub issues
4. Review error messages carefully
5. Try clearing cache and restarting

---

## Support

For project-specific questions:

- Review DOCUMENTATION.md
- Check code comments
- Ask team members

For technical issues:

- Expo Discord community
- Stack Overflow (tag: expo, react-native)

---

**Happy Coding! 🚀**
