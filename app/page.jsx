import Toper from "@/componens/Toper";
import List from "@/componens/List";
import { TaskProvider } from "@/contexs/TaskContext";

export default () => {
  return (
    <>
      <div className={`w-full min-h-screen bg-white overflow-y-auto`}>
        <TaskProvider>
          <Toper />
          <List />
        </TaskProvider>
      </div>
    </>
  );
};
