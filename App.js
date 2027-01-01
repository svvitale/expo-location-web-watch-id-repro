import * as Location from 'expo-location';
import { useState } from 'react';
import { Button, ScrollView, Text } from 'react-native';

export default function App() {
  const [lines, setLines] = useState([]);
  const log = (line) => setLines((prev) => [...prev, line]);

  const watchWithExpo = async () => {
    await Location.watchPositionAsync({}, () => log('expo: position received'));
    log('expo watch added');
  };
  const watchWithBrowserThenExpo = async () => {
    // Stands in for any other code on the page that watches location, such as a map library.
    navigator.geolocation.watchPosition(() => log('browser: position received'));
    log('browser watch added');
    await watchWithExpo();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 40, gap: 12 }}>
      <Button title="Watch with expo-location" onPress={watchWithExpo} />
      <Button title="Watch with browser API, then expo-location" onPress={watchWithBrowserThenExpo} />
      {lines.map((line, i) => (
        <Text key={i}>{line}</Text>
      ))}
    </ScrollView>
  );
}
