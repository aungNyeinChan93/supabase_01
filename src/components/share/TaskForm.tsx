/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { supabase } from "@/config/supabase";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, useEffect, useState } from "react";

type Task = {
  title: string;
  description: string;
  image_url: File | null | string;
};

const TaskForm = () => {
  const [task, settask] = useState<Task>({
    title: "",
    description: "",
    image_url: "",
  });

  const [preImage, setPreImage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      // console.log({ user });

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

    // upload image
    if (task.image_url instanceof File) {
      const filePath = `${task.image_url?.name}-${Date.now()}`;
      const { error } = await supabase.storage
        .from("task-images")
        .upload(filePath, task.image_url);
      if (error instanceof Error) {
        console.error({ "error-message": error?.message });
        return;
      }
      const { data: imageUrl } = supabase.storage
        .from("task-images")
        .getPublicUrl(task.image_url?.name + "-" + Date.now());

      // settask((prev) => ({ ...prev, image_url: imageUrl.publicUrl as string }));

      // create task
      const { error: err, data } = await supabase
        .from("tasks")
        .insert({
          ...task,
          image_url: imageUrl.publicUrl as string,
        })
        .single();
      if (err instanceof Error) {
        console.error({ err_messgae: err?.message });
        return;
      }
      console.log({ data });
      settask({ title: "", description: "", image_url: null });
      router.push("/tasks");
    }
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
          <div>
            <label className="block text-indigo-500 mb-1" htmlFor="image">
              Image
            </label>
            <input
              type="file"
              id="image"
              name="image_url"
              accept="image/*"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-indigo-500"
              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                const file = e.target.files?.[0];
                settask((prev) => ({ ...prev, image_url: file ?? null }));
                const imageUrl = file && URL.createObjectURL(file);
                setPreImage(imageUrl || "");
              }}
            />
          </div>
          {preImage && (
            <span>
              <img
                src={preImage}
                alt=""
                className="w-60 h-40 object-center my-2 mx-auto rounded-2xl border-2 border-yellow-400/50"
              />
            </span>
          )}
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
