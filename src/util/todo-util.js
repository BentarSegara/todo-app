import React from "react";
import { createMMKV } from "react-native-mmkv";

const storage = createMMKV();

export const storeTasks = (newTasks) => {
  storage.set("tasks", JSON.stringify(newTasks));
};

export const getTaskList = () => {
  const tasks = storage.getString("tasks");
  if (tasks) {
    return JSON.parse(tasks);
  }
  return tasks;
};
