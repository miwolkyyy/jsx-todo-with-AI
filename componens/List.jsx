"use client";
import { CiTrash } from "react-icons/ci";
import { Contrail_One } from "next/font/google";
import { useTask } from "@/contexs/TaskContext";

const contaril = Contrail_One({
  subsets: ["latin"],
  weight: ["400"],
});

function List() {
  const { tasks, deleteTask, toggleTask } = useTask();

  const waitingTasks = tasks.filter((task) => !task.isCompleted).length;
  const finishedTasks = tasks.filter((task) => task.isCompleted).length;
  const totalTasks = tasks.length;

  return (
    <div className={`w-full h-[55dvh] flex flex-col ${contaril.className} py-6`}>
      <ul className="mx-auto mt-5 flex gap-5">
        <li className="bg-black px-2 py-0.5 text-[16px] [box-shadow:3px_3px_0_#00F7FF]">
          <span className="bg-white text-black px-0.5">wait</span> <span className="text-white">{waitingTasks}</span>
        </li>
        <li className="bg-black px-2 py-0.5 text-[16px] [box-shadow:3px_3px_0_#00F7FF]">
          <span className="bg-white text-black px-0.5">finish</span> <span className="text-white">{finishedTasks}</span>
        </li>
        <li className="bg-black px-2 py-0.5 text-[16px] [box-shadow:3px_3px_0_#00F7FF]">
          <span className="bg-white text-black px-0.5">total</span> <span className="text-white">{totalTasks}</span>
        </li>
      </ul>
      <ul className="mx-auto mt-5 flex gap-5 flex-col pb-5">
        {tasks.map((task) => {
          return (
            <li key={task.id} className="w-105 bg-black py-2 flex items-center justify-between px-3 [box-shadow:5px_5px_0_#00F7FF]">
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={task.isCompleted} onChange={() => toggleTask(task.id)} className="bg-white w-4 h-4" />
                <p className={task.isCompleted ? "line-through text-gray-400" : ""}>{task.target}</p>
              </div>
              <CiTrash size={25} onClick={() => deleteTask(task.id)} className="active:scale-95 transition-all cursor-pointer" />
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default List;
