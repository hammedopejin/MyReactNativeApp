import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

export default function CustomComponent1() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Example side effect
    // console.log(`Count is now ${count}`);
  }, [count]);

  return (
    <View style={{ marginBottom: 16 }}>
      <Text>CustomComponent1 Count: {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
    </View>
  );
}