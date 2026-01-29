"use client"
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    time: "",
  });
  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async () => {
    if (editId) {
      await axios.put(` http://localhost:5000/api/tasks/${editId}`, form);
    } else {
      await axios.post("http://localhost:5000/api/tasks", form);
    }
    resetForm();
    fetchTasks();
  };

  const handleEdit = (task) => {
    setForm({ name: task.name, description: task.description, time: task.time,});
    setEditId(task._id);
  };

  const resetForm = () => {
    setForm({ name: "", description: "", time: "" });
    setEditId(null);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`)
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-xl font-semibold mb-4">Tasks</h2>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task._id} className="bg-white flex justify-between p-4 rounded shadow" >
              <div>
                <h3 className="font-semibold">{task.name}</h3>
                <p className="text-sm text-gray-600">{task.description}</p>
                <p className="text-xs text-gray-400">{task.time}</p>
              </div>

              <div className="flex gap-3">
                <button onClick={() => handleEdit(task)} className="mt-2 text-white bg-black border border-black px-6 py-2 h-10 rounded-md text-sm cursor-pointer">
                Edit
                </button>
                <button onClick={() => handleDelete(task._id)} className="mt-2 text-white bg-black border border-black px-6 py-2 h-10 rounded-md text-sm cursor-pointer">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-semibold mb-4">
            {editId ? "Update Task" : "Add Task"}
          </h3>

          <input name="name"  placeholder="Task name"  value={form.name}  onChange={handleChange}  className="w-full border p-2 mb-3 rounded"/>

          <input  name="time" placeholder="Time" value={form.time} onChange={handleChange}  className="w-full border p-2 mb-3 rounded"/>

          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="w-full border p-2 mb-4 rounded"/>

          <button onClick={handleSubmit} className="w-full bg-black cursor-pointer text-white py-2 rounded">
            {editId ? "Update" : "Save"}
          </button>
        </div>

      </div>
    </div>
  );
}
