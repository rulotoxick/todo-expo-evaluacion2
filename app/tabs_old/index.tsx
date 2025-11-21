
import React, { useMemo, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// ✅ Tipos TS
type Tarea = {
  id: string;
  titulo: string;
  descripcion: string;
};

export default function HomeScreen() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [titulo, setTitulo] = useState<string>("");
  const [descripcion, setDescripcion] = useState<string>("");

  const [editVisible, setEditVisible] = useState<boolean>(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitulo, setEditTitulo] = useState<string>("");
  const [editDescripcion, setEditDescripcion] = useState<string>("");

  const puedeAgregar = useMemo(() => titulo.trim().length > 0, [titulo]);

  const agregarTarea = () => {
    if (!puedeAgregar) return;
    const nueva: Tarea = {
      id: String(Date.now()),
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
    };
    setTareas((prev) => [nueva, ...prev]);
    setTitulo("");
    setDescripcion("");
  };

  const eliminarTarea = (id: string) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  const abrirEditar = (t: Tarea) => {
    setEditId(t.id);
    setEditTitulo(t.titulo);
    setEditDescripcion(t.descripcion);
    setEditVisible(true);
  };

  const guardarEdicion = () => {
    if (!editTitulo.trim()) {
      Alert.alert("Título requerido", "La tarea debe tener título.");
      return;
    }
    setTareas((prev) =>
      prev.map((t) =>
        t.id === editId
          ? { ...t, titulo: editTitulo.trim(), descripcion: editDescripcion.trim() }
          : t
      )
    );
    cerrarModal();
  };

  const cerrarModal = () => {
    setEditVisible(false);
    setEditId(null);
    setEditTitulo("");
    setEditDescripcion("");
  };

  const renderItem = ({ item }: { item: Tarea }) => (
    <TouchableOpacity onPress={() => abrirEditar(item)} style={styles.item}>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemTitle}>{item.titulo}</Text>
        {item.descripcion ? <Text style={styles.itemDesc}>{item.descripcion}</Text> : null}
      </View>
      <Button title="Eliminar" color="#d9534f" onPress={() => eliminarTarea(item.id)} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.header}>Lista de Tareas</Text>

        <TextInput
          placeholder="Título (obligatorio)"
          value={titulo}
          onChangeText={setTitulo}
          style={styles.input}
          placeholderTextColor="#888"
        />
        <TextInput
          placeholder="Descripción (opcional)"
          value={descripcion}
          onChangeText={setDescripcion}
          style={styles.input}
          placeholderTextColor="#888"
        />
        <Button title="Agregar tarea" onPress={agregarTarea} disabled={!puedeAgregar} />

        <Text style={styles.total}>
          Total: {tareas.length} {tareas.length === 1 ? "tarea" : "tareas"}
        </Text>

        <FlatList
          data={tareas}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.empty}>No hay tareas aún. Agrega la primera ↑</Text>
          }
          contentContainerStyle={{ paddingBottom: 24 }}
        />

        {/* Modal editar */}
        <Modal visible={editVisible} animationType="slide" onRequestClose={cerrarModal}>
          <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
              <Text style={styles.header}>Editar tarea</Text>
              <TextInput
                placeholder="Título"
                value={editTitulo}
                onChangeText={setEditTitulo}
                style={styles.input}
                placeholderTextColor="#888"
              />
              <TextInput
                placeholder="Descripción"
                value={editDescripcion}
                onChangeText={setEditDescripcion}
                style={styles.input}
                placeholderTextColor="#888"
              />
              <View style={styles.row}>
                <View style={styles.rowBtn}>
                  <Button title="Guardar" onPress={guardarEdicion} />
                </View>
                <View style={styles.rowBtn}>
                  <Button title="Cerrar" color="#6c757d" onPress={cerrarModal} />
                </View>
              </View>
            </View>
          </SafeAreaView>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#111" },
  container: { flex: 1, padding: 16, gap: 10 },
  header: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 6 },
  input: {
    backgroundColor: "#222",
    color: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  total: { color: "#bbb", marginVertical: 8 },
  empty: { color: "#888", textAlign: "center", marginTop: 24 },
  item: {
    backgroundColor: "#1d1d1d",
    borderRadius: 10,
    padding: 12,
    marginVertical: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  itemTitle: { color: "#fff", fontSize: 16, fontWeight: "600" },
  itemDesc: { color: "#aaa", marginTop: 2 },
  row: { flexDirection: "row", gap: 10, marginTop: 8 },
  rowBtn: { flex: 1 },
});
