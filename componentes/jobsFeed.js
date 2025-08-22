import React from 'react';
import { FlatList, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useJobsContext } from '../context/JobsContext';

export default function JobsFeed() {
  const { jobs, loading } = useJobsContext();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.titulo}</Text>
      <Text style={styles.company}>{item.empresa}</Text>
      <Text style = {styles.location}>{item.ubicacion}</Text>
      {item.ubicacion ? <Text style={styles.descripcion}>{item.descripcion}</Text> : null}
      {item.salario ? <Text style={styles.salary}>{"C$" + item.salario}</Text> : null}
      {item.fecha ? <Text style={styles.date}>{item.fecha}</Text> : null}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <FlatList
      data={jobs}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      contentContainerStyle={{ padding: 10 }}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  company: {
    color: '#333',
    marginTop: 4,
  },
  location: {
    color: '#555',
    marginTop: 4,
  },
  salary: {
    marginTop: 6,
    fontWeight: '600',
  },
  date: {
    color: '#888',
    fontSize: 12,
    marginTop: 6,
  },
});

