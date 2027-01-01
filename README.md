# expo-location web: watchPositionAsync stops when watch IDs differ

Blank `create-expo-app` (SDK 59) plus `expo-location`. All the code is in `App.js`.

1. Run `npm install && npx expo start --web` and open the app in Chrome.
2. Tap "Watch position" and allow location. It logs `position received`.
3. Reload. Tap "Watch heading", then "Watch position".

Expected: `position received` is logged again. Actual: the callback never runs.
