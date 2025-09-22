import React, { useState, useEffect } from 'react';
import { View, TextInput, Text } from 'react-native';

export default function CustomComponent2() {
  const [input, setInput] = useState('');

  useEffect(() => {
    // Example side effect
    // console.log(`Input changed: ${input}`);
  }, [input]);

  return (
    <View style={{ marginBottom: 16 }}>
      <Text>CustomComponent2 Input:</Text>
      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="Type something..."
        style={{ borderWidth: 1, padding: 8, borderRadius: 4 }}
      />
      <Text>You typed: {input}</Text>
    </View>
  );
}