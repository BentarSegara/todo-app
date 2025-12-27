import React, { useState } from "react";
import {
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import TodoList from "../component/ToDoList";

const Home = () => {
  const [addTaskModal, setAddTaskModal] = useState(false);
  const [task, setNewTask] = useState("");

  const [tasks, setTasks] = useState([
    { id: 1, value: "Tugas 1", isDone: false, textDecoration: "none" },
    { id: 2, value: "Tugas 2", isDone: false, textDecoration: "none" },
    { id: 3, value: "Tugas 3", isDone: false, textDecoration: "none" },
    { id: 4, value: "Tugas 4", isDone: false, textDecoration: "none" },
    { id: 5, value: "Tugas 5", isDone: false, textDecoration: "none" },
  ]);

  const removeTask = (id) => {
    const newTasks = tasks.filter((task) => task.id != id);
    setTasks(newTasks);
  };

  const addTask = (text) => {
    const id = tasks[tasks.length - 1].id + 1;
    setTasks([
      ...tasks,
      { id: id, value: text, isDone: false, textDecoration: "none" },
    ]);
    setAddTaskModal(false);
  };

  const openAddTaskModal = () => {
    setNewTask("");
    setAddTaskModal(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>
          My - TO DO
        </Text>
      </View>

      <TodoList tasks={tasks} setTasks={setTasks} removeTask={removeTask} />

      <TouchableOpacity onPress={openAddTaskModal}>
        <View style={styles.fab}>
          <Text style={styles.fabText}>
            +
          </Text>
        </View>
      </TouchableOpacity>

      <Modal visible={addTaskModal} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={{ margin: 10 }}>
              <Text style={styles.modalTitle}>
                Tambah Tugas Baru
              </Text>
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                value={task}
                onChangeText={(newTask) => setNewTask(newTask)}
                placeholder="masukkan tugas baru..."
                placeholderTextColor={"#a7a4a4ff"}
                style={{ color: "black" }}
              />
            </View>

            <View style={styles.modalButtonsContainer}>
              <TouchableOpacity onPress={() => setAddTaskModal(false)}>
                <Text style={styles.modalButtonText}>
                  Batal
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => addTask(task)}>
                <Text style={styles.modalButtonText}>
                  Oke
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    backgroundColor: "crimson",
    height: 70,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  fab: {
    width: 65,
    height: 65,
    backgroundColor: "crimson",
    borderRadius: 50,
    position: "absolute",
    bottom: 75,
    right: 30,
  },
  fabText: {
    fontSize: 45,
    color: "white",
    fontWeight: "500",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: 300,
    height: 200,
    padding: 10,
    elevation: 5,
    borderRadius: 10,
    backgroundColor: "white",
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#7c7878ff",
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: "#7c7878ff",
    margin: 10,
    padding: 5,
    borderRadius: 5,
  },
  modalButtonsContainer: {
    width: 100,
    margin: 10,
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "flex-end",
  },
  modalButtonText: {
    fontWeight: "500",
    color: "#7c7878ff",
  },
});

export default Home;
