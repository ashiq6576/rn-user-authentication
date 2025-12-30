# Kloudius App

A React Native mobile app with user authentication, built with a modern and elegant UI design.

---

## 🚀 Quick Start

**Want to get running quickly?** Follow these steps:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **For iOS (Mac only):**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Start the app:**
   ```bash
   # Start Metro bundler (in one terminal)
   npm start

   # Run on Android (in another terminal)
   npm run android

   # OR run on iOS (Mac only, in another terminal)
   npm run ios
   ```

That's it! The app should launch on your simulator or device.

---

## 📖 What This App Does

This is a **mobile authentication app** that allows users to:
- ✅ Sign up with name, email, and password
- ✅ Log in with their credentials
- ✅ View their profile on the home screen
- ✅ Sign out securely

### Key Features

**User Features:**
- Beautiful login and signup screens with gradient designs
- Real-time form validation with helpful error messages
- Password visibility toggle (eye icon)
- Secure session management (stays logged in after closing app)
- Clean, modern home screen with user information

**Technical Features:**
- Built with TypeScript for better code quality
- Custom reusable UI components
- Consistent design system (colors, fonts, spacing)
- Smooth animations and transitions
- Works on both iOS and Android

---

## 📋 Requirements

Before you start, make sure you have:

### All Platforms
- **Node.js** version 20 or higher - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### For Android Development
- **Android Studio** - [Download here](https://developer.android.com/studio)
- **Java JDK** version 17 or higher
- Android SDK (installed through Android Studio)
- Android emulator or physical device

### For iOS Development (Mac Only)
- **Xcode** - [Download from Mac App Store](https://apps.apple.com/app/xcode/id497799835)
- **CocoaPods** - Install with: `sudo gem install cocoapods`

---

## 🛠️ Detailed Setup

### Step 1: Install Required Software

#### For Android:
1. Download and install [Android Studio](https://developer.android.com/studio)
2. Open Android Studio and install the Android SDK (API level 33 or higher)
3. Create an Android Virtual Device (AVD) or connect a physical Android device
4. Set up environment variables (add to your `~/.zshrc` or `~/.bash_profile`):
   ```bash
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator
   export PATH=$PATH:$ANDROID_HOME/platform-tools
   ```

#### For iOS (Mac only):
1. Install Xcode from the Mac App Store
2. Install Xcode Command Line Tools:
   ```bash
   xcode-select --install
   ```
3. Install CocoaPods:
   ```bash
   sudo gem install cocoapods
   ```

### Step 2: Install Project Dependencies

1. Navigate to the project folder:
   ```bash
   cd MobileApp
   ```

2. Install JavaScript dependencies:
   ```bash
   npm install
   ```

3. Install iOS dependencies (Mac only):
   ```bash
   cd ios
   pod install
   cd ..
   ```

---

## 🏃 Running the App

### Running on Android

1. **Start Metro bundler** (JavaScript bundler):
   ```bash
   npm start
   ```
   Keep this terminal window open.

2. **In a new terminal**, run:
   ```bash
   npm run android
   ```

**Before running, make sure:**
- Android emulator is running, OR
- Physical Android device is connected with USB debugging enabled

**Check if device is connected:**
```bash
adb devices
```

### Running on iOS (Mac only)

1. **Start Metro bundler**:
   ```bash
   npm start
   ```
   Keep this terminal window open.

2. **In a new terminal**, run:
   ```bash
   npm run ios
   ```

**Before running, make sure:**
- Xcode is installed
- iOS Simulator is available, OR
- Physical iOS device is connected

---

## 📁 Project Structure

Here's how the project is organized:

```
MobileApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── StandardInput.tsx         # Input fields (email, password, etc.)
│   │   └── GradientButton.tsx        # Buttons with gradient styling
│   ├── context/             # App state management
│   │   └── AuthContext.tsx           # Handles login/logout/signup
│   ├── navigation/          # Screen navigation
│   │   └── AppNavigator.tsx          # Routes between screens
│   ├── screens/             # App screens
│   │   ├── LoginScreen.tsx           # Login page
│   │   ├── SignupScreen.tsx          # Sign up page
│   │   └── HomeScreen.tsx            # Home page (after login)
│   └── theme/               # Design settings
│       ├── colors.ts                 # Color palette
│       ├── typography.ts             # Font sizes and styles
│       └── spacing.ts                # Spacing and sizing
├── android/                 # Android-specific code
├── ios/                     # iOS-specific code
├── App.tsx                  # Main app component
└── package.json             # Project dependencies
```

---

## 🎨 Design System

The app uses a consistent design system:

### Colors
- **Primary**: Purple gradient (`#8b5cf6` to `#7c3aed`)
- **Secondary**: Pink gradient (`#ec4899` to `#db2777`)
- **Neutral**: Gray shades for text and backgrounds
- **Semantic**: Colors for success, error, warning, and info messages

### Typography
- Font sizes range from `xs` (extra small) to `5xl` (extra large)
- Font weights: regular, medium, semibold, bold

### Spacing
- Consistent spacing scale from `xs` (4px) to `3xl` (64px)
- Border radius options for rounded corners

---

## 🔐 How Authentication Works

### Sign Up Process
1. User enters their name, email, and password
2. App validates all fields (checks email format, password length)
3. App checks if email is already registered
4. If valid, saves user information and automatically logs them in

### Login Process
1. User enters email and password
2. App checks if the account exists
3. If account doesn't exist: Shows error "Account not created. Please sign up first."
4. If account exists but password is wrong: Shows password error
5. If correct: User is logged in and redirected to home screen

### Session Management
- User stays logged in even after closing the app
- App automatically navigates based on login status
- Sign out clears the session and returns to login screen

---

## 📝 Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Metro bundler (JavaScript bundler) |
| `npm run android` | Build and run on Android |
| `npm run ios` | Build and run on iOS (Mac only) |
| `npm test` | Run tests |
| `npm run lint` | Check code for errors |

---

## 🔄 Development Tips

### Making Changes
1. Edit any file in the `src/` folder
2. Save the file
3. The app will automatically refresh (Fast Refresh)

### Full Reload
If you need to fully reload the app:
- **Android**: Press `R` twice in the terminal, or press `Ctrl+M` (Windows/Linux) / `Cmd+M` (Mac) in the emulator
- **iOS**: Press `R` in the iOS Simulator

---

## 🐛 Common Problems & Solutions

### Android Issues

**Problem: Emulator not found**
```bash
# List available emulators
emulator -list-avds

# Start an emulator (replace <AVD_NAME> with actual name)
emulator -avd <AVD_NAME> &
```

**Problem: Metro bundler cache issues**
```bash
# Clear cache and restart
npm start -- --reset-cache
```

**Problem: Build errors**
```bash
# Clean Android build
cd android
./gradlew clean
cd ..
```

### iOS Issues (Mac only)

**Problem: Pod installation fails**
```bash
cd ios
pod deintegrate
pod install
cd ..
```

**Problem: Build errors**
```bash
# Clean iOS build
cd ios
rm -rf build
cd ..
```

---

## 📦 Main Dependencies

**Core Libraries:**
- `react` - UI framework
- `react-native` - Mobile app framework
- `@react-navigation/native` - Navigation between screens
- `@react-native-async-storage/async-storage` - Local data storage
- `react-native-linear-gradient` - Gradient backgrounds

**Development Tools:**
- `typescript` - Type-safe JavaScript
- `eslint` - Code quality checker
- `jest` - Testing framework

---

## ⚠️ Important Notes

**This is a demo app:**
- User data is stored locally on the device (AsyncStorage)
- Passwords are stored in plain text (not secure for production)
- No backend server connection

**For production use, you would need:**
- Backend API server
- Password hashing (bcrypt)
- Secure authentication (JWT tokens)
- Database for user storage
- Password reset functionality
- Email verification

---

## 🚀 Future Improvements

Potential features to add:
- Backend API integration
- Secure password hashing
- Password reset functionality
- Email verification
- Social media login (Google, Facebook)
- Biometric authentication (Face ID, Touch ID)
- Offline mode support

---

## 📄 License

This project is private and proprietary.

---

Built with ❤️ using React Native
