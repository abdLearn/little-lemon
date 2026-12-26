# Little Lemon

Food ordering app for the Little Lemon restaurant, built with React Native and Expo. Capstone project of the Meta React Native Specialization.

## Requirements

- Node.js 22.13 or later (LTS version recommended)
- One of these to open the app:
  - An Android emulator (Android Studio) or an iOS simulator (macOS only)
  - A phone with an Expo Go version that supports SDK 58
- Internet connection the first time the menu is loaded

## Installation

```bash
git clone https://github.com/abdLearn/little-lemon.git
cd little-lemon
npm install
npx expo start
```

Then press `a` to open the Android emulator, press `i` to open the iOS simulator, or scan the QR code with your phone.

If Expo Go says the project is incompatible, update Expo Go to a version that supports SDK 58.

The app has been tested on an Android emulator.

## Features

- **Onboarding:** asks for the first name and email. The Next button is enabled only when both are valid.
- **Home:** header, hero banner with search bar, menu categories and food menu list.
- **Search and filters:** the menu can be filtered by dish name and by one or more categories at the same time.
- **Profile:** shows the onboarding data and lets the user edit personal information, avatar and email notifications.
- **Persistence:** the profile is kept after restarting the app. Log out deletes it and returns to Onboarding.
- **Offline menu:** the menu is downloaded once and stored in SQLite.

## How to test

1. Open the app and complete the Onboarding screen.
2. On Home, search for a dish and select some categories.
3. Tap the avatar to open Profile, edit the data and tap **Save changes**.
4. Close and reopen the app. The changes are still there.
5. Tap **Log out**. The data is deleted and Onboarding is shown again.

## Wireframe

![Home screen wireframe](wireframe.jpg)

## Project structure

| Folder | Content |
| --- | --- |
| `screens` | Onboarding, Home, Profile and Splash screens |
| `components` | Header, avatar, hero banner, category list and menu item |
| `utils` | Storage, database, menu download, validation and typography |
| `assets` | Logo and images |

## Built with

- Expo SDK 58 and React Native
- React Navigation
- AsyncStorage
- Expo SQLite
