import React, { useState } from "react";
import {
  Button,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import TodoList from "../layouts//ToDoList";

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
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
      }}
    >
      <View
        style={{
          backgroundColor: "crimson",
          height: 70,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "bold", color: "white" }}>
          My - TO DO
        </Text>
      </View>

      <TodoList tasks={tasks} setTasks={setTasks} removeTask={removeTask} />

      <TouchableOpacity onPress={openAddTaskModal}>
        <View
          style={{
            width: 65,
            height: 65,
            backgroundColor: "crimson",
            borderRadius: 50,
            position: "absolute",
            bottom: 75,
            right: 30,
          }}
        >
          <Text
            style={{
              fontSize: 45,
              color: "white",
              fontWeight: "500",
              textAlign: "center",
            }}
          >
            +
          </Text>
        </View>
      </TouchableOpacity>

      <Modal visible={addTaskModal} animationType="fade" transparent={true}>
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <View
            style={{
              width: 300,
              height: 200,
              padding: 10,
              elevation: 5,
              borderRadius: 10,
              backgroundColor: "white",
            }}
          >
            <View style={{ margin: 10 }}>
              <Text
                style={{ fontSize: 16, fontWeight: "500", color: "#7c7878ff" }}
              >
                Tambah Tugas Baru
              </Text>
            </View>

            <View
              style={{
                borderWidth: 1,
                borderColor: "#7c7878ff",
                margin: 10,
                padding: 5,
                borderRadius: 5,
              }}
            >
              <TextInput
                value={task}
                onChangeText={(newTask) => setNewTask(newTask)}
                placeholder="masukkan tugas baru..."
                placeholderTextColor={"#a7a4a4ff"}
                style={{ color: "black" }}
              />
            </View>

            <View
              style={{
                width: 100,
                margin: 10,
                padding: 10,
                flexDirection: "row",
                justifyContent: "space-between",
                alignSelf: "flex-end",
              }}
            >
              <TouchableOpacity onPress={() => setAddTaskModal(false)}>
                <Text style={{ fontWeight: "500", color: "#7c7878ff" }}>
                  Batal
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => addTask(task)}>
                <Text style={{ fontWeight: "500", color: "#7c7878ff" }}>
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

export default Home;
