"use client";
import { Contrail_One } from "next/font/google";
import { useTask } from "@/contexs/TaskContext";

const contrail = Contrail_One({
  subsets: ["latin"],
  weight: ["400"],
});

function Toper() {
  const { addTask } = useTask();

  const handleInput = (e) => {
    e.preventDefault();
    let inVal = e.target.taskInput.value;
    if (inVal == "") return;
    console.log(inVal);

    const task = {
      id: new Date().getTime(),
      target: inVal,
      isCompleted: false,
    };

    addTask(task);
    e.target.taskInput.value = "";
    e.target.taskInput.focus();
  };

  return (
    <div className={`w-full h-[45dvh]  bg-black flex flex-col justify-center items-center ${contrail.className}`}>
      <h1 className={`text-6xl text-shadow-[5px_0px_0_#00F7FF]`}>Next Todo</h1>
      <form className="mt-4 flex flex-col gap-5" onSubmit={handleInput}>
        <input name="taskInput" type="text" className="w-105 bg-white focus:[box-shadow:5px_5px_0_#00F7FF] focus:outline-none text-black text-2xl py-0.5 px-1 transition-all" />
        <button className="w-105 px-1 bg-white hover:[box-shadow:5px_5px_0_#00F7FF] focus:outline-none text-black text-3xl  transition-all uppercase text-shadow-[2px_0px_0_#00F7FF]">safe</button>
      </form>
    </div>
  );
}

export default Toper;
