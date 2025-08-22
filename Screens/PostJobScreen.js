import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, ScrollView, Text } from 'react-native';
import { insertJob } from '../Database/database';
import { useJobsContext } from '../context/JobsContext';
import { useAuth } from '../context/AuthContext';  

const PostJobScreen = ({ navigation }) => {
  const { isLoggedIn } = useAuth();                
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [salary, setSalary] = useState('');
  const [date, setDate] = useState('');

  const { reload } = useJobsContext();

  // Si NO está logueado → mostramos un mensaje + botón de Login
  if (!isLoggedIn) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Debes iniciar sesión para publicar un trabajo.</Text>
        <Button title="Iniciar sesión" onPress={() => navigation.navigate('Login')} />
      </View>
    );
  }

  const clearForm = () => {
    setTitle('');
    setCompany('');
    setLocation('');
    setDescripcion('');
    setSalary('');
    setDate('');
  };

  const isValidDate = (dateString) => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateString)) return false;

    const [year, month, day] = dateString.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);

    if (
      dateObj.getFullYear() !== year ||
      dateObj.getMonth() + 1 !== month ||
      dateObj.getDate() !== day
    ) {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dateObj >= today;
  };

  const handleDateChange = (text) => {
    let clean = text.replace(/\D/g, '');
    if (clean.length > 4) {
      clean = clean.slice(0, 4) + '-' + clean.slice(4);
    }
    if (clean.length > 7) {
      clean = clean.slice(0, 7) + '-' + clean.slice(7);
    }
    if (clean.length > 10) clean = clean.slice(0, 10);

    setDate(clean);
  };

  const handlePost = async () => {
    if (!title || !company || !location || !descripcion || !salary || !date) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    const textRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
    if (!textRegex.test(title.trim())) {
      Alert.alert('Error', 'El título solo puede contener letras y espacios.');
      return;
    }
    if (!textRegex.test(company.trim())) {
      Alert.alert('Error', 'La empresa solo puede contener letras y espacios.');
      return;
    }
    if (!textRegex.test(location.trim())) {
      Alert.alert('Error', 'La ubicación solo puede contener letras y espacios.');
      return;
    }
    if (descripcion.trim().length < 10) {
      Alert.alert('Error', 'La descripción debe tener al menos 10 caracteres.');
      return;
    }

    const salarioNum = parseFloat(salary);
    if (isNaN(salarioNum) || salarioNum <= 0) {
      Alert.alert('Error', 'El salario debe ser un número mayor que 0.');
      return;
    }

    if (!isValidDate(date)) {
      Alert.alert('Error', 'La fecha no es válida o es pasada. Usa el formato YYYY-MM-DD.');
      return;
    }

    try {
      const success = await insertJob(title, company, location, descripcion, salary, date);
      if (success) {
        try { await reload(); } catch (e) { console.warn('reload error:', e); }
        Alert.alert('Publicado', 'Tu trabajo fue publicado correctamente.', [
          {
            text: 'OK',
            onPress: () => {
              clearForm();
              navigation.goBack();
            },
          },
        ]);
      } else {
        Alert.alert('Error', 'Ocurrió un problema al publicar el trabajo.');
      }
    } catch (error) {
      console.error('Error publicando trabajo:', error);
      Alert.alert('Error', 'Ocurrió un error inesperado.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TextInput style={styles.input} placeholder="Título" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Empresa" value={company} onChangeText={setCompany} />
      <TextInput style={styles.input} placeholder="Ubicación" value={location} onChangeText={setLocation} />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Descripción"
        multiline
        value={descripcion}
        onChangeText={setDescripcion}
      />
      <TextInput
        style={styles.input}
        placeholder="Monto (Valor en Cordoba)"
        value={salary}
        onChangeText={setSalary}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Fecha (YYYY-MM-DD)"
        value={date}
        onChangeText={handleDateChange}
        keyboardType="numeric"
        maxLength={10}
      />
      <Button title="Publicar" onPress={handlePost} />
    </ScrollView>
  );
};

export default PostJobScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
});


