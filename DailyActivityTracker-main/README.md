# Daily Activity Tracker

## About the Project

Daily Activity Tracker is a React Native mobile application that helps users manage their daily and weekly activities, track task completion, and monitor their productivity through a simple dashboard.

The application allows users to add custom activities, set schedules, mark activities as completed, and track their overall progress.

It uses AsyncStorage to store activity data locally, allowing users to access their saved activities even after closing and reopening the application.

## Features

- **Add Activities:** Create custom activities with a name and description.
- **Set Frequency:** Choose between Daily and Weekly activities.
- **Date Management:** Set start and end dates for activities.
- **Activity Tracking:** Mark activities as Completed or Pending using checkboxes.
- **Progress Tracking:** Calculate completion percentage automatically.
- **Progress Dashboard:** View total, completed, and pending activities.
- **Local Data Storage:** Save activities and completion status using AsyncStorage.
- **Persistent Data:** Access saved data after reopening the application.

## Technologies Used

- React Native
- Expo
- JavaScript
- React Hooks (useState, useEffect)
- React Navigation
- AsyncStorage
- DateTimePicker

## Application Screens

1. **Home Screen:** Displays activities and overall progress.
2. **Add Activity Screen:** Allows users to create activities and set schedules.
3. **Monthly Report Screen:** Planned feature for viewing monthly activity reports.

## Project Structure

```text
DailyActivityTracker/
│
├── App.js
├── app.json
├── package.json
│
└── src/
    ├── screens/
    │   ├── HomeScreen.js
    │   ├── AddActivityScreen.js
    │   └── MonthlyReportScreen.js
    │
    ├── components/
    │   ├── ActivityCard.js
    │   ├── CustomCheckbox.js
    │   └── ProgressBar.js
    │
    └── utils/
        ├── storage.js
        └── progress.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Devanshtrip112221/DailyActivityTracker.git
```

### 2. Navigate to the Project Folder

```bash
cd DailyActivityTracker
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Expo Development Server

```bash
npx expo start
```

Scan the QR code using Expo Go or run the application on an emulator.

## Future Enhancements

- Edit and delete activities.
- Daily and weekly streak tracking.
- Monthly reports and graphical charts.
- Activity reminder notifications.
- Firebase or SQLite database integration.
- Improved user interface and user experience.

## Project Objective

The main objective of this project is to develop a simple and user-friendly activity management application that helps users organize their routines, track their progress, and improve their daily productivity.

## Developer

**Devansh Tripathi**

BCA Student | React Native Developer | Python and Django Learner

GitHub: [Devanshtrip112221](https://github.com/Devanshtrip112221)




<img width="620" height="900" alt="image" src="https://github.com/user-attachments/assets/9fd95557-bbb6-4cb8-a441-a0dcc6987abe" />
<img width="620" height="900" alt="image" src="https://github.com/user-attachments/assets/623f27c4-3854-477e-877c-c8de4edb5bb0" /><img width="720" height="1544" alt="image" src="https://github.com/user-attachments/assets/96b56c28-88a6-4055-8190-7cedc26f0c6a" />
<img width="620" height="900" alt="image" src="https://github.com/user-attachments/assets/ab4a3f82-886e-4155-a6f7-9968153b5802" />

