import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack>
      {/* Pantalla que decide si va a login o a todo */}
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />

      {/* Login */}
      <Stack.Screen
        name="login"
        options={{ title: 'Login' }}
      />

      {/* Lista de tareas */}
      <Stack.Screen
        name="todo/index"
        options={{ title: 'Mis tareas' }}
      />

      {/* Crear tarea */}
      <Stack.Screen
        name="todo/create"
        options={{ title: 'Nueva tarea' }}
      />
    </Stack>
  );
}
