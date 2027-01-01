# expo-location web: watchPositionAsync stops when watch IDs differ

Blank `create-expo-app` (SDK 59) plus `expo-location`. All the code is in `App.js`.

1. Run `npm install && npx expo start --web` and open the app in Chrome.
2. Tap "Watch with expo-location" and allow location. It logs `expo: position received`.
3. Reload. Tap "Watch with browser API", then "Watch with expo-location".

Expected: both `browser: position received` and `expo: position received` are logged.
Actual: only `browser: position received` is logged. Expo's callback never runs.

The browser watch stands in for any other code on the page that watches location, such as a map library.
