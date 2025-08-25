/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { supabase } from "@/config/supabase";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const TaskForm = () => {
  const [task, settask] = useState({
    title: "",
    description: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      console.log({ user });

      if (error) {
        console.error("Error fetching user:", error);
        return;
      }
      settask((prev) => ({ ...prev, email: user?.email || "" }));
    };
    fetchUser();
  }, []);

  const router = useRouter();

  const formSubmit = async (e: any) => {
    e.preventDefault();
    const { error, data } = await supabase
      .from("tasks")
      .insert({ ...task })
      .single();
    if (error instanceof Error) {
      console.error({ err_messgae: error?.message });
      return;
    }
    console.log({ data });
    settask({ title: "", description: "" });
    router.push("/tasks");
  };

  return (
    <React.Fragment>
      <section>
        <form
          className="max-w-md mx-auto bg-white p-6 rounded shadow space-y-4"
          onSubmit={formSubmit}
        >
          <h2 className="text-lg font-bold mb-4 text-indigo-500">
            Add New Task
          </h2>
          <div>
            <label className="block text-indigo-500 mb-1" htmlFor="title">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-indigo-500"
              placeholder="Enter task title"
              onChange={(e) =>
                settask((prev) => ({ ...prev, title: e.target.value }))
              }
              value={task.title}
            />
          </div>
          <div>
            <label className="block text-indigo-500 mb-1" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-indigo-500"
              placeholder="Enter task description"
              rows={3}
              onChange={(e) =>
                settask((prev) => ({ ...prev, description: e.target.value }))
              }
              value={task.description}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Add Task
          </button>
        </form>
      </section>
    </React.Fragment>
  );
};

export default TaskForm;
