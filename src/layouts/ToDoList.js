import React, { useState } from "react";
import { SwipeListView } from "react-native-swipe-list-view";
import { View, Text, TouchableOpacity, Modal } from "react-native";
import CheckBox from "@react-native-community/checkbox";

const ToDoList = ({ tasks, setTasks, removeTask }) => {
  const [rmTaskModal, setRmTaskModal] = useState({ isOpen: false, idTask: 1 });
  const setDone = (id) => {
    const newTasks = tasks.map((task) => {
      if (task.id === id)
        return {
          ...task,
          ["isDone"]: !task.isDone,
          ["textDecoration"]: task.isDone ? "none" : "line-through",
        };
      else return task;
    });

    setTasks(newTasks);
  };

  const onDeleteTask = () => {
    removeTask(rmTaskModal.idTask);
    closeRmTaskModal();
  };

  const openRmTaskModal = (id) => {
    setRmTaskModal({ isOpen: true, idTask: id });
  };

  const closeRmTaskModal = () => {
    setRmTaskModal({ isOpen: false, idTask: 1 });
  };

  return (
    <View style={{ flex: 1, padding: 5 }}>
      <SwipeListView
        data={tasks}
        renderItem={({ item }) => (
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              margin: 5,
              padding: 10,
              borderRadius: 5,
              elevation: 5,
              backgroundColor: "white",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View>
              <CheckBox
                value={item.isDone}
                onValueChange={() => setDone(item.id)}
                tintColors={{ true: "crimson", false: "crimson" }}
              />
            </View>
            <View style={{ flex: 1, padding: 10 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: "500",
                  color: "#8a8686ff",
                  textDecorationLine: item.textDecoration,
                }}
              >
                {item.value}
              </Text>
            </View>
          </View>
        )}
        renderHiddenItem={({ item }) => (
          <View
            style={{
              flex: 1,
              padding: 5,
              justifyContent: "center",
              alignItems: "flex-end",
            }}
          >
            <TouchableOpacity onPress={() => openRmTaskModal(item.id)}>
              <View
                style={{
                  flex: 1,
                  width: 75,
                  margin: 5,
                  padding: 10,
                  backgroundColor: "#c22727ff",
                  borderRadius: 5,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ fontSize: 16, color: "white", fontWeight: "400" }}
                >
                  Hapus
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
        rightOpenValue={-80}
        keyExtractor={(item) => item.id}
      />

      <Modal
        visible={rmTaskModal.isOpen}
        animationType="fade"
        transparent={true}
      >
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <View
            style={{
              width: 300,
              height: 200,
              padding: 15,
              elevation: 5,
              borderRadius: 10,
              backgroundColor: "white",
            }}
          >
            <View style={{ margin: 10 }}>
              <Text
                style={{ fontSize: 18, fontWeight: "500", color: "#7c7878ff" }}
              >
                Hapus Tugas
              </Text>
            </View>

            <View style={{ margin: 10, padding: 5 }}>
              <Text style={{ fontSize: 16 }}>
                Apakah anda yakin ingin menghapus tugas ini ?
              </Text>
            </View>

            <View
              style={{
                width: 100,
                margin: 10,
                padding: 5,
                flexDirection: "row",
                justifyContent: "space-between",
                alignSelf: "flex-end",
              }}
            >
              <TouchableOpacity onPress={closeRmTaskModal}>
                <Text style={{ fontWeight: "500", color: "#7c7878ff" }}>
                  Batal
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={onDeleteTask}>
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

export default ToDoList;
