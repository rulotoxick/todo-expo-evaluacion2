import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Todo = {
  id: string;
  title: string;
  description: string;
  imageUri: string;
  location: {
    latitude: number;
    longitude: number;
  } | null;
  completed: boolean;
  userEmail: string;
};

const TODOS_KEY = '@todos';

export default function CreateTodoScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // cargar usuario actual
  useEffect(() => {
    const loadUser = async () => {
      try {
        const userJson = await AsyncStorage.getItem('@currentUser');
        if (!userJson) {
          router.replace('/login');
          return;
        }
        const user = JSON.parse(userJson) as { email: string };
        setUserEmail(user.email);
      } catch (error) {
        console.log('Error cargando usuario', error);
      }
    };
    loadUser();
  }, []);

  // tomar foto
  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'Necesitamos acceso a la cámara.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setImageUri(asset.uri);
    }
  };

  // obtener ubicación
  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso requerido', 'Necesitamos acceso a la ubicación.');
      return null;
    }

    const loc = await Location.getCurrentPositionAsync({});
    return {
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    };
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validación', 'Ingrese un título para la tarea.');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Validación', 'Ingrese una descripción para la tarea.');
      return;
    }
    if (!imageUri) {
      Alert.alert('Validación', 'Debe tomar una foto para la tarea.');
      return;
    }
    if (!userEmail) {
      Alert.alert('Error', 'Usuario no encontrado.');
      return;
    }

    setSaving(true);
    try {
      const location = await getLocation();

      const newTodo: Todo = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
        imageUri,
        location,
        completed: false,
        userEmail,
      };

      const json = await AsyncStorage.getItem(TODOS_KEY);
      const all: Todo[] = json ? JSON.parse(json) : [];
      const updated = [...all, newTodo];

      await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(updated));

      Alert.alert('Éxito', 'Tarea creada correctamente.', [
        { text: 'OK', onPress: () => router.replace('/todo') },
      ]);
    } catch (error) {
      console.log('Error guardando tarea', error);
      Alert.alert('Error', 'No se pudo guardar la tarea.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Crear nueva tarea</Text>

      <TextInput
        style={styles.input}
        placeholder="Título de la tarea"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.multilineInput]}
        placeholder="Descripción de la tarea"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      <Button title="Tomar foto" onPress={handlePickImage} />

      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : null}

      <View style={{ marginTop: 20 }}>
        <Button
          title={saving ? 'Guardando...' : 'Guardar tarea'}
          onPress={handleSave}
          disabled={saving}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, textAlign: 'center', marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  image: {
    width: '100%',
    height: 250,
    borderRadius: 8,
    marginTop: 12,
  },
});
