import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const json = await AsyncStorage.getItem('@currentUser');
        if (json) {
          router.replace('/todo');
        } else {
          router.replace('/login');
        }
      } catch (error) {
        console.log('Error leyendo usuario', error);
        router.replace('/login');
      } finally {
        setChecking(false);
      }
    };

    checkUser();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" />
      <Text style={styles.text}>Cargando...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { marginTop: 10, fontSize: 16 },
});
