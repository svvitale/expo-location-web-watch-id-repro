import * as Location from 'expo-location';
import { useState } from 'react';
import { Button, ScrollView, Text } from 'react-native';

export default function App() {
  const [lines, setLines] = useState([]);
  const log = (line) => setLines((prev) => [...prev, line]);

  const watchHeading = async () => {
    await Location.watchHeadingAsync(() => {});
    log('heading watch added');
  };
  const watchPosition = async () => {
    await Location.watchPositionAsync({}, () => log('position received'));
    log('position watch added');
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 40, gap: 12 }}>
      <Button title="Watch heading" onPress={watchHeading} />
      <Button title="Watch position" onPress={watchPosition} />
      {lines.map((line, i) => (
        <Text key={i}>{line}</Text>
      ))}
    </ScrollView>
  );
}
