import React, { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { id: Date.now().toString(), text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.todoItem}>
      <Pressable onPress={() => toggleTask(item.id)} style={styles.checkButton}>
        <Text style={{ color: item.done ? "#fff" : "#5A5A5A" }}>{item.done ? "✔" : "○"}</Text>
      </Pressable>

      <Text style={[styles.todoText, item.done && styles.doneText]}>{item.text}</Text>

      <Pressable onPress={() => deleteTask(item.id)} style={styles.deleteButton}>
        <Text style={{ color: "#fff" }}>🗑</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo List 📝</Text>

      <View style={styles.inputContainer}>
        <TextInput
          value={task}
          onChangeText={setTask}
          onSubmitEditing={addTask}
          placeholder="Add new task..."
          placeholderTextColor="#999"
          style={styles.input}
        />
        <Pressable
          onPress={addTask}
          disabled={!task.trim()}
          style={({ pressed }) => [
            styles.addButton,
            { opacity: pressed ? 0.7 : task.trim() ? 1 : 0.4 }
          ]}
        >
          <Text style={styles.addButtonText}>Ekle</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Henüz görev yok 🎉</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2E86AB",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 10,
    color: "#333",
  },
  addButton: {
    backgroundColor: "#2E86AB",
    paddingHorizontal: 18,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  checkButton: {
    marginRight: 10,
    backgroundColor: "#DFF6FF",
    padding: 6,
    borderRadius: 8,
  },
  deleteButton: {
    backgroundColor: "#F24C4C",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  emptyText: {
    textAlign: "center",
    color: "#999",
    fontSize: 16,
    marginTop: 50,
  },
});
