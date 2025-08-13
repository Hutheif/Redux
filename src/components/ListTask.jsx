import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/tasksSlice";
import Task from "./Task";

export default function ListTask() {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.tasks);

  const filteredList = list.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "not") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button onClick={() => dispatch(setFilter("not"))}>Not Done</button>
      </div>
      {filteredList.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}
