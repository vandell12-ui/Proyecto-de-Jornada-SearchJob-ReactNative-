import React from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { useJobsContext } from '../context/JobsContext';

export default function FindJobScreen() {
  const { filteredJobs, filters, setFilters } = useJobsContext();

  const handleChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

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

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Buscar y Filtrar Trabajos</Text>

      <TextInput
        style={styles.input}
        placeholder="Buscar por título o empresa"
        value={filters.search}
        onChangeText={(text) => handleChange('search', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Filtrar por ubicación"
        value={filters.location}
        onChangeText={(text) => handleChange('location', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Salario mínimo"
        keyboardType="numeric"
        value={filters.minSalary}
        onChangeText={(text) => handleChange('minSalary', text)}
      />

      <FlatList
        data={filteredJobs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.empty}>No se encontraron trabajos</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 8,
    marginBottom: 10
  },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 5,
    elevation: 2
  },
  title: { fontWeight: 'bold', fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 20, color: '#888' }
});
