import Loader from "@/components/share/Loader";
import TaskForm from "@/components/share/TaskForm";
import Tasks from "@/components/share/Tasks";
import React, { Suspense } from "react";

const TaskPage = async () => {
  return (
    <React.Fragment>
      <main className="container mx-auto flex justify-center min-h-screen">
        <section className="flex flex-col w-full px-10 sm:px-4 sm:w-[600px] bg-slate-800 p-4 my-10 rounded-2xl">
          <h4 className="text-3xl mb-3 text-indigo-400 p-2 text-center">
            Tasks
          </h4>
          <Suspense fallback={<Loader />}>
            <TaskForm />
          </Suspense>
          <Suspense fallback={<Loader />}>
            <Tasks />
          </Suspense>
        </section>
      </main>
    </React.Fragment>
  );
};

export default TaskPage;
