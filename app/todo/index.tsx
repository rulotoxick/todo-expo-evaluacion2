import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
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

export default function TodoListScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Cargar tareas SIEMPRE que la pantalla gana foco (cuando vuelves de crear)
  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          const userJson = await AsyncStorage.getItem('@currentUser');
          if (!userJson) {
            router.replace('/login');
            return;
          }

          const user = JSON.parse(userJson) as { email: string };
          setUserEmail(user.email);

          const todosJson = await AsyncStorage.getItem(TODOS_KEY);
          const allTodos: Todo[] = todosJson ? JSON.parse(todosJson) : [];

          const userTodos = allTodos.filter(
            (t) => t.userEmail === user.email
          );

          setTodos(userTodos);
        } catch (error) {
          console.log('Error cargando tareas', error);
        }
      };

      loadData();
    }, [])
  );

  const toggleCompleted = async (id: string) => {
    try {
      const todosJson = await AsyncStorage.getItem(TODOS_KEY);
      const allTodos: Todo[] = todosJson ? JSON.parse(todosJson) : [];

      const updatedAll = allTodos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );

      await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(updatedAll));

      if (userEmail) {
        setTodos(updatedAll.filter((t) => t.userEmail === userEmail));
      }
    } catch (error) {
      console.log('Error actualizando tarea', error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      const todosJson = await AsyncStorage.getItem(TODOS_KEY);
      const allTodos: Todo[] = todosJson ? JSON.parse(todosJson) : [];

      const updatedAll = allTodos.filter((t) => t.id !== id);

      await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(updatedAll));

      if (userEmail) {
        setTodos(updatedAll.filter((t) => t.userEmail === userEmail));
      }
    } catch (error) {
      console.log('Error eliminando tarea', error);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('@currentUser');
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis tareas</Text>

      <Text style={styles.counter}>
        Tienes {todos.length} tarea{todos.length === 1 ? '' : 's'}
      </Text>

      <Button
        title="Crear nueva tarea"
        onPress={() => router.push('/todo/create')}
      />

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 16 }}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            No tienes tareas aún.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.imageUri ? (
              <Image source={{ uri: item.imageUri }} style={styles.image} />
            ) : null}

            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>
                {item.completed ? '✅ ' : ''}{item.title}
              </Text>

              <Text style={styles.cardDescription}>
                {item.description}
              </Text>

              {item.location && (
                <Text style={styles.cardText}>
                  Ubicación: {item.location.latitude.toFixed(4)}, {item.location.longitude.toFixed(4)}
                </Text>
              )}

              <View style={styles.cardButtons}>
                <Button
                  title={item.completed ? 'Pendiente' : 'Completada'}
                  onPress={() => toggleCompleted(item.id)}
                />
                <Button
                  title="Eliminar"
                  color="red"
                  onPress={() => deleteTodo(item.id)}
                />
              </View>
            </View>
          </View>
        )}
      />

      <View style={{ marginTop: 20, alignItems: 'center' }}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, textAlign: 'center', marginBottom: 4 },
  counter: { textAlign: 'center', marginBottom: 12, color: '#555' },
  card: {
    flexDirection: 'row',
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
    gap: 10,
  },
  image: { width: 80, height: 80, borderRadius: 8 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDescription: { fontSize: 13, marginBottom: 4 },
  cardText: { fontSize: 12 },
  cardButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 8,
  },
  logoutButton: {
    backgroundColor: '#FF4D4D',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
    marginTop: 10,
  },
  logoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
