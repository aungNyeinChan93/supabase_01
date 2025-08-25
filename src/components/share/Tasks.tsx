/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from "@/config/supabase";
import { revalidatePath } from "next/cache";
import React from "react";

export const deleteTask = async (formdata: FormData) => {
  "use server";
  const taskId = formdata.get("taskId") as string;
  const { error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", Number(taskId));
  if (error instanceof Error) {
    console.error({ error });
    return;
  }
  revalidatePath("/tasks");
};

const Tasks = async () => {
  const {
    data: tasks,
    error,
    status,
  } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error({ error });
    return <> {error?.message}</>;
  }

  if (status === 200) {
    return (
      <React.Fragment>
        <main>
          {tasks && tasks.length > 0 && Array.isArray(tasks) ? (
            <ul>
              {tasks.slice(0, 5).map((task: any) => (
                <li
                  className="text-start px-3 sm:mx-15 py-2 my-4 text-sm bg-red-50 rounded-lg text-green-600 flex justify-between gap-8 items-center"
                  key={task.id}
                >
                  <div>
                    <p className="text-lg font-semibold text-gray-950">
                      {task.title}
                    </p>
                    <p className="text-sm mt-2">
                      {task.description.substring(0, 200)}...
                    </p>
                  </div>
                  <div className="">
                    <form action="" className="flex justify-between gap-2">
                      <input type="hidden" name="taskId" value={task.id} />
                      {/* <button type="submit" className=" cursor-pointer">
                        ➕
                      </button> */}
                      <button
                        formAction={deleteTask}
                        type="submit"
                        className=" cursor-pointer"
                      >
                        ❌
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-base p-4 text-center  text-red-600">
              No tasks found.
            </p>
          )}
        </main>
      </React.Fragment>
    );
  }
};

export default Tasks;
