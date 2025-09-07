# 👶 Baby Growth Tracker App

A React Native app for tracking baby growth (weight, height, head circumference) and visualizing WHO growth charts using percentiles and Z-scores.

---

## 📲 Setup & Run Instructions

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (>= 16)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- Yarn or npm

### 2. Install dependencies

```sh
yarn install
# or
npm install
```

### 3. Start the app

```sh
yarn start
# or
npm start
```

You can run on Android/iOS/Web using Expo:

```sh
yarn android
yarn ios
yarn web
```

---

## 🏗️ Project Architecture

```
├── App.tsx
├── index.ts
├── src/
│   ├── components/
│   │   ├── CustomePicker.tsx
│   │   ├── DatePicker.tsx
│   │   └── MeasurementForm.tsx
│   ├── data/
│   │   ├── whoWeightForAge.json
│   │   └── whoWeightLMS.json
│   ├── hooks/
│   │   └── useMeasurements.ts
│   ├── models/
│   │   ├── BabyProfile.ts
│   │   └── GrowthMeasurement.ts
│   ├── screens/
│   │   ├── ChartScreen.tsx
│   │   ├── HistroryScreen.tsx
│   │   ├── LMSChartScreen.tsx
│   │   └── LMSZScoreChartScreen.tsx
│   ├── storage/
│   │   └── storage.ts
│   └── utils/
│       ├── calculateAge.ts
│       ├── conversion.ts
│       ├── lmsUtils.ts
│       └── percentiles.ts
```

### Main Modules

- **App.tsx**: Entry point, sets up navigation and tabs.
- **Screens**: UI for profile, measurement entry, history, and charts.
- **Components**: Reusable UI elements (date picker, picker, form).
- **Hooks**: Custom React hooks for state and logic ([`useMeasurements`](src/hooks/useMeasurements.ts)).
- **Models**: TypeScript interfaces for data ([`BabyProfile`](src/models/BabyProfile.ts), [`GrowthMeasurement`](src/models/GrowthMeasurement.ts)).
- **Storage**: AsyncStorage-based persistence ([`storage.ts`](src/storage/storage.ts)).
- **Utils**: Calculation helpers (age, conversion, percentiles, LMS/z-score).

---

## ⚛️ State Management

- **React Hooks**: State is managed using `useState`, `useEffect`, and custom hooks.
- **Persistence**: Measurements and profile are stored in AsyncStorage via [`storage.ts`](src/storage/storage.ts).
- **Data Flow**:
  - Profile and measurements are loaded at startup.
  - [`useMeasurements`](src/hooks/useMeasurements.ts) provides CRUD operations and sorted lists.
  - Screens use hooks to display, add, edit, and delete data.
  - Chart screens visualize data using [`react-native-chart-kit`](https://github.com/indiespirit/react-native-chart-kit).

---

## 📈 Features

- Add/Edit/Delete baby measurements (weight, height, head circumference).
- Track measurements in metric or imperial units.
- View history of measurements.
- Visualize growth on WHO percentile and LMS Z-score charts.
- Profile management (name, birth date, gender).
- Data is persisted locally.

---

## 🚀 Future Improvements

- Add authentication and cloud sync.
- Support for multiple baby profiles.
- Export/import data (CSV, PDF).
- More chart types (height-for-age, head circumference-for-age).
- Add reminders/notifications for measurement dates.
- Improve accessibility and UI/UX.
- Add unit tests and CI/CD pipeline.

---

## 🛠️ Tech Stack

- React Native (Expo)
- TypeScript
- AsyncStorage
- React Navigation
- react-native-chart-kit
- dayjs

---

## 📚 References

- [WHO Child Growth Standards](https://www.who.int/tools/child-growth-standards)
- [react-native-chart-kit](https://github.com/indiespirit/react-native-chart-kit)
- [Expo Documentation](https://docs.expo.dev/)

---

## Test Data

| Date       | Weight (kg) | Height (cm) | Head (cm) |
| ---------- | ----------- | ----------- | --------- |
| 2025-01-01 | 3.4         | 50          | 34        |
| 2025-02-01 | 4.5         | 54          | 36        |
| 2025-03-01 | 5.4         | 58          | 38        |
| 2025-04-01 | 6.2         | 61          | 40        |
| 2025-05-01 | 6.8         | 64          | 41.5      |
| 2025-06-01 | 7.4         | 66.5        | 43        |
| 2025-07-01 | 7.9         | 69          | 44        |
| 2025-08-01 | 8.3         | 71          | 44.8      |
| 2025-09-01 | 8.7         | 73          | 45.5      |
| 2025-10-01 | 9.0         | 74.5        | 46        |
| 2025-11-01 | 9.3         | 76          | 46.5      |
| 2025-12-01 | 9.6         | 77.5        | 47        |
