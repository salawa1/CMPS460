# Module 12 Assignment - Notifications

**Sam Alawadhi** 

## App Description

A React Native app that allows users to enter a custom message and schedule a notification for 5 or 30 seconds later.

## Installation and Run Instructions

Install these dependencies:

```bash
npx expo install expo-notifications
```
To run the application:

1. Install Node.js and start an Android emulator in Android Studio.
2. Open the project folder in VS Code and run:

   ```bash
   npm install
   npx expo start
   ```
3. Press `a` to open the project on Android.

## Smart Reminder Test Log

| Test | Steps | Results |
|---|---|---|
| 5-second reminder | Enter text and select 5 seconds. | A notification with that message appears after approximately 5 seconds. |
| 30-second reminder | Enter text and select 30 seconds. | A notification with that message appears after approximately 30 seconds. |
| Empty message | Leave the textbox empty and select neither button. | The app asks for a message and does not schedule a reminder. |
| Permission denied | Turn off Expo Go notifications in Android Settings or deny notifications if prompted. Enter a message and select a button. | The app shows a permission-denied message. |
| Background notification | Schedule a reminder and press Android's Home button. | The notification appears while the app is in the background. |

## Screenshots

**Notification in App**

<img src="screenshots/appscreen.png" width="250">

**Notification Outside of App**

<img src="screenshots/homescreen.jpeg" width="250">

**Notification Permissions**

<img src="screenshots/permissions.png" width="250">

**Error Message**

<img src="screenshots/error.png" width="250">

<img src="screenshots/denial.png" width="250">