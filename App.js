import * as Location from 'expo-location';
import { useState } from 'react';
import { Button, ScrollView, Text } from 'react-native';

export default function App() {
  const [lines, setLines] = useState([]);
  const log = (line) => setLines((prev) => [...prev, line]);

  // Stands in for any other code on the page that watches location, such as a map library.
  const watchInBrowser = () => {
    navigator.geolocation.watchPosition(() => log('browser: position received'));
    log('browser watch added');
  };
  const watchPosition = async () => {
    await Location.watchPositionAsync({}, () => log('expo: position received'));
    log('expo watch added');
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 40, gap: 12 }}>
      <Button title="Watch with browser API" onPress={watchInBrowser} />
      <Button title="Watch with expo-location" onPress={watchPosition} />
      {lines.map((line, i) => (
        <Text key={i}>{line}</Text>
      ))}
    </ScrollView>
  );
}
