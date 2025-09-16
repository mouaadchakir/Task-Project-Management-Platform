import React, { useState, useEffect } from 'react';
import { updateTask } from '../services/api';

const EditTaskModal = ({ task, users, closeModal, refreshTasks }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('todo');
  const [assignedUser, setAssignedUser] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setPriority(task.priority);
      setDeadline(task.deadline);
      setStatus(task.status);
      setAssignedUser(task.user_id);
    }
  }, [task]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateTask(task.id, { title, description, priority, deadline, status, user_id: assignedUser });
      refreshTasks();
      closeModal();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  if (!task) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Edit Task</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label>Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2 border rounded" required />
          </div>
          <div className="mb-4">
            <label>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border rounded" required></textarea>
          </div>
          <div className="mb-4">
            <label>Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)} className="w-full p-2 border rounded">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="mb-4">
            <label>Deadline</label>
            <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="w-full p-2 border rounded" required />
          </div>
          <div className="mb-4">
            <label>Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} className="w-full p-2 border rounded">
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="mb-4">
            <label>Assign to</label>
            <select value={assignedUser} onChange={e => setAssignedUser(e.target.value)} className="w-full p-2 border rounded" required>
              <option value="">-- Select User --</option>
              {users.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={closeModal} className="bg-gray-500 text-white px-4 py-2 rounded">Cancel</button>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
