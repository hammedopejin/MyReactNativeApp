import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import CustomComponent1 from './components/CustomComponent1';
import CustomComponent2 from './components/CustomComponent2';
import ResultsFlatList from './components/ResultsFlatList';
import useFetchData from './hooks/useFetchData';

export default function App() {
  const { data, loading, error } = useFetchData('https://jsonplaceholder.typicode.com/posts');

  return (
    <SafeAreaView style={styles.container}>
      <CustomComponent1 />
      <CustomComponent2 />
      <ResultsFlatList data={data} loading={loading} error={error} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
});