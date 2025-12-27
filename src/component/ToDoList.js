import React, { useState } from "react";
import { SwipeListView } from "react-native-swipe-list-view";
import { View, Text, TouchableOpacity, Modal, StyleSheet } from "react-native";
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
    <View style={styles.container}>
      <SwipeListView
        data={tasks}
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <View>
              <CheckBox
                value={item.isDone}
                onValueChange={() => setDone(item.id)}
                tintColors={{ true: "crimson", false: "crimson" }}
              />
            </View>
            <View style={styles.taskTextContainer}>
              <Text
                style={[styles.taskText, {
                  textDecorationLine: item.textDecoration,
                }]}
              >
                {item.value}
              </Text>
            </View>
          </View>
        )}
        renderHiddenItem={({ item }) => (
          <View style={styles.hiddenItemContainer}>
            <TouchableOpacity onPress={() => openRmTaskModal(item.id)}>
              <View style={styles.deleteButton}>
                <Text style={styles.deleteButtonText}>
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
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={{ margin: 10 }}>
              <Text style={styles.modalTitle}>
                Hapus Tugas
              </Text>
            </View>

            <View style={styles.modalMessageContainer}>
              <Text style={{ fontSize: 16 }}>
                Apakah anda yakin ingin menghapus tugas ini ?
              </Text>
            </View>

            <View style={styles.modalButtonsContainer}>
              <TouchableOpacity onPress={closeRmTaskModal}>
                <Text style={styles.modalButtonText}>
                  Batal
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={onDeleteTask}>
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
    padding: 5,
  },
  taskCard: {
    flex: 1,
    flexDirection: "row",
    margin: 5,
    padding: 10,
    borderRadius: 5,
    elevation: 5,
    backgroundColor: "white",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskTextContainer: {
    flex: 1,
    padding: 10,
  },
  hiddenItemContainer: {
    flex: 1,
    padding: 5,
    justifyContent: "center",
    alignItems: "flex-end",
  },
  deleteButton: {
    flex: 1,
    width: 75,
    margin: 5,
    padding: 10,
    backgroundColor: "#c22727ff",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButtonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "400",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: 300,
    height: 200,
    padding: 15,
    elevation: 5,
    borderRadius: 10,
    backgroundColor: "white",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#7c7878ff",
  },
  modalMessageContainer: {
    margin: 10,
    padding: 5,
  },
  modalButtonsContainer: {
    width: 100,
    margin: 10,
    padding: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "flex-end",
  },
  modalButtonText: {
    fontWeight: "500",
    color: "#7c7878ff",
  },
  taskText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#8a8686ff",
  },
});

export default ToDoList;
